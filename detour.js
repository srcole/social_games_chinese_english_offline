import { detourCards } from './detour-cards.js';
export const detourDefaults = {players: 6, teams: 2, difficulty: 'easy', language: 'both', seconds: 60, rounds: 3, forbidden: 3, passPenalty: false};
export function validateDetour(s) {
 if (!Number.isInteger(s.players) || s.players < 4 || s.players > 30) throw new Error('detourErrorPlayers');
 if (!Number.isInteger(s.teams) || s.teams < 2 || s.teams > 4 || s.teams * 2 > s.players) throw new Error('detourErrorTeams');
 if (!Number.isInteger(s.seconds) || s.seconds < 30 || s.seconds > 180) throw new Error('detourErrorSeconds');
 if (!Number.isInteger(s.rounds) || s.rounds < 1 || s.rounds > 20) throw new Error('detourErrorRounds');
 if (!['easy', 'medium', 'hard'].includes(s.difficulty) || !['en', 'zh', 'both'].includes(s.language)
  || ![3, 5].includes(s.forbidden) || typeof s.passPenalty !== 'boolean') throw new Error('errorSettings');
 return s;
}
function shuffled(cards, random) {
 const result = [...cards];
 for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
 return result;
}
function replenish(game, random, previous = null) {
 if (game.deck.length) return;
 game.deck = shuffled(detourCards[game.settings.difficulty], random);
 if (game.deck[0].id === previous) game.deck.push(game.deck.shift());
}
export function createDetour(settings = detourDefaults, random = Math.random) {
 validateDetour(settings);
 return {settings: {...settings}, teams: Array.from({length: settings.teams}, (_, team) => Array.from({length: settings.players}, (_, i) => i + 1).filter(n => (n - 1) % settings.teams === team)),
  scores: Array(settings.teams).fill(0), turn: 0, phase: 'ready', deadline: null, answers: [], deck: shuffled(detourCards[settings.difficulty], random)};
}
export function detourTurn(game) {
 const team = game.turn % game.settings.teams, round = Math.floor(game.turn / game.settings.teams);
 return {team, round: round + 1, player: game.teams[team][round % game.teams[team].length]};
}
export function startDetourTurn(game, now = Date.now()) {
 if (game.phase !== 'ready') return false;
 game.phase = 'playing'; game.deadline = now + game.settings.seconds * 1000; game.answers = []; return true;
}
export function expireDetour(game, now = Date.now(), random = Math.random) {
 if (game.phase !== 'playing' || now < game.deadline) return false;
 const card = game.deck.shift();
 game.answers.push({card, action: 'timeout', points: 0});
 replenish(game, random, card.id);
 game.deadline = null; game.phase = 'turnEnd'; return true;
}
export function markDetour(game, action, now = Date.now(), random = Math.random) {
 if (game.phase !== 'playing' || expireDetour(game, now, random) || !['correct', 'pass', 'forbidden'].includes(action)) return false;
 const card = game.deck.shift();
 const points = action === 'correct' ? 1 : (action === 'forbidden' || game.settings.passPenalty ? -1 : 0);
 game.scores[detourTurn(game).team] += points;
 game.answers.push({card, action, points}); replenish(game, random, card.id); return true;
}
export function advanceDetour(game) {
 if (game.phase !== 'turnEnd') return false;
 if (game.turn + 1 === game.settings.rounds * game.settings.teams) game.phase = 'finished';
 else { game.turn++; game.phase = 'ready'; }
 return true;
}
