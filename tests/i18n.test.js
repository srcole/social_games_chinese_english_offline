import test from 'node:test';
import assert from 'node:assert/strict';
import { messages, translate } from '../i18n.js';
import { defaults, validate } from '../game.js';

test('both interface languages cover the same messages and placeholders', () => {
 assert.deepEqual(Object.keys(messages.zh).sort(), Object.keys(messages.en).sort());
 for (const key of Object.keys(messages.en)) {
  for (const lang of ['en', 'zh']) assert.ok(messages[lang][key].trim(), `${lang}.${key}`);
  const placeholders = text => [...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort();
  assert.deepEqual(placeholders(messages.en[key]), placeholders(messages.zh[key]), key);
 }
});
test('player and progress labels interpolate in both languages', () => {
 assert.equal(translate('zh', 'playerCount', {player: 2, total: 5}), '第2位玩家，共5位');
 assert.equal(translate('en', 'passTo', {player: 3}), 'Pass to Player 3');
 assert.equal(translate('zh', 'progress', {ready: 4, total: 5}), '5位玩家中已有4位查看完毕');
});
test('all settings validation errors can be displayed in either language', () => {
 for (const [update, code] of [[{players: 2}, 'errorPlayers'], [{spies: 5}, 'errorSpies'], [{minutes: 21}, 'errorMinutes'], [{language: 'invalid'}, 'errorSettings'], [{clueTurns: 0}, 'errorClueTurns']]) {
  assert.throws(() => validate({...defaults, ...update}), error => {
   assert.equal(error.code, code);
   assert.equal(translate('en', error.code), error.message);
   assert.match(translate('zh', error.code), /[\u3400-\u9fff]/u);
   return true;
  });
 }
});
