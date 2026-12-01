# En scène pour ordinateur

Application de bureau d'[En scène](https://en-scene.pierre-b.com), le carnet de démarchage des lieux et de répertoire
de Pierre B. Elle ouvre en-scene.pierre-b.com dans sa propre fenêtre : chaque nouvelle version d'En scène y arrive seule.
Ce dépôt ne contient que cette fenêtre ; le code d'En scène reste privé.

## Télécharger

- Windows : [En-scene-Windows.exe](https://github.com/PierreBlanes/en-scene-app/releases/latest/download/En-scene-Windows.exe)
- Mac (puce Apple) : [En-scene-Mac.dmg](https://github.com/PierreBlanes/en-scene-app/releases/latest/download/En-scene-Mac.dmg)

L'application n'est pas encore signée par un certificat payant :
- Windows affiche « Windows a protégé votre ordinateur » : cliquez sur « Informations complémentaires », puis « Exécuter quand même ».
- Mac : ouvrez le fichier .dmg, glissez En scène dans Applications, puis faites un clic droit sur l'app → « Ouvrir » la
  première fois. Si macOS refuse encore : Réglages Système → Confidentialité et sécurité → « Ouvrir quand même ».

Sur téléphone (Android, iPhone), En scène s'installe depuis le navigateur : bouton « Installer l'app » dans Chrome,
ou Partager → « Sur l'écran d'accueil » dans Safari.

## Construire

GitHub construit les deux installateurs et les publie à chaque envoi sur `main` (`.github/workflows/publier.yml`).
Pour une nouvelle version, augmenter `version` dans `package.json`. En local : `npm ci`, puis `npm run windows` ou `npm run mac`.
