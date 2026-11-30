import { threePools } from './three-round.js';
export const foreheadDefaults = {players: 4, difficulty: 'easy', language: 'both', seconds: 60, rounds: 1, clues: 'describe'};
export function validateForehead(s) {
 if (!Number.isInteger(s.players) || s.players < 2 || s.players > 30) throw new Error('foreheadErrorPlayers');
 if (!Number.isInteger(s.seconds) || s.seconds < 30 || s.seconds > 180) throw new Error('foreheadErrorSeconds');
 if (!Number.isInteger(s.rounds) || s.rounds < 1 || s.rounds > 10) throw new Error('foreheadErrorRounds');
 if (!['easy', 'medium', 'hard'].includes(s.difficulty) || !['en', 'zh', 'both'].includes(s.language) || !['describe', 'act', 'either'].includes(s.clues)) throw new Error('errorSettings');
 return s;
}
function shuffle(words, random) {
 const result = [...words];
 for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
 return result;
}
function discardForeheadCard(game, action, random) {
 const card = game.deck.shift();
 game.answers.push({card, action});
 if (!game.deck.length) {
  game.deck = shuffle(threePools[game.settings.difficulty], random);
  if (game.deck[0] === card) game.deck.push(game.deck.shift());
 }
}
export function createForehead(settings = foreheadDefaults, random = Math.random) {
 validateForehead(settings);
 return {settings: {...settings}, scores: Array(settings.players).fill(0), turn: 0, phase: 'ready', readyAt: null, deadline: null,
  deck: shuffle(threePools[settings.difficulty], random), answers: []};
}
export function foreheadTurn(game) {
 return {player: game.turn % game.settings.players + 1, round: Math.floor(game.turn / game.settings.players) + 1};
}
export function startForeheadTurn(game, now = Date.now()) {
 if (game.phase !== 'ready') return false;
 game.phase = 'countdown'; game.readyAt = now + 3000; game.deadline = game.readyAt + game.settings.seconds * 1000; game.answers = []; return true;
}
export function syncForehead(game, now = Date.now(), random = Math.random) {
 let changed = false;
 if (game.phase === 'countdown' && now >= game.readyAt) { game.phase = 'playing'; changed = true; }
 if (game.phase === 'playing' && now >= game.deadline) {
  discardForeheadCard(game, 'timeout', random);
  game.phase = 'turnEnd'; game.deadline = null; game.readyAt = null; changed = true;
 }
 return changed;
}
export function markForehead(game, action, now = Date.now(), random = Math.random) {
 // Actions cannot start play early or retroactively score after a delayed countdown.
 const wasPlaying = game.phase === 'playing';
 syncForehead(game, now, random);
 if (!wasPlaying || game.phase !== 'playing' || !['correct', 'pass'].includes(action)) return false;
 if (action === 'correct') game.scores[foreheadTurn(game).player - 1]++;
 discardForeheadCard(game, action, random); return true;
}
export function advanceForehead(game) {
 if (game.phase !== 'turnEnd') return false;
 if (game.turn + 1 === game.settings.players * game.settings.rounds) game.phase = 'finished';
 else { game.turn++; game.phase = 'ready'; }
 return true;
}
