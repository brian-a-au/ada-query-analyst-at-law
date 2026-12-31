# Saved games

This page says how Ada Query: Analyst at Law saves your progress, when your progress comes back, and when it does not.

## The short answer

The game saves by itself as you play. You do not need an account. If you come back to the game at the same address, in the same browser, on the same device, your progress is there.

## What the game saves

- The cases you have closed, and your best grade in each.
- The game in progress, if you stopped in the middle of a case. Continue on the title screen picks it up.
- The action items you chose to ship at verdicts.
- The extras you found, e.g. a witness's tell.
- Your settings, e.g. the text size.
- Which lines you have already read, so that Skip knows where to stop.

Everything the title screen collects comes from this. The Data Dictionary, the Org Chart, Hunch's Memory, the Endorsements and the Gallery are all worked out from the cases you have closed.

## When the game saves

- At every scene, and at the start of every testimony.
- At once when you lose a bar of Credibility or use a metered hint. Quitting and continuing does not bring the bar back.
- When you change a setting.

Every case keeps its own game in progress, so you can leave one case halfway, play another and come back to both. The case list marks each case that has one. When you open it, the game asks whether to continue or to start over. Continue on the title screen opens the one you played last.

## Where the save is kept

The save is kept in your browser, in the storage that browsers give each website. The technical name is local storage. The game does not send your progress anywhere, and nobody else can see it. The game has no server.

Your browser keeps this storage separately for each website address. The save for this game belongs to the address you played it at.

## When your progress does not come back

- **A different browser or device.** Each browser has its own storage. Progress you make on a phone does not appear on a laptop, and progress in one browser does not appear in another browser on the same device.
- **A private or incognito window.** The browser deletes the storage of a private window when you close it. The game still plays, but nothing is kept afterwards.
- **Cleared browsing data.** If you clear the site data or the browsing data for this site, the browser deletes the save with it.
- **A different address.** A copy of the game at another address, e.g. one you run on your own computer, has its own separate save.
- **Safari, after a long gap.** Apple says that Safari can delete a website's storage when you have not visited the site for seven days. This has not been tested with the game. If you play in Safari and leave long gaps, your progress may be gone when you return. Save a copy to be safe. When you close a case, the game also asks the browser to keep its storage, but the browser decides.
- **A browser that blocks storage.** Some privacy settings and some embedded views do not allow a site to store anything. The game still plays there, but it cannot save.

## How to keep a copy, or move to another device

Open Settings. **Save a copy** puts a small file named `ada-query-save` and the date in your downloads. It holds your closed cases, grades, extras, shipped action items, the game in progress and the lines you have read.

To use the copy, open the game in any browser, open Settings, choose **Load a copy** and pick the file. The game tells you what is in the copy first. Nothing changes until you choose **Replace my progress**. The copy then takes the place of the progress in that browser. Settings such as the text size stay as they are on that device.

The file never leaves your device unless you send it somewhere yourself.

## New versions of the game

A new version of the game reads the saves of the version before it. Your closed cases, grades and settings stay as they are.

A game in progress goes on from the same line, also when a new version adds a scene to that case or cuts lines from it. There is one exception. If a case has changed so much that the game cannot tell where you were, the game in progress in that one case starts again from the top, and the game tells you so. Closed cases and extras are kept.

The version number says when a save cannot be read at all. Only a change in the first number, e.g. from 1.4.0 to 2.0.0, means that older saves no longer work. The version is on the last line of Settings.

## How to erase your progress

Open Settings and choose **Erase all progress**, then tap the button a second time to confirm. This erases your closed cases, grades, extras, shipped action items, the game in progress and the list of lines you have read. It keeps your settings, e.g. the text size.

## For people who build the game

The save code is in `src/engine/save.ts`. The game uses two local storage keys, `objection-handling.save.v1` and `objection-handling.read.v1`. These names must not change, because a new name would hide every player's existing save.
