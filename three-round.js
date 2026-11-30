import { threeRoundExpansion } from './three-round-vocabulary.js';
import { charadesWords } from './charades.js';
import { vocabulary } from './vocabulary.js';
export const threeLevels = ['easy', 'medium', 'hard'];
const key = word => `${word.en.trim().toLowerCase()}|${word.zh.trim()}`;
// Resolve cross-level repeats to the first (easiest) level; original mime prompts are easy.
const levels = new Map();
for (const level of threeLevels) for (const pair of vocabulary[level]) for (const word of pair.words) {
 if (!levels.has(key(word))) levels.set(key(word), level);
}
export const threePools = Object.fromEntries(threeLevels.map(level => [level,
 [...charadesWords.filter(word => (levels.get(key(word)) || 'easy') === level), ...threeRoundExpansion[level]]]));
export const threeWordCount = threeLevels.reduce((total, level) => total + threePools[level].length, 0);
export function defaultThreeCounts(size = 30) {
 if (!Number.isInteger(size) || size < 1 || size > threeWordCount) throw new Error('Invalid three-round size');
 const medium = Math.round(size / 2), easy = Math.ceil((size - medium) / 2);
 const counts = {easy, medium, hard: size - medium - easy};
 for (const level of threeLevels) counts[level] = Math.min(counts[level], threePools[level].length);
 // Very large decks fill from the other pools once a level runs out.
 let left = size - Object.values(counts).reduce((a, b) => a + b, 0);
 while (left) for (const level of ['medium', 'easy', 'hard']) {
  if (left && counts[level] < threePools[level].length) { counts[level]++; left--; }
 }
 return counts;
}
function shuffle(words, random) {
 const deck = [...words];
 for (let i = deck.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [deck[i], deck[j]] = [deck[j], deck[i]];
 }
 return deck;
}
export function createThreeRound(language = 'both', size = 30, random = Math.random, counts = defaultThreeCounts(size)) {
 if (!['en', 'zh', 'both'].includes(language) || !Number.isInteger(size) || size < 1 || size > threeWordCount) throw new Error('Invalid three-round settings');
 if (!counts || threeLevels.some(level => !Number.isInteger(counts[level]) || counts[level] < 0 || counts[level] > threePools[level].length)
  || threeLevels.reduce((sum, level) => sum + counts[level], 0) !== size) throw new Error('Invalid three-round difficulty counts');
 const deck = shuffle(threeLevels.flatMap(level => shuffle(threePools[level], random).slice(0, counts[level])), random);
 return {settings: {language, size, counts: {...counts}}, deck, remaining: [...deck], round: 1, team: 0,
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
