import '@fontsource/bangers';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/800.css';
import './style.css';

import { Store } from './engine/save';
import { View } from './ui/view';
import { startOffline } from './ui/offline';
import { plainCrash } from './ui/plaincrash';
import { firstTitle } from './data/firsttitle';

/**
 * The start. The case scripts are most of the download, and a new player's title screen needs none of them, so it is
 * drawn at once and the rest of the game (`app.ts`) arrives behind it. A player with a save waits for the real title:
 * it is worked out from their closed cases, and their browser usually has the files already.
 */
const store = new Store();
const view = new View(store);
const app = import('./app');
// A test address (?crash, ?fixture, ?plus) changes the title or skips it, so it never gets the quick one.
const opening = store.fresh && !location.search ? view.title(...firstTitle()) : null;
void opening?.then(() => view.setLoading(true));

startOffline();

// For anyone who opens the console. Analysts always open the console.
console.log('%cSELECT * FROM players WHERE reads_console = TRUE;', 'font: 700 14px monospace; color: #22b8cf');
console.log('1 row returned. Hi. The duck says hello. 🦆');

app.then(
  (m) => m.run(store, view, opening),
  (e) => {
    // The files of an older release are gone once a new one is out, and a phone can lose its connection halfway.
    console.error(e);
    plainCrash(e instanceof Error ? e.message : String(e), 'The rest of the game did not arrive.', 'Your progress is safe. Check your connection, then reload.');
  },
);
