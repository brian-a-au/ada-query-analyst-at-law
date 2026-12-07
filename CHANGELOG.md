# Changelog

This file lists what changed in each release of Ada Query: Analyst at Law.

The version numbers follow [Semantic Versioning](https://semver.org/). In this game the three numbers mean the following.

- The first number changes when a release can no longer read the saved games of the release before it.
- The second number changes when a release adds cases or features.
- The third number changes when a release only fixes bugs or wording.

## 1.0.1 (2026-12-07)

Nothing changes in how the game plays. Saved games are not affected.

- The "page not found" page now checks the site's address more strictly before it builds the link back to the game.
- The game is now built with Node.js 26. If you build it yourself, you need Node.js 26 or newer.
- The live site is now published straight from the release workflow.

## 1.0.0 (2026-12-07)

This is the first public release. The game is complete, and you can play it at https://brian-a-au.github.io/ada-query-analyst-at-law/.

- The story has 24 cases in four seasons. Series A has eight cases, Series AI has four, Series B has eight and Pre-Seed has four.
- New Game+ ("The Case Studies") opens when all 24 cases are closed. It is a harder copy of every case, and it ends with the All-Hands.
- The title screen has the Data Dictionary, the Org Chart, Hunch's Memory, the Endorsements and the Gallery.
- The callouts are voiced. Each season has its own music, and each room has its own quiet sound.
- The whole game can be played with a keyboard. Settings has three text sizes, four text speeds and a switch for screen shake. [The accessibility page](docs/ACCESSIBILITY.md) says what was tested and what is known not to work.
- Settings and the crash screen now show the version number, so a bug report can say which release it is about.
- Saved games from the site as it was before this release still work. The save format has not changed.
