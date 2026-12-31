# Accessibility

[Back to the README](../README.md)

This page has three parts. The first part lists what the game does for players who use a keyboard, a screen reader, larger text or less motion. The second part is a walk-through for checking the game by hand with a screen reader. Anyone can run it. The third part is the accessibility statement. It says what was tested, what was not tested, what is known not to work, and how to report a problem.

## What the game does

### Keyboard

- You can play every case with the keyboard alone. The [Controls](../README.md#controls) table in the README lists the keys.
- Tab reaches every button. Enter or Space presses the button that has focus.
- While the Evidence Drive, a sheet or a full screen is open, Tab stays inside it. Esc closes it.
- When a statement or a question has finished typing and nothing has focus, focus goes to **Next** or **Present**. This happens only for a player who is using the keyboard.
- When the Log, the menu or the Evidence Drive closes, focus goes back to the button that had it before.
- In the Evidence Drive, the up and down arrows move through the list of items. While focus is inside an item's detail, the arrows belong to the detail, e.g., to a table that scrolls.
- The left arrow does nothing on the first statement of a testimony, the same as its greyed-out button.
- The arrow at the end of a waiting line is a button named "Next line", so Tab reaches it from the top bar.
- A box that scrolls takes focus while it has more to show, so the arrow keys can scroll it. Examples are the tables of a join and the log of a poll.
- On the case list, the seasons are a row of tabs. The left and right arrows, Home and End move between them, and Tab goes on to the cases of the season that is open. The list opens with focus on the case you are most likely to want next.
- Every page behind the title starts with its **Back** button. Focus starts there, except on the case list, and the Escape key does the same as the button.
- The shortcuts ignore a key that is held down, and they ignore a key pressed with Ctrl, Cmd or Alt.
- In the recap that ends Series C, focus starts on **Next** on each card. On the last card, focus starts on the rerun button and not on the button that closes the recap. Enter pressed once too often then shows the correction and closes nothing.

### Screen readers

- Each line of dialogue is written into a region that a screen reader announces. The part of a line that has not been typed yet is hidden from a screen reader.
- The verdict that is shown over the room is hidden from a screen reader, because the results page has the same words as its heading. Any key goes past it.
- In the Monday Slide Review, every part of a slide is a button with its text in its name, e.g., the footnote reads out in full. The row of marks has one label with the slide's number and the score so far.
- A shout such as "OBJECTION!" is announced at once.
- Credibility has a text form, e.g., "4 of 5".
- A chart has a label that reads out every value of every line.
- A rival's slide has a list of its values as text.
- A customer journey (Series C) is a numbered list of cards. Each card gives its channel, what happened, the time, its fields and the credit that the chosen model gives it. The credit is also written as one sentence under the cards, e.g., "Last touch: 100% to card 4 (Direct)." The models are a group of buttons, and the group marks the one that is chosen.
- In a triage (Series D Case II), the slider is a standard range control that the arrow keys move one day at a time, and it says which day is away. Each time it moves, one sentence says which cards fall over, e.g., "Without that day, card 3 falls over." Keep and Kill are a pair of choices named after their card.
- In an intent (Series D Case III), the phrases for each gap are a group of choices. When you pick one, the goal is read out with the phrase in it, and so is what each person says about it.
- The recap that ends Series C ("Your Series C, Unwrapped") is a set of cards. Each card has a heading, at most one more line or one numbered list, and one line that Hunch says. The last card lists who gets the credit as names with percentages. The same split is written as one sentence, e.g., "Last touch: 100% to Brad." The sentence is announced when you choose another model or press the rerun button, and so is the line that Hunch says about it. The models are a group of buttons that marks the one that is chosen, and the rerun button says whether it is pressed.
- In a join, lines join the rows that match. They are decoration: the result table and the sentence under it say the same, e.g., how many rows there are and how many are repeated.
- Buttons that show only a symbol have a name, e.g., "Next statement".
- Pictures of people, rooms and evidence are decoration. The words next to them carry the information, so the pictures are hidden from a screen reader.

### Seeing

- Settings has three sizes for the dialogue text, named Normal, Large and Larger. The setting is called **Dialogue size**. It changes the text in the dialogue box only. Evidence, puzzles, the Log and the menus keep their size. On a large window, all three sizes are bigger than on a phone.
- On a phone, the Evidence Drive shows its list or one item, so an item has the whole screen. When an item opens, focus moves to its name. Escape or **All evidence** goes back to the list, and focus returns to the same item.
- Charts do not rely on colour alone. From the second line on, each line has its own dash pattern and its own marker shape.
- The lines between the rows of a join are dashed when a row matches more than one, so they do not depend on colour alone.
- Evidence you already tried on a statement is marked with the words "TRIED HERE", not only with a colour.
- In a customer journey, a card you already tried is marked with the word "tried", and a card that is struck out is marked with a stamp in words. A card that no model can see has a dashed border and the words "No model sees this".
- In a triage, each card says "Stands" or "Falls over" in words, and each bar has its number beside it.
- On the last card of the Series C recap, each share is a number next to its bar, and the correction is a stamp in words ("Corrected by the data team"), not only a colour.
- Once Series C is closed, a sign on the title screen counts the days since. It is one image with a text alternative that reads the sign and its number ("Days since someone blamed attribution: 3"). It is not a control and takes no focus. On a phone it is in the menu beside Settings; while a saved game is waiting it is left out there, because the menu has no free place for it.
- In the Growth War Room (Series C), the sign and the poster on the wall are scenery. A line of dialogue says what the sign reads each time it changes, and the poster is an item in the Evidence Drive with its full text. On a phone the character covers the wall, so these words are the only way to read them.
- The layout is built for a 1280 by 720 laptop and for a 360 by 640 phone that is held upright. When a phone is held sideways, the game shows a notice that asks you to turn it upright. You can choose to play sideways anyway.

### Motion, sound and timing

- When the system asks for reduced motion, the game turns its movement down. This covers the screen shake, the idle movement of the characters, the animation of the credits, the camera in the season scenes and the way a recap card and its stamp arrive. The characters do not blink, one pose changes to the next without a fade, the lawyers and the judges make no gestures, and the camera does not move. One shot changes to the next with a plain cut, and one menu page to the next without movement. It also turns off phone vibration.
- When a lie breaks, the light in the room changes and the false sentence falls apart on the screen. Nothing flashes more than three times in one second. With reduced motion, the sentence is struck out and nothing moves. The **Shake & vibration** setting also stops the camera at this moment. The sentence is hidden from screen readers, because they have already read it as testimony.
- Settings has a switch for screen shake. The same switch covers phone vibration.
- Settings has four volume sliders: everything, music and room tone, voices, and effects. Each is a standard range control that the arrow keys move, and it says its level as a percentage, or "Off". You can turn the music off and keep the voices. The music gets quieter while a character shouts. No sound plays before your first tap or key press.
- In every case, a painted picture shows what really happened once the case is broken. It has a caption and a text description. It stays until you tap, press a key or press **Continue**. If Auto-play is on, it moves on after at least five seconds.
- Each season opens and closes with a short scene of two or three pictures. Every picture has a caption, which a screen reader reads aloud. The scene moves on by itself. A tap or a key goes to the next picture, and the Skip button or the Escape key ends the scene. You can watch a scene again in the Gallery.
- Auto-play is off until you turn it on, in the menu or with the A key. It moves lines on by themselves at one of three speeds, and it stops at every statement and question. The time does not run while a panel is open. The A key and the **AUTO** tag on the text box stop it. It does not know how long a screen reader needs for a line, so leave it off when you use one.
- Settings has four text speeds. The fastest, Instant, shows a whole line at once.
- When a full screen arrives during play, e.g., the game over screen, you cannot tap or click its buttons for the first third of a second. This stops a tap that you meant for a line of dialogue from pressing a button on the new screen. The keyboard is not held back.
- Nothing in the game has a time limit. A witness says one extra line if a statement waits for 30 seconds, and that line costs nothing.
- Press, Watch and Define are free. A wrong answer that you repeat on the same question costs nothing the second time.

## Screen reader walk-through

This walk-through takes about 15 minutes. Run it with VoiceOver and Safari on a Mac, or with NVDA and Firefox on Windows. Each step gives the VoiceOver key first and the NVDA key after it.

### Before you start

Build the game and serve it on your own computer:

```bash
npm run build
npm run preview
```

Then open `http://localhost:4173` in a new private window, so that no saved game changes what you hear.

Write down what you hear at each step that says "Expect". When it differs, note the step number, the browser and its version, and the screen reader and its version. A difference is a problem to report (see [How to report a problem](#how-to-report-a-problem)).

VoiceOver setup:

1. In Safari, open Settings, then Advanced, and turn on **Press Tab to highlight each item on a webpage**. Without it, Tab skips buttons.
2. Press Command+F5 to turn VoiceOver on. VoiceOver keys hold Control and Option together. This page writes that as VO.

NVDA setup:

1. Start NVDA (Control+Alt+N).
2. The game's shortcuts are single letters. NVDA takes single letters in browse mode, so press NVDA+Space to switch to focus mode when a step uses a letter key.

### Steps

1. Load the page. Expect the page title, "Ada Query: Analyst at Law".
2. Press Tab until you reach **Start**. Expect "Start, button". Press VO+Space or Enter.
3. Expect the list of cases. Press Tab until you reach the first case, and press VO+Space or Enter.
4. Press Space to go through the opening lines. Expect each line to be read once it is on screen.
5. Press Tab until you reach **Evidence Drive**. Expect "Evidence Drive, button". Press VO+Space or Enter. Expect focus to move into the drive. Press Tab several times. Expect focus to stay inside the drive.
6. Press Esc. Expect the drive to close.
7. Go on to the practice round with Hunch. Expect each statement to be read. Press Right Arrow. Expect the next statement.
8. Press P to press a statement. Expect the shout to be read, and then the witness's answer.
9. Press E on a statement, choose an item that does not disprove it with Up and Down, and press Enter. Expect the line about the wrong answer. In the practice round it costs nothing.
10. Go on to the first testimony after the practice round, and present wrong evidence once. Press Tab until you reach the top bar, and read Credibility with VO+Right Arrow, or with Down Arrow in NVDA's browse mode. Expect "Credibility" and the bars left, e.g., "4 of 5".
11. Press L. Expect the dialogue log to open, with the lines so far. Press Esc.
12. Press Esc again to open the menu. Press Tab until you reach **Dialogue size**, and choose **Larger**. Expect the dialogue text to grow, and no text to be cut off.
13. Reach the first chart of the case. Read it with VO+Right Arrow or Down Arrow. Expect "Line chart", and then every value.

## Accessibility statement

The aim is for Ada Query: Analyst at Law to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA. The game does not claim to meet them yet, because it has not been checked with a screen reader. This statement was last updated on December 30, 2026.

### What was tested, and with which tools

- The browser test (`npm run play:browser`, in `tools/play/play.mjs`) plays whole cases in Chromium by clicking the buttons a player would click. By default it plays one case from each season and one New Game+ copy.
- The browser test runs axe-core 4.14, through @axe-core/playwright, on the first screen of each kind. It uses the WCAG 2.1 A and AA rules, and no rule is turned off. The test fails on any violation. On December 30, 2026 it played every case on the desktop size (1280 by 800) and on the phone size, and it found none.
- Before each click, the browser test checks that the button is on screen, that nothing covers it, and that it is at least 24 pixels wide and tall.
- On the first screen of each kind, the browser test also checks that the main boxes fit the window from side to side. On a Chart Crimes slide it checks that every part you can tap is at least 24 pixels wide and tall.
- The customer journey screen is first used in Series C Case 1. The browser test plays it there and through a test case (`tests/fixtures/journey.ts`), on both sizes. On each journey it runs axe, checks that every card and every model button is at least 24 pixels wide and tall, checks that the model switcher and the buttons under the row are on screen, and checks that switching the model changes the credit and costs no Credibility. Each card has a number, the credit a model gives is written on each card and in one sentence under the row, and a card that was tried or struck out is marked with words, not only with a colour.
- The triage and intent screens are played in Series D Cases II and III and through two test cases (`tests/fixtures/triage.ts` and `tests/fixtures/intent.ts`), on both sizes. On each, the browser test runs axe, checks that every control is at least 24 pixels wide and tall, and checks that the question and the buttons are on screen. It moves the slider to every day with the keyboard and checks that the cards that fall over are the ones the numbers say. It tries every phrase, and checks that neither the slider nor a phrase costs Credibility.
- The recap that ends Series C is played by the browser test at the end of Series C Case 8, on both sizes. On every card it runs axe, checks that the card and the buttons under it are on screen without scrolling, and checks that every button is at least 24 pixels wide and tall. On the last card it chooses each model, checks that the split changes and is written as a sentence, presses the rerun button, and checks that the split changes again and that the stamp appears.
- The browser test opens a closed case's file and starts one of its parts, on both sizes. It runs axe on the file, on the menu (phone size) and on a line while auto-play is on, checks that the buttons on the file are at least 40 pixels tall, and checks that auto-play waits while the Evidence Drive is open.
- The browser test opens every season on the case list, on both sizes. It checks that nothing makes the page scroll sideways, that the arrow keys change the season and that focus follows, and it runs axe there.
- The browser test opens every page behind the title, the bar at the top of a case, the Log, a results page and a game over, on both sizes. It runs axe on each. It checks that a page opens at its top with **Back** on screen, that the Escape key leaves it, that nothing scrolls sideways and that no words run out of a button.
- The browser test moves the volume sliders in the Menu, on both sizes. It runs axe there, and it checks that a slider keeps focus when it moves, that its level is saved and that it fits the sheet.
- The browser test plays one deck of the Monday Slide Review, on both sizes. It runs axe on a slide, on an answer and on the result. On every slide it checks that each part is at least 24 pixels wide and tall and that the buttons are on screen without scrolling.
- With `--phone`, the browser test makes the same checks, axe included, at 360 by 640 with touch. This is the smallest phone that the layout is built for. It also turns the phone sideways and checks the notice. It checks that an item of evidence gets at least 60% of the screen height, that its buttons are at least 40 pixels wide and tall, and that no button's words in a puzzle run to a second line.
- With `--webkit` or `--firefox`, the browser test plays in WebKit or in Firefox. On December 30, 2026 it played every case in WebKit on the phone size and in Firefox on the desktop size. Every case closed, and no check failed.
- An earlier audit checked keyboard focus and colour contrast on the title screen, the menus and the play screens. Its fixes are in the game. Examples are the "Next line" button, the focus that moves to **Next** or **Present**, and the scrolling boxes that take focus.

### What was not tested

- The game has not been checked with a screen reader. The markup gives a screen reader the text listed under [Screen readers](#screen-readers), but what a screen reader does with it is not known. The walk-through above is the way to check. If you run it, report what you find.
- The Safari and Firefox apps were not checked. The browser test plays in WebKit, which is the engine of Safari, but WebKit in a test is not Safari on a phone. In CI the browser test plays a few cases in WebKit and in Firefox, and the rest in Chromium.
- No test checks colour contrast for every text colour on every background. axe checks the contrast of the screens it scans.
- Windows High Contrast and other forced colours were not checked.
- Browser zoom, and a text size set in the browser, were not checked. Only the game's own **Dialogue size** setting was.
- The game was checked on an emulated phone, not on a phone itself, and not with a phone's screen reader.

### What is known not to work

- Dialogue is typed onto the screen a few letters at a time. A screen reader may read a line in pieces, or may read it late. Settings has a text speed named Instant, which puts a whole line on screen at once.
- The name of the speaker is shown above each line, but it is not part of the text that is announced. A screen reader user has to move to the name to hear who is talking.
- Pictures of evidence have no text description. The name and the detail of each item hold everything needed to solve a case, and a picture never shows a number that the text does not.
- In an investigation, the pins on the room picture are buttons in a list, so the keyboard reaches each one. A screen reader user does not learn where a pin is in the room. No case needs that to be solved.
- On a phone, a customer journey is a list that scrolls from top to bottom. About two and a half cards fit on a 360 by 640 screen at once. The model buttons and the buttons under the list stay on screen.
- A character's pose, e.g., a nervous look, is not described. A tell found with **Watch** is described in the line that follows it.
- A phone held sideways does not work well. The dialogue box covers the witness. In an investigation some pins sit under the panel, and you cannot tap them. The notice that asks you to turn the phone is the only help.
- A small window with a high browser zoom has the same problems as a phone held sideways, e.g., 200% zoom on a 1280 by 720 laptop. It gets no notice.
- No setting changes the size of text outside the dialogue box. In a window larger than a laptop's, all text and all buttons grow with the window.
- The game needs JavaScript. Without it, the page shows a short notice and nothing else.
- Sound effects, music and voices have no captions of their own. Every shout and every spoken ruling is also shown as text. Most characters also make a short sound when their mood changes, e.g., a chuckle or a "Hmm". When a lie breaks, the witness cries out, the gallery gasps and the music changes. These sounds are not written on the screen. The picture shows the same moment with a new face, a change of light and the next line, and no puzzle depends on a sound.

### How to report a problem

Open an issue on the repository, and put "Accessibility" at the start of its title. Say which case and which screen it is about, what you did, what you expected, and what happened. Give your browser and its version, and your screen reader or other assistive technology and its version. Give the version of the game too. It is on the last line of Settings.
