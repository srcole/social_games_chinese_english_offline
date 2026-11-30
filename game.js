import { vocabulary } from './vocabulary.js';
export const defaults = {players:5,spies:1,language:'both',difficulty:'medium',spyMode:'blank',discussion:'rounds',minutes:5,clueMode:'description',clueTurns:1};
function invalid(code, message) {
 const error = new Error(message);
 error.code = code;
 throw error;
}
export function validate(s) {
 if (!Number.isInteger(s.players)||s.players<3||s.players>30) invalid('errorPlayers', 'Choose between 3 and 30 players.');
 if (!Number.isInteger(s.spies)||s.spies<1||s.spies>=s.players) invalid('errorSpies', 'Choose at least one spy and leave at least one regular player.');
 if (!Number.isInteger(s.minutes)||s.minutes<1||s.minutes>20) invalid('errorMinutes', 'Choose between 1 and 20 minutes.');
 if (!Number.isInteger(s.clueTurns)||s.clueTurns<1||s.clueTurns>20) invalid('errorClueTurns', 'Choose between 1 and 20 clue turns per player.');
 for (const [key,values] of Object.entries({language:['en','zh','both'],difficulty:['easy','medium','hard'],spyMode:['blank','related'],discussion:['rounds','timer'],clueMode:['description','word','questions']})) if(!values.includes(s[key])) invalid('errorSettings', 'Please check your settings.');
 return s;
}
export function createGame(settings,recent=[],random=Math.random) {
 validate(settings);
 const pool=vocabulary[settings.difficulty];
 const available=pool.filter(p=>!recent.includes(p.id));
 const choices=available.length?available:pool;
 const pair=choices[Math.floor(random()*choices.length)];
 const words=random()<0.5?pair.words:[...pair.words].reverse();
 const order=Array.from({length:settings.players},(_,i)=>i);
 for(let i=order.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
 const spies=new Set(order.slice(0,settings.spies));
 return {settings:{...settings},phase:'handoff',cluesDone:0,pairId:pair.id,words,players:order.map((_,i)=>({number:i+1,spy:spies.has(i),word:spies.has(i)?(settings.spyMode==='blank'?null:words[1]):words[0]}))};
}
export function remainingSeconds(deadline,now=Date.now()){return Math.max(0,Math.ceil((deadline-now)/1000));}

export function beginSpyClues(game) {
 if (game.phase !== 'handoff') return false;
 game.phase = 'discussion'; return true;
}
export function spyClueTurn(game) {
 if (game.cluesDone >= game.settings.players * game.settings.clueTurns) return null;
 const index = game.cluesDone % game.settings.players;
 return {player: index + 1, nextPlayer: (index + 1) % game.settings.players + 1,
  round: Math.floor(game.cluesDone / game.settings.players) + 1};
}
export function advanceSpyClue(game) {
 if (game.phase !== 'discussion' || !spyClueTurn(game)) return false;
 game.cluesDone++; return true;
}
