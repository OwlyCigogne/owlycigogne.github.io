/* LA LISTE DES APPLICATIONS : c'est le seul endroit à modifier pour en ajouter une.
   Après un changement ici ou dans dessins.js : augmenter le numéro « ?v= » à la fin de index.html, sinon les visiteurs gardent l’ancienne version quelques minutes.

   nom      le nom affiché
   phrase   une phrase courte
   adresse  le lien ; laisser "" tant que l'application n'est pas en ligne : elle s'affiche « Bientôt »
   maison   le dessin : "chateau", "pagode", "hanok", "cube" ou "maison" (une maison simple, avec « couleur » au choix)
*/
const APPLICATIONS = [
  { nom: "Lettrix", phrase: "Le jeu de lettres entre amis", adresse: "https://owlycigogne.github.io/lettrix/", maison: "chateau" },
  { nom: "Nihao", phrase: "Apprendre le mandarin", adresse: "https://owlycigogne.github.io/nihao/", maison: "pagode" },
  { nom: "Annyeong", phrase: "Apprendre le coréen", adresse: "https://owlycigogne.github.io/annyeong/", maison: "hanok" },
  // Caché pour le moment : enlever les deux barres au début de la ligne pour le remontrer.
  // { nom: "Cube de poche", phrase: "Un petit compagnon", adresse: "", maison: "cube" },
];
