import { sketchPools } from './sketch-vocabulary.js';
export const sketchDefaults = {players: 5, difficulty: 'easy', language: 'both', laps: 2, categoryHint: true, lastGuess: true};
export function validateSketch(settings) {
 if (!Number.isInteger(settings.players) || settings.players < 3 || settings.players > 30) throw new Error('errorPlayers');
 if (!Number.isInteger(settings.laps) || settings.laps < 1 || settings.laps > 5) throw new Error('sketchErrorLaps');
 if (!['easy', 'medium', 'hard'].includes(settings.difficulty) || !['en', 'zh', 'both'].includes(settings.language)
  || typeof settings.categoryHint !== 'boolean' || typeof settings.lastGuess !== 'boolean') throw new Error('errorSettings');
 return settings;
}
export function createSketch(settings = sketchDefaults, recent = [], random = Math.random) {
 validateSketch(settings);
 const pool = sketchPools[settings.difficulty];
 const available = pool.filter(word => !recent.includes(word.id));
 const choices = available.length ? available : pool;
 const prompt = choices[Math.floor(random() * choices.length)];
 const bluffer = Math.floor(random() * settings.players) + 1;
 const firstPlayer = Math.floor(random() * settings.players) + 1;
 return {settings: {...settings}, prompt, players: Array.from({length: settings.players}, (_, i) => ({number: i + 1, bluffer: i + 1 === bluffer})),
  bluffer, firstPlayer, strokes: 0, phase: 'ready', accused: null, outcome: null};
}
export function startSketch(game) {
 if (game.phase !== 'ready') return false;
 game.phase = 'drawing'; return true;
}
export function sketchTurn(game) {
 return {player: (game.firstPlayer - 1 + game.strokes) % game.settings.players + 1, lap: Math.floor(game.strokes / game.settings.players) + 1};
}
export function advanceSketch(game) {
 if (game.phase !== 'drawing') return false;
 game.strokes++;
 if (game.strokes === game.settings.players * game.settings.laps) game.phase = 'vote';
 return true;
}
export function voteSketch(game, number) {
 if (game.phase !== 'vote' || (number !== null && !game.players.some(p => p.number === number))) return false;
 game.accused = number;
 if (number !== game.bluffer) { game.outcome = number === null ? 'tie' : 'escaped'; game.phase = 'finished'; }
 else if (game.settings.lastGuess) game.phase = 'guess';
 else { game.outcome = 'caught'; game.phase = 'finished'; }
 return true;
}
export function revealSketchGuess(game) {
 if (game.phase !== 'guess') return false;
 game.phase = 'judge'; return true;
}
export function judgeSketchGuess(game, correct) {
 if (game.phase !== 'judge' || typeof correct !== 'boolean') return false;
 game.outcome = correct ? 'guessed' : 'caught'; game.phase = 'finished'; return true;
}
