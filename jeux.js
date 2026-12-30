"use strict";
/* Quatre jeux « en vrai », guidés par le téléphone. Les textes à modifier sont en haut. */
window.PLUS_TEXTES = {
  pieges: [
    "Des verres d'eau pour tout le monde, dont un très salé.",
    "Des chips pour tout le monde, dont une cachant une goutte de sauce piquante.",
    "Des verres de jus de pomme, dont un coupé au vinaigre.",
    "Des biscuits fourrés, dont un refait à la mayonnaise.",
    "Des carrés de chocolat, dont un recouvert de poivre.",
    "Des verres de cola, dont un mélangé à de la sauce soja.",
    "Des tranches de pomme, dont une trempée dans le jus de citron et le sel.",
    "Des toasts au fromage frais, dont un à la moutarde forte.",
    "Des bonbons, dont un trempé dans le jus de cornichon.",
    "Des serviettes pliées à poser sur la nuque, dont une glacée.",
    "Des chaises pour tout le monde, dont une avec un glaçon sous le coussin.",
    "Des chaussettes à enfiler, dont une avec une cuillère de riz au fond."
  ],
  regles: [
    "Touchez votre visage avant chaque réponse.",
    "Répondez comme si vous étiez la personne assise à votre gauche.",
    "Une réponse sur deux est un mensonge : la première est vraie, la suivante fausse, etc.",
    "Glissez une couleur dans chaque réponse.",
    "Regardez toujours quelqu'un d'autre que la personne qui vous pose la question.",
    "Répondez toujours par une question.",
    "Si la question contient « tu », croisez les bras avant de répondre.",
    "Répétez le dernier mot de la question au début de votre réponse.",
    "La personne à droite de celle qu'on interroge tousse discrètement.",
    "Ne dites jamais « oui » ni « non ». Si quelqu'un se trompe, tout le monde applaudit.",
    "Glissez un nom d'animal dans chaque réponse.",
    "Comptez trois secondes en silence avant chaque réponse.",
    "Répondez à la question posée juste avant, pas à la question actuelle.",
    "Chaque réponse contient un chiffre, qui augmente de 1 à chaque fois."
  ],
  experts: [
    { metier:"l'apiculture", fiche:["En été, une ruche compte environ 50 000 abeilles.","La reine peut pondre jusqu'à 2 000 œufs par jour.","On calme les abeilles avec un enfumoir.","Le miel est sorti des cadres avec un extracteur, qui tourne comme une essoreuse.","Une abeille d'été vit environ six semaines.","Le grand ennemi des ruches est un parasite : le varroa."], questions:["Comment sors-tu le miel des cadres ?","Combien d'abeilles as-tu dans une ruche ?","Quel est ton pire ennemi au travail ?"] },
    { metier:"le contrôle aérien", fiche:["On épelle avec Alpha, Bravo, Charlie, Delta…","En route, on garde en général 5 milles nautiques entre deux avions.","L'altitude se compte en pieds, et on parle de « niveau de vol ».","« Mayday », répété trois fois, signale une détresse.","On fait des pauses obligatoires, car la concentration baisse vite.","La tour gère les pistes ; d'autres centres gèrent les avions en croisière."], questions:["Épelle ton prénom comme au travail.","Que dit un pilote en détresse ?","Quelle distance gardes-tu entre deux avions ?"] },
    { metier:"la sommellerie", fiche:["Un vin rouge corsé se sert vers 16 à 18 °C.","Le goût de bouchon vient d'une molécule appelée TCA.","Un magnum contient 1,5 litre, un jéroboam de champagne 3 litres.","La pression dans une bouteille de champagne est d'environ 6 bars.","On carafe un vin jeune pour l'aérer, un vieux vin pour enlever le dépôt.","Les « larmes » sont les traces qui coulent sur le verre."], questions:["Pourquoi carafe-t-on un vin ?","Combien contient un jéroboam ?","D'où vient le goût de bouchon ?"] },
    { metier:"la taxidermie", fiche:["On ne garde que la peau : l'intérieur est un mannequin en mousse.","Les yeux sont en verre et se commandent par espèce.","La peau est tannée pour ne pas pourrir.","Les espèces protégées sont très encadrées par la loi.","On travaille avec des photos pour retrouver une pose naturelle.","Le plus difficile, c'est l'expression du regard."], questions:["Qu'y a-t-il à l'intérieur de l'animal ?","D'où viennent les yeux ?","Quelle est la partie la plus difficile ?"] },
    { metier:"le soufflage de verre", fiche:["Le four tourne autour de 1 100 °C.","On souffle dans un long tube en métal : la canne.","Le verre est fait surtout de sable, c'est-à-dire de silice.","La pièce refroidit lentement dans une « arche », sinon elle éclate.","On fait tourner la canne sans arrêt pour que le verre ne tombe pas.","On colore le verre avec des oxydes métalliques, comme le cobalt pour le bleu."], questions:["À quelle température est ton four ?","Comment fais-tu du verre bleu ?","Pourquoi une pièce peut-elle éclater ?"] },
    { metier:"le pilotage de montgolfière", fiche:["On vole surtout après le lever du soleil ou en fin de journée, quand l'air est calme.","On ne dirige pas le ballon : on change d'altitude pour trouver un autre vent.","Le brûleur fonctionne au propane.","La nacelle est souvent en osier, car il absorbe les chocs.","Une équipe suit au sol en voiture pour récupérer le ballon.","La tradition veut qu'on trinque après l'atterrissage."], questions:["Comment fais-tu pour tourner ?","À quelle heure voles-tu ?","Comment rentres-tu après l'atterrissage ?"] },
    { metier:"le déminage", fiche:["La combinaison lourde pèse plusieurs dizaines de kilos.","On envoie un robot en premier dès que c'est possible.","On trouve encore chaque année en France des obus des deux guerres mondiales.","La première action est de faire évacuer un périmètre.","Pour un bagage oublié, on peut faire intervenir un chien.","On détruit souvent les engins sur un terrain isolé."], questions:["Que fais-tu en premier en arrivant ?","Que trouves-tu le plus souvent ?","Décris ta tenue."] },
    { metier:"la parfumerie", fiche:["On appelle « nez » la personne qui crée les parfums.","Un parfum a des notes de tête, de cœur et de fond.","On sent les essais sur des bandes de papier : les mouillettes.","Le meuble où sont rangées les matières s'appelle un orgue.","La ville de Grasse est la capitale historique du parfum.","Les notes de fond, comme le bois ou la vanille, tiennent le plus longtemps."], questions:["Comment s'appelle ton meuble de travail ?","Quelles notes tiennent le plus longtemps ?","Sur quoi sens-tu tes essais ?"] }
  ],
  secrets: ["une bêtise jamais avouée","un talent inutile","ta pire honte à l'école","un mensonge qui a trop duré","une rencontre improbable","une manie que personne ne connaît"]
};

const MIN = 60*1000;
const xbtn = (a, label, cls="", v="") => `<button class="${cls}" data-do="x" data-a="${a}" data-arg="${esc(v)}">${label}</button>`;
const mut = t => `<p class="mut">${t}</p>`;
const clockOf = g => g.until ? `<div class="clock" data-until="${g.until}" role="timer"></div>` : "";
const go = (g, step, ms=0) => { g.step = step; g.done = []; g.until = ms ? Date.now()+ms : 0; if(step!=="results") armTimers(); else clearTimers(); };
const votesOf = () => Object.entries(H.secret.votes);
const tallyBars = votes => { const t = {}; votes.forEach(([,v])=>t[v]=(t[v]||0)+1); return Object.entries(t).sort((a,b)=>b[1]-a[1]).map(([id,c])=>[id, Math.round(c*100/votes.length)]); };
const voteGrid = ids => `<div class="people">${ids.map(i=>btn("vote",P(i),"",i)).join("")}</div>`;
const progress = (g, ids, done) => mut(`${done?"✅ C'est envoyé ! ":""}Réponses : ${g.done.length}/${ids.length}`) + chips(ids, g.done);
const barsView = (bars, win) => bars.map(b=>bar(P(b[0]), b[1], b[0]===win?"g":"")).join("");
/* enregistre un vote ; renvoie vrai si tout le monde a voté */
function takeVote(g, id, v, voters, choices){
  if(!voters.includes(id) || g.done.includes(id) || !choices.includes(v)) return null;
  H.secret.votes[id] = v; g.done.push(id);
  return voters.every(x=>g.done.includes(x));
}

window.PLUS = {
/* ---- Qui est piégé ? : un maître du jeu piège quelqu'un pour de vrai ---- */
piege: {
  start(g){ g.who = pickPlayer(); g.idea = pick("pieges"); go(g,"prep"); },
  voters: g => online().filter(i=>i!==g.who),
  handle(g, id, a, v){
    const mj = id===g.who;
    if(g.step==="prep" && mj){
      if(a==="reroll") g.idea = pick("pieges");
      else if(a==="trap" && Object.hasOwn(S.players,v) && v!==g.who){ H.secret.target = v; go(g,"test"); }
      else return;
      return publish();
    }
    if(g.step==="test" && mj && a==="ok"){ go(g,"talk",2*MIN); return publish(); }
    if(g.step==="talk" && mj && a==="ok"){ go(g,"vote"); return publish(); }
    if(g.step==="vote" && a==="vote"){
      const all = takeVote(g, id, v, this.voters(g), Object.keys(S.players).filter(i=>i!==id && i!==g.who));
      if(all===null) return;
      all ? this.end(g) : publish();
    }
  },
  force(g){ if(g.step==="prep") return; if(g.step==="test") go(g,"talk",2*MIN); else if(g.step==="talk") go(g,"vote"); else return this.end(g); publish(); },
  end(g){
    const t = H.secret.target, votes = votesOf().filter(([i])=>i!==t), good = votes.filter(([,v])=>v===t);
    good.forEach(([i])=>add(i,100)); add(t,(votes.length-good.length)*50); add(g.who,50);
    g.res = {t, bars:tallyBars(votes), fooled:votes.length-good.length, n:votes.length};
    go(g,"results"); publish();
  },
  view(g, done){
    const mj = g.who===pid, others = online().filter(i=>i!==g.who);
    if(g.step==="prep"){
      if(!mj) return hero(g.who, `${N(g.who)} prépare un piège`) + mut("Ne regardez pas ! Quelqu'un va recevoir un objet piégé, et il faudra rester de marbre.");
      if(!others.includes(trapSel)) trapSel = "";
      return mut("Tu es maître du jeu. Prépare un objet par personne, dont un seul piégé.") + `<div class="card"><b>Idée de piège</b><p class="big">${esc(g.idea)}</p>${xbtn("reroll","Une autre idée","ghost")}</div>`
        + mut("Tu peux aussi inventer le tien. Vérifie les allergies, et rien de dangereux.")
        + `<h2>Qui vas-tu piéger ?</h2><div class="people">${others.map(i=>`<button class="${i===trapSel?"picked":""}" aria-pressed="${i===trapSel}" data-do="xsel" data-arg="${esc(i)}">${P(i)}</button>`).join("")}</div>`
        + `<button class="gold" data-do="x" data-a="trap" data-arg="${esc(trapSel)}" ${trapSel?"":"disabled"}>C'est fait, l'objet est piégé</button>`;
    }
    if(g.step==="test") return card("Prenez votre objet, puis testez tous en même temps : 3, 2, 1…") + mut("Si c'est toi qui es piégé, garde un air normal !") + (mj ? xbtn("ok","Tout le monde a testé","gold") : "");
    if(g.step==="talk") return clockOf(g) + card("Observez-vous et posez-vous des questions. Qui cache quelque chose ?") + (mj ? xbtn("ok","Passer au vote","gold") : mut(`${N(g.who)} lancera le vote.`));
    if(g.step==="vote") return card("Qui a reçu l'objet piégé ?") + (!mj && !done ? voteGrid(others.filter(i=>i!==pid)) + mut("Si c'est toi, vote pour quelqu'un d'autre pour brouiller les pistes.") : "") + progress(g, others, done);
    return hero(g.res.t, `L'objet piégé était chez ${N(g.res.t)}`) + barsView(g.res.bars, g.res.t) + card(!g.res.n ? "Personne n'a voté" : g.res.fooled===g.res.n ? "Bluff parfait, personne n'a rien vu !" : g.res.fooled===0 ? "Démasqué par tout le monde !" : `${g.res.fooled} sur ${g.res.n} se sont fait avoir`);
  }
},
/* ---- Le faux expert : trois experts, un seul n'y connaît rien ---- */
imposteur: {
  start(g){ g.trio = [pickPlayer(),pickPlayer(),pickPlayer()]; 
    g.trio = [...new Set(g.trio)]; shuffle(online()).forEach(i=>{ if(g.trio.length<3 && !g.trio.includes(i)) g.trio.push(i); });
    g.imp = rand(g.trio); g.job = pick("experts"); g.trio = shuffle(g.trio); go(g,"read",90*1000); },
  voters: g => online().filter(i=>!g.trio.includes(i)),
  handle(g, id, a, v){
    if(g.step==="read" && a==="ok" && g.trio.includes(id) && !g.done.includes(id)){ g.done.push(id); if(g.done.length===3) go(g,"talk",5*MIN); return publish(); }
    if(g.step==="talk" && a==="ok" && !g.trio.includes(id)){ go(g,"vote"); return publish(); }
    if(g.step==="vote" && a==="vote"){ const all = takeVote(g,id,v,this.voters(g),g.trio); if(all===null) return; all ? this.end(g) : publish(); }
  },
  force(g){ if(g.step==="read") go(g,"talk",5*MIN); else if(g.step==="talk") go(g,"vote"); else return this.end(g); publish(); },
  end(g){
    const votes = votesOf(), good = votes.filter(([,v])=>v===g.imp), found = votes.length>0 && good.length*2>votes.length;
    good.forEach(([i])=>add(i,100)); add(g.imp,(votes.length-good.length)*75); if(found) g.trio.filter(i=>i!==g.imp).forEach(i=>add(i,75));
    g.res = {bars:tallyBars(votes), found, n:votes.length}; go(g,"results"); publish();
  },
  view(g, done){
    const on = g.trio.includes(pid), imp = g.imp===pid, trio = `<div class="trio">${g.trio.map(i=>`<div>${P(i)}</div>`).join("")}</div>`;
    const fiche = `<div class="card alibi"><b>Ta fiche</b>${g.job.fiche.map(l=>`<p>${esc(l)}</p>`).join("")}</div>`;
    if(g.step==="read"){
      if(!on) return clockOf(g) + trio + card(`Ces trois personnes disent travailler dans ${esc(g.job.metier)}.`) + mut("Une seule ment. Préparez vos questions, vous allez les interroger.");
      return clockOf(g) + (imp ? card(`Tu es l'imposteur !<br>Fais croire que tu travailles dans ${esc(g.job.metier)}.`) + mut("Les deux autres ont une fiche d'infos, pas toi. Improvise, écoute-les et reste vague.")
        : card(`Tu travailles dans ${esc(g.job.metier)}.`) + fiche + mut("Retiens ta fiche. Aide le public à trouver l'imposteur, sans réciter.")) + (done ? mut(`✅ Prêt (${g.done.length}/3)`) : xbtn("ok","C'est bon pour moi","gold"));
    }
    if(g.step==="talk") return clockOf(g) + trio + (on ? card(imp ? "Reste crédible jusqu'au bout !" : "Réponds comme quelqu'un du métier.") + mut(`Ton métier : ${esc(g.job.metier)}`)
      : card(`Interrogez-les sur ${esc(g.job.metier)}.`) + `<div class="card"><b>Idées de questions</b>${g.job.questions.map(q=>`<p>${esc(q)}</p>`).join("")}</div>` + xbtn("ok","On est prêts à voter","gold"));
    if(g.step==="vote") return card("Qui est l'imposteur ?") + (!on && !done ? voteGrid(g.trio) : "") + progress(g, online().filter(i=>!g.trio.includes(i)), done);
    return hero(g.imp, `L'imposteur était ${N(g.imp)}`) + barsView(g.res.bars, g.imp) + card(g.res.found ? "Démasqué !" : "L'imposteur s'en sort !") + `<div class="card alibi"><b>La fiche des vrais experts</b>${g.job.fiche.map(l=>`<p>${esc(l)}</p>`).join("")}</div>`;
  }
},
/* ---- La règle secrète : une personne sort, trois essais pour trouver ---- */
regle: {
  start(g){ g.who = pickPlayer(); g.rule = pick("regles"); g.left = 3; go(g,"out"); },
  handle(g, id, a, v){
    const seeker = id===g.who;
    if(g.step==="out" && !seeker){
      if(a==="reroll") g.rule = pick("regles");
      else if(a==="rule"){ const s = clean(v,140); if(!s) return; g.rule = s; }
      else if(a==="ok") go(g,"find:3",6*MIN);
      else return;
      return publish();
    }
    if(!g.step.startsWith("find")) return;
    if(a==="found" && !seeker) return this.end(g, true);
    if(a==="miss" && !seeker){ g.left--; if(!g.left) return this.end(g,false); const u = g.until; g.step = "find:"+g.left; g.done = []; g.until = u; return publish(); }
    if(a==="quit" && seeker) return this.end(g,false);
  },
  force(g){ if(g.step==="out"){ go(g,"find:3",6*MIN); return publish(); } this.end(g,false); },
  end(g, ok){
    g.res = {ok, pts:ok ? g.left*100 : 0}; add(g.who, g.res.pts);
    if(!ok) online().filter(i=>i!==g.who).forEach(i=>add(i,50));
    go(g,"results"); publish();
  },
  view(g, done){
    const me = g.who===pid, tries = `<div class="dots" role="img" aria-label="${g.left} essais restants">${[1,2,3].map(i=>`<i class="${i<=g.left?"ok":"ko"}"></i>`).join("")}</div>`;
    if(g.step==="out") return me ? hero(pid,"Sors de la pièce !") + mut("Les autres choisissent une règle secrète. Reviens quand on t'appelle.")
      : hero(g.who, `${N(g.who)} sort de la pièce`) + `<div class="card"><b>La règle secrète</b><p class="big">${esc(g.rule)}</p>${xbtn("reroll","Une autre règle","ghost")}</div>
        <input id="xrule" data-k="r${S.round}" maxlength="140" placeholder="Ou écrivez la vôtre…" aria-label="Votre propre règle" autocomplete="off"><button data-do="xrule">Utiliser notre règle</button>` + xbtn("ok",`C'est bon, on rappelle ${N(g.who)}`,"gold");
    if(g.step.startsWith("find")) return clockOf(g) + (me ? card("Pose des questions à tout le monde et trouve la règle.") + tries + mut(`Quand tu penses savoir, dis-le à voix haute. Il te reste ${g.left} essai${g.left>1?"s":""}.`) + xbtn("quit","J'abandonne","ghost")
      : `<div class="card"><b>La règle secrète</b><p class="big">${esc(g.rule)}</p></div>` + tries + mut(`${N(g.who)} propose une règle ?`) + (done ? mut("…") : `<div class="row">${xbtn("found","Trouvé !","green")}${xbtn("miss","Raté","red")}</div>`));
    return hero(g.who, g.res.ok ? `${N(g.who)} a trouvé !` : `${N(g.who)} n'a pas trouvé`) + `<div class="card"><b>La règle était</b><p class="big">${esc(g.rule)}</p></div>` + mut(g.res.ok ? `+${g.res.pts} pts` : "+50 pts pour tous les autres");
  }
},
/* ---- À qui ce secret ? ---- */
secret: {
  start(g){ g.idea = shuffle(PLUS_TEXTES.secrets).slice(0,3); go(g,"collect"); },
  handle(g, id, a, v){
    if(g.step==="collect" && a==="write"){
      const s = clean(v,160); if(!s || g.done.includes(id)) return;
      H.secret.answers[id] = s; g.done.push(id);
      return online().every(i=>g.done.includes(i)) ? this.open(g) : publish();
    }
    if(g.step.startsWith("guess") && a==="vote"){
      const all = takeVote(g,id,v,online(),H.secret.authors.filter(i=>i!==id)); if(all===null) return;
      all ? this.reveal(g) : publish();
    }
    if(g.step.startsWith("reveal") && a==="next" && id===S.host) this.next(g);
  },
  open(g){
    const list = shuffle(Object.entries(H.secret.answers)); if(list.length<3) return;
    H.secret.list = list; H.secret.authors = list.map(x=>x[0]); g.authors = shuffle(H.secret.authors); g.n = list.length; g.i = -1; g.log = []; this.next(g);
  },
  next(g){
    g.i++; if(g.i>=g.n){ go(g,"results"); return publish(); }
    H.secret.votes = {}; g.text = H.secret.list[g.i][1]; g.res = null; go(g,"guess:"+g.i); publish();
  },
  reveal(g){
    const by = H.secret.list[g.i][0], votes = votesOf().filter(([i])=>i!==by), good = votes.filter(([,v])=>v===by).length;
    votes.filter(([,v])=>v===by).forEach(([i])=>add(i,100)); add(by,(votes.length-good)*50);
    g.res = {by, bars:tallyBars(votes), good, n:votes.length}; g.log.push({by, text:g.text, good, n:votes.length});
    go(g,"reveal:"+g.i); publish();
  },
  force(g){ if(g.step==="collect") return this.open(g); g.step.startsWith("guess") ? this.reveal(g) : this.next(g); },
  view(g, done){
    if(g.step==="collect") return card("Écris un secret sur toi") + mut(`Par exemple : ${g.idea.map(esc).join(", ")}. Il sera révélé à tout le groupe !`)
      + (done ? "" : `<textarea id="w" data-k="s${S.round}" maxlength="160" rows="3" placeholder="Un jour, j'ai…" aria-label="Ton secret"></textarea>${btn("write","Envoyer mon secret","gold")}`) + progress(g, online(), done) + (isHost ? mut("Il faut au moins 3 secrets.") : "");
    if(g.step==="results") return `<h2>Tous les secrets</h2>` + g.log.map(l=>`<div class="card"><p class="big">${esc(l.text)}</p><div class="rank">${P(l.by)}<b>${l.good}/${l.n} trouvé</b></div></div>`).join("");
    const head = mut(`Secret ${g.i+1} sur ${g.n}`) + card(esc(g.text));
    if(g.step.startsWith("guess")) return head + mut("À qui est ce secret ?") + (done ? "" : voteGrid(g.authors.filter(i=>i!==pid)) + mut("Si c'est le tien, vote pour quelqu'un d'autre sans te trahir.")) + progress(g, online(), done);
    return head + hero(g.res.by, `C'était ${N(g.res.by)} !`) + barsView(g.res.bars, g.res.by) + mut(`${g.res.good} bonne${g.res.good>1?"s":""} réponse${g.res.good>1?"s":""} sur ${g.res.n}`)
      + (isHost ? xbtn("next", g.i+1<g.n ? "Secret suivant" : "Voir tous les secrets","gold") : "");
  }
}
};
let trapSel = "";
function plusClick(b){
  const d = b.dataset.do, val = id => clean($(id).value,40);
  if(d==="xword"){ wordShown = wordShown===S.round ? -1 : S.round; render(true); }
  if(d==="xguess" && val("xguess")) act("guess", val("xguess"));
  if(d==="xword2" && val("xw")) act("word", val("xw"));
  if(d==="xtab"){ tab = b.dataset.arg; if(tab==="action" && isHost) loadWords(); render(true); }
  if(d==="xsel"){ trapSel = b.dataset.arg; render(true); }
  if(d==="x") act(b.dataset.a, b.dataset.arg);
  if(d==="xrule"){ const v = clean($("xrule").value,140); if(v) act("rule", v); }
}

/* ================= L'intrus et La bombe des mots ================= */
/* paires : le mot du groupe et celui de l'intrus (tirés dans un sens ou dans l'autre) */
PLUS_TEXTES.paires = [
  ["Raclette","Fondue"],["Plage","Piscine"],["Père Noël","Lutin"],["Champagne","Cidre"],["Chat","Lapin"],["Guitare","Violon"],
  ["Croissant","Pain au chocolat"],["Boîte de nuit","Karaoké"],["Mariage","Anniversaire"],["Dentiste","Coiffeur"],["Train","Métro"],["Pizza","Quiche"],
  ["Camping","Hôtel"],["Vampire","Zombie"],["Ski","Luge"],["Moustique","Guêpe"],["Netflix","Cinéma"],["Pirate","Viking"],
  ["Barbe","Moustache"],["Ketchup","Mayonnaise"],["Belle-mère","Grand-mère"],["Tatouage","Piercing"],["Sieste","Grasse matinée"],["Feu d'artifice","Orage"],
  ["Tinder","Instagram"],["Montagnes russes","Grande roue"],["Couette","Manteau"],["Gueule de bois","Grippe"],["Trottinette","Vélo"],["Astronaute","Pilote"],
  ["Chaussettes","Gants"],["Jacuzzi","Sauna"],["Selfie","Photo de classe"],["Crêpe","Gaufre"],["Lune","Soleil"],["Ex","Voisin"]
];
const plain = s => String(s).toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
const letters = s => plain(s).replace(/[^a-z0-9]/g,"");
let wordShown = -1, dico = null, dicoAsked = false;
/* dictionnaire : seul le téléphone de l'hôte le charge ; sans lui, tous les mots passent */
function loadWords(){
  if(dicoAsked) return; dicoAsked = true;
  fetch("mots.txt").then(r=>r.ok ? r.text() : Promise.reject()).then(t=>{ dico = t; }).catch(()=>{ dicoAsked = false; });
}
/* dernière lettre utilisable : presque aucun mot ne commence par K, W, X, Y ou Z */
const nextLetter = w => [...w].reverse().find(c=>!"kwxyz".includes(c)) || "a";

Object.assign(PLUS, {
/* ---- L'intrus : un mot commun, un mot proche, et parfois un fantôme sans mot ---- */
intrus: {
  start(g){
    const ids = shuffle(online()), n = ids.length, bad = n>=10?3:n>=7?2:1, ghost = n>=5?1:0;
    const [a,b] = shuffle(pick("paires"));
    g.role = {}; g.words = {}; g.pair = {civil:a, intrus:b}; g.all = shuffle(ids); g.alive = [...g.all]; g.turn = 1; g.nb = {bad, ghost};
    ids.forEach((id,i)=>{ const r = i<bad ? "intrus" : i<bad+ghost ? "fantome" : "civil"; g.role[id] = r; g.words[id] = r==="intrus" ? b : r==="civil" ? a : ""; });
    go(g,"word");
  },
  clue(g){ // la personne qui commence n'est jamais le fantôme
    g.order = shuffle(g.alive); const k = g.order.findIndex(i=>g.role[i]!=="fantome"); g.order = [...g.order.slice(k), ...g.order.slice(0,k)];
    H.secret.votes = {}; g.res = null; go(g,"clue:"+g.turn);
  },
  voters: g => g.alive.filter(i=>S.players[i]?.on),
  handle(g, id, a, v){
    const k = g.step.split(":")[0];
    if(k==="word" && a==="ok" && g.alive.includes(id) && !g.done.includes(id)){ g.done.push(id); if(this.voters(g).every(i=>g.done.includes(i))) this.clue(g); return publish(); }
    if(k==="clue" && a==="ok" && id===S.host){ go(g,"vote:"+g.turn); return publish(); }
    if(k==="vote" && a==="vote"){ const all = takeVote(g,id,v,this.voters(g),g.alive.filter(i=>i!==id)); if(all===null) return; return all ? this.count(g) : publish(); }
    if(k==="guess" && a==="guess" && id===g.out){ const s = clean(v,40); if(!letters(s)) return; g.guess = s; return this.after(g, letters(s)===letters(g.pair.civil)); }
    if(k==="out" && a==="next" && id===S.host) this.next(g);
  },
  count(g){
    const bars = tallyBars(votesOf()); g.res = {bars}; g.guess = null;
    g.out = bars.length && !(bars[1] && bars[1][1]===bars[0][1]) ? bars[0][0] : null;
    if(g.out) g.alive = g.alive.filter(i=>i!==g.out);
    if(g.out && g.role[g.out]==="fantome"){ go(g,"guess:"+g.turn); return publish(); }
    this.after(g,false);
  },
  after(g, ghostWins){
    const left = r => g.alive.filter(i=>g.role[i]===r).length;
    g.win = ghostWins ? "fantome" : left("intrus")+left("fantome")===0 ? "civil" : left("civil")<=1 ? "intrus" : null;
    if(g.win==="fantome") add(g.out,250);
    if(g.win==="civil") g.all.filter(i=>g.role[i]==="civil").forEach(i=>add(i,100));
    if(g.win==="intrus") g.all.filter(i=>g.role[i]!=="civil").forEach(i=>add(i,200));
    go(g,"out:"+g.turn); publish();
  },
  next(g){ if(g.win) go(g,"results"); else { g.turn++; this.clue(g); } publish(); },
  force(g){
    const k = g.step.split(":")[0];
    if(k==="word") this.clue(g); else if(k==="clue") go(g,"vote:"+g.turn); else if(k==="vote") return this.count(g);
    else if(k==="guess") return this.after(g,false); else return this.next(g);
    publish();
  },
  view(g, done){
    const k = g.step.split(":")[0], inGame = g.all.includes(pid), alive = g.alive.includes(pid), R = {civil:"du groupe", intrus:"l'intrus", fantome:"le fantôme"};
    const mine = !inGame ? mut("Tu rejoindras la prochaine partie.") : wordShown===S.round
      ? `<button class="secretword" data-do="xword">${g.words[pid] ? `<small>Ton mot</small>${esc(g.words[pid])}` : "<small>Tu es le fantôme</small>Tu n'as pas de mot"}<small>Toucher pour cacher</small></button>`
      : `<button class="secretword hid" data-do="xword">Toucher pour voir ton mot<small>Cache ton écran !</small></button>`;
    const nb = `${g.nb.bad} intrus${g.nb.ghost?" et 1 fantôme sans mot":""}`;
    if(k==="word") return card(`Il y a ${nb} parmi vous.`) + mine + mut("L'intrus a un mot proche des autres, et il ne le sait pas. C'est peut-être toi !") + (alive ? (done ? "" : xbtn("ok","J'ai vu mon mot","gold")) : "") + progress(g, g.alive, done);
    if(k==="clue") return `<h2>Tour ${g.turn} : un indice chacun</h2>` + mut("Dans cet ordre, dites chacun UN mot en rapport avec le vôtre, sans le révéler.") + `<div class="card">${g.order.map((i,n)=>`<div class="rank"><span class="pos">${n+1}</span>${P(i)}</div>`).join("")}</div>` + mine
      + (isHost ? xbtn("ok","Tout le monde a parlé, on vote","gold") : mut(`${N(S.host)} lancera le vote.`));
    if(k==="vote") return card("Qui éliminez-vous ?") + (alive && !done ? voteGrid(g.alive.filter(i=>i!==pid)) : "") + (inGame && !alive ? mut("Tu es éliminé, tu ne votes plus.") : "") + progress(g, this.voters(g), done) + (alive ? mine : "");
    if(k==="guess") return hero(g.out, `${N(g.out)} était le fantôme !`) + (g.out===pid ? card("Dernière chance : quel était le mot du groupe ?") + `<input id="xguess" data-k="f${S.round}" maxlength="40" placeholder="Le mot du groupe…" aria-label="Le mot du groupe" autocomplete="off">` + `<button class="gold" data-do="xguess">Proposer ce mot</button>` : mut("S'il devine le mot du groupe, il gagne. Ne dites rien !"));
    if(k==="out"){
      const fin = g.win ? card({civil:"Le groupe a gagné !", intrus:"L'intrus a gagné !", fantome:`${N(g.out)} a trouvé le mot et gagne !`}[g.win]) : mut("La partie continue.");
      return (g.out ? hero(g.out, `${N(g.out)} était ${R[g.role[g.out]]}`) : card("Égalité, personne n'est éliminé")) + (g.guess && g.win!=="fantome" ? mut(`Sa proposition : « ${esc(g.guess)} », c'est raté.`) : "") + barsView(g.res.bars, g.out) + fin
        + (isHost ? xbtn("next", g.win ? "Voir les mots" : "Tour suivant","gold") : "");
    }
    return card(`Le mot du groupe : ${esc(g.pair.civil)}<br><span style="color:var(--pink)">Celui de l'intrus : ${esc(g.pair.intrus)}</span>`)
      + `<div class="card">${g.all.map(i=>`<div class="rank">${P(i)}<b>${{civil:"Groupe",intrus:"Intrus",fantome:"Fantôme"}[g.role[i]]}</b></div>`).join("")}</div>`;
  }
},
/* ---- La bombe des mots : chaque mot commence par la dernière lettre du précédent ---- */
motbombe: {
  start(g){
    loadWords(); g.order = shuffle(online()); g.who = g.order[0]; g.letter = rand([..."abcdefilmoprst"]); g.words = []; g.n = 0; g.err = "";
    H.secret.boomAt = Date.now() + 35000 + Math.random()*45000; go(g,"live:0");
  },
  arm(g){ loadWords(); if(g.step.startsWith("live")) later(H.secret.boomAt - Date.now(), ()=>this.boom(S.g)); },
  pass(g){
    const i = g.order.indexOf(g.who), ring = [...g.order.slice(i+1), ...g.order.slice(0,i)];
    g.who = ring.find(x=>S.players[x]?.on) || g.who; g.n++; g.err = ""; go(g,"live:"+g.n); publish();
  },
  handle(g, id, a, v){
    if(!g.step.startsWith("live") || id!==g.who || a!=="word") return;
    const raw = clean(v,30), w = plain(raw), no = t => { g.err = t; publish(); };
    if(!/^[a-z]+$/.test(w)) return no("Un seul mot, sans espace ni tiret.");
    if(w[0]!==g.letter) return no(`Il faut un mot en ${g.letter.toUpperCase()}.`);
    if(w.length<3) return no("Au moins 3 lettres.");
    if(g.words.some(x=>plain(x.w)===w)) return no(`« ${raw} » a déjà été dit.`);
    if(dico && !dico.includes("\n"+w+"\n")) return no(`« ${raw} » n'est pas dans le dictionnaire.`);
    g.words.push({w:raw.toLowerCase(), by:id}); add(id,10); g.letter = nextLetter(w); this.pass(g);
  },
  force(g){ if(g.step.startsWith("live")) this.pass(g); },
  boom(g){
    if(!g.step.startsWith("live")) return;
    add(g.who,-50); g.order.filter(i=>i!==g.who).forEach(i=>add(i,25)); g.gage = pick("gages"); go(g,"results"); publish();
  },
  view(g){
    const last = g.words.at(-1), big = `<div class="letter">${g.letter.toUpperCase()}</div>`;
    if(g.step==="results") return hero(g.who, `BOUM ! ${N(g.who)} perd 50 pts`) + mut(`Il fallait un mot en ${g.letter.toUpperCase()}.`) + card("Gage : "+esc(g.gage))
      + (g.words.length ? `<div class="card"><b>${g.words.length} mot${g.words.length>1?"s":""} trouvé${g.words.length>1?"s":""}</b><p>${g.words.map(x=>esc(x.w)).join(" → ")}</p></div>` : "");
    const prev = last ? mut(`${N(last.by)} a écrit « ${esc(last.w)} »`) : mut("Premier mot de la partie");
    if(g.who!==pid) return hero(g.who, `${N(g.who)} a la bombe !`) + prev + big + mut("Il faut un mot qui commence par cette lettre.");
    return `<h2>À toi, vite !</h2>` + prev + big + (g.err ? `<p class="err" role="alert">${esc(g.err)}</p>` : "")
      + `<input id="xw" data-k="m${S.round}-${g.n}" maxlength="30" placeholder="Un mot en ${g.letter.toUpperCase()}…" aria-label="Ton mot" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send"><button class="red" data-do="xword2">Envoyer et passer la bombe</button>`;
  }
}
});
/* la touche Entrée du clavier envoie le mot */
document.addEventListener("keydown", e=>{ if(e.key==="Enter" && e.target.id==="xw"){ e.preventDefault(); document.querySelector("[data-do=xword2]")?.click(); } });

/* ================= rangement du menu ================= */
const ONGLETS = {
  bluff:  ["Bluff",  ["garde","intrus","piege","imposteur","regle","secret","mentir"]],
  votes:  ["Votes",  ["mais","prefere","qui","duel"]],
  action: ["Action", ["motbombe","bombe","defi","reflexe","tap","chrono"]]
};
let tab = "bluff";
const tabsView = () => `<div class="tabs" role="tablist">${Object.entries(ONGLETS).map(([k,[name,list]])=>`<button role="tab" aria-selected="${k===tab}" data-do="xtab" data-arg="${k}">${name} <small>${list.length}</small></button>`).join("")}</div>`;
