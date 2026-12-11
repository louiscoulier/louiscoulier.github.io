/* ============================================================
   MOTEUR DU SITE (commun à toutes les pages)
   Il lit le contenu de js/contenu.js et remplit chaque page.
   Tu n’as normalement PAS besoin de modifier ce fichier.
   ============================================================ */

/* Raccourci pour trouver un élément de la page par son id */
const $ = (id) => document.getElementById(id);

/* Affiche le texte, ou « À compléter » en jaune s’il est vide */
function ou(texte) {
  return texte ? texte : "<span class='a-completer'>À compléter.</span>";
}

/* Chaque page HTML a <body data-page="..."> : on sait ainsi quelle page est ouverte */
const pageActuelle = document.body.dataset.page;

/* ---------- Menu (identique sur toutes les pages) ---------- */
$("entete").innerHTML =
  "<nav class='conteneur' aria-label='Navigation principale'>" +
  "<a class='logo' href='index.html'>" + SITE.nomComplet + "</a><ul>" +
  SITE.menu.map(m =>
    "<li><a href='" + m.fichier + "'" + (m.id === pageActuelle ? " aria-current='page'" : "") + ">" + m.label + "</a></li>"
  ).join("") + "</ul></nav>";

/* ---------- Pied de page (identique sur toutes les pages) ---------- */
let infos = SITE.formation + " – " + SITE.ville;
if (SITE.email) infos += "<br>E-mail : <a href='mailto:" + SITE.email + "'>" + SITE.email + "</a>";
if (SITE.linkedin) infos += "<br>LinkedIn : <a href='" + SITE.linkedin + "' target='_blank' rel='noopener'>profil</a>";
$("pied").innerHTML = "<div class='conteneur'><p>" + infos + "</p><p>" + SITE.piedNote + "</p></div>";

/* ---------- Boutons CV / LinkedIn (le bouton LinkedIn n’apparaît que si l’adresse est renseignée) ---------- */
function boutonsCvLinkedin() {
  let h = "<a class='bouton' href='" + SITE.cv + "' download>Télécharger mon CV</a>";
  if (SITE.linkedin) h += "<a class='bouton contour' href='" + SITE.linkedin + "' target='_blank' rel='noopener'>Mon LinkedIn</a>";
  return h;
}

/* ============================================================
   PAGE ACCUEIL
   ============================================================ */
if ($("accueil-titre")) {
  $("accueil-titre").innerHTML = "Bonjour, je suis <span class='prenom-trait'>" + SITE.prenom + "</span>";
  $("accueil-accroche").textContent = SITE.accroche;
  $("accueil-boutons").innerHTML = "<a class='bouton' href='competences.html'>Voir mes compétences</a>" + boutonsCvLinkedin();

  /* Photo : si le fichier est introuvable, on affiche les initiales */
  const zonePhoto = $("photo");
  const img = new Image();
  img.alt = "Portrait de " + SITE.nomComplet;
  img.onload = () => { zonePhoto.textContent = ""; zonePhoto.appendChild(img); };
  img.onerror = () => { zonePhoto.textContent = SITE.initiales; };
  img.src = SITE.photo;

  /* Tuiles qui renvoient vers les autres pages */
  $("tuiles").innerHTML = SITE.menu.filter(m => m.id !== "accueil").map(m =>
    "<a class='carte' href='" + m.fichier + "'><h3>" + m.label + "</h3><p>" + m.desc + "</p></a>"
  ).join("");
}

/* ============================================================
   PAGE PRÉSENTATION
   ============================================================ */
if ($("presentation-cartes")) {
  $("presentation-cartes").innerHTML = SITE.presentation
    .map(p => "<article class='carte'><h3>" + p.q + "</h3><p>" + p.r + "</p></article>")
    .join("");
}

/* ============================================================
   PAGE PARCOURS : deux frises chronologiques
   ============================================================ */
function htmlFrise(liste) {
  return "<ul class='frise'>" + liste.map(e =>
    "<li><div class='periode'>" + e.periode + "</div><h3>" + e.titre + "</h3>" +
    "<div class='lieu'>" + e.lieu + "</div><p>" + e.texte + "</p></li>"
  ).join("") + "</ul>";
}
if ($("frise-scolaire")) {
  $("frise-scolaire").innerHTML = htmlFrise(SITE.parcoursScolaire);
  $("frise-experiences").innerHTML = htmlFrise(SITE.experiences);
}

/* ============================================================
   PAGE COMPÉTENCES
   ============================================================ */
if ($("referentiel")) {

  /* Les 4 compétences, côte à côte sur une seule ligne */
  $("referentiel").innerHTML = SITE.competences.map(comp => {
    const estChoisie = comp.id === SITE.competenceChoisie;
    const niveaux = comp.niveaux.map(n =>
      "<div class='niveau'><h4>" + n.niveau + " : " + n.titre +
      "<span class='statut" + (n.statut === "Validé" ? " valide" : "") + "'>" + n.statut + "</span></h4>" +
      "<ul class='ac'>" + n.ac.map(a => "<li><span class='code'>" + a.code + "</span> " + a.texte + "</li>").join("") + "</ul></div>"
    ).join("");
    return "<article class='carte" + (estChoisie ? " choisie" : "") + "'><h3>" + comp.nom +
           (estChoisie ? " (ma compétence)" : "") + "</h3><p>" + comp.intitule + "</p>" + niveaux + "</article>";
  }).join("");

  /* Ma compétence choisie */
  const maCompetence = SITE.competences.find(x => x.id === SITE.competenceChoisie);
  $("competence-bandeau").innerHTML = maCompetence
    ? "<h3>Ma compétence : " + maCompetence.nom + "</h3><p>" + maCompetence.intitule + "</p><p>" + ou(SITE.choixExplication) + "</p>"
    : "<h3><span class='a-completer'>Compétence à choisir et à compléter</span></h3>";

  /* Compétences d’un projet : pastilles des codes AC + texte libre */
  const htmlCompetences = (p) => {
    const tags = p.ac.length ? "<div class='tags'>" + p.ac.map(c => "<span>" + c + "</span>").join("") + "</div>" : "";
    return tags + (p.competences || (p.ac.length ? "" : ou("")));
  };

  /* Preuves : images, PDF ou liens */
  const htmlPreuves = (liste) => {
    if (!liste.length) return "<p class='a-completer'>Preuves à ajouter (photos, schémas, programmes, PDF…).</p>";
    return "<div class='preuves'>" + liste.map(p => {
      const legende = p.legende || p.fichier;
      if (p.type === "image") return "<figure class='preuve' style='margin:0'><img src='" + p.fichier + "' alt='" + legende + "' loading='lazy'>" + legende + "</figure>";
      if (p.type === "pdf")   return "<div class='preuve'><a href='" + p.fichier + "' target='_blank' rel='noopener'>PDF : " + legende + "</a></div>";
      return "<div class='preuve'><a href='" + p.fichier + "' target='_blank' rel='noopener'>" + legende + "</a></div>";
    }).join("") + "</div>";
  };

  /* Un bloc repliable par projet, avec les 8 parties demandées */
  $("projets").innerHTML = SITE.projets.map(p =>
    "<details class='projet'><summary><span>" + p.titre + "</span><span class='type-projet'>" + p.type + "</span></summary>" +
    "<div class='projet-corps'>" +
    "<div><h4>1. Contexte du projet</h4>" + ou(p.contexte) + "</div>" +
    "<div><h4>2. Objectifs</h4>" + ou(p.objectifs) + "</div>" +
    "<div><h4>3. Compétences mobilisées</h4>" + htmlCompetences(p) + "</div>" +
    "<div><h4>4. Travail réalisé personnellement</h4>" + ou(p.travailPerso) + "</div>" +
    "<div><h4>5. Difficultés rencontrées</h4>" + ou(p.difficultes) + "</div>" +
    "<div><h4>6. Solutions apportées</h4>" + ou(p.solutions) + "</div>" +
    "<div><h4>7. Preuves et illustrations</h4>" + htmlPreuves(p.preuves) + "</div>" +
    "<div><h4>8. Bilan personnel et autocritique</h4>" + ou(p.bilan) + "</div>" +
    "</div></details>"
  ).join("");

  $("analyse").innerHTML = "<h3>Analyse personnelle</h3><p>" + ou(SITE.analyse) + "</p>";
  $("autocritique").innerHTML = "<h3>Autocritique</h3><p>" + ou(SITE.autocritique) + "</p>";
}

/* ============================================================
   PAGE CONTACT
   ============================================================ */
if ($("contact-cartes")) {
  let h = "<article class='carte'><h3>Formation</h3><p>" + SITE.formation + "<br>" + SITE.ville + "</p></article>";
  h += "<article class='carte'><h3>Écrire ou me retrouver</h3><p>" +
       (SITE.email ? "E-mail : <a href='mailto:" + SITE.email + "'>" + SITE.email + "</a>" : "<span class='a-completer'>Adresse e-mail à renseigner dans js/contenu.js</span>") +
       (SITE.linkedin ? "<br>LinkedIn : <a href='" + SITE.linkedin + "' target='_blank' rel='noopener'>mon profil</a>" : "<br><span class='a-completer'>Lien LinkedIn à renseigner</span>") +
       "</p></article>";
  h += "<article class='carte'><h3>Mon CV</h3><p><a class='bouton' href='" + SITE.cv + "' download>Télécharger mon CV (PDF)</a></p></article>";
  $("contact-cartes").innerHTML = h;
}
