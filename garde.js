"use strict";
/* GARDE À VUE : deux duos apprennent un alibi à trous, puis sont interrogés séparément.
   Les deux enquêteurs voient la même question au même moment.
   Étapes : setup → brief → sep:t → (ask → judge → led):t:n → … → results   (t = duo, n = question) */
window.AFFAIRES = [
  { titre:"Le casse du rayon fromage", accusation:"Cette nuit, 43 kilos de comté ont disparu d'un supermarché. La caméra a filmé deux silhouettes et un caddie qui grince.",
    alibi:["À 20 h, vous étiez au bowling « Le Strike d'Or », sur la piste 7.","Vous y êtes allés dans une Twingo verte, prêtée par tante Josiane.","Vous avez perdu contre un groupe de retraités qui s'appelle « Les Quilles Molles ».","Sur place, vous avez mangé ______ et l'un de vous s'est taché.","À 22 h 30, la machine à boules est tombée en panne. C'est ______ qui l'a réparée.","Vous êtes rentrés à minuit en écoutant ______ dans la voiture."],
    faits:[["Où étiez-vous hier soir, à 20 heures ?","Au bowling « Le Strike d'Or »"],["Sur quelle piste avez-vous joué ?","La piste 7"],["De quelle couleur était la voiture que vous avez prise ?","Verte"],["À qui avez-vous emprunté la voiture ?","Tante Josiane"],["Contre quelle équipe avez-vous perdu ?","Les Quilles Molles"],["À quelle heure avez-vous vu la machine à boules tomber en panne ?","22 h 30"]],
    trous:["Qu'avez-vous mangé sur place ?","Qui avez-vous vu réparer la machine à boules ?","Qu'écoutiez-vous dans la voiture en rentrant ?"],
    pieges:["Lequel de vous deux conduisait ?","Lequel de vous deux a eu le meilleur score ?","De quelle couleur étaient les chaussures qu'on vous a prêtées ?"] },
  { titre:"L'enlèvement du nain de jardin", accusation:"Gérard, le nain de jardin du maire, a été enlevé. Une demande de rançon de 12 € a été retrouvée dans sa boîte aux lettres.",
    alibi:["Dimanche après-midi, vous étiez à un cours de poterie à Limoges.","La prof s'appelle Solange et elle a un perroquet nommé Ministre.","Vous avez fabriqué ensemble un vase raté en forme de ______.","À 16 h, il y a eu une coupure de courant de 20 minutes.","Pendant la coupure, vous avez tous ______ pour passer le temps.","Le cours coûtait 35 €, et vous avez payé avec ______."],
    faits:[["Que faisiez-vous dimanche après-midi ?","Un cours de poterie"],["Dans quelle ville étiez-vous dimanche ?","Limoges"],["Comment s'appelait votre prof ?","Solange"],["Comment s'appelait le perroquet que vous avez vu ?","Ministre"],["À quelle heure avez-vous eu une coupure de courant ?","16 h"],["Combien avez-vous payé le cours ?","35 €"]],
    trous:["Quelle forme avait le vase que vous avez fabriqué ?","Que faisiez-vous pendant la coupure de courant ?","Avec quoi avez-vous payé ?"],
    pieges:["Où avez-vous mis votre vase en rentrant ?","Combien étiez-vous à ce cours ?","Que vous a dit le perroquet ?"] },
  { titre:"Le sabotage du mariage", accusation:"Au mariage de Kévin et Priscilla, la pièce montée a été remplacée par 200 nuggets. Les mariés demandent justice.",
    alibi:["Ce samedi-là, vous étiez en randonnée au lac des Trois Marmottes.","Vous êtes partis à 7 h 15 du matin avec un guide nommé Bertrand.","L'un de vous s'est tordu la cheville : c'était ______.","À midi, vous avez croisé ______ sur le sentier.","Un orage a éclaté à 14 h et vous vous êtes abrités dans une cabane de berger.","Dans la cabane, vous avez trouvé ______ et 6 boîtes de sardines."],
    faits:[["Où étiez-vous samedi, le jour du mariage ?","Au lac des Trois Marmottes"],["À quelle heure êtes-vous partis le matin ?","7 h 15"],["Comment s'appelait le guide qui vous accompagnait ?","Bertrand"],["À quelle heure avez-vous été surpris par l'orage ?","14 h"],["Où vous êtes-vous abrités pendant l'orage ?","Dans une cabane de berger"],["Combien de boîtes de sardines avez-vous trouvées ?","6"]],
    trous:["Lequel de vous deux s'est tordu la cheville ?","Qui ou quoi avez-vous croisé sur le sentier à midi ?","Qu'avez-vous trouvé à côté des boîtes de sardines ?"],
    pieges:["Pourquoi n'êtes-vous pas allés au mariage ?","De quelle couleur était le sac à dos de votre guide ?","Combien de temps êtes-vous restés à l'abri ?"] },
  { titre:"Le braquage du manège", accusation:"Le pompon du manège de la place a été volé en plein tour. Onze enfants sont sous le choc.",
    alibi:["À 15 h, vous étiez chez le coiffeur « Tif'Tastique », rue des Lilas.","Le coiffeur s'appelle Marcello et il pleurait à cause de ______.","L'un de vous a demandé une coupe inspirée de ______.","Vous avez attendu 45 minutes en lisant un magazine de pêche.","Une cliente est partie sans payer : elle portait un manteau rouge.","Pour se faire pardonner l'attente, Marcello vous a offert ______."],
    faits:[["Où étiez-vous à 15 heures ?","Chez le coiffeur « Tif'Tastique »"],["Dans quelle rue étiez-vous ?","Rue des Lilas"],["Comment s'appelait votre coiffeur ?","Marcello"],["Combien de temps avez-vous attendu votre tour ?","45 minutes"],["Que lisiez-vous pour patienter ?","Un magazine de pêche"],["Que portait la cliente que vous avez vue partir sans payer ?","Un manteau rouge"]],
    trous:["Pourquoi votre coiffeur pleurait-il ?","De quoi s'inspirait la coupe que l'un de vous a demandée ?","Que vous a-t-on offert pour s'excuser de l'attente ?"],
    pieges:["Lequel de vous deux est passé en premier ?","Quelle musique entendiez-vous dans le salon ?","Combien avez-vous payé en tout ?"] },
  { titre:"Le piratage du karaoké", accusation:"Au karaoké municipal, toutes les chansons ont été remplacées par le générique de la météo pendant trois heures.",
    alibi:["Vendredi soir, vous dîniez au restaurant « La Moule Joyeuse », à la table 12.","Le serveur, Jean-Eudes, a renversé une carafe sur ______.","Vous avez tous les deux commandé le menu à 24 €.","À la table d'à côté, un couple se disputait à propos de ______.","À 21 h 40, le chef est sorti de cuisine déguisé en homard.","En dessert, vous avez partagé ______."],
    faits:[["Où dîniez-vous vendredi soir ?","Au restaurant « La Moule Joyeuse »"],["À quelle table étiez-vous assis ?","La table 12"],["Comment s'appelait votre serveur ?","Jean-Eudes"],["Combien coûtait le menu que vous avez commandé ?","24 €"],["En quoi était déguisé le chef que vous avez vu sortir de cuisine ?","En homard"],["À quelle heure avez-vous vu le chef sortir de cuisine ?","21 h 40"]],
    trous:["Sur qui ou sur quoi avez-vous vu la carafe se renverser ?","Pourquoi vos voisins de table se disputaient-ils ?","Quel dessert avez-vous partagé ?"],
    pieges:["Lequel de vous deux a payé l'addition ?","Qu'avez-vous bu pendant le repas ?","Combien avez-vous laissé de pourboire ?"] },
  { titre:"La fugue de l'autruche", accusation:"Quelqu'un a ouvert l'enclos du zoo. Une autruche a été vue sur le périphérique, à 60 km/h.",
    alibi:["Mardi matin, vous aidiez un ami nommé Fabrice à déménager.","Son appartement est au 5e étage, sans ascenseur.","Le meuble le plus lourd était ______.","À 11 h, vous avez cassé ______ et vous ne lui avez jamais dit.","Le camion de location était jaune, avec un pneu crevé.","Pour vous remercier, Fabrice vous a donné 2 pizzas et ______."],
    faits:[["Que faisiez-vous mardi matin ?","Un déménagement"],["Comment s'appelle l'ami que vous aidiez ?","Fabrice"],["À quel étage deviez-vous monter ?","Au 5e étage"],["Avez-vous pris l'ascenseur ?","Non, il n'y en avait pas"],["De quelle couleur était le camion que vous aviez loué ?","Jaune"],["Quel problème avez-vous eu avec le camion ?","Un pneu crevé"],["Combien de pizzas vous a-t-on données ?","2"]],
    trous:["Quel était le meuble le plus lourd que vous avez porté ?","Qu'avez-vous cassé sans jamais le dire ?","Que vous a-t-on donné en plus des pizzas ?"],
    pieges:["Dans quelle ville avez-vous déposé les meubles ?","À quelle heure avez-vous fini ?","Depuis combien d'années connaissez-vous cet ami ?"] },
  { titre:"Le trafic de chaussettes", accusation:"300 chaussettes gauches ont été volées dans une laverie. Les droites sont en cellule psychologique.",
    alibi:["Mercredi soir, vous étiez au cinéma « Le Rex Étoilé » pour la séance de 19 h 50.","Le film s'appelait « Le Retour du Plombier 3 ».","Vous étiez assis au rang F, derrière une personne qui portait ______.","Au milieu du film, l'un de vous s'est mis à ______.","Le projecteur a grillé 10 minutes avant la fin.","Vous n'avez donc jamais su si ______ mourait à la fin."],
    faits:[["Où étiez-vous mercredi soir ?","Au cinéma « Le Rex Étoilé »"],["À quelle heure commençait votre séance ?","19 h 50"],["Quel film êtes-vous allés voir ?","Le Retour du Plombier 3"],["À quel rang étiez-vous assis ?","Le rang F"],["Pourquoi n'avez-vous pas vu la fin du film ?","Le projecteur a grillé"],["Combien de minutes du film avez-vous ratées ?","10 minutes"]],
    trous:["Que portait la personne assise devant vous ?","Qu'est-ce que l'un de vous s'est mis à faire au milieu du film ?","Quel personnage du film vous inquiète encore, faute d'avoir vu la fin ?"],
    pieges:["Avez-vous pris du pop-corn sucré ou salé ?","Combien vous a-t-on remboursé ?","Lequel de vous deux a choisi le film ?"] },
  { titre:"Le feu d'artifice prématuré", accusation:"Le feu d'artifice du Nouvel An est parti à 17 h 12, en pleine sieste de la maison de retraite.",
    alibi:["À 17 h, vous étiez dans un train entre Lyon et Dijon, voiture 14.","Le train est resté bloqué 50 minutes à cause de ______ sur la voie.","Votre voisine de siège, Monique, tricotait une écharpe orange.","Pour passer le temps, vous avez joué à ______ avec elle.","Le contrôleur portait un bonnet de Père Noël.","En descendant, vous avez oublié ______ dans le train."],
    faits:[["Où étiez-vous à 17 heures ?","Dans un train"],["Quel trajet faisiez-vous ?","Lyon – Dijon"],["Dans quelle voiture étiez-vous assis ?","La voiture 14"],["Combien de temps êtes-vous restés bloqués ?","50 minutes"],["Comment s'appelait votre voisine de siège ?","Monique"],["De quelle couleur était l'écharpe que tricotait votre voisine ?","Orange"],["Que portait sur la tête le contrôleur que vous avez croisé ?","Un bonnet de Père Noël"]],
    trous:["Qu'est-ce qui bloquait votre train ?","À quoi avez-vous joué avec votre voisine ?","Qu'avez-vous oublié en descendant ?"],
    pieges:["Qu'alliez-vous faire à l'arrivée ?","Lequel de vous deux était côté fenêtre ?","Qu'avez-vous mangé pendant le trajet ?"] }
];
const BRIEF_MS = 5*60*1000, NB_Q = 10;
const ROLES = {"1":"Duo 1", "2":"Duo 2", E:"Inspecteur", S:"Public"};

/* ---------- hôte ---------- */
const gKind = g => g.step.split(":")[0];
const gTurn = g => Number(g.step.split(":")[1]) || 0;
const inspectors = g => g.insp || g.duos[1-gTurn(g)];   // sans enquêteurs dédiés : l'autre duo interroge
const withRole = (g, r) => Object.keys(S.players).filter(id => (g.roles[id]||"S") === r);
const rolesOk = g => withRole(g,"1").length===2 && withRole(g,"2").length===2 && (withRole(g,"E").length===2 || (withRole(g,"E").length===0 && online().length<6));
function dealRoles(g){
  // dès 6 joueurs : deux inspecteurs hors des duos, en priorité ceux qui ne l'ont pas encore été
  const past = H.used.insp || [], times = id => past.filter(x=>x===id).length;
  const big = online().length>=6;
  const ids = big ? shuffle(online()).sort((a,b)=>times(a)-times(b)) : shuffle(online());
  const deck = big ? ["E","E","1","1","2","2"] : ["1","1","2","2"];
  g.roles = {}; ids.forEach((id,i)=>g.roles[id] = deck[i] || "S");
}
function gardeStart(g){ g.step = "setup"; dealRoles(g); }
function gardeBrief(g){
  g.duos = [withRole(g,"1"), withRole(g,"2")];
  const e = withRole(g,"E"); g.insp = e.length===2 ? shuffle(e) : null;
  if(g.insp) H.used.insp = [...(H.used.insp||[]), ...g.insp];
  const two = [pick("affaires"), pick("affaires")];
  g.cases = two.map(c=>({titre:c.titre, accusation:c.accusation, alibi:c.alibi}));
  // toujours commencer par « où étiez-vous ? », car les questions suivantes en dévoilent la réponse
  H.secret.qs = two.map(c=>[{q:c.faits[0][0], a:c.faits[0][1]}, ...shuffle([
    ...shuffle(c.faits.slice(1)).slice(0,4).map(([q,a])=>({q,a})),
    ...c.trous.map(q=>({q, trou:1})),
    ...shuffle(c.pieges).slice(0,2).map(q=>({q, piege:1}))
  ])].slice(0,NB_Q));
  g.pts = [0,0]; g.log = [[],[]];
  g.step = "brief"; g.done = []; g.until = Date.now() + BRIEF_MS;
  armTimers();
}
function gardeSep(g, t){ clearTimers(); g.step = "sep:"+t; g.done = []; g.ans = null; g.led = null; }
function gardeAsk(g, t, n){
  g.step = `ask:${t}:${n}`; g.done = []; g.ans = null; g.led = null;
  g.q = H.secret.qs[t][n]; H.secret.ans = {};
}
function gardeLed(g, ok){
  const [,t,n] = g.step.split(":").map(Number);
  g.step = `led:${t}:${n}`; g.done = []; g.led = ok;
  if(ok) g.pts[t]++;
  g.log[t].push(ok);
}
function gardeNext(g){
  const [,t,n] = g.step.split(":").map(Number);
  if(n+1 < NB_Q) return gardeAsk(g, t, n+1);
  if(t===0) return gardeSep(g, 1);
  g.duos.forEach((d,i)=>d.forEach(id=>add(id, g.pts[i]*30)));
  if(g.insp) g.insp.forEach(id=>add(id, 100));
  g.gage = pick("gages"); g.step = "results"; g.done = [];
}
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").replace(/\b(le|la|les|l|un|une|des|du|de|d)\b/g," ").replace(/\s+/g," ").trim();
function gardeHandle(g, id, a, v){
  const k = gKind(g), host = id===S.host;
  if(k==="setup"){
    if(!host) return;
    if(a==="role" && Object.hasOwn(S.players, v)){ const o = Object.keys(ROLES); g.roles[v] = o[(o.indexOf(g.roles[v]||"S")+1)%o.length]; }
    else if(a==="mix") dealRoles(g);
    else if(a==="go" && rolesOk(g)) gardeBrief(g);
    else return;
    return publish();
  }
  if(k==="brief"){
    if(a!=="ok" || !g.duos.flat().includes(id) || g.done.includes(id)) return;
    g.done.push(id); if(g.done.length===4) gardeSep(g,0);
    return publish();
  }
  const insp = inspectors(g); if(!insp.includes(id)) return;
  if(k==="sep"){
    if(a!=="ok" || g.done.includes(id)) return;
    g.done.push(id); if(g.done.length===2) gardeAsk(g, gTurn(g), 0);
    return publish();
  }
  if(k==="ask"){
    if(a!=="ans" || g.done.includes(id)) return;
    if(g.q.a ? typeof v!=="boolean" : !clean(v,60)) return;
    H.secret.ans[id] = g.q.a ? v : clean(v,60); g.done.push(id);
    if(g.done.length===2){
      const [x,y] = insp.map(i=>H.secret.ans[i]);
      if(g.q.a) gardeLed(g, x && y);
      else {
        g.ans = [x,y];
        if(norm(x) && norm(x)===norm(y)) gardeLed(g, true);
        else { g.step = g.step.replace("ask","judge"); g.done = []; }
      }
    }
    return publish();
  }
  if(k==="judge" && a==="judge" && typeof v==="boolean"){ gardeLed(g, v); return publish(); }
  if(k==="led" && a==="next"){ gardeNext(g); return publish(); }
}
/* l'hôte débloque une étape (quelqu'un est parti, temps écoulé…) */
function gardeForce(g){
  const k = gKind(g);
  if(k==="brief") gardeSep(g,0);
  else if(k==="sep") gardeAsk(g, gTurn(g), 0);
  else if(k==="ask" || k==="judge") gardeLed(g, false);
  else if(k==="led") gardeNext(g);
  else return;
  publish();
}

/* ---------- affichage ---------- */
const dots = log => `<div class="dots" role="img" aria-label="${log.filter(Boolean).length} bonnes réponses sur ${log.length}">${Array.from({length:NB_Q},(_,i)=>`<i class="${i<log.length?(log[i]?"ok":"ko"):""}"></i>`).join("")}</div>`;
const pair = ids => `<div class="chips">${ids.map(i=>`<span class="chip">${P(i)}</span>`).join("")}</div>`;
function vGarde(g, done){
  const k = gKind(g), t = gTurn(g);
  if(k==="setup"){
    const mine = g.roles[pid]||"S";
    if(!isHost) return card(`Tu es : ${{"1":"suspect, duo 1","2":"suspect, duo 2",E:"inspecteur",S:"dans le public"}[mine]}`) + `<p class="mut">On prépare les équipes…</p>`;
    const e = withRole(g,"E").length;
    return `<p class="mut">Touche une personne pour changer son rôle.</p>
      ${Object.keys(S.players).map(i=>`<button class="rank role r${g.roles[i]||"S"}" data-do="g" data-a="role" data-arg="${esc(i)}">${P(i)}<b>${ROLES[g.roles[i]||"S"]}</b></button>`).join("")}
      ${btn("gmix","🎲 Mélanger les rôles","ghost")}
      <p class="mut">${rolesOk(g) ? (e ? "Les 2 inspecteurs interrogent les deux duos." : "Pas d'inspecteurs à part : chaque duo interrogera l'autre.") : online().length>=6 ? "Il faut 2 personnes par duo et 2 inspecteurs." : "Il faut 2 personnes par duo, et 0 ou 2 inspecteurs."}</p>
      <button class="gold" data-do="ggo" ${rolesOk(g)?"":"disabled"}>Donner les alibis</button>`;
  }
  if(k==="results"){
    const [a,b] = g.pts, lose = a===b ? null : a<b ? 0 : 1;
    return card(lose===null ? "Égalité ! Tout le monde ressort libre." : `🚔 Le pire alibi : duo ${lose+1}`) +
      g.duos.map((d,i)=>`<div class="card"><div class="rank"><b>Duo ${i+1}</b><span style="flex:1"></span><b class="score">${g.pts[i]}/${NB_Q}</b></div>${pair(d)}${dots(g.log[i])}</div>`).join("") +
      (lose===null ? "" : card("Gage pour le duo "+(lose+1)+" : "+esc(g.gage))) + `<p class="mut">+30 pts par bonne réponse au classement${g.insp?", +100 pour les inspecteurs":""}</p>`;
  }
  const duo = g.duos.findIndex(d=>d.includes(pid));
  if(k==="brief"){
    const clock = `<div class="clock" data-until="${g.until}" role="timer"></div>`;
    if(duo<0) return clock + card("Les deux duos apprennent leur alibi…") + g.cases.map((c,i)=>`<div class="card"><b>Duo ${i+1}, ${esc(c.titre)}</b><p>${esc(c.accusation)}</p>${pair(g.duos[i])}</div>`).join("");
    const c = g.cases[duo], mate = g.duos[duo].find(i=>i!==pid);
    return clock + `<div class="card"><h2>${esc(c.titre)}</h2><p>${esc(c.accusation)}</p></div>
      <div class="card alibi"><b>Votre alibi, avec ${N(mate)}</b>${c.alibi.map(l=>`<p>${esc(l).replace(/« /g,"«\u00a0").replace(/ (?=[»?!:])/g,"\u00a0").replace(/(\d) (?=h\b|€)/g,"$1\u00a0").replace(/\bh (?=\d)/g,"h\u00a0").replace(/_{3,}/g,'<mark>???</mark>')}</p>`).join("")}</div>
      <p class="mut">Inventez ensemble les ???, et préparez-vous aux questions pièges. Ce texte va disparaître.</p>
      ${done ? `<p class="mut">✅ Tu es prêt·e. On attend les autres (${g.done.length}/4).</p>` : btn("gok","On connaît notre alibi","gold")}`;
  }
  const insp = inspectors(g), sus = g.duos[t], room = insp.indexOf(pid), n = Number(g.step.split(":")[2])||0;
  const suspect = sus.includes(pid);
  if(k==="sep"){
    return (t===1 ? card(`Le duo 1 termine avec ${g.pts[0]}/${NB_Q}`) : "") + card(`Interrogatoire du duo ${t+1}`) +
      [0,1].map(i=>`<div class="card"><b>Pièce ${i+1}</b>${pair([sus[i],insp[i]])}<p>${N(insp[i])} interroge ${N(sus[i])}</p></div>`).join("") +
      (room>=0 ? (done ? `<p class="mut">✅ On attend l'autre pièce…</p>` : `<p class="mut">Installe-toi avec ${N(sus[room])}, loin de l'autre pièce.</p>${btn("gok","On est en place","gold")}`)
        : suspect ? `<p class="mut">Suis la personne qui t'interroge. Plus aucun contact avec ton duo !</p>` : `<p class="mut">Choisis une pièce et observe en silence.</p>`);
  }
  const head = `<p class="mut">Duo ${t+1}, question ${n+1} sur ${NB_Q}</p>`;
  if(k==="led"){
    return head + `<div class="led ${g.led?"ok":"ko"}"><span>${g.led?"Bonne réponse<br>+1 point":"Mauvaise réponse<br>0 point"}</span></div>` + dots(g.log[t]) +
      (room>=0 ? (g.ans ? `<p class="mut">« ${esc(g.ans[0])} » / « ${esc(g.ans[1])} »</p>` : "") + (done ? `<p class="mut">…</p>` : btn("gnext", n+1<NB_Q ? "Question suivante" : "Terminer l'interrogatoire","gold")) : "");
  }
  if(suspect) return head + `<div class="led"><span>Réponds à voix haute à ${N(insp[sus.indexOf(pid)])}</span></div>` + dots(g.log[t]);
  if(room<0) return head + card(esc(g.q.q)) + `<p class="mut">Les deux suspects répondent en ce moment.</p>` + dots(g.log[t]);
  const other = N(insp[1-room]);
  if(k==="judge") return head + card(esc(g.q.q)) + [0,1].map(i=>`<div class="card"><b>${N(sus[i])} a répondu</b><p class="big">${esc(g.ans[i])}</p></div>`).join("") +
    `<p class="mut">Est-ce la même réponse ?</p>` + (done ? "" : `<div class="row">${btn("gsame","Identique","green")}${btn("gdiff","Différent","red")}</div>`);
  return head + card(esc(g.q.q)) + `<p class="mut">Lis la question à ${N(sus[room])}, sans montrer ton écran.</p>` +
    (done ? `<p class="mut">✅ Réponse notée. On attend ${other}…</p>`
    : g.q.a ? `<div class="card"><b>Réponse attendue</b><p class="big">${esc(g.q.a)}</p></div><div class="row">${btn("ggood","Bonne réponse","green")}${btn("gbad","Mauvaise réponse","red")}</div>`
    : `<p class="mut">${g.q.piege?"Question piège":"Trou dans l'alibi"} : les deux suspects doivent dire la même chose.</p><input id="gans" data-k="g${S.round}${g.step}" maxlength="60" placeholder="Sa réponse, en quelques mots…" aria-label="Réponse du suspect" autocomplete="off">${btn("gsend","Valider sa réponse","gold")}`);
}
function gardeClick(b){
  const d = b.dataset.do;
  if(d==="g") act("role", b.dataset.arg);
  if(d==="gmix") act("mix");
  if(d==="ggo") act("go");
  if(d==="gok") act("ok");
  if(d==="gnext") act("next");
  if(d==="ggood" || d==="gbad") act("ans", d==="ggood");
  if(d==="gsame" || d==="gdiff") act("judge", d==="gsame");
  if(d==="gsend"){ const v = clean($("gans").value,60); if(v) act("ans", v); }
}
/* chronomètre, calé sur l'horloge de l'hôte */
function tickClock(){
  const el = document.querySelector("[data-until]"); if(!el) return;
  const s = Math.max(0, Math.ceil((Number(el.dataset.until) - Date.now() - (isHost?0:skew))/1000));
  el.textContent = `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
  el.classList.toggle("hot", s<=30);
}
setInterval(tickClock, 250);
