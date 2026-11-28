import { charadesWords } from './charades.js';
function shuffle(words, random) {
 const deck = [...words];
 for (let i = deck.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [deck[i], deck[j]] = [deck[j], deck[i]];
 }
 return deck;
}
export function createThreeRound(language = 'both', size = 30, random = Math.random) {
 if (!['en', 'zh', 'both'].includes(language) || !Number.isInteger(size) || size < 1 || size > charadesWords.length) throw new Error('Invalid three-round settings');
 const deck = shuffle(charadesWords, random).slice(0, size);
 return {settings: {language, size}, deck, remaining: [...deck], round: 1, team: 0,
  scores: [[0, 0], [0, 0], [0, 0]], turnScore: 0, deadline: null, phase: 'ready'};
}
export function startThreeTurn(game, now = Date.now()) {
 if (game.phase !== 'ready') return false;
 game.deadline = now + 60000; game.turnScore = 0; game.phase = 'playing';
 return true;
}
export function expireThreeTurn(game, now = Date.now()) {
 if (game.phase !== 'playing' || now < game.deadline) return false;
 game.deadline = null; game.phase = 'turnEnd';
 // The unfinished card stays in the pile but is not always first for the next team.
 game.remaining.push(game.remaining.shift());
 return true;
}
export function markThreeCard(game, correct, now = Date.now()) {
 if (game.phase !== 'playing' || expireThreeTurn(game, now)) return false;
 const card = game.remaining.shift();
 if (correct) { game.scores[game.round - 1][game.team]++; game.turnScore++; }
 else game.remaining.push(card);
 if (!game.remaining.length) {
  game.deadline = null; game.phase = game.round === 3 ? 'finished' : 'roundEnd';
 }
 return true;
}
export function advanceThreeTurn(game, random = Math.random) {
 if (!['turnEnd', 'roundEnd'].includes(game.phase)) return false;
 if (game.phase === 'roundEnd') { game.round++; game.remaining = shuffle(game.deck, random); }
 game.team = 1 - game.team; game.phase = 'ready'; game.turnScore = 0;
 return true;
}
export function threeTotals(game) { return [0, 1].map(team => game.scores.reduce((sum, scores) => sum + scores[team], 0)); }
