import test from 'node:test';
import assert from 'node:assert/strict';
import { mafiaDefaults, validateMafia, createMafia, startMafiaNight, investigateMafia, resolveMafiaNight, voteMafia } from '../mafia.js';
const fixed = settings => createMafia(settings, () => 0.999);

test('Mafia defaults and custom assignments fit every supported player count', () => {
 for (let players = 4; players <= 30; players++) {
  const settings = mafiaDefaults(players); validateMafia(settings);
  assert.equal(settings.mafia, Math.floor(players / 4));
  assert.equal(settings.doctor, players >= 6); assert.equal(settings.detective, players >= 7);
  for (let mafia = 1; mafia * 2 < players; mafia++) for (const doctor of [false, true]) for (const detective of [false, true]) {
   const s = {players, mafia, doctor, detective};
   if (players - mafia - Number(doctor) - Number(detective) < 1) continue;
   const g = createMafia(s);
   assert.equal(g.players.length, players);
   assert.equal(g.players.filter(p => p.role === 'mafia').length, mafia);
   assert.equal(g.players.filter(p => p.role === 'doctor').length, Number(doctor));
   assert.equal(g.players.filter(p => p.role === 'detective').length, Number(detective));
   assert.ok(g.players.every(p => p.alive));
  }
 }
 for (const patch of [{players: 3}, {players: 31}, {players: 4.5}, {mafia: 0}, {mafia: 4}, {mafia: 1.5}, {doctor: 1}, {detective: 'yes'}]) assert.throws(() => createMafia({...mafiaDefaults(), ...patch}));
});
test('night investigation is private state, once per night, and actions resolve together', () => {
 const g = fixed({players: 7, mafia: 1, doctor: true, detective: true});
 assert.equal(resolveMafiaNight(g, 4, 4), false);
 assert.equal(startMafiaNight(g), true); assert.equal(startMafiaNight(g), false);
 assert.equal(investigateMafia(g, 3), false); // Cannot inspect self.
 assert.equal(investigateMafia(g, 99), false);
 assert.equal(resolveMafiaNight(g, 3, 2), false); // Must complete investigation first.
 assert.equal(investigateMafia(g, 1), true);
 assert.deepEqual(g.investigation, {number: 1, mafia: true});
 assert.equal(investigateMafia(g, 4), false);
 assert.equal(resolveMafiaNight(g, 1, 2), false); // Cannot attack Mafia.
 assert.equal(resolveMafiaNight(g, 3, 99), false);
 assert.equal(resolveMafiaNight(g, 3, 2), true); // Detective acts even on the night they are eliminated.
 assert.equal(g.players[2].alive, false); assert.equal(g.phase, 'day');
 assert.equal(voteMafia(g, 3), false); // Already eliminated.
 assert.equal(voteMafia(g, null), true); assert.equal(g.round, 2);
 startMafiaNight(g);
 assert.equal(g.investigation, null); assert.equal(investigateMafia(g, 1), false);
 assert.equal(resolveMafiaNight(g, 4, 4), true); assert.equal(g.lastNight, null);
});
test('Doctor can self-protect and repeat protection; dead roles cannot act', () => {
 const g = fixed({players: 6, mafia: 1, doctor: true, detective: false});
 for (let i = 0; i < 2; i++) {
  startMafiaNight(g); assert.equal(resolveMafiaNight(g, 2, 2), true);
  assert.equal(g.players[1].alive, true); assert.equal(g.lastNight, null); voteMafia(g);
 }
 startMafiaNight(g); resolveMafiaNight(g, 2, 3); assert.equal(g.players[1].alive, false);
 voteMafia(g); startMafiaNight(g);
 assert.equal(resolveMafiaNight(g, 3, 3), false);
 assert.equal(resolveMafiaNight(g, 3), true);
});
test('village wins after final Mafia vote; Mafia wins at parity after night or vote', () => {
 const settings = {players: 4, mafia: 1, doctor: false, detective: false};
 const village = fixed(settings); startMafiaNight(village); resolveMafiaNight(village, 2);
 voteMafia(village, 1); assert.equal(village.winner, 'village'); assert.equal(village.phase, 'finished');
 assert.equal(startMafiaNight(village), false); assert.equal(voteMafia(village, 3), false);
 for (const byNight of [true, false]) {
  const g = fixed(settings); startMafiaNight(g); resolveMafiaNight(g, 2);
  assert.equal(g.winner, null);
  if (byNight) { voteMafia(g); startMafiaNight(g); resolveMafiaNight(g, 3); }
  else voteMafia(g, 3);
  assert.equal(g.winner, 'mafia'); assert.equal(g.phase, 'finished');
  assert.equal(resolveMafiaNight(g, 4), false);
 }
});
