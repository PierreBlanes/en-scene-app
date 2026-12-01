// App de bureau : seules les pages d'En scène s'ouvrent dans sa fenêtre, et la connexion Google y est permise.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { estInterne, estConnexionGoogle } = createRequire(import.meta.url)('../adresses.cjs');
const ORIGINE = 'https://en-scene.pierre-b.com';

test('les pages d’En scène restent dans l’app, les autres sites vont au navigateur', () => {
  assert.equal(estInterne('https://en-scene.pierre-b.com/lieu.html?id=1', ORIGINE), true);
  assert.equal(estInterne('https://en-scene.pierre-b.com.autre-site.example/', ORIGINE), false);
  assert.equal(estInterne('https://pierre-b.com/en-scene', ORIGINE), false);
  assert.equal(estInterne('pas une adresse', ORIGINE), false);
});

test('la fenêtre de connexion Google s’ouvre dans l’app', () => {
  assert.equal(estConnexionGoogle('https://monappdeconnexion.firebaseapp.com/__/auth/handler?x=1'), true);
  assert.equal(estConnexionGoogle('https://accounts.google.com/o/oauth2/auth'), true);
  assert.equal(estConnexionGoogle('https://monappdeconnexion.firebaseapp.com/autre'), false);
});
