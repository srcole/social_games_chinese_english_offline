import test from 'node:test';
import { charadesWords } from '../charades.js';
import { threeRoundExpansion } from '../three-round-vocabulary.js';
import assert from 'node:assert/strict';
import { threeLevels, threePools, threeWordCount, defaultThreeCounts, createThreeRound, startThreeTurn, expireThreeTurn, markThreeCard, advanceThreeTurn, threeTotals } from '../three-round.js';

test('three-round settings create a unique bilingual shared deck', () => {
 assert.equal(createThreeRound().deck.length, 30);
 for (const size of [1, 17, 30, 45, threeWordCount]) {
  const game = createThreeRound('zh', size);
  assert.equal(game.deck.length, size);
  assert.equal(new Set(game.deck).size, size);
  assert.equal(game.settings.language, 'zh');
  assert.ok(game.deck.every(w => w.en && w.zh && w.pinyin));
 }
 for (const size of [0, -1, 1.5, NaN, Infinity, threeWordCount + 1]) assert.throws(() => createThreeRound('both', size));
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

test('difficulty pools partition the library without duplicate prompts', () => {
 const words = threeLevels.flatMap(level => threePools[level]);
 assert.equal(words.length, threeWordCount);
 assert.equal(new Set(words.map(w => `${w.en}|${w.zh}`)).size, words.length);
});
test('balanced counts round to the requested size and fill available pools', () => {
 assert.deepEqual(defaultThreeCounts(30), {easy: 8, medium: 15, hard: 7});
 for (let size = 1; size <= threeWordCount; size++) {
  const counts = defaultThreeCounts(size);
  assert.equal(Object.values(counts).reduce((a, b) => a + b), size);
  for (const level of threeLevels) assert.ok(counts[level] >= 0 && counts[level] <= threePools[level].length);
 }
});
test('single-level and custom decks honor exact counts and preserve replay settings', () => {
 const mixes = [{easy: 2, medium: 5, hard: 3}, ...threeLevels.map(level => Object.fromEntries(threeLevels.map(l => [l, l === level ? threePools[l].length : 0])))];
 for (const counts of mixes) {
  const size = Object.values(counts).reduce((a, b) => a + b);
  const game = createThreeRound('both', size, Math.random, counts);
  for (const level of threeLevels) assert.equal(game.deck.filter(w => threePools[level].includes(w)).length, counts[level]);
  assert.deepEqual(game.settings.counts, counts);
  assert.notEqual(game.settings.counts, counts);
  const replay = createThreeRound(game.settings.language, game.settings.size, Math.random, game.settings.counts);
  assert.deepEqual(replay.settings, game.settings);
 }
 for (const counts of [null, {}, {easy: -1, medium: 2, hard: 0}, {easy: 0.5, medium: 0.5, hard: 0}, {easy: 0, medium: 0, hard: 0}, {easy: 2, medium: 0, hard: 0}]) {
  assert.throws(() => createThreeRound('both', 1, Math.random, counts));
 }
 assert.throws(() => createThreeRound('both', threePools.hard.length + 1, Math.random, {easy: 0, medium: 0, hard: threePools.hard.length + 1}));
});

test('expansion adds exactly 500 entirely new bilingual prompts per difficulty', () => {
 const english = new Set(charadesWords.map(w => w.en.trim().toLowerCase()));
 const chinese = new Set(charadesWords.map(w => w.zh.trim()));
 const oldCounts = {easy: 534, medium: 490, hard: 490};
 for (const level of threeLevels) {
  assert.equal(threeRoundExpansion[level].length, 500);
  assert.equal(threePools[level].length, oldCounts[level] + 500);
  for (const word of threeRoundExpansion[level]) {
   assert.equal(word.en, word.en.trim());
   assert.ok(word.en.length > 0);
   assert.match(word.zh, /^[\p{Script=Han}]+$/u);
   assert.match(word.pinyin, /^[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+(?: [a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+)*$/u);
   assert.match(word.pinyin, /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/u);
   assert.equal(word.pinyin.split(' ').length, [...word.zh].length, word.zh);
   assert.ok(!english.has(word.en.toLowerCase()), word.en);
   assert.ok(!chinese.has(word.zh), word.zh);
   english.add(word.en.toLowerCase()); chinese.add(word.zh);
   assert.ok(threePools[level].includes(word));
  }
 }
 assert.equal(threeWordCount, 3014);
 assert.equal(charadesWords.length, 1514);
});

test('new prompts preserve contextual polyphones and neutral tones', () => {
 const words = new Map(Object.values(threeRoundExpansion).flat().map(w => [w.zh, w.pinyin]));
 for (const [zh, pinyin] of Object.entries({
  '系安全带': 'jì ān quán dài', '数硬币': 'shǔ yìng bì', '咳嗽': 'ké sou',
  '海参': 'hǎi shēn', '校对员': 'jiào duì yuán', '藏红花': 'zàng hóng huā',
  '内省': 'nèi xǐng', '供给冲击': 'gōng jǐ chōng jī', '泊松分布': 'bó sōng fēn bù',
  '长度收缩': 'cháng dù shōu suō', '遗传重组': 'yí chuán chóng zǔ'
 })) assert.equal(words.get(zh), pinyin, zh);
});

test('expanded decks beyond the old library size work in all three rounds', () => {
 const counts = {easy: 700, medium: 600, hard: 600};
 const game = createThreeRound('both', 1900, Math.random, counts);
 const original = new Set(game.deck);
 assert.equal(original.size, 1900);
 assert.ok(game.deck.some(word => Object.values(threeRoundExpansion).some(pool => pool.includes(word))));
 for (let round = 1; round <= 3; round++) {
  assert.deepEqual(new Set(game.remaining), original);
  startThreeTurn(game, 0);
  for (let i = 0; i < 1900; i++) assert.equal(markThreeCard(game, true, i), true);
  if (round < 3) advanceThreeTurn(game);
 }
 assert.equal(game.phase, 'finished');
 assert.deepEqual(threeTotals(game), [3800, 1900]);
});
