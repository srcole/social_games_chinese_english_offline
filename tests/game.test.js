import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults,validate,createGame,remainingSeconds,beginSpyClues,spyClueTurn,advanceSpyClue } from '../game.js';
import { vocabulary } from '../vocabulary.js';
test('defaults and settings boundaries',()=>{assert.equal(defaults.difficulty,'medium');assert.equal(defaults.discussion,'rounds');for(const players of [3,30])for(const spies of [1,players-1])validate({...defaults,players,spies});for(const update of [{players:2},{players:31},{players:3.5},{spies:0},{spies:5},{minutes:0},{minutes:21},{language:'bad'}])assert.throws(()=>validate({...defaults,...update}));});
test('every size and spy mode assigns exact roles and shared words',()=>{for(let players=3;players<=30;players++)for(let spies=1;spies<players;spies++)for(const spyMode of ['blank','related']){const game=createGame({...defaults,players,spies,spyMode});assert.equal(game.players.length,players);assert.equal(game.players.filter(p=>p.spy).length,spies);for(const p of game.players)assert.equal(p.word,p.spy?(spyMode==='blank'?null:game.words[1]):game.words[0]);assert.notEqual(game.words[0].en,game.words[1].en);}});
test('recent words are avoided and exhausted pools recover',()=>{const pool=vocabulary.medium;const recent=pool.slice(0,-1).map(p=>p.id);assert.equal(createGame(defaults,recent).pairId,pool.at(-1).id);assert.ok(createGame(defaults,pool.map(p=>p.id)));});
test('each level contains 620 distinct bilingual pairs', () => {
 const allIds = new Set();
 const seen = {en: new Set(), zh: new Set()};
 for (const [level, pairs] of Object.entries(vocabulary)) {
  assert.equal(pairs.length, 620, `${level} should contain 20 original and two expansions of 300 pairs`);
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
 assert.equal(allIds.size, 1860);
});
test('timer uses elapsed wall time and never goes negative',()=>{assert.equal(remainingSeconds(61000,1000),60);assert.equal(remainingSeconds(61000,60500),1);assert.equal(remainingSeconds(61000,99999),0);});

test('second expansion adds 300 entirely new words per level', () => {
 const previous = { en: new Set(), zh: new Set() };
 const added = { en: new Set(), zh: new Set() };
 for (const pairs of Object.values(vocabulary)) {
  for (const pair of pairs.slice(0, 320)) for (const word of pair.words) {
   for (const field of ['en', 'zh']) previous[field].add(word[field].toLowerCase());
  }
 }
 for (const [level, pairs] of Object.entries(vocabulary)) {
  const words = new Map();
  for (const pair of pairs.slice(320)) for (const word of pair.words) {
   if (words.has(word.en)) assert.deepEqual(words.get(word.en), word, 'Translations must remain consistent');
   words.set(word.en, word);
  }
  assert.equal(words.size, 300, `${level} needs 300 new English words`);
  assert.equal(new Set([...words.values()].map(w => w.zh)).size, 300, `${level} needs 300 distinct Chinese translations`);
  for (const word of words.values()) for (const field of ['en', 'zh']) {
   const key = word[field].toLowerCase();
   assert.ok(!previous[field].has(key), `${level} reuses existing ${field} word: ${key}`);
   assert.ok(!added[field].has(key), `New word appears at multiple levels: ${key}`);
   added[field].add(key);
  }
 }
 assert.equal(added.en.size, 900);
 assert.equal(added.zh.size, 900);
});

test('Spy clue settings default safely and reject invalid types and counts', () => {
 assert.equal(defaults.clueMode, 'description'); assert.equal(defaults.clueTurns, 1);
 const legacy = {...defaults}; delete legacy.clueMode; delete legacy.clueTurns;
 assert.doesNotThrow(() => validate({...defaults, ...legacy}));
 for (const clueMode of ['description', 'word', 'questions']) for (const clueTurns of [1, 20]) validate({...defaults, clueMode, clueTurns});
 for (const clueTurns of [0, 21, 1.5, NaN, '2']) assert.throws(() => validate({...defaults, clueTurns}), error => error.code === 'errorClueTurns');
 assert.throws(() => validate({...defaults, clueMode: 'invalid'}), error => error.code === 'errorSettings');
});
test('Spy clue turns wrap around and give every player exactly the configured number', () => {
 for (const clueMode of ['description', 'word', 'questions']) for (const players of [3, 5, 30]) for (const clueTurns of [1, 3, 20]) {
  const game = createGame({...defaults, players, clueMode, clueTurns});
  const roles = game.players.map(p => p.spy);
  assert.equal(advanceSpyClue(game), false);
  assert.equal(beginSpyClues(game), true); assert.equal(beginSpyClues(game), false);
  const spoken = Array(players).fill(0), answered = Array(players).fill(0);
  for (let n = 0; n < players * clueTurns; n++) {
   const turn = spyClueTurn(game);
   assert.equal(turn.player, n % players + 1);
   assert.equal(turn.nextPlayer, (n + 1) % players + 1);
   assert.equal(turn.round, Math.floor(n / players) + 1);
   spoken[turn.player - 1]++; answered[turn.nextPlayer - 1]++;
   assert.equal(advanceSpyClue(game), true);
  }
  assert.deepEqual(spoken, Array(players).fill(clueTurns));
  assert.deepEqual(answered, Array(players).fill(clueTurns));
  assert.equal(spyClueTurn(game), null); assert.equal(advanceSpyClue(game), false);
  assert.deepEqual(game.players.map(p => p.spy), roles);
  const replay = createGame(game.settings);
  assert.equal(replay.cluesDone, 0); assert.equal(replay.settings.clueMode, clueMode);
 }
});
