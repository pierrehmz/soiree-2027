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
  const d = b.dataset.do;
  if(d==="xsel"){ trapSel = b.dataset.arg; render(true); }
  if(d==="x") act(b.dataset.a, b.dataset.arg);
  if(d==="xrule"){ const v = clean($("xrule").value,140); if(v) act("rule", v); }
}
