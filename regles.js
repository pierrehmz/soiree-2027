"use strict";
/* Les règles affichées par le bouton « i » : [étapes], points */
window.REGLES = {
  garde: [["Deux duos sont accusés. Chaque duo a 5 minutes pour apprendre son alibi et inventer les détails remplacés par ???.","Les deux suspects d'un duo sont séparés dans deux pièces, chacun avec un inspecteur.","Les deux inspecteurs posent les mêmes 10 questions au même moment. Vert : les réponses collent. Rouge : non.","Ensuite, c'est au tour de l'autre duo."],"1 point par bonne réponse, soit 30 pts au classement. Le pire duo a un gage. Dès 6 joueurs, deux inspecteurs sont choisis hors des duos."],
  intrus: [["Tout le monde reçoit le même mot, sauf l'intrus, qui en a un proche sans le savoir.","Chacun dit à voix haute un seul mot d'indice, dans l'ordre affiché.","Vous votez pour éliminer quelqu'un, puis on recommence jusqu'à la victoire d'un camp.","Dès 5 joueurs, un fantôme n'a aucun mot. S'il est éliminé, il gagne en devinant celui du groupe."],"Groupe gagnant : 100 pts chacun. Intrus et fantôme gagnants : 200 pts. Fantôme qui devine : 250 pts."],
  piege: [["Un maître du jeu est tiré au sort. Il prépare un objet par personne, dont un seul piégé.","Il choisit en secret qui le reçoit, puis touche « C'est fait ».","Tout le monde teste en même temps. La victime doit garder un air normal.","Vous vous observez 2 minutes, puis vous votez."],"100 pts si tu trouves la victime. La victime gagne 50 pts par personne trompée. Demandez les allergies avant de jouer !"],
  imposteur: [["Trois personnes disent faire le même métier.","Deux reçoivent une fiche d'infos, la troisième doit improviser.","Le public les interroge pendant 5 minutes, puis vote."],"100 pts si tu trouves l'imposteur, qui gagne 75 pts par personne trompée. S'il est démasqué, les vrais experts ont 75 pts."],
  regle: [["Une personne sort de la pièce.","Les autres choisissent une règle secrète à suivre, par exemple toucher son visage avant de répondre.","La personne revient et pose des questions à tout le monde. Elle a 3 essais et 6 minutes pour trouver."],"300 pts au premier essai, 200 au deuxième, 100 au troisième. Si elle échoue, 50 pts pour tous les autres."],
  secret: [["Chacun écrit un secret sur soi.","Les secrets s'affichent un par un, sans nom.","Tout le monde vote pour deviner à qui il est. Si c'est le tien, vote pour quelqu'un d'autre."],"100 pts par bonne réponse, et 50 pts par personne qui n'a pas trouvé ton secret."],
  mentir: [["Une personne tirée au sort écrit deux vérités et un mensonge.","Les trois phrases s'affichent dans le désordre.","Les autres votent pour le mensonge."],"100 pts si tu trouves le mensonge. L'auteur gagne 50 pts par personne trompée."],
  mais: [["Le jeu donne un début, comme « Tu gagnes 1 million d'euros, MAIS… ».","Une personne tirée au sort écrit la suite.","Les autres votent pour ou contre, et les pourcentages s'affichent."],"Seul l'auteur marque : 100 pts pour un 50-50 parfait, et moins si le vote penche d'un côté."],
  prefere: [["Deux choix s'affichent.","Tout le monde vote en secret.","Les pourcentages montrent qui est majoritaire."],"50 pts pour ceux qui ont voté comme la majorité."],
  qui: [["Une question s'affiche : « Qui ici a le plus de chances de… ? »","Chacun vote pour quelqu'un du groupe, même pour soi.","Le classement des votes s'affiche."],"50 pts pour ceux qui ont voté comme la majorité."],
  duel: [["Tout le monde répond à la même question, le plus drôlement possible.","Les réponses s'affichent sans les noms.","Vous votez pour la meilleure, mais pas pour la vôtre."],"100 pts par vote reçu."],
  motbombe: [["Le jeu donne une lettre. La première personne écrit un mot qui commence par cette lettre.","La suivante doit écrire un mot qui commence par la dernière lettre du mot précédent.","La bombe explose au hasard, entre 35 et 80 secondes."],"10 pts par mot accepté. L'explosion coûte 50 pts et un gage, et rapporte 25 pts aux autres."],
  bombe: [["Un thème s'affiche, comme « Une marque de voiture ».","Si tu as la bombe, dis un mot du thème à voix haute, puis passe-la.","Elle explose au hasard, entre 20 et 55 secondes."],"L'explosion coûte 50 pts et un gage, et rapporte 25 pts aux autres."],
  defi: [["Une personne tirée au sort reçoit un défi.","Elle le relève devant tout le monde, ou elle passe et prend un gage.","Les autres votent : réussi ou raté."],"200 pts si au moins la moitié vote « réussi ». Sinon, un gage."],
  reflexe: [["Une zone rouge s'affiche sur chaque téléphone.","Touche-la dès qu'elle devient verte.","Si tu touches trop tôt, c'est un faux départ."],"150, 100 et 50 pts pour les trois plus rapides."],
  tap: [["Le chrono part à ton premier tap.","Tape le plus vite possible pendant 10 secondes."],"150, 100 et 50 pts pour les trois premiers."],
  chrono: [["Lance le chrono. Il se cache après 3 secondes.","Arrête-le le plus près possible de 10,00 secondes."],"150, 100 et 50 pts pour les trois plus précis."]
};
/* la fenêtre est en dehors de #app : elle reste ouverte quand l'écran se met à jour */
function showRules(k){
  const [steps, pts] = REGLES[k], G = GAMES[k], d = $("rules");
  d.innerHTML = `<img src="img/${k}.webp" alt=""><div class="in"><h2>${G.name}</h2><p class="mut">Dès ${G.min} joueurs</p>
    <ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol><p><b>Les points :</b> ${pts}</p><button class="gold" data-do="rulesclose">J'ai compris</button></div>`;
  if(!d.open) d.showModal();
  d.scrollTop = 0;
}
const infoBtn = k => `<button class="info" data-do="rules" data-arg="${k}" aria-label="Règles : ${esc(GAMES[k].name)}">i</button>`;
