# Word Circle

A phone-first, bilingual party game collection with Spy, Charades / 你比我猜, Three-round guessing / 三轮猜词, Secret Wink / 秘密眨眼, Mafia / 黑手党, Secret Sketch / 秘密画手, Word Detour / 绕词猜猜, Forehead Clues / 额头猜词, Category Circle / 词类接龙, and Blend In / 跟着演. No dependencies or accounts.

## Run locally

Run `npm start` (requires Python 3 and Node/npm), then open http://localhost:8080.
Alternatively, run `python3 -m http.server 8080 --bind 0.0.0.0`.

To play on your phone, connect the phone and computer to the same Wi-Fi, find the computer's local IP in its Wi-Fi settings, and open `http://YOUR-COMPUTER-IP:8080` in Chrome. Keep the server running. Allow local network access if prompted. Stop the server with Ctrl+C.

## Offline use

For offline use on a phone, serve this folder on an HTTPS static host. Visit once online and wait for “Ready to play offline.” Then reopen the same address offline. Localhost supports offline caching for desktop testing, but a phone visiting a plain HTTP Wi-Fi address does not. No external fonts, APIs, or runtime dependencies are used. An in-progress game is deliberately not saved across reloads; settings and recent word selections are saved when browser storage is available.

When updating deployed files, bump the cache name in `sw.js` so returning devices download the new assets. Deploy `index.html`, `style.css`, `app.js`, `i18n.js`, `game.js`, `charades.js`, `three-round.js`, `three-round-vocabulary.js`, `wink.js`, `mafia.js`, `sketch.js`, `sketch-vocabulary.js`, `detour.js`, `forehead.js`, `circle.js`, `blend.js`, `blend-prompts.js`, `circle-categories.js`, `detour-cards.js`, `vocabulary.js`, `vocabulary-expansion.js`, `vocabulary-expansion-2.js`, `sw.js`, `manifest.webmanifest`, and `icon.svg` together.

## Rules and defaults

- Use the header’s English / 简体中文 button to change the entire interface. This preference is saved separately from the word language and can be changed during a game without resetting roles or the timer.
- Five players (3–30), one spy, both languages, Medium vocabulary.
- Spies either receive no word and know their role, or receive a related word without a role label.
- Simplified Chinese always includes tone-marked pinyin.
- Each player reveals privately, then hides the screen before handing off.
- Choose unrestricted descriptions (default), exactly one clue word, or questions to the next player. In question mode, Player 1 asks Player 2 about their word, and so on, with the last player asking Player 1. Each question is answered before moving on. No mode permits saying, spelling, or translating the secret word. A Chinese clue word may contain multiple characters.
- Choose 1–20 clue turns per person (default 1). The phone tracks each turn around the circle; every person asks and answers once per trip in question mode. Complete all configured turns before discussion and voting. Clue settings are saved and survive language changes; replay resets progress. Players track voting and eliminations aloud. Any spies remaining at the end win; otherwise the group wins.
- Optional timed discussion lasts 1–20 minutes (initially 5), with pause/resume. Finish the clue turns or reach the deadline, whichever comes first, then vote. Pausing also pauses turn advancement. Completion freezes the timer; time expiry blocks further clues and prompts voting without exposing secrets.
- The results reveal needs confirmation. No automatic winner is claimed because voting happens offline.

## Development

`npm test` runs the game logic and translation checks with Node's built-in test runner. For browser regression checks, start the server and open `/tests/browser.html` in a fresh browser profile; the checks exercise both languages, both game modes, timer state, dialogs, and persistence, and overwrite that profile’s saved game settings. `node --check app.js` checks browser entry-point syntax.

`game.js` contains independent game rules. `vocabulary.js` combines the original 20 pairs per difficulty with 300 additional pairs per difficulty from `vocabulary-expansion.js`, and another 300 pairs per difficulty from `vocabulary-expansion-2.js`, for 620 per level and 1,860 total. The first expansion has 30 themed groups of five words per level; each group supplies ten distinct related pairings. The second expansion adds 300 entirely new words per level (900 total), arranged into 75 groups of four. Each group supplies four adjacent pairs, including the last word paired with the first. Existing pair IDs remain unchanged. All words include English, Simplified Chinese, and tone-marked pinyin. `app.js` contains screens and interaction; `i18n.js` contains English and Simplified Chinese interface text. `style.css` contains shared styling for future games.

Manual browser checks: complete both spy modes, all three languages, and both discussion modes; verify the handoff contains no secret; switch tabs while a word is shown; test timer pause/resume and expiration; cancel and confirm results; reload offline after an HTTPS visit. Test small phone widths and large text settings.

## Charades / 你比我猜

Use the Spy / Charades switcher at the top of any game screen. Your selection is remembered on reload. Switching during a round asks before ending it; switching from settings or results opens the other game immediately. Choose Charades to begin. Pick English, Chinese (with pinyin), or both. Hold the phone facing your friends so only they can see the word. After a three-second countdown, friends mime each prompt without speaking or spelling; a friend taps Correct or Pass. Guess as many as possible in 60 seconds. The timer continues while the tab is hidden. Results show the score, passes, and reviewed words; Next round starts a fresh shuffled deck. The 1,514-prompt deck combines the original actions with every word from all three Spy difficulty levels, deduplicated by English and Chinese text. This includes challenging abstract words. All prompts include pinyin, work offline, and do not repeat within a round. Finishing the deck ends the round early.

## Three-round guessing / 三轮猜词

Choose Three rounds in the game switcher. Split into teams A and B and enter a shared deck size (default 30, any whole number from 1 to the available prompt count) from the 3,014-prompt bilingual library (1,034 easy, 990 medium, 990 hard). Choose a balanced mix (the default: about ¼ easy, ½ medium, ¼ hard), one difficulty for the whole deck, or custom counts per level. The default 30-card deck has 8 easy, 15 medium, and 7 hard cards. Custom counts determine the total size; each level shows its available limit. Very large balanced decks fill from other levels when one pool runs out. Difficulty follows the existing vocabulary ratings; original mime-only prompts are easy, and cross-level duplicates use the easiest rating. Replay preserves the chosen counts. `three-round-vocabulary.js` adds 500 unique prompts per level, each with English, Simplified Chinese, and tone-marked pinyin. The expanded library powers Three rounds and supplies selected prompts to Secret Sketch; Spy and Charades keep their existing libraries. Each team takes 60-second turns, rotating clue-givers within the team. Only the clue-giver sees the phone. Correct guesses score one point and remove the card for this round; passes return the card to the back. Unguessed cards remain available after time expires.

1. Describe freely without saying, translating, or spelling the answer.
2. Give one clue word per card; repetition is allowed, extra words and gestures are not.
3. Act silently without words, sounds, or spelling.

Each round ends only when every card has been guessed. The exact same deck is reshuffled for the next round, with the other team starting a fresh 60-second turn. Scores accumulate over all three rounds; final results show each round’s scores, totals, and the winning team or a tie. Handoff screens hide cards until the next clue-giver starts. Language changes preserve the timer and game state. The game works offline after assets are cached.

## Secret Wink / 秘密眨眼

For 3–30 players: one secret Messenger, one secret Detective, and everyone else a Contact. Pass the phone to view and hide each role. The timer starts only after everyone is ready, and defaults to Contacts + 1 minutes (customizable from 1–60). The Messenger must identify and wink at every Contact. Each Contact waits briefly, then says “Message received” once; record their player number on the phone. All Contacts must acknowledge before the deadline for their team and the Messenger to win. The Detective can make one accusation at any time, including when spotting a wink: correct wins immediately, wrong loses immediately. Timeout is a Detective win. Players judge physical signals and record spoken actions promptly; the app cannot detect winks. Language changes preserve roles and the deadline, and leaving a revealed role hides it.

## Mafia / 黑手党

For 4–30 players plus one non-playing moderator (excluded from the player count). Suggested roles update with the player count: one Mafia per four players, rounded down with a minimum of one; one Doctor from 6 players; one Detective from 7 players. Customize the Mafia count and toggle either special role independently; ordinary Villagers fill the remaining seats. Manual changes stay fixed until “Use suggested roles” is selected. Mafia must start as a minority, with at least one ordinary Villager.

Pass the phone to reveal and hide each role privately, then give it to the moderator. Night controls show the living roles and are only for the moderator. Everyone closes their eyes; wake Mafia together to choose a non-Mafia target, then Doctor to protect any living player (self and consecutive protection allowed), then Detective to check one other living player. Each role goes back to sleep before the next wakes. The moderator privately signals the investigation result; the app allows one check per night. Actions resolve simultaneously, including actions by players targeted that night. Dead special roles no longer act. Hiding or leaving the moderator screen conceals roles and choices without losing progress; this privacy gate is not a password lock.

Dawn publicly announces the eliminated player or that nobody was eliminated, without disclosing roles, protection, or investigation. Living players discuss and vote aloud. Record the final vote, or no elimination for an agreed skipped vote or a tied revote. The village (including Doctor and Detective) wins once all Mafia are eliminated; Mafia wins at parity or majority among living players. Eliminated players stay silent and roles are revealed only at game end. Replay keeps settings and reshuffles roles. Both interface languages and offline use are supported.

## Secret Sketch / 秘密画手

A moderator-free drawing and bluffing game played with one shared sheet of paper and pens, ideally a different colour per player. Defaults: 5 players (3–30), easy vocabulary, bilingual words, 2 drawing rounds (1–5), category hints on, and a final word guess on. All settings are adjustable and saved separately from the other games. `sketch-vocabulary.js` selects 60 drawing prompts per difficulty from the shared bilingual library: familiar objects/actions, more detailed subjects, and abstract concepts. Chinese words include pinyin. Up to 30 recent prompts are avoided when possible.

Pass the phone privately: everyone receives the same word except exactly one Bluffer, who only learns their role. With hints enabled, all players see the same broad category. Hide the prompt before passing; leaving the tab or locking the phone hides revealed secrets. No moderator knows the answer in advance.

The app chooses a starting seat and tracks one continuous pen stroke per player per round, in numbered seating order. The drawing stays on paper. No erasing, letters, numbers, or saying the word. After the configured rounds, discuss without naming the word and vote simultaneously for one other player. Record the most-voted player; a tie or an incorrect accusation wins for the Bluffer.

If the Bluffer is identified, the informed artists win unless the final-guess option is enabled. In that case, the Bluffer speaks one guess before anyone reveals the answer. Confirm the guess is final to reveal the word, then the group judges it: an equivalent English or Chinese answer wins for the Bluffer; otherwise the artists win. Public drawing, voting, and guessing screens never show the secret word. Replay retains settings and deals new roles and a fresh prompt. Works offline once cached, with both interface languages.

## Word Detour / 绕词猜猜

An original forbidden-word team guessing game with 30 freshly authored cards at each of three difficulty levels. The answer/forbidden-list combinations are written for this site using ordinary bilingual vocabulary; no commercial card text, artwork, or branding is included. Each card has an answer and five possible forbidden concepts, all with English, Simplified Chinese, and pinyin. Choose three forbidden words (the first three) or all five.

Defaults: 6 players, 2 teams, easy cards, bilingual display, 60-second turns, 3 turns per team, 3 forbidden words, and free passes. Customize 4–30 players, 2–4 teams (at least two players each), 30–180 seconds, 1–20 turns per team, difficulty, language, forbidden count, and pass penalty. Settings are saved separately. Players are assigned alternately to teams A–D, keeping team sizes within one player of each other. The roster shows numbered seats; each team rotates its clue-giver on successive turns.

The clue-giver and one opponent monitor view the card privately; the clue-giver’s teammates guess aloud. Describe the target without saying it, any part or form of it, or any displayed forbidden concept (including translations). No spelling, initials, sound-alike clues, gestures, or pointing. Use the selected language, or either language in bilingual mode. The monitor judges clues; no speech recording or automatic speech checking is used. Guessers may say any words.

Correct guesses earn +1; forbidden clues cost −1; passes score 0 or −1 according to settings. The timer uses elapsed wall time and continues when a card is hidden or the app is backgrounded. Leaving the page conceals the live card until explicitly shown again. At timeout, late scoring is rejected and the unfinished card is discarded for 0 points. Scores may be negative. Cards do not repeat until the selected deck is exhausted; it then reshuffles without immediately repeating the previous card. A turn summary shows attempted cards and points. Every team receives the same number of turns; highest score wins and ties remain ties. Replay preserves settings and resets scores. The game works offline after caching.

## Forehead Clues / 额头猜词

An original screen-out guessing game using this site’s bilingual vocabulary and interface, without commercial decks, artwork, or branding. Hold the phone at your forehead or facing friends so only the clue-givers see the word. Unlike the quick Charades mode, this game supports numbered players, difficulty selection, configurable clue styles, equal timed turns, and an individual scoreboard.

Defaults: 4 players, easy words, bilingual display, spoken descriptions, 60 seconds per turn, and 1 turn per player. Customize 2–30 players, easy/medium/hard vocabulary (1,034/990/990 prompts), English/Chinese/both, spoken descriptions/silent acting/either, 30–180 seconds, and 1–10 turns per player. Chinese includes pinyin. Settings are saved independently. Words do not repeat until the selected difficulty pool is exhausted, when it reshuffles without immediately repeating the last word.

The handoff screen reveals no word. Start a three-second orientation countdown, face the screen toward friends, then guess as they give clues. The guesser never looks at the live screen. In spoken mode, no saying/translating/spelling the answer, parts of it, sound-alike hints, or gestures. Silent mode allows gestures but no speech, sounds, letters, or pointing at the answer. Combined mode allows either kind of clue with the same answer restrictions. A friend taps Correct (+1) or Pass (0); no motion controls or device permissions are needed.

All players guess in numbered order, repeated for the chosen rounds. The timer starts after the orientation countdown and uses elapsed wall time, including time in the background. Leaving the app or hiding the word conceals it until a friend explicitly reveals it; this does not pause the timer. Late taps cannot score. Unfinished words are discarded for 0 points. Review attempted words at the end of each turn; the final scoreboard declares the highest scorer or tied winners. Replay keeps settings and resets scores. Live cards use large text with a compact landscape layout. English and Chinese interfaces and offline caching are supported.

## Category Circle / 词类接龙

An original oral category game with 20 authored prompts per difficulty (60 total), all in English and Simplified Chinese with pinyin. No commercial prompt lists, artwork, or branding are used. Defaults: 5 players, easy categories, bilingual display, no starting-letter restriction, and 15 seconds per answer. Customize 2–30 players, easy/medium/hard categories, display language, timed or untimed turns, and 5–120 seconds per answer. Settings are saved separately.

Starting letters are optional. English mode requires an English answer beginning with the displayed letter (ignore an initial a/an/the). Pinyin mode requires a Chinese answer whose first syllable starts with that letter; ignore tones, and count zh/ch/sh as Z/C/S. Category display language is independent of this rule. Without a letter, agree on English, Chinese, or both before play. Random letters come from per-category shortlists, and the ready screen allows a fresh category draw before starting. Categories do not repeat until the pool is exhausted.

All players see one category and one optional letter. Follow numbered order, saying a new item each turn. The group judges validity and remembers earlier answers; translated or slightly altered repeats do not count. Tap Accept answer to rotate to the next player and reset their timer. The app does not transcribe or validate spoken answers. Pause/resume is available to settle disputes. Confirming that someone has no valid new answer eliminates them and ends the category. The confirmation pauses a running timer; cancelling resumes its remaining time.

Timeout also eliminates the current player and rejects late acceptance. A timer continues in the background but stops after one elimination, waiting for the group to start a new category. The next surviving player after the eliminated seat starts; previously eliminated players are skipped. New categories reset the answer count and repetition rule. The last survivor wins, with an elimination history and replay preserving settings. Untimed mode has no expiry and uses group-confirmed eliminations. The game works offline once cached.

## Blend In / 跟着演

An original simultaneous-action bluffing game with 54 authored bilingual instructions, no commercial prompts, artwork, branding, or props. Each difficulty has 18 instructions: six pointing prompts, six finger signals, and six poses/expressions. Easy prompts give direct actions; medium prompts introduce preferences and expressive acting; hard prompts add conditions, simple number rules, and subtler scenarios. Difficulty applies to instructions rather than a word deck. All instructions include English, Simplified Chinese, and pinyin.

Defaults: 5 players, easy difficulty, all action types mixed, bilingual instructions, 3 rounds, and a 5-second countdown. Customize 3–30 players, difficulty, language, mixed/pointing/fingers/poses, 1–10 rounds, and a 3–10-second countdown. Settings are saved independently. Number seats before play. Finger signals use zero to five; subjective answers may differ among informed players.

Privately pass the phone: exactly one randomly selected Bluffer sees only their role and the broad action type. All other players see the same specific instruction. Nobody acts or reads it aloud yet. Hide before passing; leaving a revealed screen hides it without advancing the handoff. After everyone is ready, put the phone where all can see the shared countdown. At the action signal, respond together and hold the response briefly. The Bluffer watches and tries to imitate a plausible action. Stay silent and do not change your response after seeing others.

Then discuss without reading out the instruction and vote simultaneously for one other player. Record the most-voted player or a tie. A correct accusation wins the round for the informed group; an incorrect accusation or tied vote wins for the Bluffer. The confirmation reveals both the instruction and the Bluffer. Each new round deals a new instruction and randomly chooses a Bluffer, resetting private handoffs. Instructions avoid repeats until the selected pool is exhausted, with no immediate repeat when it refills. Public ready/countdown/action/vote screens never show the specific instruction. The countdown uses elapsed wall time and never automatically votes or reveals roles. The final history tallies round outcomes, not fixed teams. Replay preserves settings and starts fresh. Both interface languages and offline caching are supported.
