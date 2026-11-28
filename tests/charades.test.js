import test from 'node:test';
import assert from 'node:assert/strict';
import { vocabulary } from '../vocabulary.js';
import {charadesWords, createCharades, markCharades} from '../charades.js';

test('charades deck has unique bilingual prompts and shuffles without losing words', () => {
 assert.ok(charadesWords.length > 1000);
 assert.equal(new Set(charadesWords.map(w => `${w.en.toLowerCase()}|${w.zh}`)).size, charadesWords.length);
 for (const word of Object.values(vocabulary).flatMap(pairs => pairs.flatMap(pair => pair.words))) {
  assert.ok(charadesWords.some(w => w.en === word.en && w.zh === word.zh), `Missing Spy word: ${word.en}`);
 }
 for (const w of charadesWords) assert.ok(w.en && w.zh && w.pinyin);
 const round = createCharades('zh', () => 0);
 assert.equal(round.settings.language, 'zh');
 assert.deepEqual(new Set(round.deck), new Set(charadesWords));
 assert.notDeepEqual(round.deck, charadesWords);
});
test('correct and pass advance once, record answers, and reject input at expiry', () => {
 const round = createCharades();
 assert.equal(markCharades(round, true, 1000), false);
 round.deadline = 61000;
 assert.equal(markCharades(round, true, 1000), true);
 assert.equal(markCharades(round, false, 60999), true);
 assert.equal(markCharades(round, true, 61000), false);
 assert.equal(round.correct, 1);
 assert.equal(round.passed, 1);
 assert.equal(round.index, 2);
 assert.deepEqual(round.answers.map(a => a.correct), [true, false]);
});
test('exhausting the deck ends input and a new round resets scores', () => {
 const round = createCharades(); round.deadline = 61000;
 for (let i = 0; i < round.deck.length; i++) assert.equal(markCharades(round, true, 1000), true);
 assert.equal(markCharades(round, false, 1000), false);
 assert.equal(round.correct, round.deck.length);
 assert.equal(createCharades().correct, 0);
});
