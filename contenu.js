/* ============================================================
   CONTENU DU PORTFOLIO : C’EST ICI QUE TU MODIFIES TES TEXTES
   ------------------------------------------------------------
   Ce fichier est utilisé par TOUTES les pages du site.
   Règles simples :
   - Ne touche pas aux mots avant les « : » (prenom, titre…).
   - Change seulement le texte entre guillemets "...".
   - Garde les virgules à la fin des lignes.
   - Les textes « À compléter » s’affichent en jaune : remplace-les.
   - Tu peux utiliser du HTML dans les textes (<b>gras</b>, <a href="">lien</a>).
   ============================================================ */
const SITE = {

  /* ---------- Identité ---------- */
  prenom: "Louis",
  nomComplet: "Louis Coulier",
  accroche: "Étudiant en 2e année de BUT GEII, parcours Électronique et Systèmes Embarqués, à Montpellier. Je conçois et programme des systèmes embarqués autour de microcontrôleurs STM32.",

  /* Photo : mets ton image dans le dossier images/ sous le nom photo.jpg
     (ou change le nom ici). Sans fichier, tes initiales s’affichent. */
  photo: "images/photo.jpg",
  initiales: "LC",

  /* CV : mets ton PDF dans le dossier documents/ sous le nom cv.pdf */
  cv: "documents/cv.pdf",
  /* LinkedIn : colle l’adresse de ton profil entre guillemets.
     Tant que c’est vide (""), le bouton reste caché. */
  linkedin: "",

  /* ---------- Contact ---------- */
  email: "",            // ex : "prenom.nom@exemple.fr" (vide = non affiché)
  ville: "Montpellier",
  formation: "IUT de Montpellier – BUT Génie Électrique et Informatique Industrielle",

  /* ---------- Menu : les 5 rubriques ----------
     fichier = la page HTML qui s’ouvre ; desc = texte des tuiles de l’accueil. */
  menu: [
    { id: "accueil",      label: "Accueil",      fichier: "index.html",        desc: "" },
    { id: "presentation", label: "Présentation", fichier: "presentation.html", desc: "Qui je suis, mes motivations et mon projet professionnel." },
    { id: "competences",  label: "Compétences",  fichier: "competences.html",  desc: "Mes compétences de BUT1 et BUT2, mes projets et les preuves de mes réalisations." },
    { id: "parcours",     label: "Parcours",     fichier: "parcours.html",     desc: "Mon parcours scolaire et mes expériences." },
    { id: "contact",      label: "Contact",      fichier: "contact.html",      desc: "Mon CV, mon LinkedIn et mes coordonnées." }
  ],

  /* ---------- PAGE PRÉSENTATION : une carte par question ----------
     Pour en ajouter une, copie une ligne { q: "...", r: "..." } à la suite. */
  presentation: [
    { q: "Qui suis-je ?",
      r: "Je m’appelle Louis Coulier, étudiant en BUT2 GEII, parcours Électronique et Systèmes Embarqués. Mes centres d’intérêt : l’électronique, la programmation, les systèmes embarqués, l’informatique et l’automobile." },
    { q: "Pourquoi le BUT GEII ?",
      r: "<span class='a-completer'>À compléter : ce qui t’a donné envie de choisir cette formation.</span>" },
    { q: "Pourquoi l’électronique et les systèmes embarqués ?",
      r: "<span class='a-completer'>À compléter : ce qui te passionne dans ce domaine.</span>" },
    { q: "Mes motivations",
      r: "<span class='a-completer'>À compléter.</span>" },
    { q: "Mes qualités et compétences",
      r: "Programmation en C et en Python, développement avec STM32CubeIDE sur microcontrôleur STM32F303K8. <span class='a-completer'>À compléter : qualités personnelles, autres compétences.</span>" },
    { q: "Mon projet professionnel",
      r: "<span class='a-completer'>À compléter.</span>" },
    { q: "Mes ambitions pour la suite",
      r: "<span class='a-completer'>À compléter : poursuite d’études, école d’ingénieurs, alternance, etc.</span>" }
  ],

  /* ---------- PAGE PARCOURS ----------
     Une ligne de la frise = un bloc { periode, titre, lieu, texte }.
     Pour en ajouter un, copie un bloc complet à la suite. Le plus récent en premier. */
  parcoursScolaire: [
    { periode: "2026 – en cours", titre: "BUT GEII, 2e année, parcours Électronique et Systèmes Embarqués",
      lieu: "Montpellier", texte: "<span class='a-completer'>À compléter : ce que tu y fais, tes projets.</span>" },
    { periode: "À compléter", titre: "BUT GEII, 1re année",
      lieu: "Montpellier", texte: "<span class='a-completer'>À compléter.</span>" },
    { periode: "À compléter", titre: "Baccalauréat",
      lieu: "À compléter", texte: "<span class='a-completer'>À compléter : série, options, mention.</span>" }
  ],
  experiences: [
    // Stage, alternance, job d’été, projet personnel, engagement associatif…
    { periode: "À compléter", titre: "Expérience à ajouter",
      lieu: "À compléter", texte: "<span class='a-completer'>À compléter : stage, alternance, job, projet personnel…</span>" }
  ],

  /* ---------- PAGE COMPÉTENCES : référentiel (parcours ESE) ----------
     Source : référentiel de compétences GEII, parcours ESE.
     Seuls les niveaux BUT1 (validés) et BUT2 (en cours) sont repris.
     statut : "Validé" = pastille bleue pleine ; "En cours" = pastille vide.
     Quand tu valides un niveau, remplace "En cours" par "Validé". */
  competences: [
    {
      id: "concevoir",
      nom: "Concevoir",
      intitule: "Concevoir la partie GEII d’un système",
      niveaux: [
        { niveau: "BUT1", statut: "Validé",
          titre: "Mener une conception partielle intégrant une démarche projet",
          ac: [
            { code: "AC11.01", texte: "Produire une analyse fonctionnelle d’un système simple" },
            { code: "AC11.02", texte: "Réaliser un prototype pour des solutions techniques matériel et/ou logiciel" },
            { code: "AC11.03", texte: "Rédiger un dossier de fabrication à partir d’un dossier de conception" }
          ] },
        { niveau: "BUT2", statut: "En cours",
          titre: "Concevoir un système en fiabilisant les solutions proposées",
          ac: [
            { code: "AC21.01", texte: "Proposer des solutions techniques liées à l’analyse fonctionnelle" },
            { code: "AC21.02", texte: "Dérisquer les solutions techniques retenues" }
          ] }
      ]
    },
    {
      id: "verifier",
      nom: "Vérifier",
      intitule: "Vérifier la partie GEII d’un système",
      niveaux: [
        { niveau: "BUT1", statut: "Validé",
          titre: "Effectuer les tests et mesures nécessaires à une vérification d’un système",
          ac: [
            { code: "AC12.01", texte: "Appliquer une procédure d’essais" },
            { code: "AC12.02", texte: "Identifier un dysfonctionnement" },
            { code: "AC12.03", texte: "Décrire un dysfonctionnement" }
          ] },
        { niveau: "BUT2", statut: "En cours",
          titre: "Mettre en place un protocole de tests pour valider le fonctionnement d’un système",
          ac: [
            { code: "AC22.01", texte: "Identifier les tests et mesures à mettre en place pour valider le fonctionnement d’un système" },
            { code: "AC22.02", texte: "Certifier le fonctionnement d’un nouvel équipement industriel" }
          ] }
      ]
    },
    {
      id: "maintenir",
      nom: "Maintenir",
      intitule: "Assurer le maintien en condition opérationnelle d’un système",
      niveaux: [
        /* Pas de niveau BUT1 pour cette compétence dans le référentiel */
        { niveau: "BUT2", statut: "En cours",
          titre: "Intervenir sur un système pour effectuer une opération de maintenance",
          ac: [
            { code: "AC23.01", texte: "Exécuter l’entretien et le contrôle d’un système en respectant une procédure" },
            { code: "AC23.02", texte: "Exécuter une opération de maintenance (corrective, préventive, améliorative)" },
            { code: "AC23.03", texte: "Diagnostiquer un dysfonctionnement dans un système" },
            { code: "AC23.04", texte: "Identifier la cause racine du dysfonctionnement" }
          ] }
      ]
    },
    {
      id: "implanter",
      nom: "Implanter",
      intitule: "Implanter un système matériel ou logiciel",
      niveaux: [
        /* Pas de niveau BUT1 pour cette compétence dans le référentiel */
        { niveau: "BUT2", statut: "En cours",
          titre: "Réaliser un système en mettant en place une démarche qualité en conformité avec le dossier de fabrication",
          ac: [
            { code: "AC24.01ESE", texte: "Appliquer une procédure de fabrication pour implanter les composants matériels et/ou logiciels dans un système" },
            { code: "AC24.02ESE", texte: "Évaluer la conformité du système" }
          ] }
      ]
    }
  ],

  /* La compétence que tu développes dans ton portfolio (une seule).
     Tu n’as pas encore choisi : laisse "" pour l’instant.
     Quand tu auras décidé, écris son id : "concevoir", "verifier", "maintenir" ou "implanter". */
  competenceChoisie: "",
  /* Pourquoi cette compétence ? Comment tes projets la développent ? */
  choixExplication: "",

  /* ---------- Les projets (page Compétences) ----------
     POUR AJOUTER UN PROJET : copie un bloc complet { ... }, colle-le
     à la suite (sans oublier la virgule entre deux blocs) et remplis-le.
     Une valeur vide ("") affiche automatiquement « À compléter ».
     "ac" : codes des apprentissages critiques mobilisés, ex : ["AC21.01", "AC22.01"]
     "preuves" : fichiers placés dans images/ ou documents/.
       type "image" : photo, capture, schéma | type "pdf" : document | type "lien" : adresse web */
  projets: [
    {
      titre: "Station météorologique connectée et autonome en énergie",
      type: "Projet SAE",        // SAE, Projet tuteuré, Projet personnel, Stage…
      contexte: "",              // pourquoi ce projet, avec qui, quand
      objectifs: "Concevoir une station météo connectée, autonome en énergie, avec acquisition de données de capteurs (anémomètre, pluviomètre) autour d’un microcontrôleur STM32F303K8.",
      ac: [],
      competences: "",
      travailPerso: "Programmation du STM32 en C avec STM32CubeIDE, simulation et acquisition des données capteurs, gestion de l’alimentation par panneau solaire et batterie Li-Ion. À préciser : ta part exacte dans le projet.",
      difficultes: "",
      solutions: "",
      preuves: [
        // { type: "image", fichier: "images/station-meteo-schema.png", legende: "Schéma de la station" },
        // { type: "pdf",   fichier: "documents/rapport-station.pdf",   legende: "Rapport de projet" },
      ],
      bilan: ""                  // réussites, erreurs, axes d’amélioration
    },
    {
      titre: "Commande d’un moteur pas à pas avec un STM32",
      type: "Projet",
      contexte: "", objectifs: "Commander un moteur pas à pas avec un microcontrôleur STM32.",
      ac: [], competences: "", travailPerso: "", difficultes: "", solutions: "",
      preuves: [], bilan: ""
    }
  ],

  /* ---------- Analyse personnelle et autocritique globales (page Compétences) ---------- */
  analyse: "",       // ton regard sur l’ensemble de tes réalisations
  autocritique: "",  // réussites, difficultés, erreurs, axes d’amélioration

  piedNote: "© " + new Date().getFullYear() + " Louis Coulier – Portfolio BUT2 GEII"
};
