// En scène pour Windows et Mac : une fenêtre d'app autour de en-scene.pierre-b.com, sur le modèle de Leggio.
// Chaque version publiée du site arrive seule dans l'app : l'installateur ne change que si l'enveloppe change.
// La session (cookie) reste dans le profil de l'app, sur cet ordinateur.
const { app, BrowserWindow, Menu, session, shell } = require('electron');
const path = require('node:path');
const { estConnexionGoogle, estInterne, origineDe } = require('./adresses.cjs');

const ADRESSE = process.env.EN_SCENE_URL_BUREAU || 'https://en-scene.pierre-b.com/';
const ORIGINE = new URL(ADRESSE).origin;
const interne = (url) => estInterne(url, ORIGINE);

// Essais automatiques : un profil à part, qui ne touche pas à celui de l'app ouverte.
if (process.env.EN_SCENE_PROFIL) app.setPath('userData', process.env.EN_SCENE_PROFIL);

// Une seule fenêtre : relancer l'app ramène celle qui est ouverte.
if (!app.requestSingleInstanceLock()) app.quit();

// L'app web se sait installée (pas de bouton « Installer l'app ») grâce à cette mention.
app.userAgentFallback = `${app.userAgentFallback} EnSceneBureau/${app.getVersion()}`;

let fenetre = null;

function ouvrir() {
  fenetre = new BrowserWindow({
    width: 1200, height: 820, minWidth: 360, minHeight: 520,
    title: 'En scène', backgroundColor: '#F3EDE3', autoHideMenuBar: true, show: false,
    icon: path.join(__dirname, 'icone.png'),
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: true },
  });
  fenetre.once('ready-to-show', () => fenetre.show());
  // Les autres sites (pierre-b.com, sites des lieux, cartes) s'ouvrent dans le navigateur.
  fenetre.webContents.setWindowOpenHandler(({ url }) => {
    if (estConnexionGoogle(url)) return { action: 'allow', overrideBrowserWindowOptions: { width: 520, height: 680, autoHideMenuBar: true, title: 'Connexion' } };
    if (!interne(url)) void shell.openExternal(url);
    return { action: 'deny' };
  });
  // Google refuse les fenêtres qui se disent « Electron » : la fenêtre de connexion se présente comme Chrome.
  fenetre.webContents.on('did-create-window', (fille) => {
    fille.webContents.setUserAgent(app.userAgentFallback.replace(/ (Electron|EnSceneBureau|en-scene-bureau)\/\S+/g, ''));
  });
  fenetre.webContents.on('will-navigate', (e, url) => {
    if (!interne(url)) { e.preventDefault(); void shell.openExternal(url); }
  });
  // Sans connexion : une page d'attente qui réessaie (En scène a besoin du réseau pour lire et écrire vos données).
  fenetre.webContents.on('did-fail-load', (_e, code, _texte, url, principal) => {
    if (principal && code !== -3 && url.startsWith(ORIGINE)) void fenetre.loadFile(path.join(__dirname, 'hors-ligne.html'));
  });
  void fenetre.loadURL(ADRESSE);
}

app.on('second-instance', () => {
  if (!fenetre) return;
  if (fenetre.isMinimized()) fenetre.restore();
  fenetre.focus();
});

app.whenReady().then(() => {
  // Notifications, presse-papiers… : accordés aux pages d'En scène seulement.
  session.defaultSession.setPermissionRequestHandler((_wc, _permission, repondre, details) => repondre(origineDe(details.requestingUrl) === ORIGINE));
  Menu.setApplicationMenu(process.platform === 'darwin'
    ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { role: 'viewMenu' }, { role: 'windowMenu' }])
    : null);
  ouvrir();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) ouvrir(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
