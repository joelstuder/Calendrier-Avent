// ─────────────────────────────────────────────────────────────
//  Calendrier de l'Avent Kaamelott — fichier de données
//  C'est le seul fichier à modifier pour remplir les cases.
//
//  Pour chaque jour :
//   episode    : titre affiché, ex. "Livre I — Le titre"
//   youtube    : lien YouTube complet OU juste l'identifiant de la vidéo
//   debut/fin  : (facultatif) secondes de début/fin si la vidéo contient
//                plusieurs épisodes. 0 = du début / jusqu'à la fin.
//   parties    : (facultatif, à la place de youtube/debut/fin) plusieurs vidéos à la suite :
//                [ { titre: "1re partie", youtube: "lien" }, { titre: "2e partie", youtube: "lien" } ]
//   repliques  : une ou plusieurs répliques pour ce jour, chacune avec :
//     texte      : la réplique, telle qu'on veut l'afficher
//     personnage : qui la dit (facultatif)
//     gif / mp3 / mp4 : fichiers déposés dans le dossier "medias",
//                  ex. "medias/02.gif", "medias/02.mp3", "medias/02.mp4"
//                  (chacun facultatif ; un bouton de téléchargement par fichier)
//
//  salles : dans l'ordre de la visite. Chaque porte mène à la salle
//           suivante de cette liste et s'ouvre à son premier jour.
//           ouverture : (facultatif) jour où l'on peut entrer dans la salle,
//                       s'il est avant sa première case (la chambre : le 8, la cour : le 14).
//           departPremierJour : (facultatif) salle où l'on démarre le premier
//                       jour de cette salle, si ce n'est pas la précédente.
//           departJours : (facultatif) salle où l'on démarre certains autres jours,
//                       ex. { 19: "cour" } : le 19, on part de la cour et on revient au labo.
//
//  decor : répliques affichées sur les parchemins aux murs.
//          Choisir des répliques qui ne sont PAS dans le calendrier
//          (ou déjà révélées) pour ne rien gâcher.
// ─────────────────────────────────────────────────────────────
window.CALENDRIER = {
  annee: 2026,

  // Avant le 1er décembre, on fait comme si on était déjà ce jour-là
  // (la case 1 est ouverte). Mettre 0 pour attendre le vrai 1er décembre.
  avantPremiere: 1,

  salles: [
    { id: "table-ronde",    nom: "La salle de la Table ronde", jours: [1, 2, 3, 4, 5, 6, 7] },
    { id: "salle-a-manger", nom: "La salle à manger",          jours: [8, 9, 10] },
    // la chambre se visite dès le 8 (l'escalier de la salle à manger est ouvert) ; ses cases s'ouvrent à leur jour
    // et le passage secret vers la salle du trône reste fermé jusqu'au 14
    { id: "chambre-du-roi", nom: "La chambre du roi",          jours: [11, 12, 13], ouverture: 8 },
    { id: "salle-du-trone", nom: "La salle du trône",          jours: [14, 15, 16] },
    // la cour : un carrefour (château, labo de Merlin, Grande Porte vers la taverne), ouverte dès le 14 ;
    // sa case (la 24) se voit dès le 14 ; le 24, on y revient depuis la taverne, sous la neige
    { id: "cour",           nom: "La cour du château",         jours: [24], ouverture: 14, departPremierJour: "taverne" },
    // le 17 on part de la salle du trône ; le 18 et le 19 de la cour, devant la porte du château (le 18, la passe d'armes
    // se joue en entrant au labo ; le 19, la case est cachée au labo, sous une plaque de dissimulation)
    { id: "labo-merlin",    nom: "Le laboratoire de Merlin",   jours: [17, 18, 19], departPremierJour: "salle-du-trone", departJours: { 18: "cour", 19: "cour" } },
    // le chemin de la forêt, entre la Grande Porte de la cour et la taverne (pas de case)
    { id: "chemin",         nom: "Le chemin de la taverne",    jours: [], ouverture: 20 },
    // le 20, on part du labo de Merlin (ou de la cour, si le labo n'est pas construit)
    { id: "taverne",        nom: "La taverne",                 jours: [20, 21, 22, 23], departPremierJour: ["labo-merlin", "cour"] }
  ],

  cases: [
    { jour:  1, episode: "Livre IV — La Révolte III", youtube: "https://www.youtube.com/watch?v=fT7W7ZO1bEA", debut: 0, fin: 0,
      repliques: [
        { texte: "Non mais vous croyez pas que je marche au sifflet ? Mais qu'est-ce que j'en ai à foutre de vos horaires ? J'arrive quand j'arrive et puis c'est tout.", personnage: "Roparzh", gif: "medias/01.gif", mp3: "medias/01.mp3", mp4: "medias/01.mp4" }
      ] },
    { jour:  2, episode: "Livre III — L'étudiant", youtube: "https://www.youtube.com/watch?v=eRyF_yckoJ4", debut: 0, fin: 0,
      repliques: [
        { texte: "Ah !", personnage: "Perceval", gif: "medias/02-a.gif", mp3: "medias/02-a.mp3" },
        { texte: "Non, non, non, pas de “ah” pas de rien… Maintenant tout le monde écoute !", personnage: "Arthur", gif: "medias/02-b.gif", mp3: "medias/02-b.mp3" }
      ] },
    { jour:  3, episode: "Livre I — Le Maître d'armes", youtube: "https://www.youtube.com/watch?v=ry7PyanpXxs", debut: 0, fin: 0,
      repliques: [
        { texte: "En garde, espèce de vieille pute dégarnie !", personnage: "Le Maître d'armes", gif: "medias/03.gif", mp3: "medias/03.mp3", mp4: "medias/03.mp4" }
      ] },
    { jour:  4, episode: "Livre II — La Frange romaine", youtube: "https://www.youtube.com/watch?v=CSz5hHp9vsE", debut: 0, fin: 0,
      repliques: [
        { texte: "C'est passé à ça de la quiquette ! J'ai encore la cicatrice !", personnage: "Perceval", gif: "medias/04.gif", mp3: "medias/04.mp3", mp4: "medias/04.mp4" }
      ] },
    { jour:  5, episode: "Livre IV — Dagonet et le cadastre", youtube: "https://www.youtube.com/watch?v=7Sb5xFK6fCE", debut: 0, fin: 0,
      repliques: [
        { texte: "C'est un Peigne-Zizi, voilà !", personnage: "Le roi Loth", gif: "medias/05.gif", mp3: "medias/05.mp3", mp4: "medias/05.mp4" }
      ] },
    { jour:  6, episode: "Livre II — Unagi II", youtube: "https://www.youtube.com/watch?v=plarZAiEAj0", debut: 0, fin: 0,
      repliques: [
        { texte: "C'est systématiquement débile, mais c'est toujours inattendu. Et ça, c'est très important pour la santé du cigare.", personnage: "Arthur", gif: "medias/06.gif", mp3: "medias/06.mp3", mp4: "medias/06.mp4" }
      ] },
    { jour:  7, episode: "Livre III — Feue la poule de Guethenoc", youtube: "https://www.youtube.com/watch?v=QtpyG59854k", debut: 0, fin: 0,
      repliques: [
        { texte: "Moi, je bondis. Et après, je vous arrive dessus en piqué diagonal !", personnage: "Guethenoc", gif: "medias/07.gif", mp3: "medias/07.mp3", mp4: "medias/07.mp4" }
      ] },
    { jour:  8, episode: "Livre I — Le Banquet des chefs", youtube: "https://www.youtube.com/watch?v=8meuMSKxna8", debut: 0, fin: 0,
      repliques: [
        { texte: "De la viande, de la viande et de la viande. Cuite dans sa graisse.", personnage: "Venec", gif: "medias/08.gif", mp3: "medias/08.mp3", mp4: "medias/08.mp4" }
      ] },
    { jour:  9, episode: "Livre I — Tel un chevalier", youtube: "https://www.youtube.com/watch?v=RhEfoVKLwbc", debut: 0, fin: 0,
      repliques: [
        { texte: "Non, moi j'crois qu'il faut qu'vous arrêtiez d'essayer de dire des trucs. Ça vous fatigue, déjà, et pour les autres, vous vous rendez pas compte de c'que c'est. Moi, quand vous faites ça, ça me fout une angoisse… j'pourrais vous tuer, j'crois. De chagrin, hein ! J'vous jure, c'est pas bien. Il faut plus que vous parliez avec des gens.", personnage: "Arthur", gif: "medias/09.gif", mp3: "medias/09.mp3", mp4: "medias/09.mp4" }
      ] },
    { jour: 10, episode: "Livre II — O'Brother", youtube: "https://www.youtube.com/watch?v=B6XYF_3n894", debut: 0, fin: 0,
      repliques: [
        { texte: "Pour savoir s'il va y avoir du vent, il faut mettre son doigt dans le cul du coq.", personnage: "Kadoc", gif: "medias/10.gif", mp3: "medias/10.mp3", mp4: "medias/10.mp4" }
      ] },
    { jour: 11, episode: "Livre II — Le Portrait", youtube: "https://www.youtube.com/watch?v=Z1GVYfPYcYI", debut: 0, fin: 0,
      repliques: [
        { texte: "Vous, vous devriez arrêter de sourire, parce que je vous promets, ça devient vraiment malsain.", personnage: "Arthur", gif: "medias/11.gif", mp3: "medias/11.mp3", mp4: "medias/11.mp4" }
      ] },
    { jour: 12, episode: "Livre IV — Tous les matins du monde (2e partie)", youtube: "https://www.youtube.com/watch?v=id_u6957Vuk", debut: 0, fin: 0,
      repliques: [
        { texte: "Ben moi, en général, je lui réponds « merde ». En principe, ça colle avec tout.", personnage: "Léodagan", gif: "medias/12.gif", mp3: "medias/12.mp3", mp4: "medias/12.mp4" }
      ] },
    { jour: 13, episode: "Livre III — L'Abstinent", youtube: "https://www.youtube.com/watch?v=EuSTA_pbOzQ", debut: 0, fin: 0,
      repliques: [
        { texte: "Je voulais savoir si vous comptiez vous payer ma fiole encore pendant longtemps.", personnage: "Guenièvre", gif: "medias/13.gif", mp3: "medias/13.mp3", mp4: "medias/13.mp4" }
      ] },
    { jour: 14, episode: "Livre II — La Révolte", youtube: "https://www.youtube.com/watch?v=OPWhCnP45wI", debut: 0, fin: 0,
      repliques: [
        { texte: "Je gueule, je gueule, je pourrais gueuler dans le cul d'un poney, ça serait pareil !", personnage: "Guethenoc", gif: "medias/14.gif", mp3: "medias/14.mp3", mp4: "medias/14.mp4" }
      ] },
    { jour: 15, episode: "Livre I — En forme de Graal", youtube: "https://www.youtube.com/watch?v=B9wdMnOzy24", debut: 0, fin: 0,
      repliques: [
        { texte: "Non, moi je m'occupe de mon cas, c'est déjà pas mal.", personnage: "Perceval", gif: "medias/15.gif", mp3: "medias/15.mp3", mp4: "medias/15.mp4" }
      ] },
    { jour: 16, episode: "Livre II — Corpore sano", youtube: "https://www.youtube.com/watch?v=a_omWkXY01g", debut: 0, fin: 0,
      repliques: [
        { texte: "Je ne mange pas de graines !", personnage: "Le Maître d'armes", gif: "medias/16.gif", mp3: "medias/16.mp3", mp4: "medias/16.mp4" }
      ] },
    { jour: 17, episode: "Livre II — Le Rassemblement du Corbeau", youtube: "https://www.youtube.com/watch?v=OBVytWBXUSk", debut: 0, fin: 0,
      repliques: [
        { texte: "Mais évidemment, c'est sans alcool !", personnage: "Merlin", gif: "medias/17.gif", mp3: "medias/17.mp3", mp4: "medias/17.mp4" }
      ] },
    { jour: 18, episode: "Livre III — Le Sanglier de Cornouailles", youtube: "https://www.youtube.com/watch?v=SAo5dt4-HaM", debut: 0, fin: 0,
      repliques: [
        { texte: "Non, allez, ça devient débile, je m'en vais.", personnage: "Arthur", gif: "medias/18.gif", mp3: "medias/18.mp3", mp4: "medias/18.mp4" }
      ] },
    { jour: 19, episode: "Livre I — Les Défis de Merlin", youtube: "https://www.youtube.com/watch?v=lezW61JQMms", debut: 0, fin: 0,
      repliques: [
        { texte: "Putain, il est fort, ce con !", personnage: "Merlin", gif: "medias/19.gif", mp3: "medias/19.mp3", mp4: "medias/19.mp4" }
      ] },
    { jour: 20, episode: "Livre II — L'Absent", youtube: "https://www.youtube.com/watch?v=t49zE1Ct9nk", debut: 0, fin: 0,
      repliques: [
        { texte: "Et toc ! Remonte ton slibard, Lothard !", personnage: "Perceval", gif: "medias/20.gif", mp3: "medias/20.mp3", mp4: "medias/20.mp4" }
      ] },
    { jour: 21, episode: "Livre III — Le Médiateur", youtube: "https://www.youtube.com/watch?v=N9oKm7dXRN8", debut: 0, fin: 0,
      repliques: [
        { texte: "Ah ben voilà une bonne chose ! Faisons une liste des cons.", personnage: "Père Blaise", gif: "medias/21.gif", mp3: "medias/21.mp3", mp4: "medias/21.mp4" }
      ] },
    { jour: 22, episode: "Livre I — Le Pain", youtube: "https://www.youtube.com/watch?v=cG6nyUZeDQI", debut: 0, fin: 0,
      repliques: [ { texte: "C'est de la merde.", personnage: "Karadoc", gif: "medias/22.gif", mp3: "medias/22.mp3", mp4: "medias/22.mp4" } ] },
    { jour: 23, episode: "Livre III — Le Professionnel", youtube: "https://www.youtube.com/watch?v=dDvBG5o70SQ", debut: 0, fin: 0,
      repliques: [ { texte: "Qu'est-ce que vous voulez que ça me foute ?", personnage: "Arthur", gif: "medias/23.gif", mp3: "medias/23.mp3", mp4: "medias/23.mp4" } ] },
    // la 24 : deux épisodes à la suite (le 2e s'enchaîne tout seul, la réplique vient seulement après)
    { jour: 24, episode: "La Fête de l'hiver",
      parties: [
        { titre: "Livre I", youtube: "https://www.youtube.com/watch?v=PBeiwJNCDCs", debut: 0, fin: 0 },
        { titre: "Livre III (épisode II)", bouton: "Passer au 2e épisode", youtube: "https://www.youtube.com/watch?v=gA4--6qWcOY", debut: 0, fin: 0 }
      ],
      repliques: [ { texte: "M'en fous, j'irai pas !", personnage: "Arthur", gif: "medias/24.gif", mp3: "medias/24.mp3", mp4: "medias/24.mp4" } ] },
  ],

  decor: [
    // { replique: "…", personnage: "…" },
  ]
};
