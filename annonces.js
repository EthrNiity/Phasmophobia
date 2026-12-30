// Annonces du Grimoire des Entités : événements du jeu et nouveautés à signaler dans l’appli.
// Chaque annonce s’affiche en haut de l’onglet Enquête de sa date « debut » à sa date « fin » incluses
// (format AAAA-MM-JJ), puis disparaît toute seule. Sans ce fichier, l’appli fonctionne sans annonce.
// Champs : id (unique), genre (petit titre), titre, debut, fin, texte (liste de paragraphes), lien (annonce officielle).
window.GRIMOIRE_ANNONCES = [
  {
    id: "winters-jest-2026",
    genre: "Événement",
    titre: "Winter’s Jest",
    debut: "2026-12-08",
    fin: "2027-01-05",
    texte: [
      "Krampus est de retour pour les fêtes et rôde sur plusieurs lieux (Maple Lodge Campsite ne fait pas partie de la rotation). Il peut désormais porter un nom et une apparence d’homme comme de femme.",
      "Les enquêtes rapportent des points d’événement. L’objectif communautaire est atteint : les récompenses se réclament à la prochaine partie si tu as contribué, même après l’événement, et le badge et la carte d’identité « Krampus Watch » sont offerts à tous ceux qui se connectent pendant l’événement.",
      "XP doublée les week-ends du 11 au 14 décembre, du 18 au 21 décembre, du 25 au 28 décembre et du 1er au 4 janvier. La même mise à jour (v0.21) a entièrement refait 42 Edgefield Road, avec un sous-sol et une cuisine redessinés."
    ],
    lien: "https://www.kineticgames.co.uk/news/edgefield-rework-player-character-visual-update-winters-jest-launch"
  },
  {
    id: "crimson-eye-2026",
    genre: "Événement",
    titre: "Crimson Eye",
    debut: "2026-10-08",
    fin: "2026-11-01",
    texte: [
      "L’événement se joue sur 8 lieux : 6 Tanglewood Drive, 42 Edgefield Road, Grafton Farmhouse, 13 Willow Street, Bleasdale Farmhouse, Point Hope (pas la version Restricted), Camp Woodwind et Nell’s Diner.",
      "Sous une Lune de sang, les entités sont environ 15 % plus rapides en chasse et la santé mentale baisse plus vite. Active « Lune de sang » dans « Pendant les chasses » : les vitesses du Grimoire s’ajustent.",
      "Points d’événement : trouve les totems de la Lune de sang, termine les enquêtes et les objectifs facultatifs. XP et récompenses doublés du 15 au 22 octobre."
    ],
    lien: "https://www.kineticgames.co.uk/news/the-crimson-eye-approaches-once-more"
  }
];
