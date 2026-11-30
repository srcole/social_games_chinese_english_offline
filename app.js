import { blendDefaults, validateBlend, createBlend, advanceBlendReveal, startBlendAction, syncBlend, beginBlendVote, voteBlend, nextBlendRound } from './blend.js';
import { circleDefaults, validateCircle, createCircle, drawCircleCategory, startCircleRound, expireCircle, acceptCircleAnswer, failCircleAnswer, pauseCircle, resumeCircle, nextCircleRound } from './circle.js';
import { foreheadDefaults, validateForehead, createForehead, foreheadTurn, startForeheadTurn, syncForehead, markForehead, advanceForehead } from './forehead.js';
import { detourDefaults, validateDetour, createDetour, detourTurn, startDetourTurn, expireDetour, markDetour, advanceDetour } from './detour.js';
import { sketchDefaults, validateSketch, createSketch, startSketch, sketchTurn, advanceSketch, voteSketch, revealSketchGuess, judgeSketchGuess } from './sketch.js';
import { mafiaDefaults, createMafia, startMafiaNight, investigateMafia, resolveMafiaNight, voteMafia } from './mafia.js';
import { createWink, startWink, expireWink, actWink } from './wink.js';
import { threeLevels, threePools, threeWordCount, defaultThreeCounts, createThreeRound, startThreeTurn, expireThreeTurn, markThreeCard, advanceThreeTurn, threeTotals } from './three-round.js';
import { charadesWords, createCharades, markCharades } from './charades.js';
import { defaults, validate, createGame, remainingSeconds, beginSpyClues, spyClueTurn, advanceSpyClue } from './game.js';
import { translate } from './i18n.js';

const app = document.querySelector('#app');
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
let uiLanguage = read('wc-ui-language', 'en') === 'zh' ? 'zh' : 'en';
const t = (key, values) => translate(uiLanguage, key, values);
let settings = { ...defaults, ...read('wc-settings', {}) };
try { validate(settings); } catch { settings = { ...defaults }; }
let recent = read('wc-recent', []);
if (!Array.isArray(recent)) recent = [];
let game = null, player = 0, screen = 'setup', deadline = null, interval = null, paused = null;
let offlineStatus = 'offlineDefault';
let setupError = null;

function updateChrome() {
 document.documentElement.lang = uiLanguage === 'zh' ? 'zh-Hans' : 'en';
 document.title = t('title');
 document.querySelector('meta[name="description"]').content = t('description');
 document.querySelector('#brand-name').textContent = t('brand');
 document.querySelector('.brand').setAttribute('aria-label', t('home'));
 document.querySelector('.tag').textContent = t('tag');
 const switcher = document.querySelector('#ui-language');
 switcher.textContent = uiLanguage === 'en' ? '简体中文' : 'English';
 switcher.lang = uiLanguage === 'en' ? 'zh-Hans' : 'en';
 switcher.setAttribute('aria-label', t('languageSwitch'));
 document.querySelector('#footer-text').textContent = t('footer');
 document.querySelector('#offline').textContent = t(offlineStatus);
}
function show(html) {
 app.innerHTML = gamePicker() + html;
 bindPicker();
 app.tabIndex = -1;
 app.focus({ preventScroll: true });
 window.scrollTo(0, 0);
}
function choice(key, options) {
 return `<div class="segmented" role="group" aria-label="${t(key)}">${options.map(([value, label]) => `<button type="button" data-key="${key}" data-value="${value}" aria-pressed="${settings[key] === value}">${t(label)}</button>`).join('')}</div>`;
}
let selectedGame = read('wc-game', 'spy');
if (!['spy', 'charades', 'three', 'wink', 'mafia', 'sketch', 'detour', 'forehead', 'circle', 'blend'].includes(selectedGame)) selectedGame = 'spy';
let threeSize = 30, threeMode = 'mixed', threeCounts = defaultThreeCounts();
function gamePicker() {
 return `<div class="game-picker"><label for="game-select">${t('gameChoice')}</label><select id="game-select">${['spy', 'charades', 'three', 'wink', 'mafia', 'sketch', 'detour', 'forehead', 'circle', 'blend'].map(mode => `<option value="${mode}" ${selectedGame === mode ? 'selected' : ''}>${t(mode + 'Option')}</option>`).join('')}</select></div>`;
}
function bindPicker() {
 const picker = document.querySelector('#game-select');
 picker.onchange = () => {
  const mode = picker.value;
  if (mode === selectedGame) return;
  // Keep the current game selected until a pending switch is confirmed.
  picker.value = selectedGame;
  const switchGame = () => {
   if (screen === 'setup') captureSettings();
   selectedGame = mode;
   save('wc-game', selectedGame);
   setupError = null;
   setup();
  };
  if (game && !['results', 'charadesResults'].includes(screen) && game.phase !== 'finished') {
   confirmAction('endTitle', 'switchGameText', 'switchGame', switchGame);
  } else switchGame();
 };
}
function setup() {
 document.body.classList.remove('charades-playing', 'forehead-playing');
 if (selectedGame === 'blend') return blendSetup();
 if (selectedGame === 'circle') return circleSetup();
 if (selectedGame === 'forehead') return foreheadSetup();
 if (selectedGame === 'detour') return detourSetup();
 if (selectedGame === 'sketch') return sketchSetup();
 if (selectedGame === 'mafia') return mafiaSetup();
 if (selectedGame === 'wink') return winkSetup();
 if (selectedGame === 'charades') return charadesSetup();
 if (selectedGame === 'three') return threeSetup();
 screen = 'setup';
 clearInterval(interval);
 game = null;
 show(`<section class="intro"><span class="eyebrow">${t('introLabel')}</span><h1>${t('introTitle')}</h1><p>${t('introText')}</p><div class="mask" aria-hidden="true">••</div></section>
 <form id="settings" novalidate><div class="card"><h2 class="section-title">${t('settingsTitle')}</h2><div class="grid"><div><label for="players">${t('players')} <span style="font-weight:400">· 3–30</span></label><input id="players" name="players" type="number" min="3" max="30" value="${settings.players}" required inputmode="numeric"></div><div><label for="spies">${t('spies')}</label><input id="spies" name="spies" type="number" min="1" max="${settings.players - 1}" value="${settings.spies}" required inputmode="numeric"></div></div>
 <div class="field"><span class="field-label">${t('language')}</span>${choice('language', [['en', 'english'], ['zh', 'chinese'], ['both', 'both']])}<p class="hint">${t('chineseHint')}</p></div>
 <div class="field"><label for="difficulty">${t('difficulty')}</label><select id="difficulty" name="difficulty"><option value="easy">${t('easy')}</option><option value="medium">${t('medium')}</option><option value="hard">${t('hard')}</option></select></div>
 <div class="field"><span class="field-label">${t('spyMode')}</span>${choice('spyMode', [['blank', 'blank'], ['related', 'related']])}<p id="spy-hint" class="hint"></p></div></div>
 <div class="card"><h2 class="section-title">${t('spyClueSettings')}</h2><label for="clueMode">${t('spyClueMode')}</label><select id="clueMode">${['description', 'word', 'questions'].map(mode => `<option value="${mode}">${t('spyClueMode_' + mode)}</option>`).join('')}</select><p id="clue-hint" class="hint"></p><div class="field"><label for="clueTurns">${t('spyClueTurns')}</label><input id="clueTurns" type="number" min="1" max="20" step="1" value="${settings.clueTurns}" required inputmode="numeric"><p class="hint">${t('spyClueCountHint')}</p></div></div>
 <div class="card"><h2 class="section-title">${t('discussionTitle')}</h2>${choice('discussion', [['rounds', 'rounds'], ['timer', 'timer']])}<div id="minutes-field" class="field"><label for="minutes">${t('minutes')}</label><input id="minutes" name="minutes" type="number" min="1" max="20" value="${settings.minutes}" required inputmode="numeric"></div><p id="discussion-hint" class="hint"></p></div>
 <p id="error" class="error" role="alert">${setupError ? t(setupError) : ''}</p><button class="primary" type="submit">${t('start')}</button><p class="hint center">${t('seating')}</p></form>`);
 bindPicker();
 document.querySelector('#difficulty').value = settings.difficulty;
 document.querySelector('#clueMode').value = settings.clueMode;
 const hints = () => {
  document.querySelector('#clue-hint').textContent = t('spyClueRule_' + settings.clueMode);
  document.querySelector('#spy-hint').textContent = t(settings.spyMode === 'blank' ? 'blankHint' : 'relatedHint');
  document.querySelector('#minutes-field').hidden = settings.discussion !== 'timer';
  document.querySelector('#minutes').disabled = settings.discussion !== 'timer';
  document.querySelector('#discussion-hint').textContent = t(settings.discussion === 'rounds' ? 'roundsHint' : 'timerHint');
 };
 hints();
 document.querySelector('#clueMode').onchange = event => { settings.clueMode = event.target.value; hints(); };
 document.querySelectorAll('[data-key]').forEach(button => button.onclick = () => {
  settings[button.dataset.key] = button.dataset.value;
  document.querySelectorAll(`[data-key="${button.dataset.key}"]`).forEach(other => other.setAttribute('aria-pressed', other === button));
  hints();
 });
 document.querySelector('#players').oninput = event => {
  document.querySelector('#spies').max = Math.max(1, Number(event.target.value) - 1);
 };
 document.querySelector('#settings').onsubmit = event => {
  event.preventDefault();
  captureSettings();
  try {
   validate(settings);
   setupError = null;
   save('wc-settings', settings);
   start();
  } catch (error) {
   setupError = error.code || 'errorSettings';
   document.querySelector('#error').textContent = t(setupError);
  }
 };
}
function captureSettings() {
 for (const key of ['players', 'spies', 'minutes', 'clueTurns']) settings[key] = Number(document.querySelector(`#${key}`).value);
 settings.difficulty = document.querySelector('#difficulty').value;
 settings.clueMode = document.querySelector('#clueMode').value;
}
function start() {
 clearInterval(interval);
 deadline = null;
 paused = null;
 game = createGame(settings, recent);
 recent = [...recent, game.pairId].slice(-10);
 save('wc-recent', recent);
 player = 0;
 handoff();
}
function top(label, title, description) {
 return `<span class="eyebrow">${label}</span><h1>${title}</h1><p>${description}</p>`;
}
function word(w) {
 const lang = game.settings.language;
 return `${lang !== 'zh' ? `<div class="word-en" lang="en">${w.en}</div>` : ''}${lang !== 'en' ? `<div class="word-zh" lang="zh-Hans">${w.zh}</div><div class="pinyin" lang="zh-Latn">${w.pinyin}</div>` : ''}`;
}
function playerLabel() { return t('playerCount', { player: player + 1, total: game.players.length }); }
function handoff() {
 screen = 'handoff';
 show(`<div class="center">${top(playerLabel(), t('passTo', { player: player + 1 }), t('privacy'))}<div class="progress" aria-label="${t('progress', { ready: player, total: game.players.length })}"><span style="width:${player / game.players.length * 100}%"></span></div><div class="card"><div class="seal" aria-hidden="true">◎</div><h2>${t('hiddenTitle')}</h2><p>${t('hiddenText')}</p></div><button id="reveal" class="primary">${t('reveal')}</button><button id="end" class="quiet">${t('end')}</button></div>`);
 document.querySelector('#reveal').onclick = reveal;
 document.querySelector('#end').onclick = end;
}
function reveal() {
 screen = 'secret';
 const p = game.players[player];
 show(`<div class="center">${top(playerLabel(), t('secretTitle'), t('secretText'))}<div class="card secret">${p.word ? word(p.word) : `<span class="eyebrow" style="color:#52694e">${t('blendIn')}</span><div class="word-en">${t('spy')}</div>${uiLanguage === 'zh' ? '<div class="pinyin" lang="zh-Latn">nǐ shì wò dǐ</div>' : ''}<p>${t('spyInstructions')}</p>`}</div><button id="next" class="primary">${t(player === game.players.length - 1 ? 'hideDiscuss' : 'hideNext')}</button><p class="hint">${t('hideHint')}</p></div>`);
 document.querySelector('#next').onclick = () => { player++; if (player < game.players.length) handoff(); else discussion(); };
}
function discussion() {
 screen = 'discussion';
 beginSpyClues(game);
 const timed = game.settings.discussion === 'timer';
 if (timed && deadline === null) deadline = Date.now() + game.settings.minutes * 60000;
 const turn = spyClueTurn(game);
 if (timed && !turn && paused === null) paused = remainingSeconds(deadline);
 show(`${top(t('discussionLabel'), t('discussionHeading'), t('discussionText'))}${timed ? `<div class="card center"><span class="eyebrow">${t('countdown')}</span><div id="timer" class="timer" role="timer" aria-label="${t('countdown')}"></div><p id="timer-status" role="status"></p><button id="pause" class="secondary">${t('pause')}</button></div>` : ''}<div class="card"><span class="eyebrow">${t('spyClueMode_' + game.settings.clueMode)}</span><h2 id="spy-clue-turn">${turn ? t(game.settings.clueMode === 'questions' ? 'spyAskTurn' : 'spyDescribeTurn', {player: turn.player, next: turn.nextPlayer}) : t('spyCluesDone')}</h2><p>${t('spyClueRule_' + game.settings.clueMode)}</p><p>${t('spyClueProgress', {done: game.cluesDone, total: game.settings.players * game.settings.clueTurns})}</p>${turn ? `<p>${t('spyClueRound', {round: turn.round, total: game.settings.clueTurns})}</p><button id="spy-clue-next" class="primary">${t(game.settings.clueMode === 'questions' ? 'spyAnswerDone' : 'spyClueDone')}</button>` : ''}<p id="spy-clue-status" role="status">${!turn ? t('spyClueVoteNow') : ''}</p></div><div class="card"><h2>${t('discussVote')}</h2><ol><li>${t(timed ? 'spyTimedCluesRule' : 'spyUntimedCluesRule')}</li><li>${t('roundsVoteRule')}</li><li>${t('extraVotes')}</li></ol><p>${t('winRule')}</p><p class="hint">${t('trackingHint')}</p></div><button id="results" class="primary">${t('results')}</button><button id="end" class="quiet">${t('end')}</button>`);
 document.querySelector('#results').onclick = () => confirmAction('revealTitle', 'revealText', 'results', results);
 document.querySelector('#end').onclick = end;
 const next = document.querySelector('#spy-clue-next');
 if (next) next.onclick = () => {
  if (timed && (paused !== null || remainingSeconds(deadline) === 0)) { tick(); return; }
  if (advanceSpyClue(game)) discussion();
 };
 if (timed) {
  document.querySelector('#pause').onclick = () => {
   if (!spyClueTurn(game) || (paused ?? remainingSeconds(deadline)) === 0) return;
   if (paused === null) paused = remainingSeconds(deadline);
   else { deadline = Date.now() + paused * 1000; paused = null; }
   tick();
  };
  clearInterval(interval);
  tick();
  if (turn) interval = setInterval(tick, 250);
 }
}
function tick() {
 const el = document.querySelector('#timer');
 if (!el) return;
 const seconds = paused ?? remainingSeconds(deadline);
 const complete = !spyClueTurn(game);
 el.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
 const status = document.querySelector('#timer-status');
 const message = t(complete ? 'spyClueVoteNow' : seconds === 0 ? 'timeUp' : paused !== null ? 'timerPaused' : 'spyClueTimerRunning');
 if (status.textContent !== message) status.textContent = message;
 const button = document.querySelector('#pause');
 button.textContent = t(paused !== null && !complete ? 'resume' : 'pause');
 button.disabled = seconds === 0 || complete;
 const next = document.querySelector('#spy-clue-next');
 if (next) next.disabled = seconds === 0 || paused !== null;
 const clueStatus = document.querySelector('#spy-clue-status');
 if (clueStatus) clueStatus.textContent = complete ? t('spyClueVoteNow') : seconds === 0 ? t('timeUp') : paused !== null ? t('timerPaused') : '';
 if (seconds === 0) clearInterval(interval);
}
function confirmAction(title, text, label, action) {
 const dialog = document.createElement('dialog');
 dialog.setAttribute('aria-labelledby', 'dialog-title');
 dialog.innerHTML = `<h2 id="dialog-title">${t(title)}</h2><p>${t(text)}</p><button class="primary" id="confirm">${t(label)}</button><button class="secondary" id="cancel">${t('keepPlaying')}</button>`;
 document.body.append(dialog);
 dialog.addEventListener('close', () => dialog.remove());
 const dismiss = () => { dialog.close(); dialog.remove(); };
 dialog.querySelector('#confirm').onclick = () => { dismiss(); action(); };
 dialog.querySelector('#cancel').onclick = dismiss;
 dialog.showModal();
 dialog.querySelector('#cancel').focus();
}
function end() { confirmAction('endTitle', 'endText', 'end', () => { setupError = null; setup(); }); }
function results() {
 screen = 'results';
 game.phase = 'finished';
 clearInterval(interval);
 const spies = game.players.filter(p => p.spy).map(p => t('player', { player: p.number })).join(uiLanguage === 'zh' ? '、' : ', ');
 show(`${top(t('resultsLabel'), t('resultsTitle'), t('resultsText'))}<div class="card"><span class="eyebrow">${t(settings.spies === 1 ? 'oneSpy' : 'manySpies')}</span><h2>${spies}</h2><div class="result-word"><p>${t('regularWord')}</p>${word(game.words[0])}</div><div class="result-word"><p>${t(settings.spyMode === 'blank' ? 'noSpyWord' : 'spyWord')}</p>${settings.spyMode === 'related' ? word(game.words[1]) : ''}</div></div><p class="center">${t('outcome')}</p><button class="primary" id="again">${t('again')}</button><button class="secondary" id="settings-button">${t('changeSettings')}</button>`);
 document.querySelector('#again').onclick = start;
 document.querySelector('#settings-button').onclick = setup;
}

function charadesSetup() {
 clearInterval(interval);
 screen = 'charadesSetup'; game = null;
 show(`${top(t('charadesOption'), t('charadesTitle'), t('charadesText'))}<div class="card"><p>${t('charadesRules')}</p><p class="hint">${t('charadesDeck', {count: charadesWords.length})}</p><div class="field"><span class="field-label">${t('language')}</span>${choice('language', [['en', 'english'], ['zh', 'chinese'], ['both', 'both']])}<p class="hint">${t('chineseHint')}</p></div></div><button id="charades-start" class="primary">${t('charadesStart')}</button>`);
 bindPicker();
 document.querySelectorAll('[data-key]').forEach(button => button.onclick = () => {
  settings.language = button.dataset.value; save('wc-settings', settings); charadesSetup();
 });
 document.querySelector('#charades-start').onclick = startCharades;
}
function startCharades() {
 game = createCharades(settings.language);
 deadline = Date.now() + 3000;
 charadesReady();
}
function charadesReady() {
 screen = 'charadesReady';
 show(`<div class="center">${top(t('charadesOption'), t('charadesReady'), t('charadesRules'))}<div id="ready-count" class="timer" role="timer"></div><button id="end" class="quiet">${t('end')}</button></div>`);
 document.querySelector('#end').onclick = end;
 const tickReady = () => {
  const seconds = remainingSeconds(deadline);
  if (!seconds) { game.deadline = deadline + 60000; charadesPlay(); }
  else document.querySelector('#ready-count').textContent = seconds;
 };
 clearInterval(interval); interval = setInterval(tickReady, 100); tickReady();
}
function charadesPlay() {
 clearInterval(interval);
 if (!remainingSeconds(game.deadline) || game.index === game.deck.length) return charadesResults();
 screen = 'charadesPlay';
 document.body.classList.add('charades-playing');
 show(`<div class="center"><div class="charades-stats"><span id="charades-timer" role="timer" aria-label="${t('charadesTime')}"></span><span>${t('charadesScore', {count: game.correct})}</span></div><div class="card secret charades-word">${word(game.deck[game.index])}</div><div class="grid charades-controls"><button id="pass" class="secondary">${t('charadesPass')}</button><button id="correct" class="primary">${t('charadesCorrect')}</button></div><button id="end" class="quiet">${t('end')}</button></div>`);
 const mark = correct => { markCharades(game, correct); charadesPlay(); };
 document.querySelector('#pass').onclick = () => mark(false);
 document.querySelector('#correct').onclick = () => mark(true);
 document.querySelector('#end').onclick = end;
 const tickRound = () => {
  const seconds = remainingSeconds(game.deadline);
  if (!seconds) charadesResults();
  else document.querySelector('#charades-timer').textContent = `${seconds}s`;
 };
 interval = setInterval(tickRound, 100); tickRound();
}
function charadesResults() {
 clearInterval(interval); screen = 'charadesResults';
 document.body.classList.remove('charades-playing');
 document.querySelectorAll('dialog').forEach(dialog => dialog.close());
 show(`<div class="center">${top(t('charadesOption'), t(game.index === game.deck.length ? 'charadesEmpty' : 'charadesDone'), t('charadesResult'))}<div class="card"><h2>${t('charadesScore', {count: game.correct})}</h2><p>${t('charadesPassed', {count: game.passed})}</p></div><button id="again" class="primary">${t('charadesAgain')}</button><button id="back" class="secondary">${t('charadesBack')}</button></div>${game.answers.map(answer => `<div class="result-word"><p>${t(answer.correct ? 'charadesCorrect' : 'charadesPass')}</p>${word(answer.word)}</div>`).join('')}`);
 document.querySelector('#again').onclick = startCharades;
 document.querySelector('#back').onclick = setup;
}

function threeSetup() {
 clearInterval(interval); screen = 'threeSetup'; game = null;
 show(`${top(t('threeOption'), t('threeTitle'), t('threeIntro'))}<div class="card"><ol>${[1, 2, 3].map(round => `<li><strong>${t('threeRound', {round})}</strong>: ${t('threeRule' + round)}</li>`).join('')}</ol><p>${t('threeRules')}</p><div class="field"><span class="field-label">${t('language')}</span>${choice('language', [['en', 'english'], ['zh', 'chinese'], ['both', 'both']])}<p class="hint">${t('chineseHint')}</p></div>
 <div class="field"><label for="three-mode">${t('difficulty')}</label><select id="three-mode">${['mixed', ...threeLevels, 'custom'].map(mode => `<option value="${mode}">${t('threeDifficulty_' + mode)}</option>`).join('')}</select><p class="hint">${t('threeMixHint')}</p></div>
 <div class="field"><label for="three-size">${t('threeDeckSize')}</label><input id="three-size" type="number" min="1" max="${threePools[threeMode]?.length || threeWordCount}" step="1" value="${threeSize}" required inputmode="numeric" ${threeMode === 'custom' ? 'disabled' : ''}></div>
 <div id="three-counts">${threeLevels.map(level => `<div class="field"><label for="three-${level}">${t('threeDifficulty_' + level)} · ${t('threeAvailable', {count: threePools[level].length})}</label><input id="three-${level}" type="number" min="0" max="${threePools[level].length}" step="1" value="${threeCounts[level]}" required inputmode="numeric" ${threeMode === 'custom' ? '' : 'disabled'}></div>`).join('')}</div></div><p id="three-error" class="error" role="alert"></p><button id="three-start" class="primary">${t('start')}</button>`);
 document.querySelector('#three-mode').value = threeMode;
 const updateCounts = () => {
  if (threeMode === 'custom') {
   threeCounts = Object.fromEntries(threeLevels.map(level => [level, Number(document.querySelector('#three-' + level).value)]));
   threeSize = Object.values(threeCounts).reduce((sum, count) => sum + count, 0);
   document.querySelector('#three-size').value = threeSize;
  } else {
   threeSize = Number(document.querySelector('#three-size').value);
   if (Number.isInteger(threeSize) && threeSize > 0 && threeSize <= threeWordCount) {
    threeCounts = threeMode === 'mixed' ? defaultThreeCounts(threeSize) : Object.fromEntries(threeLevels.map(level => [level, level === threeMode ? threeSize : 0]));
    for (const level of threeLevels) document.querySelector('#three-' + level).value = threeCounts[level];
   }
  }
 };
 document.querySelector('#three-size').oninput = updateCounts;
 for (const level of threeLevels) document.querySelector('#three-' + level).oninput = updateCounts;
 document.querySelector('#three-mode').onchange = event => { threeMode = event.target.value; updateCounts(); threeSetup(); };
 document.querySelectorAll('[data-key]').forEach(button => button.onclick = () => {
  settings.language = button.dataset.value; save('wc-settings', settings); threeSetup();
 });
 document.querySelector('#three-start').onclick = () => {
  updateCounts();
  for (const input of document.querySelectorAll('#three-size, #three-counts input')) if (!input.disabled && !input.reportValidity()) return;
  try { game = createThreeRound(settings.language, threeSize, Math.random, threeCounts); threeScreen(); }
  catch { document.querySelector('#three-error').textContent = t('threeCountsError'); }
 };
}
function threeScoreboard() {
 const totals = threeTotals(game);
 return `<div class="grid three-scores">${totals.map((score, team) => `<div class="card"><span>${t('threeTeam', {team: team === 0 ? 'A' : 'B'})}</span><h2>${score}</h2></div>`).join('')}</div>`;
}
function threeScreen() {
 clearInterval(interval); screen = 'threeScreen';
 expireThreeTurn(game);
 const playing = game.phase === 'playing';
 document.body.classList.toggle('charades-playing', playing);
 const team = t('threeTeam', {team: game.team === 0 ? 'A' : 'B'});
 const heading = t('threeRound', {round: game.round});
 const rule = t('threeRule' + game.round);
 if (playing) {
  show(`<div class="center"><p class="eyebrow">${heading} · ${team}</p><p>${rule}</p><div class="charades-stats"><span id="three-timer" role="timer" aria-label="${t('charadesTime')}"></span><span>${t('threeLeft', {count: game.remaining.length})}</span></div><div class="card secret charades-word">${word(game.remaining[0])}</div><div class="grid charades-controls"><button id="three-pass" class="secondary">${t('charadesPass')}</button><button id="three-correct" class="primary">${t('charadesCorrect')}</button></div><p class="hint">${t('threeTurnScore', {count: game.turnScore})}</p><button id="end" class="quiet">${t('end')}</button></div>`);
  document.querySelector('#three-pass').onclick = () => { markThreeCard(game, false); threeScreen(); };
  document.querySelector('#three-correct').onclick = () => { markThreeCard(game, true); threeScreen(); };
  const tick = () => {
   if (expireThreeTurn(game)) { document.querySelectorAll('dialog').forEach(dialog => dialog.close()); threeScreen(); }
   else document.querySelector('#three-timer').textContent = `${remainingSeconds(game.deadline)}s`;
  };
  interval = setInterval(tick, 100); tick();
 } else if (game.phase === 'finished') {
  const totals = threeTotals(game);
  const outcome = totals[0] === totals[1] ? t('threeTie') : t('threeWinner', {team: totals[0] > totals[1] ? 'A' : 'B'});
  show(`${top(t('threeOption'), outcome, t('threeFinish'))}${threeScoreboard()}<div class="card">${game.scores.map((scores, i) => `<p>${t('threeRound', {round: i + 1})}: ${t('threeTeam', {team: 'A'})} ${scores[0]} · ${t('threeTeam', {team: 'B'})} ${scores[1]}</p>`).join('')}</div><button id="three-again" class="primary">${t('again')}</button><button id="three-back" class="secondary">${t('charadesBack')}</button>`);
  document.querySelector('#three-again').onclick = () => { game = createThreeRound(game.settings.language, game.settings.size, Math.random, game.settings.counts); threeScreen(); };
  document.querySelector('#three-back').onclick = setup;
 } else {
  const ready = game.phase === 'ready';
  show(`${top(heading, ready ? team : t(game.phase === 'roundEnd' ? 'threeRoundDone' : 'charadesDone'), ready ? rule : t('threeTurnScore', {count: game.turnScore}))}${threeScoreboard()}<div class="card"><p>${ready ? t('threeHandoff') : t(game.phase === 'roundEnd' ? 'threeReuse' : 'threeNextTeam')}</p><p class="hint">${t('threeLeft', {count: game.remaining.length})}</p></div><button id="three-next" class="primary">${t(ready ? 'threeBeginTurn' : 'threeContinue')}</button><button id="end" class="quiet">${t('end')}</button>`);
  document.querySelector('#three-next').onclick = () => {
   if (ready) startThreeTurn(game); else advanceThreeTurn(game);
   threeScreen();
  };
 }
 const endButton = document.querySelector('#end');
 if (endButton) endButton.onclick = end;
}

let winkPlayers = 5, winkMinutes = 4, winkAuto = true;
function winkRules() { return `<ol>${['winkRule1', 'winkRule2', 'winkRule3', 'winkRule4'].map(key => `<li>${t(key)}</li>`).join('')}</ol>`; }
function winkSetup() {
 clearInterval(interval); screen = 'winkSetup'; game = null;
 show(`${top(t('winkOption'), t('winkTitle'), t('winkIntro'))}<div class="card">${winkRules()}</div><form id="wink-settings" novalidate><div class="card grid"><div><label for="wink-players">${t('players')} · 3–30</label><input id="wink-players" type="number" min="3" max="30" value="${winkPlayers}"></div><div><label for="wink-minutes">${t('winkMinutes')}</label><input id="wink-minutes" type="number" min="1" max="60" value="${winkMinutes}"></div></div><p class="hint">${t('winkDefault')}</p><button id="wink-auto" type="button" class="quiet">${t('winkAuto')}</button><p id="error" class="error" role="alert">${setupError ? t(setupError) : ''}</p><button class="primary">${t('start')}</button><p class="hint center">${t('seating')}</p></form>`);
 document.querySelector('#wink-players').oninput = e => { winkPlayers = Number(e.target.value); if (winkAuto) { winkMinutes = winkPlayers - 1; document.querySelector('#wink-minutes').value = winkMinutes; } };
 document.querySelector('#wink-minutes').oninput = e => { winkMinutes = Number(e.target.value); winkAuto = false; };
 document.querySelector('#wink-auto').onclick = () => { winkAuto = true; winkMinutes = winkPlayers - 1; winkSetup(); };
 document.querySelector('#wink-settings').onsubmit = e => {
  e.preventDefault();
  winkPlayers = Number(document.querySelector('#wink-players').value); winkMinutes = Number(document.querySelector('#wink-minutes').value);
  try { game = createWink(winkPlayers, winkMinutes); setupError = null; player = 0; winkHandoff(); }
  catch (error) { setupError = error.message; document.querySelector('#error').textContent = t(setupError); }
 };
}
function winkHandoff() {
 screen = 'winkHandoff';
 show(`<div class="center">${top(playerLabel(), t('passTo', {player: player + 1}), t('winkPrivacy'))}<div class="card"><div class="seal" aria-hidden="true">◎</div><h2>${t('winkHidden')}</h2></div><button id="wink-reveal" class="primary">${t('winkReveal')}</button><button id="end" class="quiet">${t('end')}</button></div>`);
 document.querySelector('#wink-reveal').onclick = winkSecret; document.querySelector('#end').onclick = end;
}
function winkSecret() {
 screen = 'winkSecret'; const role = game.players[player].role;
 show(`<div class="center">${top(playerLabel(), t('secretTitle'), t('winkPrivacy'))}<div class="card secret"><h2>${t('winkRole_' + role)}</h2><p>${t('winkHelp_' + role)}</p></div><button id="wink-next" class="primary">${t(player === game.players.length - 1 ? 'winkHideReady' : 'hideNext')}</button><p class="hint">${t('hideHint')}</p></div>`);
 document.querySelector('#wink-next').onclick = () => { player++; if (player < game.players.length) winkHandoff(); else winkReady(); };
}
function winkReady() {
 screen = 'winkReady';
 show(`${top(t('winkOption'), t('winkReady'), t('winkIntro'))}<div class="card">${winkRules()}</div><button id="wink-begin" class="primary">${t('winkBegin', {minutes: game.settings.minutes})}</button><button id="end" class="quiet">${t('end')}</button>`);
 document.querySelector('#wink-begin').onclick = () => { startWink(game); winkPlay(); }; document.querySelector('#end').onclick = end;
}
function winkPlay() {
 clearInterval(interval); expireWink(game);
 if (game.phase === 'finished') return winkResults();
 screen = 'winkPlay';
 show(`${top(t('winkOption'), t('winkPlaying'), t('winkPublic'))}<div class="card center"><div id="wink-timer" class="timer" role="timer" aria-label="${t('winkTime')}"></div><p>${t('winkProgress', {count: game.received.length, total: game.settings.players - 2})}</p></div><div class="card"><label for="wink-person">${t('winkPerson')}</label><select id="wink-person">${game.players.map(p => `<option value="${p.number}">${t('player', {player: p.number})}</option>`).join('')}</select><button id="wink-receive" class="secondary">${t('winkReceive')}</button><button id="wink-guess" class="secondary">${t('winkGuess')}</button><p id="wink-feedback" role="status"></p></div><div class="card">${winkRules()}</div><button id="end" class="quiet">${t('end')}</button>`);
 const action = type => {
  const number = Number(document.querySelector('#wink-person').value);
  confirmAction(type === 'guess' ? 'winkGuess' : 'winkReceive', type === 'guess' ? 'winkGuessConfirm' : 'winkReceiveConfirm', type === 'guess' ? 'winkGuess' : 'winkReceive', () => {
   const accepted = actWink(game, type, number); winkPlay();
   if (!accepted && game.phase !== 'finished') document.querySelector('#wink-feedback').textContent = t('winkInvalidReceive');
  });
 };
 document.querySelector('#wink-receive').onclick = () => action('receive'); document.querySelector('#wink-guess').onclick = () => action('guess'); document.querySelector('#end').onclick = end;
 const tick = () => {
  if (expireWink(game)) { document.querySelectorAll('dialog').forEach(d => d.close()); winkResults(); return; }
  const seconds = remainingSeconds(game.deadline);
  document.querySelector('#wink-timer').textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
 };
 interval = setInterval(tick, 250); tick();
}
function winkResults() {
 clearInterval(interval); screen = 'winkResults';
 show(`${top(t('winkOption'), t(['caught', 'timeout'].includes(game.outcome) ? 'winkDetectiveWins' : 'winkTeamWins'), t('winkOutcome_' + game.outcome))}<div class="card">${game.players.map(p => `<p>${t('player', {player: p.number})}: ${t('winkRole_' + p.role)}</p>`).join('')}</div><button id="wink-again" class="primary">${t('again')}</button><button id="wink-back" class="secondary">${t('changeSettings')}</button>`);
 document.querySelector('#wink-again').onclick = () => { game = createWink(game.settings.players, game.settings.minutes); player = 0; winkHandoff(); }; document.querySelector('#wink-back').onclick = setup;
}

let mafiaSettings = mafiaDefaults(), mafiaAuto = true, mafiaDraft = {attack: '', protect: '', inspect: ''};
function mafiaRules() { return `<ol>${['mafiaRule1', 'mafiaRule2', 'mafiaRule3', 'mafiaRule4'].map(key => `<li>${t(key)}</li>`).join('')}</ol>`; }
function mafiaSetup() {
 clearInterval(interval); screen = 'mafiaSetup'; game = null;
 show(`${top(t('mafiaOption'), t('mafiaTitle'), t('mafiaIntro'))}<form id="mafia-settings" novalidate><div class="card"><div class="grid"><div><label for="mafia-players">${t('mafiaPlayers')}</label><input id="mafia-players" type="number" min="4" max="30" value="${mafiaSettings.players}" required></div><div><label for="mafia-count">${t('mafiaCount')}</label><input id="mafia-count" type="number" min="1" max="${Math.floor((mafiaSettings.players - 1) / 2)}" value="${mafiaSettings.mafia}" required></div></div>${['doctor', 'detective'].map(role => `<div class="field"><label for="mafia-${role}">${t('mafiaRole_' + role)}</label><select id="mafia-${role}"><option value="false">${t('mafiaOff')}</option><option value="true">${t('mafiaOn')}</option></select></div>`).join('')}<p id="mafia-summary" role="status"></p><p class="hint">${t('mafiaDefaultsHint')}</p><button id="mafia-auto" type="button" class="secondary">${t('mafiaAuto')}</button><p id="mafia-mode" class="hint"></p></div><div class="card">${mafiaRules()}</div><p id="mafia-error" class="error" role="alert">${setupError ? t(setupError) : ''}</p><button class="primary">${t('start')}</button><p class="hint">${t('seating')}</p></form>`);
 const sync = () => {
  document.querySelector('#mafia-count').value = mafiaSettings.mafia;
  document.querySelector('#mafia-count').max = Math.floor((mafiaSettings.players - 1) / 2);
  for (const role of ['doctor', 'detective']) document.querySelector('#mafia-' + role).value = String(mafiaSettings[role]);
  const villagers = mafiaSettings.players - mafiaSettings.mafia - Number(mafiaSettings.doctor) - Number(mafiaSettings.detective);
  document.querySelector('#mafia-summary').textContent = t('mafiaSummary', {mafia: mafiaSettings.mafia, villagers});
  document.querySelector('#mafia-mode').textContent = t(mafiaAuto ? 'mafiaAutoActive' : 'mafiaCustomActive');
 };
 sync();
 document.querySelector('#mafia-players').oninput = e => { mafiaSettings.players = Number(e.target.value); if (mafiaAuto) mafiaSettings = mafiaDefaults(mafiaSettings.players); sync(); };
 document.querySelector('#mafia-count').oninput = e => { mafiaSettings.mafia = Number(e.target.value); mafiaAuto = false; sync(); };
 for (const role of ['doctor', 'detective']) document.querySelector('#mafia-' + role).onchange = e => { mafiaSettings[role] = e.target.value === 'true'; mafiaAuto = false; sync(); };
 document.querySelector('#mafia-auto').onclick = () => { mafiaAuto = true; mafiaSettings = mafiaDefaults(mafiaSettings.players); sync(); };
 document.querySelector('#mafia-settings').onsubmit = e => {
  e.preventDefault();
  mafiaSettings = {players: Number(document.querySelector('#mafia-players').value), mafia: Number(document.querySelector('#mafia-count').value), doctor: document.querySelector('#mafia-doctor').value === 'true', detective: document.querySelector('#mafia-detective').value === 'true'};
  try { game = createMafia(mafiaSettings); setupError = null; player = 0; mafiaHandoff(); }
  catch (error) { setupError = error.message; document.querySelector('#mafia-error').textContent = t(setupError); }
 };
}
function mafiaHandoff() {
 screen = 'mafiaHandoff';
 show(`<div class="center">${top(playerLabel(), t('passTo', {player: player + 1}), t('winkPrivacy'))}<div class="card"><div class="seal" aria-hidden="true">◎</div><h2>${t('winkHidden')}</h2></div><button id="mafia-reveal" class="primary">${t('winkReveal')}</button><button id="end" class="quiet">${t('end')}</button></div>`);
 document.querySelector('#mafia-reveal').onclick = mafiaSecret; document.querySelector('#end').onclick = end;
}
function mafiaSecret() {
 screen = 'mafiaSecret'; const role = game.players[player].role;
 show(`<div class="center">${top(playerLabel(), t('secretTitle'), t('winkPrivacy'))}<div class="card secret"><h2>${t('mafiaRole_' + role)}</h2><p>${t('mafiaHelp_' + role)}</p></div><button id="mafia-next" class="primary">${t(player === game.players.length - 1 ? 'mafiaHideModerator' : 'hideNext')}</button><p class="hint">${t('hideHint')}</p></div>`);
 document.querySelector('#mafia-next').onclick = () => { player++; if (player < game.players.length) mafiaHandoff(); else mafiaGate(); };
}
function mafiaGate() {
 screen = 'mafiaGate';
 show(`${top(t('mafiaOption'), t('mafiaModerator'), t('mafiaGateText'))}<div class="card">${mafiaRules()}</div><button id="mafia-open" class="primary">${t('mafiaOpen')}</button><button id="end" class="quiet">${t('end')}</button>`);
 document.querySelector('#mafia-open').onclick = () => { if (startMafiaNight(game)) mafiaDraft = {attack: '', protect: '', inspect: ''}; mafiaNight(); };
 document.querySelector('#end').onclick = end;
}
function mafiaNight() {
 screen = 'mafiaNight';
 const alive = game.players.filter(p => p.alive);
 const doctor = alive.some(p => p.role === 'doctor'), detective = alive.some(p => p.role === 'detective');
 const select = (key, players) => `<label for="mafia-${key}">${t('mafiaAction_' + key)}</label><select id="mafia-${key}"><option value="">${t('mafiaChoose')}</option>${players.map(p => `<option value="${p.number}">${t('player', {player: p.number})}</option>`).join('')}</select>`;
 show(`${top(t('mafiaNightNumber', {round: game.round}), t('mafiaModerator'), t('mafiaNightHelp'))}<div class="card"><h2>${t('mafiaRoster')}</h2>${alive.map(p => `<p>${t('player', {player: p.number})}: ${t('mafiaRole_' + p.role)}</p>`).join('')}</div><div class="card"><div class="field">${select('attack', alive.filter(p => p.role !== 'mafia'))}</div>${doctor ? `<div class="field">${select('protect', alive)}</div>` : ''}${detective ? `<div class="field">${select('inspect', alive.filter(p => p.role !== 'detective'))}<button id="mafia-investigate" class="secondary" ${game.investigation ? 'disabled' : ''}>${t('mafiaInvestigate')}</button><p id="mafia-clue" role="status">${game.investigation ? t(game.investigation.mafia ? 'mafiaClueYes' : 'mafiaClueNo', {player: game.investigation.number}) : ''}</p></div>` : ''}</div><p id="mafia-error" class="error" role="alert"></p><button id="mafia-dawn" class="primary">${t('mafiaDawn')}</button><button id="mafia-lock" class="secondary">${t('mafiaLock')}</button><button id="end" class="quiet">${t('end')}</button>`);
 for (const key of ['attack', 'protect', 'inspect']) {
  const el = document.querySelector('#mafia-' + key);
  if (el) { el.value = mafiaDraft[key]; el.onchange = () => { mafiaDraft[key] = el.value; }; }
 }
 if (detective) document.querySelector('#mafia-investigate').onclick = () => {
  if (investigateMafia(game, Number(mafiaDraft.inspect))) mafiaNight();
  else document.querySelector('#mafia-error').textContent = t('mafiaChoose');
 };
 document.querySelector('#mafia-dawn').onclick = () => {
  confirmAction('mafiaDawn', 'mafiaDawnConfirm', 'mafiaDawn', () => {
   if (resolveMafiaNight(game, Number(mafiaDraft.attack), doctor ? Number(mafiaDraft.protect) : null)) mafiaDay();
   else document.querySelector('#mafia-error').textContent = t('mafiaNightError');
  });
 };
 document.querySelector('#mafia-lock').onclick = mafiaGate; document.querySelector('#end').onclick = end;
}
function mafiaDay() {
 if (game.phase === 'finished') return mafiaResults();
 screen = 'mafiaDay';
 show(`${top(t('mafiaDayNumber', {round: game.round}), t('mafiaDiscuss'), t(game.lastNight === null ? 'mafiaNobody' : 'mafiaEliminated', {player: game.lastNight}))}<div class="card"><p>${t('mafiaVoteHelp')}</p><label for="mafia-vote">${t('mafiaVoteTarget')}</label><select id="mafia-vote"><option value="">${t('mafiaNoVote')}</option>${game.players.filter(p => p.alive).map(p => `<option value="${p.number}">${t('player', {player: p.number})}</option>`).join('')}</select></div><div class="card"><h2>${t('mafiaPublicRoster')}</h2>${game.players.map(p => `<p>${t('player', {player: p.number})} · ${t(p.alive ? 'mafiaAlive' : 'mafiaOut')}</p>`).join('')}</div><button id="mafia-vote-submit" class="primary">${t('mafiaVote')}</button><button id="end" class="quiet">${t('end')}</button>`);
 document.querySelector('#mafia-vote-submit').onclick = () => {
  const value = document.querySelector('#mafia-vote').value;
  confirmAction('mafiaVote', 'mafiaVoteConfirm', 'mafiaVote', () => { if (voteMafia(game, value === '' ? null : Number(value))) { if (game.phase === 'finished') mafiaResults(); else mafiaGate(); } });
 };
 document.querySelector('#end').onclick = end;
}
function mafiaResults() {
 screen = 'mafiaResults';
 show(`${top(t('mafiaOption'), t('mafiaWinner_' + game.winner), t('mafiaWinRule'))}<div class="card">${game.players.map(p => `<p>${t('player', {player: p.number})}: ${t('mafiaRole_' + p.role)} · ${t(p.alive ? 'mafiaAlive' : 'mafiaOut')}</p>`).join('')}</div><button id="mafia-again" class="primary">${t('again')}</button><button id="mafia-back" class="secondary">${t('changeSettings')}</button>`);
 document.querySelector('#mafia-again').onclick = () => { game = createMafia(game.settings); player = 0; mafiaHandoff(); }; document.querySelector('#mafia-back').onclick = setup;
}
function hideMafiaSecrets() {
 if (screen === 'mafiaSecret') mafiaHandoff();
 if (screen === 'mafiaNight') { document.querySelectorAll('dialog').forEach(d => d.close()); mafiaGate(); }
}

let sketchSettings = {...sketchDefaults, ...read('wc-sketch-settings', {})};
try { validateSketch(sketchSettings); } catch { sketchSettings = {...sketchDefaults}; }
let sketchRecent = read('wc-sketch-recent', []), sketchVote = '';
if (!Array.isArray(sketchRecent)) sketchRecent = [];
function sketchRules() { return `<ol>${['sketchRule1', 'sketchRule2', 'sketchRule3', 'sketchRule4'].map(key => `<li>${t(key)}</li>`).join('')}</ol>`; }
function sketchSetup() {
 clearInterval(interval); screen = 'sketchSetup'; game = null;
 show(`${top(t('sketchOption'), t('sketchTitle'), t('sketchIntro'))}<form id="sketch-settings" novalidate><div class="card"><div class="grid"><div><label for="sketch-players">${t('players')} · 3–30</label><input id="sketch-players" type="number" min="3" max="30" step="1" value="${sketchSettings.players}" required inputmode="numeric"></div><div><label for="sketch-laps">${t('sketchLaps')}</label><input id="sketch-laps" type="number" min="1" max="5" step="1" value="${sketchSettings.laps}" required inputmode="numeric"></div></div><div class="field"><label for="sketch-difficulty">${t('difficulty')}</label><select id="sketch-difficulty">${['easy', 'medium', 'hard'].map(level => `<option value="${level}">${t('sketchLevel_' + level)}</option>`).join('')}</select><p class="hint">${t('sketchDeckHint')}</p></div><div class="field"><label for="sketch-language">${t('language')}</label><select id="sketch-language">${[['en', 'english'], ['zh', 'chinese'], ['both', 'both']].map(([value, key]) => `<option value="${value}">${t(key)}</option>`).join('')}</select><p class="hint">${t('chineseHint')}</p></div>${['categoryHint', 'lastGuess'].map(key => `<div class="field"><label for="sketch-${key}">${t('sketchSetting_' + key)}</label><select id="sketch-${key}"><option value="true">${t('sketchEnabled')}</option><option value="false">${t('sketchDisabled')}</option></select></div>`).join('')}</div><div class="card">${sketchRules()}</div><p id="sketch-error" class="error" role="alert">${setupError ? t(setupError) : ''}</p><button class="primary">${t('start')}</button><p class="hint center">${t('seating')}</p></form>`);
 for (const key of ['difficulty', 'language', 'categoryHint', 'lastGuess']) document.querySelector('#sketch-' + key).value = String(sketchSettings[key]);
 const capture = () => {
  for (const key of ['players', 'laps']) sketchSettings[key] = document.querySelector('#sketch-' + key).value;
  for (const key of ['difficulty', 'language']) sketchSettings[key] = document.querySelector('#sketch-' + key).value;
  for (const key of ['categoryHint', 'lastGuess']) sketchSettings[key] = document.querySelector('#sketch-' + key).value === 'true';
 };
 document.querySelectorAll('#sketch-settings input, #sketch-settings select').forEach(el => { el.oninput = capture; el.onchange = capture; });
 document.querySelector('#sketch-settings').onsubmit = event => {
  event.preventDefault(); capture();
  const submitted = {...sketchSettings, players: Number(sketchSettings.players), laps: Number(sketchSettings.laps)};
  try { validateSketch(submitted); sketchSettings = submitted; setupError = null; save('wc-sketch-settings', sketchSettings); startSketchGame(); }
  catch (error) { setupError = error.message; document.querySelector('#sketch-error').textContent = t(setupError); }
 };
}
function startSketchGame() {
 game = createSketch(sketchSettings, sketchRecent);
 sketchRecent = [...sketchRecent, game.prompt.id].slice(-30); save('wc-sketch-recent', sketchRecent);
 player = 0; sketchVote = ''; sketchHandoff();
}
function sketchCategory() {
 return game.settings.categoryHint ? `<p class="sketch-category">${t('sketchCategoryLabel')}: ${t('sketchCategory_' + game.prompt.category)}</p>` : '';
}
function sketchHandoff() {
 screen = 'sketchHandoff';
 show(`<div class="center">${top(playerLabel(), t('passTo', {player: player + 1}), t('sketchPrivacy'))}<div class="card"><div class="seal" aria-hidden="true">✎</div><h2>${t('sketchHidden')}</h2></div><button id="sketch-reveal" class="primary">${t('sketchReveal')}</button><button id="end" class="quiet">${t('end')}</button></div>`);
 document.querySelector('#sketch-reveal').onclick = sketchSecret; document.querySelector('#end').onclick = end;
}
function sketchSecret() {
 screen = 'sketchSecret'; const bluffer = game.players[player].bluffer;
 show(`<div class="center">${top(playerLabel(), t('secretTitle'), t('sketchPrivacy'))}<div class="card secret">${bluffer ? `<h2>${t('sketchBluffer')}</h2><p>${t('sketchBlufferHelp')}</p>` : `${word(game.prompt)}<p>${t('sketchArtistHelp')}</p>`}${sketchCategory()}</div><button id="sketch-next" class="primary">${t(player === game.players.length - 1 ? 'sketchHideReady' : 'hideNext')}</button><p class="hint">${t('hideHint')}</p></div>`);
 document.querySelector('#sketch-next').onclick = () => { player++; if (player < game.players.length) sketchHandoff(); else sketchPlay(); };
}
function sketchPlay() {
 if (game.phase === 'finished') return sketchResults();
 screen = 'sketchPlay';
 let body;
 if (game.phase === 'ready') {
  body = `${top(t('sketchOption'), t('sketchReady'), t('sketchMaterials'))}${sketchCategory()}<div class="card">${sketchRules()}<p>${t('sketchRoundSettings', {laps: game.settings.laps, strokes: game.settings.players * game.settings.laps})}</p><p>${t(game.settings.lastGuess ? 'sketchGuessOn' : 'sketchGuessOff')}</p></div><button id="sketch-begin" class="primary">${t('sketchBegin')}</button>`;
 } else if (game.phase === 'drawing') {
  const turn = sketchTurn(game);
  body = `${top(t('sketchLap', {lap: turn.lap, total: game.settings.laps}), t('sketchTurn', {player: turn.player}), t('sketchStrokeHelp'))}${sketchCategory()}<div class="card center"><div class="seal" aria-hidden="true">✎</div><h2>${t('sketchPaper')}</h2><p>${t('sketchProgress', {done: game.strokes, total: game.settings.players * game.settings.laps})}</p></div><button id="sketch-stroke" class="primary">${t('sketchStrokeDone')}</button>`;
 } else if (game.phase === 'vote') {
  body = `${top(t('sketchOption'), t('sketchVoteTitle'), t('sketchVoteHelp'))}${sketchCategory()}<div class="card"><label for="sketch-vote">${t('sketchVoteLabel')}</label><select id="sketch-vote"><option value="">${t('sketchChoose')}</option>${game.players.map(p => `<option value="${p.number}">${t('player', {player: p.number})}</option>`).join('')}<option value="tie">${t('sketchTie')}</option></select></div><p id="sketch-error" class="error" role="alert"></p><button id="sketch-vote-submit" class="primary">${t('sketchVoteSubmit')}</button>`;
 } else if (game.phase === 'guess') {
  body = `${top(t('sketchOption'), t('sketchCaught', {player: game.bluffer}), t('sketchGuessHelp'))}${sketchCategory()}<div class="card"><h2>${t('sketchAnswerHidden')}</h2><p>${t('sketchOneGuess')}</p></div><button id="sketch-guess-reveal" class="primary">${t('sketchGuessReveal')}</button>`;
 } else if (game.phase === 'judge') {
  body = `${top(t('sketchOption'), t('sketchJudgeTitle'), t('sketchJudgeHelp'))}<div class="card secret center">${word(game.prompt)}</div><button id="sketch-guess-correct" class="primary">${t('sketchGuessCorrect')}</button><button id="sketch-guess-wrong" class="secondary">${t('sketchGuessWrong')}</button>`;
 }
 show(body + `<button id="end" class="quiet">${t('end')}</button>`);
 document.querySelector('#end').onclick = end;
 if (game.phase === 'ready') document.querySelector('#sketch-begin').onclick = () => { startSketch(game); sketchPlay(); };
 if (game.phase === 'drawing') document.querySelector('#sketch-stroke').onclick = () => { advanceSketch(game); sketchPlay(); };
 if (game.phase === 'vote') {
  const select = document.querySelector('#sketch-vote'); select.value = sketchVote;
  select.onchange = () => { sketchVote = select.value; };
  document.querySelector('#sketch-vote-submit').onclick = () => {
   sketchVote = select.value;
   if (!sketchVote) { document.querySelector('#sketch-error').textContent = t('sketchChoose'); return; }
   const accused = sketchVote === 'tie' ? null : Number(sketchVote);
   confirmAction('sketchVoteSubmit', 'sketchVoteConfirm', 'sketchVoteSubmit', () => { voteSketch(game, accused); sketchPlay(); });
  };
 }
 if (game.phase === 'guess') document.querySelector('#sketch-guess-reveal').onclick = () => confirmAction('sketchGuessReveal', 'sketchGuessConfirm', 'sketchGuessReveal', () => { revealSketchGuess(game); sketchPlay(); });
 if (game.phase === 'judge') {
  document.querySelector('#sketch-guess-correct').onclick = () => { judgeSketchGuess(game, true); sketchPlay(); };
  document.querySelector('#sketch-guess-wrong').onclick = () => { judgeSketchGuess(game, false); sketchPlay(); };
 }
}
function sketchResults() {
 screen = 'sketchResults';
 show(`${top(t('sketchOption'), t(game.outcome === 'caught' ? 'sketchArtistsWin' : 'sketchBlufferWins'), t('sketchOutcome_' + game.outcome))}<div class="card"><h2>${t('sketchWasBluffer', {player: game.bluffer})}</h2><div class="result-word">${word(game.prompt)}</div></div><button id="sketch-again" class="primary">${t('again')}</button><button id="sketch-back" class="secondary">${t('changeSettings')}</button>`);
 document.querySelector('#sketch-again').onclick = startSketchGame; document.querySelector('#sketch-back').onclick = setup;
}

let detourSettings = {...detourDefaults, ...read('wc-detour-settings', {})}, detourCovered = false;
try { validateDetour(detourSettings); } catch { detourSettings = {...detourDefaults}; }
function detourRules() { return `<ol>${['detourRule1', 'detourRule2', 'detourRule3', 'detourRule4'].map(key => `<li>${t(key)}</li>`).join('')}</ol>`; }
function detourSetup() {
 clearInterval(interval); screen = 'detourSetup'; game = null; detourCovered = false;
 show(`${top(t('detourOption'), t('detourTitle'), t('detourIntro'))}<form id="detour-settings" novalidate><div class="card"><div class="grid">${[['players', 'detourPlayers', 4, 30], ['teams', 'detourTeams', 2, 4], ['seconds', 'detourSeconds', 30, 180], ['rounds', 'detourRounds', 1, 20]].map(([key, label, min, max]) => `<div><label for="detour-${key}">${t(label)}</label><input id="detour-${key}" type="number" min="${min}" max="${max}" step="1" value="${detourSettings[key]}" required inputmode="numeric"></div>`).join('')}</div><div class="field"><label for="detour-difficulty">${t('difficulty')}</label><select id="detour-difficulty">${['easy', 'medium', 'hard'].map(level => `<option value="${level}">${t(level)}</option>`).join('')}</select><p class="hint">${t('detourDeckHint')}</p></div><div class="field"><label for="detour-language">${t('language')}</label><select id="detour-language">${[['en', 'english'], ['zh', 'chinese'], ['both', 'both']].map(([value, key]) => `<option value="${value}">${t(key)}</option>`).join('')}</select></div><div class="field"><label for="detour-forbidden">${t('detourForbiddenCount')}</label><select id="detour-forbidden"><option value="3">3</option><option value="5">5</option></select></div><div class="field"><label for="detour-passPenalty">${t('detourPassPenalty')}</label><select id="detour-passPenalty"><option value="false">${t('detourFreePass')}</option><option value="true">${t('detourMinusPass')}</option></select></div></div><div class="card">${detourRules()}</div><p id="detour-error" class="error" role="alert">${setupError ? t(setupError) : ''}</p><button class="primary">${t('start')}</button></form>`);
 for (const key of ['difficulty', 'language', 'forbidden', 'passPenalty']) document.querySelector('#detour-' + key).value = String(detourSettings[key]);
 const capture = () => {
  for (const key of ['players', 'teams', 'seconds', 'rounds', 'forbidden']) detourSettings[key] = document.querySelector('#detour-' + key).value;
  for (const key of ['difficulty', 'language']) detourSettings[key] = document.querySelector('#detour-' + key).value;
  detourSettings.passPenalty = document.querySelector('#detour-passPenalty').value === 'true';
 };
 document.querySelectorAll('#detour-settings input, #detour-settings select').forEach(el => { el.oninput = capture; el.onchange = capture; });
 document.querySelector('#detour-settings').onsubmit = event => {
  event.preventDefault(); capture();
  const candidate = {...detourSettings};
  for (const key of ['players', 'teams', 'seconds', 'rounds', 'forbidden']) candidate[key] = Number(candidate[key]);
  try { validateDetour(candidate); detourSettings = candidate; save('wc-detour-settings', candidate); setupError = null; game = createDetour(candidate); detourScreen(); }
  catch (error) { setupError = error.message; document.querySelector('#detour-error').textContent = t(setupError); }
 };
}
function detourTeam(team) { return t('detourTeam', {team: String.fromCharCode(65 + team)}); }
function detourScores() {
 return `<div class="card detour-scores">${game.scores.map((score, team) => `<p><strong>${detourTeam(team)}</strong> · ${t('detourPoints', {score})}</p>`).join('')}</div>`;
}
function detourScreen() {
 clearInterval(interval); expireDetour(game); screen = 'detourScreen';
 const turn = detourTurn(game), playing = game.phase === 'playing';
 let body;
 if (playing) {
  const card = game.deck[0];
  body = `${top(detourTeam(turn.team), detourCovered ? t('detourCovered') : t('detourCluegiver', {player: turn.player}), t('detourPrivacy'))}<div id="detour-timer" class="timer center" role="timer" aria-label="${t('detourTime')}"></div><p class="center">${detourTeam(turn.team)} · ${t('detourPoints', {score: game.scores[turn.team]})}</p>${detourCovered ? `<div class="card"><p>${t('detourCoveredHelp')}</p></div><button id="detour-uncover" class="primary">${t('detourUncover')}</button>` : `<div class="card secret center detour-card">${word(card.target)}</div><div class="card detour-forbidden"><h2>${t('detourAvoid')}</h2><ul>${card.forbidden.slice(0, game.settings.forbidden).map(w => `<li>${word(w)}</li>`).join('')}</ul></div><button id="detour-correct" class="primary">${t('detourCorrect')}</button><div class="grid detour-controls"><button id="detour-pass" class="secondary">${t(game.settings.passPenalty ? 'detourPassMinus' : 'detourPassFree')}</button><button id="detour-forbidden-hit" class="secondary">${t('detourViolation')}</button></div><button id="detour-hide" class="quiet">${t('detourHide')}</button>`}`;
 } else if (game.phase === 'ready') {
  body = `${top(t('detourRound', {round: turn.round, total: game.settings.rounds}), detourTeam(turn.team), t('detourCluegiver', {player: turn.player}))}${detourScores()}<div class="card"><h2>${t('detourRoster')}</h2>${game.teams.map((members, team) => `<p><strong>${detourTeam(team)}</strong>: ${members.map(player => t('player', {player})).join(uiLanguage === 'zh' ? '、' : ', ')}</p>`).join('')}<p>${t('detourHandoff')}</p><p>${t(game.settings.passPenalty ? 'detourMinusPass' : 'detourFreePass')}</p></div><details class="card"><summary>${t('detourRules')}</summary>${detourRules()}</details><button id="detour-start-turn" class="primary">${t('detourBegin', {seconds: game.settings.seconds})}</button>`;
 } else if (game.phase === 'turnEnd') {
  body = `${top(detourTeam(turn.team), t('detourTimeUp'), t('detourTurnScore', {score: game.answers.reduce((sum, a) => sum + a.points, 0)}))}${detourScores()}<div class="card"><h2>${t('detourReview')}</h2>${game.answers.map(answer => `<div class="result-word">${word(answer.card.target)}<p>${t('detourAction_' + answer.action)} · ${t('detourPoints', {score: answer.points})}</p></div>`).join('')}</div><button id="detour-next" class="primary">${t(game.turn + 1 === game.settings.rounds * game.settings.teams ? 'detourFinal' : 'detourNext')}</button>`;
 } else {
  const best = Math.max(...game.scores), winners = game.scores.flatMap((score, i) => score === best ? [detourTeam(i)] : []);
  body = `${top(t('detourOption'), t(winners.length === 1 ? 'detourWinner' : 'detourTie', {teams: winners.join(' · ')}), t('detourFinished'))}${detourScores()}<button id="detour-again" class="primary">${t('again')}</button><button id="detour-back" class="secondary">${t('changeSettings')}</button>`;
 }
 show(body + (game.phase !== 'finished' ? `<button id="end" class="quiet">${t('end')}</button>` : ''));
 const endButton = document.querySelector('#end'); if (endButton) endButton.onclick = end;
 if (playing) {
  if (detourCovered) document.querySelector('#detour-uncover').onclick = () => { detourCovered = false; detourScreen(); };
  else {
   for (const [id, action] of [['correct', 'correct'], ['pass', 'pass'], ['forbidden-hit', 'forbidden']]) document.querySelector('#detour-' + id).onclick = () => { markDetour(game, action); detourScreen(); };
   document.querySelector('#detour-hide').onclick = () => { detourCovered = true; detourScreen(); };
  }
  const tick = () => {
   if (expireDetour(game)) { document.querySelectorAll('dialog').forEach(d => d.close()); detourCovered = false; detourScreen(); }
   else document.querySelector('#detour-timer').textContent = `${remainingSeconds(game.deadline)}s`;
  };
  interval = setInterval(tick, 100); tick();
 } else if (game.phase === 'ready') document.querySelector('#detour-start-turn').onclick = () => { detourCovered = false; startDetourTurn(game); detourScreen(); };
 else if (game.phase === 'turnEnd') document.querySelector('#detour-next').onclick = () => { advanceDetour(game); detourScreen(); };
 else {
  document.querySelector('#detour-again').onclick = () => { game = createDetour(game.settings); detourCovered = false; detourScreen(); };
  document.querySelector('#detour-back').onclick = setup;
 }
}
function hideDetourCard() {
 if (screen === 'detourScreen' && game.phase === 'playing') {
  detourCovered = true; document.querySelectorAll('dialog').forEach(d => d.close()); detourScreen();
 }
}

let foreheadSettings = {...foreheadDefaults, ...read('wc-forehead-settings', {})}, foreheadCovered = false;
try { validateForehead(foreheadSettings); } catch { foreheadSettings = {...foreheadDefaults}; }
function foreheadSetup() {
 clearInterval(interval); screen = 'foreheadSetup'; game = null; foreheadCovered = false;
 show(`${top(t('foreheadOption'), t('foreheadTitle'), t('foreheadIntro'))}<form id="forehead-settings" novalidate><div class="card"><div class="grid">${[['players', 'foreheadPlayers', 2, 30], ['seconds', 'foreheadSeconds', 30, 180], ['rounds', 'foreheadRounds', 1, 10]].map(([key, label, min, max]) => `<div><label for="forehead-${key}">${t(label)}</label><input id="forehead-${key}" type="number" min="${min}" max="${max}" step="1" value="${foreheadSettings[key]}" required inputmode="numeric"></div>`).join('')}</div><div class="field"><label for="forehead-difficulty">${t('difficulty')}</label><select id="forehead-difficulty">${['easy', 'medium', 'hard'].map(level => `<option value="${level}">${t(level)} · ${threePools[level].length}</option>`).join('')}</select><p class="hint">${t('foreheadDeckHint')}</p></div><div class="field"><label for="forehead-language">${t('language')}</label><select id="forehead-language">${[['en', 'english'], ['zh', 'chinese'], ['both', 'both']].map(([value, key]) => `<option value="${value}">${t(key)}</option>`).join('')}</select><p class="hint">${t('chineseHint')}</p></div><div class="field"><label for="forehead-clues">${t('foreheadClues')}</label><select id="forehead-clues">${['describe', 'act', 'either'].map(mode => `<option value="${mode}">${t('foreheadMode_' + mode)}</option>`).join('')}</select><p id="forehead-clue-hint" class="hint"></p></div></div><div class="card"><p>${t('foreheadRules')}</p><p>${t('foreheadControls')}</p></div><p id="forehead-error" class="error" role="alert">${setupError ? t(setupError) : ''}</p><button class="primary">${t('start')}</button></form>`);
 for (const key of ['difficulty', 'language', 'clues']) document.querySelector('#forehead-' + key).value = foreheadSettings[key];
 const capture = () => {
  for (const key of ['players', 'seconds', 'rounds', 'difficulty', 'language', 'clues']) foreheadSettings[key] = document.querySelector('#forehead-' + key).value;
  document.querySelector('#forehead-clue-hint').textContent = t('foreheadRule_' + foreheadSettings.clues);
 };
 document.querySelector('#forehead-clue-hint').textContent = t('foreheadRule_' + foreheadSettings.clues);
 document.querySelectorAll('#forehead-settings input, #forehead-settings select').forEach(el => { el.oninput = capture; el.onchange = capture; });
 document.querySelector('#forehead-settings').onsubmit = event => {
  event.preventDefault(); capture();
  const candidate = {...foreheadSettings};
  for (const key of ['players', 'seconds', 'rounds']) candidate[key] = Number(candidate[key]);
  try { validateForehead(candidate); foreheadSettings = candidate; save('wc-forehead-settings', candidate); setupError = null; game = createForehead(candidate); foreheadScreen(); }
  catch (error) { setupError = error.message; document.querySelector('#forehead-error').textContent = t(setupError); }
 };
}
function foreheadScores() {
 return `<div class="card forehead-scores">${game.scores.map((score, i) => `<p><strong>${t('player', {player: i + 1})}</strong> · ${t('foreheadPoints', {score})}</p>`).join('')}</div>`;
}
function foreheadScreen() {
 clearInterval(interval); syncForehead(game); screen = 'foreheadScreen';
 const turn = foreheadTurn(game), active = ['countdown', 'playing'].includes(game.phase);
 document.body.classList.toggle('forehead-playing', active && !foreheadCovered);
 let body;
 if (active) {
  body = `${top(t('foreheadPlayer', {player: turn.player}), t(foreheadCovered ? 'foreheadCovered' : game.phase === 'countdown' ? 'foreheadOrient' : 'foreheadGuess'), t('foreheadRule_' + game.settings.clues))}<div class="charades-stats"><span id="forehead-timer" role="timer" aria-label="${t('foreheadTime')}"></span><span>${t('foreheadPoints', {score: game.scores[turn.player - 1]})}</span></div>${foreheadCovered ? `<div class="card"><p>${t('foreheadCoveredHelp')}</p></div><button id="forehead-uncover" class="primary">${t('foreheadUncover')}</button>` : game.phase === 'countdown' ? `<div class="card center"><p>${t('foreheadOrientHelp')}</p><p>${t('foreheadControls')}</p></div>` : `<div class="card secret charades-word forehead-word center">${word(game.deck[0])}</div><div class="grid charades-controls"><button id="forehead-pass" class="secondary">${t('foreheadPass')}</button><button id="forehead-correct" class="primary">${t('foreheadCorrect')}</button></div><button id="forehead-hide" class="quiet">${t('foreheadHide')}</button>`}`;
 } else if (game.phase === 'ready') {
  body = `${top(t('foreheadRound', {round: turn.round, total: game.settings.rounds}), t('foreheadPlayer', {player: turn.player}), t('foreheadHandoff'))}<div class="card"><h2>${t('foreheadMode_' + game.settings.clues)}</h2><p>${t('foreheadRule_' + game.settings.clues)}</p><p>${t('foreheadRules')}</p><p>${t('foreheadControls')}</p></div><button id="forehead-start-turn" class="primary">${t('foreheadBegin', {seconds: game.settings.seconds})}</button><details><summary>${t('foreheadScores')}</summary>${foreheadScores()}</details>`;
 } else if (game.phase === 'turnEnd') {
  const correct = game.answers.filter(a => a.action === 'correct').length, passed = game.answers.filter(a => a.action === 'pass').length;
  body = `${top(t('foreheadPlayer', {player: turn.player}), t('foreheadTimeUp'), t('foreheadTurnScore', {correct, passed}))}<div class="card"><h2>${t('foreheadReview')}</h2>${game.answers.map(a => `<div class="result-word">${word(a.card)}<p>${t('foreheadAction_' + a.action)}</p></div>`).join('')}</div><button id="forehead-next" class="primary">${t(game.turn + 1 === game.settings.players * game.settings.rounds ? 'foreheadFinal' : 'foreheadNext')}</button><details><summary>${t('foreheadScores')}</summary>${foreheadScores()}</details>`;
 } else {
  const best = Math.max(...game.scores), winners = game.scores.flatMap((score, i) => score === best ? [t('player', {player: i + 1})] : []);
  body = `${top(t('foreheadOption'), t(winners.length === 1 ? 'foreheadWinner' : 'foreheadTie', {players: winners.join(' · ')}), t('foreheadFinished'))}${foreheadScores()}<button id="forehead-again" class="primary">${t('again')}</button><button id="forehead-back" class="secondary">${t('changeSettings')}</button>`;
 }
 show(body + (game.phase !== 'finished' ? `<button id="end" class="quiet">${t('end')}</button>` : ''));
 const endButton = document.querySelector('#end'); if (endButton) endButton.onclick = end;
 if (active) {
  if (foreheadCovered) document.querySelector('#forehead-uncover').onclick = () => { foreheadCovered = false; foreheadScreen(); };
  else if (game.phase === 'playing') {
   for (const action of ['correct', 'pass']) document.querySelector('#forehead-' + action).onclick = () => { markForehead(game, action); foreheadScreen(); };
   document.querySelector('#forehead-hide').onclick = () => { foreheadCovered = true; foreheadScreen(); };
  }
  const tick = () => {
   if (syncForehead(game)) {
    if (game.phase === 'turnEnd') document.querySelectorAll('dialog').forEach(d => d.close());
    foreheadScreen();
   } else {
    const countdown = game.phase === 'countdown';
    document.querySelector('#forehead-timer').textContent = countdown ? t('foreheadReadyCount', {seconds: remainingSeconds(game.readyAt)}) : `${remainingSeconds(game.deadline)}s`;
   }
  };
  interval = setInterval(tick, 100); tick();
 } else if (game.phase === 'ready') document.querySelector('#forehead-start-turn').onclick = () => { foreheadCovered = false; startForeheadTurn(game); foreheadScreen(); };
 else if (game.phase === 'turnEnd') document.querySelector('#forehead-next').onclick = () => { advanceForehead(game); foreheadScreen(); };
 else {
  document.querySelector('#forehead-again').onclick = () => { game = createForehead(game.settings); foreheadCovered = false; foreheadScreen(); };
  document.querySelector('#forehead-back').onclick = setup;
 }
}
function hideForeheadCard() {
 if (screen === 'foreheadScreen' && ['countdown', 'playing'].includes(game.phase)) {
  foreheadCovered = true; document.querySelectorAll('dialog').forEach(d => d.close()); foreheadScreen();
 }
}

let circleSettings = {...circleDefaults, ...read('wc-circle-settings', {})};
try { validateCircle(circleSettings); } catch { circleSettings = {...circleDefaults}; }
function circleRules() { return `<ol>${['circleRule1', 'circleRule2', 'circleRule3'].map(key => `<li>${t(key)}</li>`).join('')}</ol>`; }
function circleSetup() {
 clearInterval(interval); screen = 'circleSetup'; game = null;
 show(`${top(t('circleOption'), t('circleTitle'), t('circleIntro'))}<form id="circle-settings" novalidate><div class="card"><div class="grid"><div><label for="circle-players">${t('circlePlayers')}</label><input id="circle-players" type="number" min="2" max="30" step="1" value="${circleSettings.players}" required inputmode="numeric"></div><div><label for="circle-difficulty">${t('circleDifficulty')}</label><select id="circle-difficulty">${['easy', 'medium', 'hard'].map(level => `<option value="${level}">${t('circleLevel_' + level)}</option>`).join('')}</select></div></div><div class="field"><label for="circle-language">${t('circleLanguage')}</label><select id="circle-language">${[['en', 'english'], ['zh', 'chinese'], ['both', 'both']].map(([value, key]) => `<option value="${value}">${t(key)}</option>`).join('')}</select></div><div class="field"><label for="circle-letters">${t('circleLetters')}</label><select id="circle-letters">${['none', 'english', 'pinyin'].map(mode => `<option value="${mode}">${t('circleLetterMode_' + mode)}</option>`).join('')}</select><p id="circle-letter-hint" class="hint"></p></div><div class="field"><label for="circle-timed">${t('circleTiming')}</label><select id="circle-timed"><option value="true">${t('circleTimed')}</option><option value="false">${t('circleUntimed')}</option></select></div><div class="field" id="circle-seconds-field"><label for="circle-seconds">${t('circleSeconds')}</label><input id="circle-seconds" type="number" min="5" max="120" step="1" value="${circleSettings.seconds}" required inputmode="numeric"></div></div><div class="card">${circleRules()}<p class="hint">${t('circleDeckHint')}</p></div><p id="circle-error" class="error" role="alert">${setupError ? t(setupError) : ''}</p><button class="primary">${t('start')}</button></form>`);
 for (const key of ['difficulty', 'language', 'letters', 'timed']) document.querySelector('#circle-' + key).value = String(circleSettings[key]);
 const hints = () => {
  document.querySelector('#circle-letter-hint').textContent = t('circleLetterRule_' + circleSettings.letters);
  document.querySelector('#circle-seconds-field').hidden = !circleSettings.timed;
  document.querySelector('#circle-seconds').disabled = !circleSettings.timed;
 };
 const capture = () => {
  for (const key of ['players', 'seconds', 'difficulty', 'language', 'letters']) circleSettings[key] = document.querySelector('#circle-' + key).value;
  circleSettings.timed = document.querySelector('#circle-timed').value === 'true'; hints();
 };
 hints(); document.querySelectorAll('#circle-settings input, #circle-settings select').forEach(el => { el.oninput = capture; el.onchange = capture; });
 document.querySelector('#circle-settings').onsubmit = event => {
  event.preventDefault(); capture(); const candidate = {...circleSettings, players: Number(circleSettings.players), seconds: Number(circleSettings.seconds)};
  try { validateCircle(candidate); circleSettings = candidate; save('wc-circle-settings', candidate); setupError = null; game = createCircle(candidate); circleScreen(); }
  catch (error) { setupError = error.message; document.querySelector('#circle-error').textContent = t(setupError); }
 };
}
function circlePrompt() {
 return `<div class="card secret center circle-prompt">${word(game.category)}${game.letter ? `<p>${t('circleStartsWith')}</p><div class="circle-letter">${game.letter}</div>` : ''}</div><p class="hint">${t('circleLetterRule_' + game.settings.letters)}</p>`;
}
function circleRoster() {
 return `<details class="card"><summary>${t('circleRemaining', {count: game.alive.length})}</summary><p>${game.alive.map(player => t('player', {player})).join(uiLanguage === 'zh' ? '、' : ', ')}</p></details>`;
}
function circleScreen() {
 clearInterval(interval); expireCircle(game); screen = 'circleScreen';
 let body;
 if (game.phase === 'ready') {
  body = `${top(t('circleRound', {round: game.round}), t('circleReady'), t('circleFirst', {player: game.current}))}${circlePrompt()}<div class="card">${circleRules()}<p>${t(game.settings.timed ? 'circleTimedHelp' : 'circleUntimedHelp', {seconds: game.settings.seconds})}</p></div><button id="circle-begin" class="primary">${t('circleBegin')}</button><button id="circle-redraw" class="secondary">${t('circleRedraw')}</button>${circleRoster()}`;
 } else if (game.phase === 'playing') {
  body = `${top(t('circleRound', {round: game.round}), t('circleYourTurn', {player: game.current}), t('circleSayItem'))}${circlePrompt()}${game.settings.timed ? `<div class="center"><div id="circle-timer" class="timer" role="timer" aria-label="${t('circleTime')}"></div><p id="circle-timer-status" role="status"></p><button id="circle-pause" class="secondary">${t(game.pausedMs === null ? 'pause' : 'resume')}</button></div>` : ''}<p>${t('circleAccepted', {count: game.accepted})}</p><button id="circle-accept" class="primary" ${game.pausedMs !== null ? 'disabled' : ''}>${t('circleAccept')}</button><button id="circle-fail" class="secondary">${t('circleFail')}</button>${circleRoster()}`;
 } else if (game.phase === 'roundEnd') {
  body = `${top(t('circleRound', {round: game.round}), t('circleOut', {player: game.eliminated}), t('circleReason_' + game.reason))}${circlePrompt()}<p>${t('circleAccepted', {count: game.accepted})}</p>${circleRoster()}<button id="circle-next" class="primary">${t('circleNext')}</button>`;
 } else {
  body = `${top(t('circleOption'), t('circleWinner', {player: game.alive[0]}), t('circleLastOut', {player: game.eliminated}))}<div class="card"><h2>${t('circleHistory')}</h2>${game.history.map(item => `<p>${t('circleHistoryRow', {round: item.round, player: item.player})} · ${t('circleReason_' + item.reason)}</p>`).join('')}</div><button id="circle-again" class="primary">${t('again')}</button><button id="circle-back" class="secondary">${t('changeSettings')}</button>`;
 }
 show(body + (game.phase !== 'finished' ? `<button id="end" class="quiet">${t('end')}</button>` : ''));
 const endButton = document.querySelector('#end'); if (endButton) endButton.onclick = end;
 if (game.phase === 'ready') {
  document.querySelector('#circle-begin').onclick = () => { startCircleRound(game); circleScreen(); };
  document.querySelector('#circle-redraw').onclick = () => { drawCircleCategory(game); circleScreen(); };
 } else if (game.phase === 'playing') {
  document.querySelector('#circle-accept').onclick = () => { acceptCircleAnswer(game); circleScreen(); };
  document.querySelector('#circle-fail').onclick = confirmCircleFailure;
  if (game.settings.timed) {
   document.querySelector('#circle-pause').onclick = () => { if (game.pausedMs === null) pauseCircle(game); else resumeCircle(game); circleScreen(); };
   const tick = () => {
    if (expireCircle(game)) { document.querySelectorAll('dialog').forEach(d => d.close()); circleScreen(); return; }
    document.querySelector('#circle-timer').textContent = `${game.pausedMs === null ? remainingSeconds(game.deadline) : Math.ceil(game.pausedMs / 1000)}s`;
    const status = document.querySelector('#circle-timer-status'); const message = t(game.pausedMs === null ? 'circleTimerRunning' : 'timerPaused');
    if (status.textContent !== message) status.textContent = message;
   };
   interval = setInterval(tick, 100); tick();
  }
 } else if (game.phase === 'roundEnd') document.querySelector('#circle-next').onclick = () => { nextCircleRound(game); circleScreen(); };
 else {
  document.querySelector('#circle-again').onclick = () => { game = createCircle(game.settings); circleScreen(); };
  document.querySelector('#circle-back').onclick = setup;
 }
}
function confirmCircleFailure() {
 if (expireCircle(game)) { circleScreen(); return; }
 const resumeAfterCancel = game.settings.timed && game.pausedMs === null;
 if (resumeAfterCancel) pauseCircle(game);
 circleScreen();
 const dialog = document.createElement('dialog'); let confirmed = false;
 dialog.setAttribute('aria-labelledby', 'circle-confirm-title');
 dialog.innerHTML = `<h2 id="circle-confirm-title">${t('circleOut', {player: game.current})}</h2><p>${t('circleFailConfirm')}</p><button id="circle-confirm" class="primary">${t('circleConfirmOut')}</button><button id="circle-cancel" class="secondary">${t('keepPlaying')}</button>`;
 document.body.append(dialog);
 dialog.addEventListener('close', () => {
  dialog.remove();
  if (!confirmed && resumeAfterCancel) resumeCircle(game);
  circleScreen();
 });
 dialog.querySelector('#circle-confirm').onclick = () => { confirmed = true; failCircleAnswer(game); dialog.close(); };
 dialog.querySelector('#circle-cancel').onclick = () => dialog.close();
 dialog.showModal(); dialog.querySelector('#circle-cancel').focus();
}

let blendSettings = {...blendDefaults, ...read('wc-blend-settings', {})}, blendVote = '';
try { validateBlend(blendSettings); } catch { blendSettings = {...blendDefaults}; }
function blendRules() { return `<ol>${['blendRule1', 'blendRule2', 'blendRule3'].map(key => `<li>${t(key)}</li>`).join('')}</ol>`; }
function blendSetup() {
 clearInterval(interval); screen = 'blendSetup'; game = null;
 show(`${top(t('blendOption'), t('blendTitle'), t('blendIntro'))}<form id="blend-settings" novalidate><div class="card"><div class="grid">${[['players', 'blendPlayers', 3, 30], ['rounds', 'blendRounds', 1, 10], ['countdown', 'blendCountdown', 3, 10]].map(([key, label, min, max]) => `<div><label for="blend-${key}">${t(label)}</label><input id="blend-${key}" type="number" min="${min}" max="${max}" step="1" value="${blendSettings[key]}" required inputmode="numeric"></div>`).join('')}</div><div class="field"><label for="blend-difficulty">${t('blendDifficulty')}</label><select id="blend-difficulty">${['easy', 'medium', 'hard'].map(level => `<option value="${level}">${t('blendLevel_' + level)}</option>`).join('')}</select><p class="hint">${t('blendDeck')}</p></div><div class="field"><label for="blend-type">${t('blendType')}</label><select id="blend-type">${['mixed', 'point', 'fingers', 'pose'].map(type => `<option value="${type}">${t('blendType_' + type)}</option>`).join('')}</select></div><div class="field"><label for="blend-language">${t('blendLanguage')}</label><select id="blend-language">${[['en', 'english'], ['zh', 'chinese'], ['both', 'both']].map(([value, key]) => `<option value="${value}">${t(key)}</option>`).join('')}</select><p class="hint">${t('chineseHint')}</p></div></div><div class="card">${blendRules()}</div><p id="blend-error" class="error" role="alert">${setupError ? t(setupError) : ''}</p><button class="primary">${t('start')}</button><p class="hint">${t('seating')}</p></form>`);
 for (const key of ['difficulty', 'language', 'type']) document.querySelector('#blend-' + key).value = blendSettings[key];
 const capture = () => { for (const key of ['players', 'rounds', 'countdown', 'difficulty', 'language', 'type']) blendSettings[key] = document.querySelector('#blend-' + key).value; };
 document.querySelectorAll('#blend-settings input, #blend-settings select').forEach(el => { el.oninput = capture; el.onchange = capture; });
 document.querySelector('#blend-settings').onsubmit = event => {
  event.preventDefault(); capture(); const candidate = {...blendSettings};
  for (const key of ['players', 'rounds', 'countdown']) candidate[key] = Number(candidate[key]);
  try { validateBlend(candidate); blendSettings = candidate; save('wc-blend-settings', candidate); setupError = null; game = createBlend(candidate); blendVote = ''; blendHandoff(); }
  catch (error) { setupError = error.message; document.querySelector('#blend-error').textContent = t(setupError); }
 };
}
function blendHandoff() {
 screen = 'blendHandoff'; player = game.revealed;
 show(`<div class="center">${top(playerLabel(), t('passTo', {player: player + 1}), t('blendPrivacy'))}<div class="card"><div class="seal" aria-hidden="true">◎</div><h2>${t('blendHidden')}</h2></div><button id="blend-reveal" class="primary">${t('blendReveal')}</button><button id="end" class="quiet">${t('end')}</button></div>`);
 document.querySelector('#blend-reveal').onclick = blendSecret; document.querySelector('#end').onclick = end;
}
function blendSecret() {
 screen = 'blendSecret'; player = game.revealed;
 const bluffer = game.players[player].bluffer;
 show(`<div class="center">${top(playerLabel(), t('secretTitle'), t('blendPrivacy'))}<p class="eyebrow">${t('blendType_' + game.prompt.type)}</p><div class="card secret blend-instruction">${bluffer ? `<h2>${t('blendBluffer')}</h2><p>${t('blendBlufferHelp')}</p>` : word(game.prompt)}</div><p>${t('blendWait')}</p><button id="blend-hide-next" class="primary">${t(player === game.players.length - 1 ? 'blendHideReady' : 'hideNext')}</button></div>`);
 document.querySelector('#blend-hide-next').onclick = () => { advanceBlendReveal(game); if (game.phase === 'dealing') blendHandoff(); else blendScreen(); };
}
function blendScreen() {
 clearInterval(interval); syncBlend(game); screen = 'blendScreen';
 const label = t('blendRound', {round: game.round, total: game.settings.rounds});
 const actionType = `<p class="eyebrow">${t('blendType_' + game.prompt.type)}</p>`;
 let body;
 if (game.phase === 'ready') {
  body = `${top(label, t('blendReady'), t('blendReadyHelp'))}${actionType}<div class="card">${blendRules()}</div><button id="blend-begin" class="primary">${t('blendBegin', {seconds: game.settings.countdown})}</button>`;
 } else if (game.phase === 'countdown') {
  body = `<div class="center">${top(label, t('blendWatch'), t('blendWait'))}${actionType}<div id="blend-timer" class="timer" role="timer" aria-label="${t('blendCountdownLabel')}"></div></div>`;
 } else if (game.phase === 'acting') {
  body = `<div class="center">${top(label, t('blendActNow'), t('blendHold'))}${actionType}<div class="card"><p>${t('blendNotice')}</p></div><button id="blend-to-vote" class="primary">${t('blendDoneActing')}</button></div>`;
 } else if (game.phase === 'vote') {
  body = `${top(label, t('blendVoteTitle'), t('blendVoteHelp'))}${actionType}<div class="card"><label for="blend-vote">${t('blendVoteLabel')}</label><select id="blend-vote"><option value="">${t('blendChoose')}</option>${game.players.map(p => `<option value="${p.number}">${t('player', {player: p.number})}</option>`).join('')}<option value="tie">${t('blendTie')}</option></select></div><p id="blend-error" class="error" role="alert"></p><button id="blend-submit-vote" class="primary">${t('blendSubmitVote')}</button>`;
 } else {
  const caught = game.history.filter(h => h.outcome === 'caught').length;
  body = `${top(label, t(game.outcome === 'caught' ? 'blendGroupWins' : 'blendBlufferWins'), t('blendOutcome_' + game.outcome))}<div class="card"><h2>${t('blendWasBluffer', {player: game.bluffer})}</h2><p>${t('blendInstructionWas')}</p><div class="result-word blend-instruction">${word(game.prompt)}</div></div><p>${t('blendTally', {caught, escaped: game.history.length - caught})}</p>${game.phase === 'roundEnd' ? `<button id="blend-next-round" class="primary">${t('blendNext')}</button>` : `<p>${t('blendFinished')}</p><details class="card"><summary>${t('blendHistory')}</summary>${game.history.map(h => `<p>${t('blendHistoryRow', {round: h.round, player: h.bluffer})} · ${t(h.outcome === 'caught' ? 'blendHistoryCaught' : 'blendHistoryEscaped')}</p>`).join('')}</details><button id="blend-again" class="primary">${t('again')}</button><button id="blend-back" class="secondary">${t('changeSettings')}</button>`}`;
 }
 show(body + (game.phase !== 'finished' ? `<button id="end" class="quiet">${t('end')}</button>` : ''));
 const endButton = document.querySelector('#end'); if (endButton) endButton.onclick = end;
 if (game.phase === 'ready') document.querySelector('#blend-begin').onclick = () => { startBlendAction(game); blendScreen(); };
 else if (game.phase === 'countdown') {
  const tick = () => { if (syncBlend(game)) blendScreen(); else document.querySelector('#blend-timer').textContent = remainingSeconds(game.deadline); };
  interval = setInterval(tick, 100); tick();
 } else if (game.phase === 'acting') document.querySelector('#blend-to-vote').onclick = () => { beginBlendVote(game); blendScreen(); };
 else if (game.phase === 'vote') {
  const select = document.querySelector('#blend-vote'); select.value = blendVote; select.onchange = () => { blendVote = select.value; };
  document.querySelector('#blend-submit-vote').onclick = () => {
   blendVote = select.value;
   if (!blendVote) { document.querySelector('#blend-error').textContent = t('blendChoose'); return; }
   const accused = blendVote === 'tie' ? null : Number(blendVote);
   confirmAction('blendSubmitVote', 'blendVoteConfirm', 'blendSubmitVote', () => { voteBlend(game, accused); blendScreen(); });
  };
 } else if (game.phase === 'roundEnd') document.querySelector('#blend-next-round').onclick = () => { nextBlendRound(game); blendVote = ''; blendHandoff(); };
 else {
  document.querySelector('#blend-again').onclick = () => { game = createBlend(game.settings); blendVote = ''; blendHandoff(); };
  document.querySelector('#blend-back').onclick = setup;
 }
}

document.querySelector('#ui-language').onclick = () => {
 // Preserve even unfinished numeric input when rebuilding the settings form.
 const draft = screen === 'setup' ? Object.fromEntries(['players', 'spies', 'minutes', 'difficulty', 'clueMode', 'clueTurns'].map(key => [key, document.querySelector(`#${key}`).value])) : null;
 if (draft) captureSettings();
 uiLanguage = uiLanguage === 'en' ? 'zh' : 'en';
 save('wc-ui-language', uiLanguage);
 updateChrome();
 ({ setup, handoff, secret: reveal, discussion, results, charadesSetup, charadesReady, charadesPlay, charadesResults, threeSetup, threeScreen, winkSetup, winkHandoff, winkSecret, winkReady, winkPlay, winkResults, mafiaSetup, mafiaHandoff, mafiaSecret, mafiaGate, mafiaNight, mafiaDay, mafiaResults, sketchSetup, sketchHandoff, sketchSecret, sketchPlay, sketchResults, detourSetup, detourScreen, foreheadSetup, foreheadScreen, circleSetup, circleScreen, blendSetup, blendHandoff, blendSecret, blendScreen })[screen]();
 if (draft) for (const [key, value] of Object.entries(draft)) document.querySelector(`#${key}`).value = value;
 document.querySelector('#ui-language').focus({ preventScroll: true });
};
// Never restore a revealed secret when the phone is unlocked or the tab returns.
document.addEventListener('visibilitychange', () => { if (document.hidden && screen === 'blendSecret') blendHandoff(); if (document.hidden) hideForeheadCard(); if (document.hidden) hideDetourCard(); if (document.hidden && screen === 'sketchSecret') sketchHandoff(); if (document.hidden) hideMafiaSecrets(); if (document.hidden && screen === 'secret') handoff(); if (document.hidden && screen === 'winkSecret') winkHandoff(); });
window.addEventListener('pagehide', () => { if (screen === 'blendSecret') blendHandoff(); hideForeheadCard(); hideDetourCard(); if (screen === 'sketchSecret') sketchHandoff(); hideMafiaSecrets(); if (screen === 'secret') handoff(); if (screen === 'winkSecret') winkHandoff(); });
document.querySelector('.brand').onclick = event => { event.preventDefault(); if (game) end(); else setup(); };
updateChrome();
setup();
if ('serviceWorker' in navigator) {
 navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
  offlineStatus = 'offlineReady'; updateChrome();
 }).catch(() => { offlineStatus = 'offlineUnavailable'; updateChrome(); });
}
