"use strict";
/* À augmenter à chaque mise à jour, ici ET dans index.html (data-v et ?v=).
   Si le navigateur a gardé une ancienne page en cache, on recharge la bonne. */
const VERSION = "11";
if(document.documentElement.dataset.v !== VERSION && !location.search.includes("v="+VERSION))
  location.replace(location.pathname + "?v=" + VERSION + location.hash);
/* Le téléphone qui crée la partie (l'hôte) fait tourner le jeu. Les autres envoient
   leurs réponses à travers un relais MQTT public ; tout est chiffré avec le code. */
const C = {...window.CONTENT, affaires: window.AFFAIRES || [], ...window.PLUS_TEXTES, ...window.TRASH};
let skew = 0;                 // décalage entre mon horloge et celle de l'hôte
const BROKERS = window.__BROKERS || [
  "wss://broker.emqx.io:8084/mqtt",
  "wss://broker.hivemq.com:8884/mqtt",
  "wss://test.mosquitto.org:8081/mqtt"
];
const EMOJIS = ["🦊","🐼","🐸","🦁","🐙","🦄","🐝","🐧","🦖","🐨","🦩","🐯"];
const GAMES = {
  garde:   {name:"Garde à vue",        help:"Deux duos, deux alibis, zéro contradiction.", min:4},
  intrus:  {name:"L'intrus",            help:"Un mot commun, un mot proche : qui est l'intrus ?", min:3},
  motbombe:{name:"La bombe des mots",   help:"Ton mot commence par la dernière lettre du précédent.", min:2},
  piege:   {name:"Qui est piégé ?",       help:"Un vrai piège, une victime qui bluffe.", min:4},
  imposteur:{name:"Le faux expert",       help:"Trois experts, un seul ment.", min:4},
  regle:   {name:"La règle secrète",      help:"Sors de la pièce, puis trouve la règle.", min:3},
  secret:  {name:"À qui ce secret ?",     help:"Chacun avoue, tout le monde devine.", min:3},
  mais:    {name:"Oui, MAIS…",        help:"Ajoute une suite, les autres votent pour ou contre. Vise le 50-50 !", min:2},
  duel:    {name:"La meilleure réponse", help:"Tout le monde écrit, tout le monde vote.", min:3},
  qui:     {name:"Qui est le plus…",   help:"Vote pour quelqu'un du groupe.", min:3},
  prefere: {name:"Tu préfères ?",      help:"Deux choix, un seul possible.", min:2},
  mentir:  {name:"2 vérités, 1 mensonge", help:"Démasque le mensonge.", min:3},
  defi:    {name:"Défi",               help:"Une personne tirée au sort relève le défi.", min:2},
  bombe:   {name:"La bombe",           help:"Dis un mot, passe la bombe avant l'explosion.", min:2},
  reflexe: {name:"Réflexes",           help:"Tape dès que l'écran passe au vert.", min:2},
  tap:     {name:"Tapotage",           help:"Le plus de taps en 10 secondes.", min:2},
  chrono:  {name:"10 secondes pile",   help:"Arrête le chrono à 10,00 sans le voir.", min:2}
};

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch{ return null; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch{} }
};
const rand = a => a[Math.floor(Math.random()*a.length)];
const shuffle = a => a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), b=>b.toString(16).padStart(2,"0")).join("");
const clean = (s,n) => String(s ?? "").trim().slice(0,n);

let pid = store.get("pid") || uid(); store.set("pid", pid);
let profile = store.get("profile") || {name:"", emoji:rand(EMOJIS)};
let code = null, isHost = false, client = null, key = null, topic = "";
let S = null;                 // état public de la partie
let H = null;                 // état privé de l'hôte
let pending = null;           // ma réponse, renvoyée tant que l'hôte ne l'a pas reçue
let screenError = "";
let lastSync = 0;
let PHOTOS = {};              // photos reçues : {idJoueur: image}
const isPhoto = d => typeof d === "string" && d.length < 16000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d);

/* ---------- réseau ---------- */
async function setupKey(c){
  const enc = new TextEncoder();
  const h = await crypto.subtle.digest("SHA-256", enc.encode("soiree2027|"+c));
  key = await crypto.subtle.importKey("raw", h, "AES-GCM", false, ["encrypt","decrypt"]);
  const t = await crypto.subtle.digest("SHA-256", enc.encode("sujet|"+c));
  topic = "s2027/" + Array.from(new Uint8Array(t).slice(0,12), b=>b.toString(16).padStart(2,"0")).join("");
}
async function send(dir, obj){
  if(!client || !client.connected) return;
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv}, key, new TextEncoder().encode(JSON.stringify(obj))));
  const out = new Uint8Array(12+data.length); out.set(iv); out.set(data,12);
  client.publish(topic+"/"+dir, out, {qos:0});
}
async function open(payload){
  try{
    const p = new Uint8Array(payload);
    const d = await crypto.subtle.decrypt({name:"AES-GCM",iv:p.slice(0,12)}, key, p.slice(12));
    return JSON.parse(new TextDecoder().decode(d));
  }catch{ return null; }
}
function connect(broker){
  return new Promise((resolve,reject)=>{
    const c = mqtt.connect(BROKERS[broker], {reconnectPeriod:1500, connectTimeout:6000, clientId:"s27_"+uid()});
    const fail = setTimeout(()=>{ c.end(true); reject(new Error("timeout")); }, 7000);
    c.on("connect", ()=>{
      clearTimeout(fail); client = c; $("net").style.display = "none";
      c.subscribe(topic + (isHost ? "/up" : "/down"), ()=>{
        if(isHost) publish(); else hello();
        resolve();
      });
    });
    c.on("close", ()=>{ if(client===c) $("net").style.display = "block"; });
    c.on("error", ()=>{});
    c.on("message", async (_t, payload)=>{
      const m = await open(payload);
      if(!m) return;
      if(isHost) onPlayer(m); else onState(m);
    });
  });
}

/* ---------- entrer dans une partie ---------- */
async function createGame(){
  if(!saveProfile()) return;
  screenError = "Connexion…"; render(true);
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  for(let b=0; b<BROKERS.length; b++){
    code = Array.from({length:5}, ()=>rand(letters)).join("") + b;
    isHost = true;
    newHostState();
    try{ await setupKey(code); await connect(b); enter(); return; }catch{}
  }
  isHost = false; code = null; S = null;
  screenError = "Impossible de se connecter. Vérifie ta connexion internet puis réessaie."; render(true);
}
function newHostState(){
  S = {t:0, code, host:pid, players:{}, phase:"lobby", g:null, round:0};
  H = {used:{}, seen:{}, secret:{}, timers:[]};
  PHOTOS = {};
  addPlayer(pid, profile.name, profile.emoji);
  setMyPhoto();
}
async function joinGame(c){
  c = clean(c,6).toUpperCase();
  if(!/^[A-Z]{5}[0-9]$/.test(c)){ screenError = "Le code fait 5 lettres suivies d'un chiffre."; return render(true); }
  if(!saveProfile()) return;
  code = c; isHost = false; screenError = "Connexion…"; render(true);
  try{ await setupKey(code); await connect(Number(c[5]) % BROKERS.length); enter(); }
  catch{ screenError = "Impossible de se connecter. Réessaie."; code = null; render(true); }
}
function enter(){
  screenError = "";
  history.replaceState(null, "", "#"+code);
  store.set("session", {code, isHost, at:Date.now()});
  if(navigator.wakeLock) navigator.wakeLock.request("screen").catch(()=>{});
  render(true);
}
async function resumeHost(sess, saved){
  code = sess.code; isHost = true; S = saved.S;
  H = Object.assign(saved.H, {timers:[]});
  PHOTOS = saved.photos || {};
  await setupKey(code);
  try{ await connect(Number(code[5]) % BROKERS.length); enter(); armTimers(); }
  catch{ isHost = false; code = null; S = null; screenError = "Impossible de reprendre la partie, réessaie."; render(true); }
}
function saveProfile(){
  const el = $("name");
  if(el) profile.name = clean(el.value,16);
  if(!profile.name){ screenError = "Écris d'abord ton prénom."; render(true); return false; }
  store.set("profile", profile); return true;
}
function hello(){ send("up", {t:"join", pid, name:profile.name, emoji:profile.emoji, ph:profile.photo?profile.ph:0}); }
/* les photos voyagent à part, une seule fois, pour ne pas alourdir chaque message */
function syncPhotos(){
  const me = S.players[pid]; if(!me) return;
  if(profile.photo && me.ph !== profile.ph) send("up", {t:"photo", pid, ph:profile.ph, data:profile.photo});
  const missing = Object.keys(S.players).filter(id=>S.players[id].ph && PHOTOS[id]?.ph !== S.players[id].ph);
  if(missing.length) send("up", {t:"need", pid, ids:missing});
}

/* ---------- côté joueur ---------- */
function onState(m){
  if(m.k === "photo"){
    if(isPhoto(m.data) && m.id !== "__proto__"){ PHOTOS[m.id] = {ph:m.ph, data:m.data}; if(S) render(true); }
    return;
  }
  if(S && m.t < S.t && m.host === S.host) return;
  S = m; skew = m.t - Date.now();
  if(Date.now() - lastSync > 2000){ lastSync = Date.now(); syncPhotos(); }
  if(pending && (pending.r !== S.round || pending.step !== S.g?.step || S.g?.done?.includes(pid))) pending = null;
  render();
}
function act(a, v){
  if(!S.g) return;
  const msg = {t:"act", pid, r:S.round, step:S.g.step, a, v};
  if(isHost) return onPlayer(msg);
  if(!["pass","reroll","rule","word"].includes(a)) pending = msg;   // ces actions ne se répètent pas
  send("up", msg);
  render();
}

/* ---------- côté hôte : la partie ---------- */
function sharePhoto(id){ if(PHOTOS[id]) send("down", {k:"photo", id, ph:PHOTOS[id].ph, data:PHOTOS[id].data}); }
function setMyPhoto(){
  const me = S.players[pid];
  if(profile.photo){ PHOTOS[pid] = {ph:profile.ph, data:profile.photo}; me.ph = profile.ph; sharePhoto(pid); }
  else { delete PHOTOS[pid]; me.ph = 0; }
}
function addPlayer(id, name, emoji){
  const p = S.players[id] || (S.players[id] = {score:0});
  p.name = clean(name,16) || "?"; p.emoji = EMOJIS.includes(emoji) ? emoji : "🦊"; p.on = true;
  H.seen[id] = Date.now();
}
const online = () => Object.keys(S.players).filter(id => S.players[id].on);
function publish(){
  if(!isHost || !S) return;
  S.t = Math.max(Date.now(), S.t+1);
  send("down", S);
  store.set("host", {S, H:{used:H.used, seen:H.seen, secret:H.secret}, photos:PHOTOS});
  render();
}
function onPlayer(m){
  if(typeof m.pid !== "string" || m.pid.length > 40 || m.pid === "__proto__") return;
  if(m.t === "join"){
    if(!S.players[m.pid] && Object.keys(S.players).length >= 30) return;
    const before = JSON.stringify(S.players[m.pid]||null);
    addPlayer(m.pid, m.name, m.emoji);
    if(!m.ph){ delete PHOTOS[m.pid]; S.players[m.pid].ph = 0; }
    if(before !== JSON.stringify(S.players[m.pid])) publish();
    return;
  }
  if(m.t === "photo"){
    if(!S.players[m.pid] || !isPhoto(m.data) || !Number.isFinite(m.ph)) return;
    PHOTOS[m.pid] = {ph:m.ph, data:m.data}; S.players[m.pid].ph = m.ph;
    sharePhoto(m.pid); publish(); return;
  }
  if(m.t === "wish"){   // un joueur propose un jeu, ou retire sa proposition
    if(!S.players[m.pid] || S.phase!=="lobby" || !Object.hasOwn(GAMES, m.k)) return;
    S.wish = S.wish || {};
    if(m.on) S.wish[m.pid] = m.k; else delete S.wish[m.pid];
    return publish();
  }
  if(m.t === "need"){ if(Array.isArray(m.ids)) m.ids.slice(0,30).forEach(id=>{ if(Object.hasOwn(PHOTOS,id)) sharePhoto(id); }); return; }
  const g = S.g;
  if(m.t !== "act" || !g || m.r !== S.round || m.step !== g.step || !S.players[m.pid]) return;
  handle(g, m.pid, m.a, m.v);
}
function pick(listName){
  const list = C[listName];
  let used = H.used[listName] || [];
  if(used.length >= list.length) used = [];
  const i = rand(list.map((_,i)=>i).filter(i=>!used.includes(i)));
  H.used[listName] = [...used, i];
  return list[i];
}
function pickPlayer(){
  // chacun passe à son tour, dans un ordre aléatoire
  const on = online();
  let left = on.filter(id => !(H.used.players||[]).includes(id));
  if(!left.length){ H.used.players = []; left = on; }
  const id = rand(left);
  H.used.players = [...(H.used.players||[]), id];
  return id;
}
function clearTimers(){ H.timers.forEach(clearTimeout); H.timers = []; }
function later(ms, fn){ const r = S.round; H.timers.push(setTimeout(()=>{ if(S.round===r && S.g) fn(); }, Math.max(0,ms))); }
function armTimers(){
  clearTimers();
  const g = S.g; if(!g) return;
  if(g.type==="garde" && g.step==="brief") later(g.until - Date.now(), ()=>{ if(S.g.step==="brief") gardeForce(S.g); });
  if(PLUS[g.type] && g.until && g.step!=="results") later(g.until - Date.now(), ()=>PLUS[g.type].force(S.g));
  if(PLUS[g.type]?.arm) PLUS[g.type].arm(g);
  if(g.type==="bombe" && g.step==="live") later(H.secret.boomAt - Date.now(), explode);
  if(["reflexe","tap","chrono"].includes(g.type) && g.step==="play") later(g.type==="chrono"?30000:18000, ()=>finish(S.g));
}
function start(type){
  if(online().length < GAMES[type].min) return;
  clearTimers();
  S.round++; S.phase = "game"; S.wish = {};
  H.secret = {answers:{}, votes:{}};
  const g = S.g = {type, step:"vote", done:[]};
  const list = S.level && C[type+S.level] ? type+S.level : type;   // version 18+ des jeux de vote
  if(list !== type) g.level = S.level;
  if(type==="mais"){ g.step="write"; g.who=pickPlayer(); g.prompt=pick(list); }
  if(type==="duel"){ g.step="write"; g.prompt=pick(list); }
  if(type==="qui") g.prompt = "Qui ici a le plus de chances " + pick(list).replace(/^…/,"");
  if(type==="prefere"){ g.prompt="Tu préfères…"; g.options=pick(list); }
  if(type==="mentir"){ g.step="write"; g.who=pickPlayer(); }
  if(type==="defi"){ g.step="act"; g.who=pickPlayer(); g.prompt=pick("defi"); }
  if(type==="bombe"){ g.step="live"; g.who=pickPlayer(); g.prompt=pick("bombe"); H.secret.boomAt = Date.now() + 20000 + Math.random()*35000; }
  if(type==="reflexe"){ g.step="play"; g.wait = 2000 + Math.round(Math.random()*4000); }
  if(type==="tap" || type==="chrono") g.step="play";
  if(type==="garde") gardeStart(g);
  if(PLUS[type]) PLUS[type].start(g);
  armTimers(); publish();
}
/* qui doit répondre à l'étape en cours */
function voters(g){
  const on = online();
  if(g.step==="write") return g.who ? [g.who] : on;
  if(g.type==="mais" || g.type==="mentir" || g.type==="defi") return on.filter(id=>id!==g.who);
  return on;
}
function handle(g, id, a, v){
  if(g.type==="garde") return gardeHandle(g, id, a, v);
  if(PLUS[g.type]) return PLUS[g.type].handle(g, id, a, v);
  const sec = H.secret;
  if(a==="pass"){ // bombe et défi
    if(g.type==="bombe" && g.step==="live" && id===g.who){
      const on = online(); const i = on.indexOf(g.who);
      g.who = on[(i+1)%on.length]; publish();
    }
    if(g.type==="defi" && g.step==="act" && id===g.who){ g.step="results"; g.gage=pick("gages"); g.passed=true; publish(); }
    return;
  }
  if(a==="ready" && g.type==="defi" && g.step==="act" && (id===g.who || id===S.host)){ g.step="vote"; g.done=[]; publish(); return; }
  if(!voters(g).includes(id) || g.done.includes(id)) return;

  if(g.step==="write"){
    if(a!=="write") return;
    if(g.type==="mentir"){
      const list = Array.isArray(v) ? v.slice(0,3).map(s=>clean(s,90)) : [];
      if(list.length!==3 || list.some(s=>!s)) return;
      const order = shuffle([0,1,2]);           // le 3e texte est le mensonge
      g.options = order.map(i=>list[i]); sec.lie = order.indexOf(2);
    } else {
      const s = clean(v,140); if(!s) return;
      sec.answers[id] = s;
    }
    g.done.push(id);
  } else if(g.step==="vote"){
    if(a!=="vote") return;
    let ok = false;
    if(g.type==="mais") ok = v==="pour" || v==="contre";
    if(g.type==="defi") ok = v==="oui" || v==="non";
    if(g.type==="prefere") ok = v===0 || v===1;
    if(g.type==="mentir") ok = v===0 || v===1 || v===2;
    if(g.type==="qui") ok = !!S.players[v] && Object.hasOwn(S.players, v);
    if(g.type==="duel") ok = g.options.some(o=>o.id===v && o.by!==id);
    if(!ok) return;
    sec.votes[id] = v; g.done.push(id);
  } else if(g.step==="play"){
    if(a!=="time" || typeof v!=="number" || !isFinite(v)) return;
    sec.votes[id] = v; g.done.push(id);
  } else return;

  if(voters(g).every(x=>g.done.includes(x))) finish(g); else publish();
}
function toVote(g){
  g.step = "vote"; g.done = [];
  if(g.type==="duel"){
    g.options = shuffle(Object.entries(H.secret.answers)).map(([by,text],i)=>({id:"r"+i, by, text}));
  }
}
function add(id, n){ if(S.players[id]) S.players[id].score += n; }
/* termine l'étape en cours (tout le monde a répondu, ou l'hôte force) */
function finish(g){
  if(!g || g.step==="results") return;
  if(g.type==="garde") return gardeForce(g);
  if(PLUS[g.type]) return PLUS[g.type].force(g);
  const sec = H.secret, votes = Object.entries(sec.votes);
  const n = votes.length, pct = c => n ? Math.round(c*100/n) : 0;
  const count = v => votes.filter(x=>x[1]===v).length;

  if(g.step==="write"){
    if(g.type==="mais"){ const s = sec.answers[g.who]; if(!s) return; g.suite = s; g.step="vote"; g.done=[]; }
    else if(g.type==="duel"){ if(Object.keys(sec.answers).length<2) return; toVote(g); }
    else if(g.type==="mentir"){ if(!g.options) return; g.step="vote"; g.done=[]; }
    publish(); return;
  }
  clearTimers();
  if(g.type==="mais"){
    const p = pct(count("pour"));
    const pts = n ? 100 - Math.abs(p-50)*2 : 0;
    g.res = {p, c:n?100-p:0, n, pts}; add(g.who, pts);
  }
  if(g.type==="prefere"){
    const a = count(0), b = count(1);
    g.res = {bars:[[g.options[0],pct(a)],[g.options[1],pct(b)]]};
    if(a!==b) votes.filter(x=>x[1]===(a>b?0:1)).forEach(x=>add(x[0],50));
  }
  if(g.type==="qui"){
    const tally = {}; votes.forEach(x=>tally[x[1]]=(tally[x[1]]||0)+1);
    const max = Math.max(0, ...Object.values(tally));
    g.res = {bars:Object.entries(tally).sort((a,b)=>b[1]-a[1]).map(([id,c])=>[id, pct(c)])};
    votes.filter(x=>tally[x[1]]===max).forEach(x=>add(x[0],50));
  }
  if(g.type==="duel"){
    g.res = {list:g.options.map(o=>({text:o.text, by:o.by, c:count(o.id)})).sort((a,b)=>b.c-a.c)};
    g.res.list.forEach(r=>add(r.by, r.c*100));
  }
  if(g.type==="mentir"){
    const right = votes.filter(x=>x[1]===sec.lie);
    right.forEach(x=>add(x[0],100)); add(g.who, (n-right.length)*50);
    g.res = {lie:sec.lie, bars:g.options.map((o,i)=>[o, pct(count(i))])};
  }
  if(g.type==="defi" && g.step==="vote"){
    const p = pct(count("oui")); const ok = n>0 && p>=50;
    g.res = {p, ok}; if(ok) add(g.who,200); else g.gage = pick("gages");
  }
  if(g.type==="reflexe" || g.type==="tap" || g.type==="chrono"){
    const score = v => g.type==="tap" ? -v : g.type==="chrono" ? Math.abs(v-10000) : (v<0 ? 1e9 : v);
    const sorted = votes.sort((a,b)=>score(a[1])-score(b[1]));
    g.res = {rank:sorted.map(([id,v],i)=>{
      const pts = g.type==="reflexe" && v<0 ? 0 : [150,100,50][i]||0; add(id,pts);
      const txt = g.type==="tap" ? v+" taps" : g.type==="chrono" ? (v/1000).toFixed(2).replace(".",",")+" s" : v<0 ? "Faux départ !" : v+" ms";
      return {id, txt, pts};
    })};
  }
  g.step = "results"; publish();
}
function explode(){
  const g = S.g; if(g.type!=="bombe" || g.step!=="live") return;
  g.step = "results"; add(g.who,-50); online().filter(id=>id!==g.who).forEach(id=>add(id,25));
  g.gage = pick("gages"); publish();
}
function menu(){ clearTimers(); S.round++; S.phase="lobby"; S.g=null; publish(); }

/* ---------- affichage ---------- */
let lastSig = "", lastStep = "", localRound = -1, local = {};
const face = (data, emoji) => isPhoto(data) ? `<img class="face" src="${data}" alt="" width="28" height="28">` : `<span class="face emoji" aria-hidden="true">${emoji}</span>`;
const avatar = id => face(S.players[id].ph ? PHOTOS[id]?.data : null, S.players[id].emoji);
const P = id => S.players[id] ? `<span class="who">${avatar(id)}<span>${esc(S.players[id].name)}</span></span>` : "?";
const hero = (id, text) => S.players[id] ? `<div class="hero">${avatar(id)}<p>${text}</p></div>` : "";
const N = id => esc(S.players[id]?.name || "?");
const btn = (action, label, cls="", arg="") => `<button class="${cls}" data-do="${action}" data-arg="${esc(arg)}">${label}</button>`;
const bar = (label, pct, cls="") => `<div class="bar ${cls}"><i style="width:${pct}%"></i><div><span>${label}</span><span>${pct}%</span></div></div>`;
const card = t => `<div class="card big">${t.replace(/ (?=[?!:»])/g,"\u00a0")}</div>`;
const chips = (ids, done=[]) => `<div class="chips">${ids.map(id=>`<span class="chip ${done.includes(id)?"ok":""} ${S.players[id].on?"":"off"}">${P(id)}</span>`).join("")}</div>`;

function render(force){
  const sent = pending && S?.g && pending.r===S.round && pending.step===S.g.step;
  const sig = JSON.stringify([S && {...S, t:0}, code, screenError, !!sent]);
  if(!force && sig===lastSig) return;
  lastSig = sig;
  // conserver ce qui est en train d'être écrit
  const keep = {}; document.querySelectorAll("#app input:not([type=file]), #app textarea").forEach(e=>keep[e.dataset.k]=e.value);
  const focus = document.activeElement?.dataset?.k;
  $("me").innerHTML = S && S.players[pid] ? `${P(pid)} · ${Number(S.players[pid].score)} pts` : "Soirée 2027";
  $("app").innerHTML = !code || !S || !S.players[pid] ? vHome() : S.phase==="lobby" ? vLobby() : vGame(sent);
  document.querySelectorAll("#app input:not([type=file]), #app textarea").forEach(e=>{
    if(keep[e.dataset.k]!==undefined) e.value = keep[e.dataset.k];
    if(e.dataset.k===focus) e.focus();
  });
  const step = S ? [S.round, S.phase, S.g?.step].join() : "";
  if(step !== lastStep){ lastStep = step; scrollTo(0,0); if(S?.g?.type==="garde") buzz(80); }
  const turn = S?.g && S.g.who===pid && ["write","act","live"].includes(S.g.step?.split(":")[0]) ? step : "";
  if(turn && turn !== lastTurn) buzz(120);
  if(["bombe","motbombe"].includes(S?.g?.type) && S.g.step==="results" && boomed !== S.round){ boomed = S.round; buzz([200,80,400]); }
  if(turn && turn !== lastTurn && $("xw")) $("xw").focus();
  lastTurn = turn;
  self.tickClock?.();
  if($("qr") && window.qrcode){ const q = qrcode(0,"M"); q.addData(location.href); q.make(); $("qr").innerHTML = q.createSvgTag({scalable:true, margin:0}); }
}
let lastTurn = "", boomed = -1;
function buzz(p){ try{ navigator.vibrate?.(p); }catch{} }
function vPhoto(){
  return `<label class="upload">${profile.photo ? face(profile.photo,"")+" Changer ma photo" : "📷 Mettre ma photo"}<input type="file" id="photo" accept="image/*" class="vh"></label>`
    + (profile.photo ? btn("nophoto","Revenir à l'emoji","ghost") : "");
}
function vHome(){
  const inv = location.hash.slice(1).toUpperCase();
  const invited = /^[A-Z]{5}[0-9]$/.test(inv);
  const joining = code && !isHost;
  return `<div class="cover"><h1>Soirée 2027</h1></div><p class="mut">Les mini-jeux du Nouvel An, chacun sur son téléphone</p>
  <div class="card">
    <input id="name" data-k="name${esc(profile.name)}" maxlength="16" placeholder="Ton prénom" aria-label="Ton prénom" value="${esc(profile.name)}" autocomplete="off">
    ${vPhoto()}
    <div class="emo" ${profile.photo?"hidden":""}>${EMOJIS.map(e=>`<button class="${e===profile.emoji?"sel":""}" data-do="emoji" data-arg="${e}" aria-label="Choisir ${e}" aria-pressed="${e===profile.emoji}">${e}</button>`).join("")}</div>
  </div>
  ${screenError?`<p class="mut">${esc(screenError)}</p>`:""}
  ${joining?`<p class="mut">On attend le téléphone qui a créé la partie… Vérifie que sa page est bien ouverte.</p>${btn("leave","Annuler","ghost")}`
  : invited ? btn("join","Rejoindre la partie","gold",inv) + btn("nohash","Créer une autre partie","ghost")
  : btn("create","Créer une partie","gold") + `<p class="mut">ou rejoins avec un code</p><input data-k="code" id="codein" maxlength="6" placeholder="CODE" aria-label="Code de la partie" spellcheck="false" autocapitalize="characters" autocomplete="off">` + btn("joincode","Rejoindre")}`;
}
const art = k => `linear-gradient(#0006,#0000 55%),url(img/${k}.webp)`;
function vLobby(){
  const ids = Object.keys(S.players), n = ids.filter(i=>S.players[i].on).length;
  const ranking = [...ids].sort((a,b)=>S.players[b].score-S.players[a].score);
  const scores = ranking.some(i=>S.players[i].score) ? `<div class="card"><h2>🏆 Classement</h2>${ranking.map((i,k)=>`<div class="rank"><span class="pos">${["🥇","🥈","🥉"][k]||k+1}</span>${P(i)}<b>${Number(S.players[i].score)}</b></div>`).join("")}</div>` : "";
  const invite = `<div class="card"><p class="mut">Pour rejoindre : scanne ou entre le code</p><div id="qr"></div><div class="code">${esc(S.code)}</div>${btn("copy","Copier le lien d'invitation","ghost")}</div>`;
  const wish = Object.entries(S.wish||{}).filter(([i,k])=>S.players[i]?.on && GAMES[k]);
  const tile = ([k,v]) => { const fans = wish.filter(x=>x[1]===k).map(x=>x[0]);
    return `<div class="cell ${k==="garde"?"wide":""}"><button class="tile ${!isHost && S.wish?.[pid]===k?"picked":""}" style="background-image:${art(k)}" data-do="${isHost?"start":"wish"}" data-arg="${k}" ${n<v.min?"disabled":""}>
    <span class="t">${v.name}</span>${k==="garde"?`<span class="d">${v.help}</span>`:""}${n<v.min?`<span class="need">Il faut ${v.min} joueurs</span>`:fans.length?`<span class="fans">${fans.slice(0,4).map(avatar).join("")}</span>`:""}</button>${infoBtn(k)}</div>`; };
  const asked = [...new Set(wish.map(x=>x[1]))].map(k=>[k, wish.filter(x=>x[1]===k).map(x=>x[0])]).sort((a,b)=>b[1].length-a[1].length);
  const asks = isHost && asked.length ? `<div class="card asks"><b>Tes amis proposent</b>${asked.map(([k,who])=>`<button data-do="start" data-arg="${k}" ${n<GAMES[k].min?"disabled":""}><span class="fans">${who.slice(0,4).map(avatar).join("")}</span><span>${GAMES[k].name}</span><em>Lancer</em></button>`).join("")}</div>` : "";
  const lv = S.level||"", LV = {"":["Normal","Questions pour tout le monde"], Trash:["Trash","Questions crues, entre adultes"], Hard:["Hard","Questions très sexuelles, entre adultes"]};
  const trash = tab!=="votes" ? "" : isHost ? `<div class="levels"><div role="radiogroup" aria-label="Niveau des questions">${Object.entries(LV).map(([k,v])=>`<button role="radio" class="l${k}" aria-checked="${k===lv}" data-do="level" data-arg="${k}">${v[0]}</button>`).join("")}</div><p class="mut">${LV[lv][1]}${lv?` <span class="adult">18+</span>`:""}</p></div>`
    : lv ? `<p class="mut">Niveau ${lv} activé <span class="adult">18+</span></p>` : "";
  const games = (isHost ? asks + `<div class="top"><h2>On joue à quoi ?</h2>${btn("random","Au hasard","pink")}</div>`
    : `<div class="cover small"><h2>Le prochain jeu arrive…</h2></div><h2>Propose un jeu</h2><p class="mut">Touche une carte : ${N(S.host)} verra ton idée.</p>`)
    + tabsView() + trash + `<div class="grid">${ONGLETS[tab][1].map(k=>tile([k,GAMES[k]])).join("")}</div>`;
  return `<h2>${n} joueur${n>1?"s":""} connecté${n>1?"s":""}</h2>${chips(ids)}${n<2 ? invite+scores+games : games+scores+invite}
  ${vPhoto()}${isHost?`<p class="mut">Garde cette page ouverte : c'est ton téléphone qui fait tourner la partie.</p>`+btn("reset","Remettre les scores à zéro","ghost"):""}${btn("leave","Quitter la partie","ghost")}`;
}
function vGame(sent){
  const g = S.g, G = GAMES[g.type], mine = g.who===pid, done = g.done.includes(pid)||sent;
  let h = `<div class="gamehead"><img src="img/${g.type}.webp" alt="" width="60" height="60"><h2>${G.name}</h2>${g.level?`<span class="adult">${g.level} 18+</span>`:""}${infoBtn(g.type)}</div>`;
  const waiting = () => { const v = isHost ? voters(g) : Object.keys(S.players).filter(i=>S.players[i].on && (g.step==="write"&&g.who ? i===g.who : !(g.who===i && ["mais","mentir","defi"].includes(g.type))));
    return `<p class="mut">${done?"✅ C'est envoyé ! ":""}Réponses : ${g.done.length}/${v.length}</p>${chips(v,g.done)}`; };
  const prompt = () => g.type==="mais" ? card(`${esc(g.prompt)}<br><span style="color:var(--gold)">${esc(g.suite||"")}</span>`) : card(esc(g.prompt));

  if(g.type==="garde") h += vGarde(g, done);
  if(PLUS[g.type]) h += PLUS[g.type].view(g, done);
  if(g.type==="mais"){
    if(g.step==="write"){
      h += card(esc(g.prompt));
      h += mine && !done ? `<p class="mut">C'est à toi ! Invente la suite. Plus le vote est proche de 50-50, plus tu gagnes.</p><textarea data-k="w${S.round}" id="w" maxlength="140" rows="3" placeholder="…mais tu dois"></textarea>${btn("idea","🎲 Donne-moi une idée","ghost")}${btn("write","Envoyer","gold")}`
        : hero(g.who, `${N(g.who)} écrit la suite…`);
    } else if(g.step==="vote"){
      h += prompt();
      if(!mine && !done) h += `<div class="row">${btn("vote","👍 Pour, je prends","green","pour")}${btn("vote","👎 Contre","red","contre")}</div>`;
      h += waiting();
    } else h += prompt() + bar("👍 Pour",g.res.p,"g") + bar("👎 Contre",g.res.c,"r") +
      card(!g.res.n?"Personne n'a voté":g.res.p===100?"Tout le monde est POUR !":g.res.c===100?"Tout le monde est CONTRE !":g.res.p===50?"50-50 PARFAIT ! 🤯":`${P(g.who)} : +${g.res.pts} pts`);
  }
  if(g.type==="duel"){
    if(g.step==="write"){
      h += prompt();
      if(!done) h += `<textarea data-k="w${S.round}" id="w" maxlength="140" rows="2" placeholder="Ta réponse"></textarea>${btn("write","Envoyer","gold")}`;
      h += waiting();
    } else if(g.step==="vote"){
      h += prompt() + (done?"":`<p class="mut">Vote pour la meilleure</p>`+g.options.filter(o=>o.by!==pid).map(o=>btn("vote",esc(o.text),"",o.id)).join("")) + waiting();
    } else h += prompt() + g.res.list.map((r,i)=>`<div class="card"><p class="big">${i===0&&r.c?"👑 ":""}${esc(r.text)}</p><div class="rank">${P(r.by)}<b>${r.c} vote${r.c>1?"s":""}</b></div></div>`).join("");
  }
  if(g.type==="qui" || g.type==="prefere"){
    if(g.type==="qui") h += prompt();
    if(g.step==="vote"){
      if(!done) h += g.type==="qui" ? `<div class="people">${Object.keys(S.players).filter(i=>S.players[i].on).map(i=>btn("vote",P(i),"",i)).join("")}</div>`
        : `<div class="duo">${btn("vote",esc(g.options[0]),"pink",0)}<p class="mut">ou</p>${btn("vote",esc(g.options[1]),"gold",1)}</div>`;
      else if(g.type==="prefere") h += card(`${esc(g.options[0])}<br><span class="mut">ou</span><br>${esc(g.options[1])}`);
      h += waiting();
    } else h += g.res.bars.map(b=>bar(g.type==="qui"?P(b[0]):esc(b[0]),b[1])).join("") + (g.res.bars.some(b=>b[1]===100)?card("Unanimité ! 🤝"):"");
  }
  if(g.type==="mentir"){
    if(g.step==="write"){
      h += mine && !done ? `<p class="mut">Écris deux vérités sur toi et un mensonge.</p><input data-k="a${S.round}" id="a" maxlength="90" placeholder="Vérité n°1"><input data-k="b${S.round}" id="b" maxlength="90" placeholder="Vérité n°2"><input data-k="c${S.round}" id="c" maxlength="90" placeholder="Le mensonge 🤥">${btn("lie","Envoyer","gold")}`
        : hero(g.who, `${N(g.who)} prépare son mensonge…`);
    } else if(g.step==="vote"){
      h += card(`Où est le mensonge de ${P(g.who)} ?`) + (!mine && !done ? g.options.map((o,i)=>btn("vote",esc(o),"",i)).join("") : g.options.map(o=>`<div class="card">${esc(o)}</div>`).join("")) + waiting();
    } else h += card(`Le mensonge de ${P(g.who)} :<br><span style="color:var(--pink)">${esc(g.options[g.res.lie])}</span>`) + g.res.bars.map((b,i)=>bar(esc(b[0]),b[1],i===g.res.lie?"r":"")).join("");
  }
  if(g.type==="defi"){
    h += hero(g.who, mine ? "C'est à toi !" : `Au tour de ${N(g.who)}`) + card(esc(g.prompt));
    if(g.step==="act") h += mine || isHost ? btn("ready","Défi terminé : on vote !","gold") + (mine?btn("pass","Je passe (gage)","ghost"):"") : `<p class="mut">Regarde bien, tu vas voter !</p>`;
    else if(g.step==="vote") h += (!mine && !done ? `<div class="row">${btn("vote","✅ Réussi","green","oui")}${btn("vote","❌ Raté","red","non")}</div>`:"") + waiting();
    else h += (g.res ? bar("✅ Réussi",g.res.p,"g") + card(g.res.ok?"Défi réussi ! +200":"Défi raté 😬") : card("Défi refusé 🙈")) + (g.gage?card("Gage : "+esc(g.gage)):"");
  }
  if(g.type==="bombe"){
    h += card(esc(g.prompt));
    if(g.step==="live") h += mine ? `<div class="card big">💣 Tu as la bombe !<br>Dis un mot à voix haute puis passe.</div>${btn("pass","Passer la bombe ➡️","red")}` : hero(g.who, `💣 ${N(g.who)} a la bombe !`);
    else h += hero(g.who, `💥 BOUM ! ${N(g.who)} perd 50 pts`) + card("Gage : "+esc(g.gage));
  }
  if(g.type==="reflexe" || g.type==="tap" || g.type==="chrono"){
    if(g.step==="play"){
      const intro = {reflexe:"Appuie dès que la zone devient VERTE. Pas avant !", tap:"Au premier tap, tu as 10 secondes.", chrono:"Lance le chrono puis arrête-le à 10,00 s. Il se cache après 3 s."}[g.type];
      h += `<p class="mut">${intro}</p>`;
      h += done ? waiting() : `<button id="tapzone" class="${g.type==="reflexe"?"red":"gold"}">${g.type==="reflexe"?"Attends…":g.type==="tap"?"TAPE !":"Démarrer"}</button>`;
    } else h += g.res.rank.map((r,i)=>`<div class="card rank"><span class="pos">${["🥇","🥈","🥉"][i]||i+1}</span>${P(r.id)}<b>${esc(r.txt)}${r.pts?` <span style="color:var(--gold)">+${r.pts}</span>`:""}</b></div>`).join("") || card("Personne n'a joué");
  }
  if(isHost){
    h += `<hr style="border-color:var(--card2);margin:18px 0">`;
    if(g.step==="results") h += btn("start",`Encore « ${G.name} »`,"gold",g.type) + btn("menu","Autre jeu");
    else h += ((g.type==="garde" && g.step!=="setup") || (PLUS[g.type] && g.step!=="prep") ? btn("force","Passer cette étape ⏭️","ghost") : g.step==="vote"||g.step==="play"||(g.step==="write"&&g.type==="duel") ? btn("force","Ne plus attendre ⏭️","ghost") : "") + btn("menu","Annuler ce jeu","ghost");
  }
  return h;
}

/* ---------- mini-jeux de vitesse ---------- */
function setupZone(){
  const z = $("tapzone"), g = S?.g;
  if(!z || !g || g.step!=="play") return;
  if(localRound !== S.round){
    clearTimeout(local.timer); clearInterval(local.iv);
    localRound = S.round; local = {};
    if(g.type==="reflexe") local.timer = setTimeout(()=>{ local.green = performance.now(); paint(); }, g.wait);
  }
  paint();
}
function paint(){
  const z = $("tapzone"), g = S?.g; if(!z || !g) return;
  if(g.type==="reflexe" && local.green){ z.className="green"; z.textContent="TAPE !"; }
  if(g.type==="tap" && local.t0) z.textContent = local.n + " taps";
  if(g.type==="chrono" && local.t0){ const s = (performance.now()-local.t0)/1000; z.textContent = (s<3 ? s.toFixed(1).replace(".",",")+" s" : "??") + " — STOP"; }
}
function finishLocal(v){ if(local.sent) return; local.sent = true; clearTimeout(local.timer); clearInterval(local.iv); act("time", v); }
document.addEventListener("pointerdown", e=>{
  if(!e.target.closest("#tapzone")) return;
  e.preventDefault();
  const g = S.g; if(local.sent) return;
  if(g.type==="reflexe") finishLocal(local.green ? Math.round(performance.now()-local.green) : -1);
  if(g.type==="tap"){
    if(!local.t0){ local.t0 = performance.now(); local.n = 0; local.timer = setTimeout(()=>finishLocal(local.n), 10000); }
    local.n++; paint();
  }
  if(g.type==="chrono"){
    if(!local.t0){ local.t0 = performance.now(); local.iv = setInterval(paint,100); paint(); }
    else if(performance.now()-local.t0 > 500) finishLocal(Math.round(performance.now()-local.t0));
  }
});
new MutationObserver(setupZone).observe($("app"), {childList:true});

/* ---------- photo ---------- */
function photoChanged(){
  store.set("profile", profile);
  if(S && S.players[pid]){
    if(isHost){ setMyPhoto(); publish(); }
    else { if(profile.photo) PHOTOS[pid] = {ph:profile.ph, data:profile.photo}; hello(); syncPhotos(); }
  }
  render(true);
}
document.addEventListener("change", e=>{
  if(e.target.id !== "photo" || !e.target.files[0]) return;
  if($("name")) profile.name = clean($("name").value,16);
  const url = URL.createObjectURL(e.target.files[0]), img = new Image();
  img.onload = ()=>{
    // recadrage carré au centre, petite taille
    const c = document.createElement("canvas"), side = Math.min(img.width, img.height);
    c.width = c.height = 160;
    c.getContext("2d").drawImage(img, (img.width-side)/2, (img.height-side)/2, side, side, 0, 0, 160, 160);
    URL.revokeObjectURL(url);
    let data = "";
    for(const q of [.75,.6,.45,.3]){ data = c.toDataURL("image/jpeg", q); if(isPhoto(data)) break; }
    if(!isPhoto(data)) return img.onerror();
    profile.photo = data; profile.ph = Date.now(); screenError = ""; photoChanged();
  };
  img.onerror = ()=>{ URL.revokeObjectURL(url); screenError = "Cette image n'a pas pu être lue, essaie-en une autre."; render(true); };
  img.src = url;
});

/* ---------- boutons ---------- */
document.addEventListener("click", e=>{
  const b = e.target.closest("[data-do]"); if(!b) return;
  const d = b.dataset.do, a = b.dataset.arg;
  if(d==="rules") return showRules(a);
  if(d==="rulesclose") return $("rules").close();
  if(d[0]==="g") return gardeClick(b);
  if(d[0]==="x") return plusClick(b);
  if(d==="emoji"){ profile.emoji = a; if($("name")) profile.name = clean($("name").value,16); render(true); }
  if(d==="nophoto"){ if($("name")) profile.name = clean($("name").value,16); delete profile.photo; photoChanged(); }
  if(d==="create") createGame();
  if(d==="join") joinGame(a);
  if(d==="joincode") joinGame($("codein").value);
  if(d==="nohash"){ history.replaceState(null,"",location.pathname); render(true); }
  if(d==="leave" && (b.dataset.sure || !S)) leave();
  else if(d==="leave"){ b.dataset.sure=1; b.textContent="Toucher encore pour quitter"; }
  if(d==="copy") navigator.clipboard.writeText(location.href).then(()=>b.textContent="Lien copié ✅").catch(()=>b.textContent=location.href);
  if(d==="start" && isHost) start(a);
  if(d==="wish" && !isHost) send("up", {t:"wish", pid, k:a, on:S.wish?.[pid]!==a});
  if(d==="level" && isHost){ S.level = ["Trash","Hard"].includes(a) ? a : ""; publish(); }
  if(d==="random" && isHost){ const ok = Object.keys(GAMES).filter(k=>online().length>=GAMES[k].min); if(ok.length) start(rand(ok)); }
  if(d==="menu" && isHost) menu();
  if(d==="force" && isHost) finish(S.g);
  if(d==="reset" && isHost){ Object.values(S.players).forEach(p=>p.score=0); publish(); }
  if(d==="vote") act("vote", ["prefere","mentir"].includes(S.g.type) ? Number(a) : a);
  if(d==="write"){ const v = clean($("w").value,140); if(v) act("write", v); }
  if(d==="idea") $("w").value = rand(C["suites"+(S.g.level||"")]);
  if(d==="lie"){ const v = ["a","b","c"].map(i=>clean($(i).value,90)); if(v.every(Boolean)) act("write", v); }
  if(d==="ready" || d==="pass") act(d);
});
function leave(){
  if(client){ client.end(true); client = null; }
  if(isHost) store.set("host", null);
  store.set("session", null);
  code = null; S = null; isHost = false; pending = null; screenError = "";
  if(H) clearTimers();
  $("net").style.display = "none";
  history.replaceState(null,"",location.pathname); render(true);
}

/* ---------- battements ---------- */
setInterval(()=>{
  if(!code || !S) { if(code && !isHost) hello(); return; }
  if(isHost){
    H.seen[pid] = Date.now();
    for(const id in S.players) S.players[id].on = Date.now() - (H.seen[id]||0) < 20000;
    publish();
  } else {
    hello();
    if(pending) send("up", pending);
  }
}, 3000);
document.addEventListener("visibilitychange", ()=>{
  if(document.visibilityState!=="visible" || !code) return;
  if(navigator.wakeLock) navigator.wakeLock.request("screen").catch(()=>{});
  if(isHost){ Object.keys(H.seen).forEach(i=>H.seen[i]=Date.now()); publish(); if(S.g) armTimers(); } else hello();
});
function countdown(){
  const d = new Date(2027,0,1) - Date.now();
  if(d <= 0){ $("count").textContent = "🎆 Bonne année 2027 ! 🎆"; return; }
  const h = Math.floor(d/36e5), m = Math.floor(d/6e4)%60, s = Math.floor(d/1e3)%60;
  $("count").textContent = `Minuit dans ${h} h ${String(m).padStart(2,"0")} min ${String(s).padStart(2,"0")} s`;
}
setInterval(countdown, 1000); countdown();

/* charger les images à l'avance pour qu'elles s'affichent d'un coup */
Object.keys(GAMES).forEach(k=>{ new Image().src = `img/${k}.webp`; });

/* reprise après un rechargement de page */
(function boot(){
  const sess = store.get("session"), hash = location.hash.slice(1).toUpperCase();
  render(true);
  if(!sess || Date.now()-sess.at > 12*36e5 || (hash && hash!==sess.code)) return;
  const saved = store.get("host");
  if(sess.isHost && saved?.S?.code===sess.code) resumeHost(sess, saved);
  else if(!sess.isHost) joinGame(sess.code);
})();
