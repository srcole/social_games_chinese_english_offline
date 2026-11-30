import { blendPrompts } from './blend-prompts.js';
export const blendDefaults = {players: 5, difficulty: 'easy', language: 'both', type: 'mixed', rounds: 3, countdown: 5};
export function validateBlend(s) {
 if (!Number.isInteger(s.players) || s.players < 3 || s.players > 30) throw new Error('errorPlayers');
 if (!Number.isInteger(s.rounds) || s.rounds < 1 || s.rounds > 10) throw new Error('blendErrorRounds');
 if (!Number.isInteger(s.countdown) || s.countdown < 3 || s.countdown > 10) throw new Error('blendErrorCountdown');
 if (!['easy', 'medium', 'hard'].includes(s.difficulty) || !['en', 'zh', 'both'].includes(s.language) || !['mixed', 'point', 'fingers', 'pose'].includes(s.type)) throw new Error('errorSettings');
 return s;
}
function deal(game, random) {
 const pool = blendPrompts[game.settings.difficulty].filter(p => game.settings.type === 'mixed' || p.type === game.settings.type);
 let available = pool.filter(p => !game.used.includes(p.id));
 if (!available.length) { game.used = []; available = pool.filter(p => p.id !== game.prompt?.id); }
 game.prompt = available[Math.floor(random() * available.length)]; game.used.push(game.prompt.id);
 game.bluffer = Math.floor(random() * game.settings.players) + 1;
 game.players = Array.from({length: game.settings.players}, (_, i) => ({number: i + 1, bluffer: i + 1 === game.bluffer}));
 game.revealed = 0; game.phase = 'dealing'; game.deadline = null; game.accused = null; game.outcome = null;
}
export function createBlend(settings = blendDefaults, random = Math.random) {
 validateBlend(settings);
 const game = {settings: {...settings}, round: 1, used: [], history: []}; deal(game, random); return game;
}
export function advanceBlendReveal(game) {
 if (game.phase !== 'dealing') return false;
 game.revealed++;
 if (game.revealed === game.settings.players) game.phase = 'ready';
 return true;
}
export function startBlendAction(game, now = Date.now()) {
 if (game.phase !== 'ready') return false;
 game.phase = 'countdown'; game.deadline = now + game.settings.countdown * 1000; return true;
}
export function syncBlend(game, now = Date.now()) {
 if (game.phase !== 'countdown' || now < game.deadline) return false;
 game.phase = 'acting'; game.deadline = null; return true;
}
export function beginBlendVote(game) {
 if (game.phase !== 'acting') return false;
 game.phase = 'vote'; return true;
}
export function voteBlend(game, number) {
 if (game.phase !== 'vote' || (number !== null && !game.players.some(p => p.number === number))) return false;
 game.accused = number; game.outcome = number === game.bluffer ? 'caught' : number === null ? 'tie' : 'escaped';
 game.history.push({round: game.round, bluffer: game.bluffer, accused: number, outcome: game.outcome, prompt: game.prompt});
 game.phase = game.round === game.settings.rounds ? 'finished' : 'roundEnd'; return true;
}
export function nextBlendRound(game, random = Math.random) {
 if (game.phase !== 'roundEnd') return false;
 game.round++; deal(game, random); return true;
}
