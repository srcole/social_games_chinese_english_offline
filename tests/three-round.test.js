import test from 'node:test';
import { charadesWords } from '../charades.js';
import assert from 'node:assert/strict';
import { createThreeRound, startThreeTurn, expireThreeTurn, markThreeCard, advanceThreeTurn, threeTotals } from '../three-round.js';

test('three-round settings create a unique bilingual shared deck', () => {
 assert.equal(createThreeRound().deck.length, 30);
 for (const size of [1, 17, 30, 45, charadesWords.length]) {
  const game = createThreeRound('zh', size);
  assert.equal(game.deck.length, size);
  assert.equal(new Set(game.deck).size, size);
  assert.equal(game.settings.language, 'zh');
  assert.ok(game.deck.every(w => w.en && w.zh && w.pinyin));
 }
 for (const size of [0, -1, 1.5, NaN, Infinity, charadesWords.length + 1]) assert.throws(() => createThreeRound('both', size));
 assert.throws(() => createThreeRound('invalid'));
});
test('passes preserve cards; expiry rejects late points and hands off without losing the pile', () => {
 const game = createThreeRound('both', 10);
 assert.equal(markThreeCard(game, true, 0), false);
 startThreeTurn(game, 0);
 const first = game.remaining[0];
 markThreeCard(game, false, 1);
 assert.equal(game.remaining.at(-1), first);
 assert.equal(game.remaining.length, 10);
 assert.deepEqual(threeTotals(game), [0, 0]);
 markThreeCard(game, true, 59999);
 const remaining = new Set(game.remaining);
 assert.equal(markThreeCard(game, true, 60000), false);
 assert.equal(game.phase, 'turnEnd');
 assert.deepEqual(new Set(game.remaining), remaining);
 assert.deepEqual(threeTotals(game), [1, 0]);
 assert.equal(expireThreeTurn(game, 90000), false);
 advanceThreeTurn(game);
 assert.equal(game.team, 1);
 assert.equal(game.round, 1);
 assert.equal(game.turnScore, 0);
 startThreeTurn(game, 90000);
 assert.equal(game.deadline, 150000);
 assert.equal(startThreeTurn(game, 95000), false);
 assert.equal(game.deadline, 150000);
 markThreeCard(game, true, 90001);
 assert.deepEqual(threeTotals(game), [1, 1]);
});
test('all three rounds reuse the exact deck, tally scores, alternate teams, and end after round three', () => {
 const game = createThreeRound('en', 10);
 const original = new Set(game.deck);
 for (let round = 1; round <= 3; round++) {
  assert.equal(game.round, round);
  assert.deepEqual(new Set(game.remaining), original);
  assert.equal(game.team, (round - 1) % 2);
  startThreeTurn(game, 0);
  assert.equal(advanceThreeTurn(game), false);
  for (let i = 0; i < 10; i++) assert.equal(markThreeCard(game, true, i), true);
  assert.equal(game.phase, round === 3 ? 'finished' : 'roundEnd');
  assert.equal(markThreeCard(game, true, 11), false);
  assert.equal(advanceThreeTurn(game), round < 3);
 }
 assert.deepEqual(game.scores, [[10, 0], [0, 10], [10, 0]]);
 assert.deepEqual(threeTotals(game), [20, 10]);
 assert.equal(startThreeTurn(game), false);
});
