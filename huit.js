/* Règles de Mot de passe, sans aucun affichage.
   En duo : l'un fait deviner, l'autre cherche. 8 mots par tour, dans un temps limité. */
var Huit = (function () {
  var MOTS = 8;

  /* duos : [[prénom, prénom], ...] ; tours : nombre de tours par duo */
  function creer(duos, tours, duree) {
    return { phase: "passe", duos: duos.map(function (d) { return { noms: d, pts: 0 }; }), tours: tours, duree: duree, tour: 0, mots: [], file: [], reste: 0, temps: false };
  }
  function total(g) { return g.duos.length * g.tours; }
  function duo(g) { return g.duos[g.tour % g.duos.length]; }
  /* On échange les rôles à chaque nouveau tour du même duo. */
  function meneur(g) { return duo(g).noms[Math.floor(g.tour / g.duos.length) % 2]; }
  function chercheur(g) { return duo(g).noms[1 - Math.floor(g.tour / g.duos.length) % 2]; }

  function demarrer(g, mots) {
    if (g.phase !== "passe") return false;
    g.mots = mots.slice(0, MOTS).map(function (m) { return { m: m, ok: false, vu: false }; });
    g.file = g.mots.map(function (m, i) { return i; });
    g.mots[0].vu = true; g.reste = g.duree * 1000; g.temps = false; g.phase = "jeu";
    return true;
  }
  function mot(g) { return g.mots[g.file[0]].m; }
  function trouves(g) { return g.mots.filter(function (m) { return m.ok; }).length; }
  function avancer(g) { if (g.file.length) g.mots[g.file[0]].vu = true; else g.phase = "bilan"; }
  function trouve(g) { if (g.phase !== "jeu") return; g.mots[g.file.shift()].ok = true; avancer(g); }
  /* Un mot passé revient à la fin, s'il reste du temps. */
  function passer(g) { if (g.phase !== "jeu" || g.file.length < 2) return; g.file.push(g.file.shift()); avancer(g); }
  function finTemps(g) { if (g.phase !== "jeu") return; g.reste = 0; g.temps = true; g.phase = "bilan"; }
  function corriger(g, i) { if (g.phase === "bilan" && g.mots[i] && g.mots[i].vu) g.mots[i].ok = !g.mots[i].ok; }
  function valider(g) {
    if (g.phase !== "bilan") return;
    duo(g).pts += trouves(g); g.tour++; g.mots = []; g.file = [];
    g.phase = g.tour >= total(g) ? "fin" : "passe";
  }
  function classement(g) { return g.duos.slice().sort(function (a, b) { return b.pts - a.pts; }); }

  return { MOTS: MOTS, creer: creer, total: total, duo: duo, meneur: meneur, chercheur: chercheur, demarrer: demarrer, mot: mot,
    trouves: trouves, trouve: trouve, passer: passer, finTemps: finTemps, corriger: corriger, valider: valider, classement: classement };
})();
if (typeof module !== "undefined") module.exports = Huit;
