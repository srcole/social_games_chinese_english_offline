import test from 'node:test';
import assert from 'node:assert/strict';
import { circleCategories } from '../circle-categories.js';
import { translate } from '../i18n.js';
import { circleDefaults, validateCircle, createCircle, drawCircleCategory, startCircleRound, expireCircle, acceptCircleAnswer, failCircleAnswer, pauseCircle, resumeCircle, nextCircleRound } from '../circle.js';

test('Category Circle has 20 unique original bilingual categories per difficulty and valid letter pools', () => {
 const ids = new Set(), en = new Set(), zh = new Set();
 for (const pool of Object.values(circleCategories)) {
  assert.equal(pool.length, 20);
  for (const c of pool) {
   assert.ok(!ids.has(c.id) && !en.has(c.en) && !zh.has(c.zh)); ids.add(c.id); en.add(c.en); zh.add(c.zh);
   assert.match(c.zh, /^[\p{Script=Han}]+$/u); assert.match(c.pinyin, /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/u);
   assert.equal(c.pinyin.split(' ').length, [...c.zh].length, c.en);
   for (const letters of [c.englishLetters, c.pinyinLetters]) {
    assert.ok(letters.length >= 2); assert.equal(new Set(letters).size, letters.length);
    assert.ok(letters.every(l => /^[A-Z]$/.test(l)));
   }
   assert.ok(c.pinyinLetters.every(l => !'IUV'.includes(l)));
  }
 }
});
test('settings boundaries, category difficulty, display language, and letter basis', () => {
 for (const patch of [{players: 1}, {players: 31}, {players: 2.5}, {seconds: 4}, {seconds: 121}, {seconds: 5.5}, {language: 'x'}, {difficulty: 'x'}, {letters: 'x'}, {timed: 'false'}]) {
  assert.throws(() => validateCircle({...circleDefaults, ...patch}), e => Boolean(translate('en', e.message) && translate('zh', e.message)));
 }
 for (const difficulty of ['easy','medium','hard']) for (const letters of ['none','english','pinyin']) for (const language of ['en','zh','both']) {
  const g = createCircle({...circleDefaults, difficulty, letters, language});
  assert.ok(circleCategories[difficulty].includes(g.category));
  assert.ok(letters === 'none' ? g.letter === null : g.category[letters + 'Letters'].includes(g.letter));
 }
});
test('accepted answers keep the category and letter while giving each next player a fresh timer', () => {
 const g = createCircle({...circleDefaults, players: 3, letters: 'english'});
 const category = g.category, letter = g.letter;
 assert.equal(acceptCircleAnswer(g, 0), false); assert.equal(startCircleRound(g, 0), true); assert.equal(startCircleRound(g, 1), false);
 assert.equal(drawCircleCategory(g), false);
 for (let n = 0; n < 7; n++) {
  const now = 1000 * (n + 1);
  assert.equal(acceptCircleAnswer(g, now), true);
  assert.equal(g.current, (n + 1) % 3 + 1); assert.equal(g.deadline, now + 15000);
  assert.equal(g.category, category); assert.equal(g.letter, letter);
 }
 assert.equal(g.accepted, 7);
});
test('eliminations skip removed players, reset category counts, and stop at the last survivor', () => {
 const g = createCircle({...circleDefaults, players: 4, timed: false});
 startCircleRound(g, 0); acceptCircleAnswer(g, 0); // Player 2 is next.
 assert.equal(failCircleAnswer(g, 0), true); assert.equal(g.eliminated, 2);
 assert.deepEqual(g.alive, [1,3,4]); assert.equal(g.current, 3); assert.equal(g.phase, 'roundEnd');
 assert.equal(acceptCircleAnswer(g, 0), false); assert.equal(failCircleAnswer(g, 0), false);
 nextCircleRound(g); assert.equal(g.accepted, 0); assert.equal(g.round, 2);
 startCircleRound(g, 0); acceptCircleAnswer(g, 0); failCircleAnswer(g, 0); // Player 4 out, wraps to 1.
 assert.deepEqual(g.alive, [1,3]); assert.equal(g.current, 1);
 nextCircleRound(g); startCircleRound(g, 0); failCircleAnswer(g, 0);
 assert.equal(g.phase, 'finished'); assert.deepEqual(g.alive, [3]); assert.equal(g.history.length, 3);
 assert.equal(nextCircleRound(g), false); assert.equal(startCircleRound(g), false);
 const replay = createCircle(g.settings); assert.equal(replay.alive.length, 4); assert.equal(replay.history.length, 0);
});
test('expiry eliminates only the current player, rejects late acceptance, and waits before another round', () => {
 const g = createCircle({...circleDefaults, players: 3}); startCircleRound(g, 0);
 assert.equal(expireCircle(g, 14999), false); assert.equal(acceptCircleAnswer(g, 15000), false);
 assert.equal(g.reason, 'timeout'); assert.equal(g.eliminated, 1); assert.equal(g.phase, 'roundEnd');
 assert.equal(expireCircle(g, 999999), false); assert.deepEqual(g.alive, [2,3]);
 nextCircleRound(g); assert.equal(g.deadline, null); assert.equal(expireCircle(g, 999999), false);
 startCircleRound(g, 999999); assert.equal(g.deadline, 1014999);
});
test('pause preserves exact remaining time; untimed games never expire', () => {
 const g = createCircle(); startCircleRound(g, 0);
 assert.equal(pauseCircle(g, 2300), true); assert.equal(g.pausedMs, 12700);
 assert.equal(acceptCircleAnswer(g, 999999), false); assert.equal(expireCircle(g, 999999), false);
 assert.equal(resumeCircle(g, 999999), true); assert.equal(g.deadline, 1012699);
 assert.equal(expireCircle(g, 1012699), true);
 const untimed = createCircle({...circleDefaults, timed: false}); startCircleRound(untimed, 0);
 assert.equal(untimed.deadline, null); assert.equal(pauseCircle(untimed), false);
 assert.equal(expireCircle(untimed, Infinity), false); assert.equal(acceptCircleAnswer(untimed, 999999), true);
});
test('categories are not repeated until their pool is exhausted, even when redrawing', () => {
 const g = createCircle(circleDefaults, () => 0), seen = new Set([g.category.id]);
 for (let n = 1; n < 20; n++) { drawCircleCategory(g, () => 0); assert.ok(!seen.has(g.category.id)); seen.add(g.category.id); }
 const last = g.category; drawCircleCategory(g, () => 0); assert.notEqual(g.category, last);
 assert.equal(g.alive.length, 5); assert.equal(g.round, 1);
});
