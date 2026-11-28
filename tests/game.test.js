import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults,validate,createGame,remainingSeconds } from '../game.js';
import { vocabulary } from '../vocabulary.js';
test('defaults and settings boundaries',()=>{assert.equal(defaults.difficulty,'medium');assert.equal(defaults.discussion,'rounds');for(const players of [3,30])for(const spies of [1,players-1])validate({...defaults,players,spies});for(const update of [{players:2},{players:31},{players:3.5},{spies:0},{spies:5},{minutes:0},{minutes:21},{language:'bad'}])assert.throws(()=>validate({...defaults,...update}));});
test('every size and spy mode assigns exact roles and shared words',()=>{for(let players=3;players<=30;players++)for(let spies=1;spies<players;spies++)for(const spyMode of ['blank','related']){const game=createGame({...defaults,players,spies,spyMode});assert.equal(game.players.length,players);assert.equal(game.players.filter(p=>p.spy).length,spies);for(const p of game.players)assert.equal(p.word,p.spy?(spyMode==='blank'?null:game.words[1]):game.words[0]);assert.notEqual(game.words[0].en,game.words[1].en);}});
test('recent words are avoided and exhausted pools recover',()=>{const pool=vocabulary.medium;const recent=pool.slice(0,-1).map(p=>p.id);assert.equal(createGame(defaults,recent).pairId,pool.at(-1).id);assert.ok(createGame(defaults,pool.map(p=>p.id)));});
test('each level contains 320 distinct bilingual pairs', () => {
 const allIds = new Set();
 const seen = {en: new Set(), zh: new Set()};
 for (const [level, pairs] of Object.entries(vocabulary)) {
  assert.equal(pairs.length, 320, `${level} should contain 20 original and 300 additional pairs`);
  for (const pair of pairs) {
   assert.ok(!allIds.has(pair.id), `Duplicate ID: ${pair.id}`);
   allIds.add(pair.id);
   assert.equal(pair.words.length, 2);
   for (const word of pair.words) {
    for (const field of ['en', 'zh', 'pinyin']) {
     assert.equal(typeof word[field], 'string');
     assert.ok(word[field].trim(), `${pair.id} is missing ${field}`);
    }
    assert.match(word.zh, /[\u3400-\u9fff]/u);
    assert.match(word.pinyin, /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/u, `${word.en} needs tone marks`);
   }
   for (const field of ['en', 'zh']) {
    const terms = pair.words.map(word => word[field].toLowerCase().trim());
    assert.notEqual(terms[0], terms[1], `${pair.id} must have different ${field} words`);
    const key = terms.sort().join('|');
    assert.ok(!seen[field].has(key), `Duplicate ${field} pair: ${key}`);
    seen[field].add(key);
   }
  }
 }
 assert.equal(allIds.size, 960);
});
test('timer uses elapsed wall time and never goes negative',()=>{assert.equal(remainingSeconds(61000,1000),60);assert.equal(remainingSeconds(61000,60500),1);assert.equal(remainingSeconds(61000,99999),0);});
