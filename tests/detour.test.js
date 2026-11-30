import test from 'node:test';
import assert from 'node:assert/strict';
import { detourCards } from '../detour-cards.js';
import { translate } from '../i18n.js';
import { detourDefaults, validateDetour, createDetour, detourTurn, startDetourTurn, expireDetour, markDetour, advanceDetour } from '../detour.js';

test('Word Detour has 30 complete bilingual cards at each level with five distinct forbidden concepts', () => {
 const ids = new Set(), targets = new Set();
 for (const cards of Object.values(detourCards)) {
  assert.equal(cards.length, 30);
  for (const card of cards) {
   assert.ok(!ids.has(card.id)); ids.add(card.id);
   assert.ok(!targets.has(card.target.en)); targets.add(card.target.en);
   assert.equal(card.forbidden.length, 5);
   for (const field of ['en', 'zh']) {
    assert.equal(new Set(card.forbidden.map(w => w[field])).size, 5, card.target.en);
    assert.ok(card.forbidden.every(w => w[field] !== card.target[field]), card.target.en);
   }
   for (const word of [card.target, ...card.forbidden]) {
    assert.ok(word.en.trim()); assert.match(word.zh, /\p{Script=Han}/u);
    assert.match(word.pinyin, /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/u);
   }
  }
 }
});
test('settings reject invalid groups and allow balanced rosters for every valid player/team count', () => {
 for (const patch of [{players: 3}, {players: 31}, {players: 4.5}, {teams: 1}, {teams: 5}, {players: 5, teams: 3}, {seconds: 29}, {seconds: 181}, {seconds: 60.5}, {rounds: 0}, {rounds: 21}, {forbidden: 4}, {passPenalty: 'false'}, {language: 'invalid'}, {difficulty: 'invalid'}]) {
  assert.throws(() => validateDetour({...detourDefaults, ...patch}), e => Boolean(translate('en', e.message) && translate('zh', e.message)));
 }
 for (let players = 4; players <= 30; players++) for (let teams = 2; teams <= Math.min(4, Math.floor(players / 2)); teams++) {
  const g = createDetour({...detourDefaults, players, teams});
  assert.deepEqual(g.teams.flat().sort((a, b) => a - b), Array.from({length: players}, (_, i) => i + 1));
  assert.ok(g.teams.every(members => members.length >= 2));
  const sizes = g.teams.map(members => members.length); assert.ok(Math.max(...sizes) - Math.min(...sizes) <= 1);
 }
});
test('correct, pass, and forbidden actions score only the active team', () => {
 for (const passPenalty of [false, true]) {
  const g = createDetour({...detourDefaults, passPenalty});
  assert.equal(markDetour(g, 'correct', 0), false);
  assert.equal(startDetourTurn(g, 0), true); assert.equal(startDetourTurn(g, 1), false);
  const first = g.deck[0]; assert.equal(markDetour(g, 'wrong', 1), false); assert.equal(g.deck[0], first);
  markDetour(g, 'correct', 1); markDetour(g, 'pass', 2); markDetour(g, 'forbidden', 3);
  assert.deepEqual(g.scores, [passPenalty ? -1 : 0, 0]);
  assert.deepEqual(g.answers.map(a => a.points), [1, passPenalty ? -1 : 0, -1]);
  assert.equal(g.deadline, 60000);
 }
});
test('timeout rejects late scoring and discards exactly one unfinished card', () => {
 const g = createDetour(); startDetourTurn(g, 1000);
 assert.equal(expireDetour(g, 60999), false);
 const target = g.deck[0];
 assert.equal(markDetour(g, 'correct', 61000), false);
 assert.equal(g.phase, 'turnEnd'); assert.deepEqual(g.scores, [0, 0]);
 assert.deepEqual(g.answers, [{card: target, action: 'timeout', points: 0}]);
 assert.equal(expireDetour(g, 999999), false); assert.equal(g.answers.length, 1);
 assert.equal(g.deck.length, 29);
});
test('deck exhaustion refills without ending the timer or immediately repeating the previous card', () => {
 const g = createDetour(detourDefaults, () => 0);
 startDetourTurn(g, 0); const seen = new Set();
 for (let i = 0; i < 30; i++) {
  assert.ok(!seen.has(g.deck[0].id)); seen.add(g.deck[0].id);
  markDetour(g, 'correct', i, () => 0);
 }
 assert.equal(g.phase, 'playing'); assert.equal(g.deadline, 60000); assert.equal(g.deck.length, 30);
 assert.notEqual(g.deck[0].id, g.answers.at(-1).card.id);
 assert.equal(g.scores[0], 30);
});
test('all teams receive equal turns and rotate clue-givers even with uneven team sizes', () => {
 const g = createDetour({...detourDefaults, players: 7, teams: 3, rounds: 4});
 const expected = [1, 2, 3, 4, 5, 6, 7, 2, 3, 1, 5, 6];
 for (let turn = 0; turn < 12; turn++) {
  assert.equal(g.phase, 'ready'); assert.equal(advanceDetour(g), false);
  assert.equal(detourTurn(g).team, turn % 3); assert.equal(detourTurn(g).player, expected[turn]);
  assert.equal(detourTurn(g).round, Math.floor(turn / 3) + 1);
  startDetourTurn(g, 0); markDetour(g, 'correct', 1); expireDetour(g, 60000);
  assert.equal(advanceDetour(g), true);
 }
 assert.equal(g.phase, 'finished'); assert.deepEqual(g.scores, [4, 4, 4]);
 assert.equal(advanceDetour(g), false); assert.equal(startDetourTurn(g), false);
 const replay = createDetour(g.settings); assert.deepEqual(replay.scores, [0, 0, 0]); assert.deepEqual(replay.settings, g.settings);
});
