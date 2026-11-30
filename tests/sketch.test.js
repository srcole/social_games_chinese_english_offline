import test from 'node:test';
import assert from 'node:assert/strict';
import { sketchPools } from '../sketch-vocabulary.js';
import { translate } from '../i18n.js';
import { sketchDefaults, validateSketch, createSketch, startSketch, sketchTurn, advanceSketch, voteSketch, revealSketchGuess, judgeSketchGuess } from '../sketch.js';
const round = (patch = {}) => createSketch({...sketchDefaults, players: 3, laps: 1, ...patch}, [], () => 0);
function readyToVote(game) { startSketch(game); while (game.phase === 'drawing') advanceSketch(game); }

test('Secret Sketch has 60 unique bilingual drawing prompts at every difficulty', () => {
 const ids = new Set();
 for (const [level, words] of Object.entries(sketchPools)) {
  assert.equal(words.length, 60);
  assert.equal(new Set(words.map(w => w.en)).size, 60);
  assert.equal(new Set(words.map(w => w.zh)).size, 60);
  for (const w of words) {
   assert.ok(w.en && w.zh && w.pinyin && w.category);
   assert.ok(w.id.startsWith(level + ':'));
   assert.ok(!ids.has(w.id)); ids.add(w.id);
   for (const lang of ['en', 'zh']) assert.ok(translate(lang, 'sketchCategory_' + w.category));
  }
 }
});
test('settings validate boundaries and every group gets exactly one Bluffer', () => {
 for (let players = 3; players <= 30; players++) for (const difficulty of ['easy', 'medium', 'hard']) {
  const settings = {...sketchDefaults, players, difficulty};
  const game = createSketch(settings);
  assert.equal(game.players.length, players);
  assert.equal(game.players.filter(p => p.bluffer).length, 1);
  assert.ok(game.players[game.bluffer - 1].bluffer);
  assert.ok(game.firstPlayer >= 1 && game.firstPlayer <= players);
  assert.ok(sketchPools[difficulty].includes(game.prompt));
  assert.notEqual(game.settings, settings);
 }
 for (const patch of [{players: 2}, {players: 31}, {players: 3.5}, {players: NaN}, {laps: 0}, {laps: 6}, {laps: 1.2}, {difficulty: 'other'}, {language: 'other'}, {categoryHint: 1}, {lastGuess: 'true'}]) {
  assert.throws(() => validateSketch({...sketchDefaults, ...patch}), error => Boolean(translate('en', error.message) && translate('zh', error.message)));
 }
 for (const language of ['en', 'zh', 'both']) assert.equal(round({language}).settings.language, language);
});
test('recent words are avoided and an exhausted category can restart', () => {
 for (const difficulty of ['easy', 'medium', 'hard']) {
  const pool = sketchPools[difficulty];
  const game = createSketch({...sketchDefaults, difficulty}, [pool[0].id], () => 0);
  assert.notEqual(game.prompt.id, pool[0].id);
  const exhausted = createSketch({...sketchDefaults, difficulty}, pool.map(w => w.id), () => 0);
  assert.equal(exhausted.prompt.id, pool[0].id);
 }
});
test('every player draws once per lap from a random starting seat', () => {
 for (const players of [3, 5, 30]) for (const laps of [1, 2, 5]) {
  const game = createSketch({...sketchDefaults, players, laps}, [], () => 0.999);
  assert.equal(advanceSketch(game), false); assert.equal(voteSketch(game, 1), false);
  assert.equal(startSketch(game), true); assert.equal(startSketch(game), false);
  assert.equal(sketchTurn(game).player, players);
  for (let lap = 1; lap <= laps; lap++) {
   const seats = new Set();
   for (let i = 0; i < players; i++) {
    const turn = sketchTurn(game); assert.equal(turn.lap, lap); seats.add(turn.player);
    assert.equal(advanceSketch(game), true);
   }
   assert.equal(seats.size, players);
  }
  assert.equal(game.phase, 'vote'); assert.equal(game.strokes, players * laps);
  assert.equal(advanceSketch(game), false);
 }
});
test('wrong accusations and tied votes let the Bluffer escape', () => {
 for (const [number, outcome] of [[2, 'escaped'], [null, 'tie']]) {
  const game = round(); readyToVote(game);
  for (const invalid of [0, 4, 1.5, undefined, '1']) assert.equal(voteSketch(game, invalid), false);
  assert.equal(voteSketch(game, number), true);
  assert.equal(game.outcome, outcome); assert.equal(game.phase, 'finished');
  assert.equal(voteSketch(game, 1), false); assert.equal(revealSketchGuess(game), false);
 }
});
test('caught Bluffer guesses before answer reveal; judgment is final', () => {
 for (const correct of [true, false]) {
  const game = round(); readyToVote(game); voteSketch(game, 1);
  assert.equal(game.phase, 'guess'); assert.equal(game.outcome, null);
  assert.equal(judgeSketchGuess(game, correct), false);
  assert.equal(revealSketchGuess(game), true); assert.equal(game.phase, 'judge');
  assert.equal(revealSketchGuess(game), false); assert.equal(judgeSketchGuess(game, 'true'), false);
  assert.equal(judgeSketchGuess(game, correct), true);
  assert.equal(game.outcome, correct ? 'guessed' : 'caught'); assert.equal(game.phase, 'finished');
  assert.equal(judgeSketchGuess(game, !correct), false);
 }
 const game = round({lastGuess: false}); readyToVote(game); voteSketch(game, 1);
 assert.equal(game.phase, 'finished'); assert.equal(game.outcome, 'caught');
 assert.equal(revealSketchGuess(game), false);
});
