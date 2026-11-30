import test from 'node:test';
import assert from 'node:assert/strict';
import { threePools } from '../three-round.js';
import { translate } from '../i18n.js';
import { foreheadDefaults, validateForehead, createForehead, foreheadTurn, startForeheadTurn, syncForehead, markForehead, advanceForehead } from '../forehead.js';

test('Forehead Clues validates all settings and selects only the chosen difficulty', () => {
 for (const patch of [{players: 1}, {players: 31}, {players: 2.5}, {seconds: 29}, {seconds: 181}, {seconds: 60.5}, {rounds: 0}, {rounds: 11}, {rounds: NaN}, {language: 'other'}, {difficulty: 'other'}, {clues: 'other'}]) {
  assert.throws(() => validateForehead({...foreheadDefaults, ...patch}), e => Boolean(translate('en', e.message) && translate('zh', e.message)));
 }
 for (const players of [2, 30]) for (const difficulty of ['easy', 'medium', 'hard']) for (const language of ['en', 'zh', 'both']) for (const clues of ['describe', 'act', 'either']) {
  const g = createForehead({...foreheadDefaults, players, difficulty, language, clues});
  assert.equal(g.scores.length, players); assert.deepEqual(new Set(g.deck), new Set(threePools[difficulty]));
  assert.equal(new Set(g.deck).size, g.deck.length); assert.ok(g.deck.every(w => w.en && w.zh && w.pinyin));
 }
});
test('three-second orientation countdown does not consume guessing time or allow scoring', () => {
 const g = createForehead();
 assert.equal(markForehead(g, 'correct', 0), false);
 assert.equal(startForeheadTurn(g, 1000), true); assert.equal(startForeheadTurn(g, 2000), false);
 assert.equal(g.readyAt, 4000); assert.equal(g.deadline, 64000);
 assert.equal(markForehead(g, 'correct', 3999), false); assert.equal(g.phase, 'countdown');
 assert.equal(syncForehead(g, 4000), true); assert.equal(g.phase, 'playing');
 assert.equal(markForehead(g, 'correct', 4000), true); assert.equal(g.scores[0], 1);
 assert.equal(syncForehead(g, 5000), false); assert.equal(g.deadline, 64000);
});
test('correct and pass advance cards, scoring only the current guesser', () => {
 const g = createForehead(); startForeheadTurn(g, 0); syncForehead(g, 3000);
 const first = g.deck[0]; assert.equal(markForehead(g, 'invalid', 3001), false); assert.equal(g.deck[0], first);
 markForehead(g, 'correct', 3001); markForehead(g, 'pass', 3002);
 assert.deepEqual(g.scores, [1, 0, 0, 0]); assert.equal(g.answers[0].card, first);
 assert.deepEqual(g.answers.map(a => a.action), ['correct', 'pass']);
 assert.equal(g.deadline, 63000);
});
test('late answers are rejected and delayed/background countdowns never extend the deadline', () => {
 const g = createForehead(); startForeheadTurn(g, 0); syncForehead(g, 3000);
 assert.equal(markForehead(g, 'correct', 63000), false);
 assert.equal(g.phase, 'turnEnd'); assert.equal(g.answers.at(-1).action, 'timeout');
 assert.equal(g.scores[0], 0); assert.equal(syncForehead(g, 999999), false);
 assert.equal(g.answers.length, 1);
 const hidden = createForehead(); startForeheadTurn(hidden, 0);
 syncForehead(hidden, 999999);
 assert.equal(hidden.phase, 'turnEnd'); assert.equal(hidden.scores[0], 0); assert.equal(hidden.answers.length, 1);
 const delayed = createForehead(); startForeheadTurn(delayed, 0); syncForehead(delayed, 12000);
 assert.equal(delayed.phase, 'playing'); assert.equal(delayed.deadline, 63000);
});
test('words are unique until deck exhaustion and the last card is not immediately repeated', () => {
 const g = createForehead({...foreheadDefaults, difficulty: 'hard'}, () => 0);
 startForeheadTurn(g, 0); syncForehead(g, 3000);
 const seen = new Set();
 for (let i = 0; i < threePools.hard.length; i++) {
  assert.ok(!seen.has(g.deck[0])); seen.add(g.deck[0]);
  markForehead(g, 'pass', 3000 + i, () => 0);
 }
 assert.equal(g.phase, 'playing'); assert.equal(g.deck.length, threePools.hard.length);
 assert.notEqual(g.deck[0], g.answers.at(-1).card); assert.equal(g.scores[0], 0);
});
test('every player gets equal turns, with independent totals and a fresh replay', () => {
 const g = createForehead({...foreheadDefaults, players: 3, rounds: 2});
 for (let turn = 0; turn < 6; turn++) {
  assert.equal(g.phase, 'ready'); assert.equal(advanceForehead(g), false);
  assert.deepEqual(foreheadTurn(g), {player: turn % 3 + 1, round: Math.floor(turn / 3) + 1});
  startForeheadTurn(g, 0); syncForehead(g, 3000); assert.equal(g.answers.length, 0);
  for (let n = 0; n <= turn % 3; n++) markForehead(g, 'correct', 3001 + n);
  syncForehead(g, 63000); assert.equal(advanceForehead(g), true);
 }
 assert.equal(g.phase, 'finished'); assert.deepEqual(g.scores, [2, 4, 6]);
 assert.equal(startForeheadTurn(g), false); assert.equal(advanceForehead(g), false);
 const replay = createForehead(g.settings); assert.deepEqual(replay.settings, g.settings); assert.deepEqual(replay.scores, [0, 0, 0]);
});
