import test from 'node:test';
import assert from 'node:assert/strict';
import { blendPrompts } from '../blend-prompts.js';
import { translate } from '../i18n.js';
import { blendDefaults, validateBlend, createBlend, advanceBlendReveal, startBlendAction, syncBlend, beginBlendVote, voteBlend, nextBlendRound } from '../blend.js';
const ready = g => { for (let i = 0; i < g.settings.players; i++) advanceBlendReveal(g); };
const voting = g => { ready(g); startBlendAction(g, 0); syncBlend(g, g.settings.countdown * 1000); beginBlendVote(g); };

test('Blend In has 54 original bilingual instructions with three balanced action types', () => {
 const ids = new Set(), english = new Set(), chinese = new Set();
 for (const pool of Object.values(blendPrompts)) {
  assert.equal(pool.length, 18);
  for (const type of ['point','fingers','pose']) assert.equal(pool.filter(p => p.type === type).length, 6);
  for (const p of pool) {
   assert.ok(!ids.has(p.id) && !english.has(p.en) && !chinese.has(p.zh)); ids.add(p.id); english.add(p.en); chinese.add(p.zh);
   assert.match(p.zh, /\p{Script=Han}/u); assert.match(p.pinyin, /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/u);
   assert.ok(translate('en', 'blendType_' + p.type)); assert.ok(translate('zh', 'blendType_' + p.type));
  }
 }
});
test('settings validate supported counts, languages, difficulties and action filters', () => {
 for (const patch of [{players: 2},{players: 31},{players: 3.5},{rounds: 0},{rounds: 11},{rounds: 1.5},{countdown: 2},{countdown: 11},{countdown: NaN},{language: 'x'},{difficulty: 'x'},{type: 'x'}]) {
  assert.throws(() => validateBlend({...blendDefaults,...patch}), e => Boolean(translate('en',e.message) && translate('zh',e.message)));
 }
 for (let players = 3; players <= 30; players++) for (const difficulty of ['easy','medium','hard']) for (const type of ['mixed','point','fingers','pose']) {
  const g = createBlend({...blendDefaults,players,difficulty,type});
  assert.equal(g.players.length, players); assert.equal(g.players.filter(p => p.bluffer).length, 1);
  assert.ok(g.players[g.bluffer - 1].bluffer); assert.ok(blendPrompts[difficulty].includes(g.prompt));
  if (type !== 'mixed') assert.equal(g.prompt.type,type);
 }
});
test('every player must finish private handoff before countdown; the public signal follows elapsed time', () => {
 const g = createBlend({...blendDefaults,players:3,countdown:5});
 assert.equal(startBlendAction(g,0),false); assert.equal(beginBlendVote(g),false);
 for (let n = 0; n < 2; n++) { advanceBlendReveal(g); assert.equal(g.phase,'dealing'); }
 assert.equal(advanceBlendReveal(g),true); assert.equal(g.phase,'ready'); assert.equal(advanceBlendReveal(g),false);
 assert.equal(startBlendAction(g,1000),true); assert.equal(startBlendAction(g,2000),false);
 assert.equal(g.deadline,6000); assert.equal(syncBlend(g,5999),false); assert.equal(beginBlendVote(g),false);
 assert.equal(syncBlend(g,6000),true); assert.equal(g.phase,'acting'); assert.equal(syncBlend(g,999999),false);
 assert.equal(voteBlend(g,g.bluffer),false); assert.equal(beginBlendVote(g),true);
 const backgrounded=createBlend(); ready(backgrounded); startBlendAction(backgrounded,0); syncBlend(backgrounded,999999);
 assert.equal(backgrounded.phase,'acting'); assert.equal(backgrounded.history.length,0);
});
test('correct, incorrect, and tied votes reveal one immutable round outcome', () => {
 for (const outcome of ['caught','escaped','tie']) {
  const g = createBlend({...blendDefaults,rounds:1}); voting(g);
  for (const invalid of [0,31,1.5,'1',undefined]) assert.equal(voteBlend(g,invalid),false);
  const accusation=outcome==='caught'?g.bluffer:outcome==='tie'?null:g.bluffer%g.settings.players+1;
  assert.equal(voteBlend(g,accusation),true); assert.equal(g.outcome,outcome); assert.equal(g.phase,'finished');
  assert.equal(g.history.length,1); assert.equal(g.history[0].prompt,g.prompt); assert.equal(g.history[0].bluffer,g.bluffer);
  assert.equal(voteBlend(g,g.bluffer),false); assert.equal(nextBlendRound(g),false);
 }
});
test('multi-round games redeal roles, reset private handoffs, and avoid repeats until the chosen pool is exhausted', () => {
 const g=createBlend({...blendDefaults,players:3,rounds:10,type:'fingers'},()=>0);
 const seen=new Set();
 for(let round=1;round<=10;round++) {
  assert.equal(g.round,round); assert.equal(g.phase,'dealing'); assert.equal(g.revealed,0);
  if(round<=6){assert.ok(!seen.has(g.prompt.id));seen.add(g.prompt.id);}
  const prompt=g.prompt; voting(g); voteBlend(g,g.bluffer);
  assert.equal(g.history.length,round);
  if(round<10){assert.equal(nextBlendRound(g,()=>0.999),true);assert.notEqual(g.prompt.id,prompt.id);}
 }
 assert.equal(g.phase,'finished'); assert.equal(g.history.filter(h=>h.outcome==='caught').length,10);
 const replay=createBlend(g.settings);assert.equal(replay.history.length,0);assert.equal(replay.round,1);assert.deepEqual(replay.settings,g.settings);
});
