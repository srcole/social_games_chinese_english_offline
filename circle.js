import { circleCategories } from './circle-categories.js';
export const circleDefaults = {players: 5, difficulty: 'easy', language: 'both', letters: 'none', timed: true, seconds: 15};
export function validateCircle(s) {
 if (!Number.isInteger(s.players) || s.players < 2 || s.players > 30) throw new Error('circleErrorPlayers');
 if (!Number.isInteger(s.seconds) || s.seconds < 5 || s.seconds > 120) throw new Error('circleErrorSeconds');
 if (!['easy', 'medium', 'hard'].includes(s.difficulty) || !['en', 'zh', 'both'].includes(s.language) || !['none', 'english', 'pinyin'].includes(s.letters) || typeof s.timed !== 'boolean') throw new Error('errorSettings');
 return s;
}
function shuffle(cards, random) {
 const result = [...cards];
 for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
 return result;
}
export function drawCircleCategory(game, random = Math.random) {
 if (game.phase !== 'ready') return false;
 if (!game.deck.length) {
  game.deck = shuffle(circleCategories[game.settings.difficulty], random);
  if (game.deck[0] === game.category) game.deck.push(game.deck.shift());
 }
 game.category = game.deck.shift();
 const letters = game.settings.letters === 'english' ? game.category.englishLetters : game.category.pinyinLetters;
 game.letter = game.settings.letters === 'none' ? null : letters[Math.floor(random() * letters.length)];
 return true;
}
export function createCircle(settings = circleDefaults, random = Math.random) {
 validateCircle(settings);
 const game = {settings: {...settings}, alive: Array.from({length: settings.players}, (_, i) => i + 1), current: 1,
  phase: 'ready', round: 1, deck: shuffle(circleCategories[settings.difficulty], random), category: null, letter: null,
  deadline: null, pausedMs: null, accepted: 0, eliminated: null, reason: null, history: []};
 drawCircleCategory(game, random); return game;
}
export function startCircleRound(game, now = Date.now()) {
 if (game.phase !== 'ready') return false;
 game.phase = 'playing'; game.deadline = game.settings.timed ? now + game.settings.seconds * 1000 : null; return true;
}
function eliminate(game, reason) {
 const index = game.alive.indexOf(game.current);
 game.eliminated = game.current; game.reason = reason;
 game.history.push({player: game.current, round: game.round, reason, category: game.category, letter: game.letter});
 game.alive.splice(index, 1); game.current = game.alive[index % game.alive.length];
 game.deadline = null; game.pausedMs = null; game.phase = game.alive.length === 1 ? 'finished' : 'roundEnd';
}
export function expireCircle(game, now = Date.now()) {
 if (game.phase !== 'playing' || game.deadline === null || game.pausedMs !== null || now < game.deadline) return false;
 eliminate(game, 'timeout'); return true;
}
export function acceptCircleAnswer(game, now = Date.now()) {
 if (game.phase !== 'playing' || game.pausedMs !== null || expireCircle(game, now)) return false;
 game.accepted++; game.current = game.alive[(game.alive.indexOf(game.current) + 1) % game.alive.length];
 game.deadline = game.settings.timed ? now + game.settings.seconds * 1000 : null; return true;
}
export function failCircleAnswer(game, now = Date.now()) {
 if (game.phase !== 'playing' || expireCircle(game, now)) return false;
 eliminate(game, 'stuck'); return true;
}
export function pauseCircle(game, now = Date.now()) {
 if (game.phase !== 'playing' || !game.settings.timed || game.pausedMs !== null || expireCircle(game, now)) return false;
 game.pausedMs = game.deadline - now; return true;
}
export function resumeCircle(game, now = Date.now()) {
 if (game.phase !== 'playing' || game.pausedMs === null) return false;
 game.deadline = now + game.pausedMs; game.pausedMs = null; return true;
}
export function nextCircleRound(game, random = Math.random) {
 if (game.phase !== 'roundEnd') return false;
 game.round++; game.accepted = 0; game.phase = 'ready'; drawCircleCategory(game, random); return true;
}
