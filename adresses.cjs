// Quelles adresses s'ouvrent dans la fenêtre d'En scène : on compare l'origine exacte (schéma, nom, port), jamais le début
// de l'adresse. « https://leggio.pierre-b.com.autre-site.example » commence comme l'adresse de l'app, mais n'en est pas.
const origineDe = (url) => { try { return new URL(String(url)).origin; } catch { return null; } };

/** Une page d'En scène (ou la page « hors ligne » livrée avec l'app). */
function estInterne(url, origine) {
  if (String(url).startsWith('file:')) return true;
  const o = origineDe(url);
  return o !== null && o !== 'null' && o === origine;
}

const CONNEXION = [
  { origine: 'https://monappdeconnexion.firebaseapp.com', chemin: '/__/auth/' },
  { origine: 'https://accounts.google.com', chemin: '/' },
];

/** La fenêtre « Continuer avec Google » (Firebase puis Google). */
function estConnexionGoogle(url) {
  try {
    const u = new URL(String(url));
    return CONNEXION.some((c) => u.origin === c.origine && u.pathname.startsWith(c.chemin));
  } catch { return false; }
}

module.exports = { origineDe, estInterne, estConnexionGoogle };
