import test from 'node:test';
import assert from 'node:assert/strict';
import { createWink, startWink, expireWink, actWink } from '../wink.js';

test('wink assigns exactly one Messenger and Detective, with automatic duration', () => {
 for (let players = 3; players <= 30; players++) {
  const game = createWink(players);
  assert.equal(game.settings.minutes, players - 1);
  assert.equal(game.players.filter(p => p.role === 'messenger').length, 1);
  assert.equal(game.players.filter(p => p.role === 'detective').length, 1);
  assert.equal(game.players.filter(p => p.role === 'contact').length, players - 2);
 }
 for (const players of [2, 31, 3.5, NaN]) assert.throws(() => createWink(players));
 for (const minutes of [0, 61, 1.5, NaN]) assert.throws(() => createWink(5, minutes));
});
test('only distinct Contacts count and all must acknowledge to win', () => {
 const game = createWink(4);
 const contacts = game.players.filter(p => p.role === 'contact');
 assert.equal(actWink(game, 'receive', contacts[0].number, 0), false);
 assert.equal(startWink(game, 0), true);
 assert.equal(startWink(game, 1000), false);
 assert.equal(game.deadline, 180000);
 assert.equal(actWink(game, 'receive', game.players.find(p => p.role === 'detective').number, 1), false);
 assert.equal(actWink(game, 'receive', contacts[0].number, 1), true);
 assert.equal(actWink(game, 'receive', contacts[0].number, 2), false);
 assert.equal(game.phase, 'playing');
 actWink(game, 'receive', contacts[1].number, 3);
 assert.equal(game.outcome, 'delivered');
 assert.equal(actWink(game, 'guess', contacts[0].number, 4), false);
});
test('one accusation wins if correct and loses if wrong', () => {
 for (const role of ['messenger', 'contact', 'detective']) {
  const game = createWink(); startWink(game, 0);
  actWink(game, 'guess', game.players.find(p => p.role === role).number, 1);
  assert.equal(game.outcome, role === 'messenger' ? 'caught' : 'wrong');
  assert.equal(game.phase, 'finished');
 }
});
test('deadline rejects late actions and expires after background elapsed time', () => {
 for (const action of ['receive', 'guess']) {
  const game = createWink(3, 1); startWink(game, 0);
  assert.equal(expireWink(game, 59999), false);
  assert.equal(actWink(game, action, game.players.find(p => p.role === (action === 'receive' ? 'contact' : 'messenger')).number, 60000), false);
  assert.equal(game.outcome, 'timeout');
 }
 const game = createWink(); startWink(game, 0);
 assert.equal(expireWink(game, 999999), true);
 assert.equal(expireWink(game, 999999), false);
});
