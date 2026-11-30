export function mafiaDefaults(players = 8) {
 return {players, mafia: Math.max(1, Math.floor(players / 4)), doctor: players >= 6, detective: players >= 7};
}
export function validateMafia(s) {
 if (!Number.isInteger(s.players) || s.players < 4 || s.players > 30) throw new Error('mafiaErrorPlayers');
 if (!Number.isInteger(s.mafia) || s.mafia < 1 || s.mafia * 2 >= s.players) throw new Error('mafiaErrorCount');
 if (typeof s.doctor !== 'boolean' || typeof s.detective !== 'boolean' || s.players - s.mafia - Number(s.doctor) - Number(s.detective) < 1) throw new Error('mafiaErrorRoles');
 return s;
}
export function createMafia(settings = mafiaDefaults(), random = Math.random) {
 validateMafia(settings);
 const roles = [...Array(settings.mafia).fill('mafia'), ...(settings.doctor ? ['doctor'] : []), ...(settings.detective ? ['detective'] : [])];
 while (roles.length < settings.players) roles.push('villager');
 for (let i = roles.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [roles[i], roles[j]] = [roles[j], roles[i]]; }
 return {settings: {...settings}, players: roles.map((role, i) => ({number: i + 1, role, alive: true})), phase: 'ready', round: 1, winner: null, lastNight: null, investigation: null};
}
export function startMafiaNight(game) {
 if (!['ready', 'dusk'].includes(game.phase)) return false;
 game.phase = 'night'; game.investigation = null; return true;
}
export function investigateMafia(game, number) {
 const detective = game.players.find(p => p.alive && p.role === 'detective');
 const target = game.players.find(p => p.alive && p.number === number);
 if (game.phase !== 'night' || !detective || !target || target === detective || game.investigation) return false;
 game.investigation = {number, mafia: target.role === 'mafia'}; return true;
}
function checkWinner(game) {
 const alive = game.players.filter(p => p.alive), mafia = alive.filter(p => p.role === 'mafia').length;
 if (mafia === 0) game.winner = 'village';
 else if (mafia >= alive.length - mafia) game.winner = 'mafia';
 if (game.winner) game.phase = 'finished';
}
export function resolveMafiaNight(game, attack, protect = null) {
 if (game.phase !== 'night') return false;
 const target = game.players.find(p => p.alive && p.number === attack && p.role !== 'mafia');
 const doctor = game.players.some(p => p.alive && p.role === 'doctor');
 if (!target || (doctor ? !game.players.some(p => p.alive && p.number === protect) : protect !== null)) return false;
 if (game.players.some(p => p.alive && p.role === 'detective') && !game.investigation) return false;
 game.lastNight = attack === protect ? null : attack;
 if (game.lastNight !== null) target.alive = false;
 game.phase = 'day'; checkWinner(game); return true;
}
export function voteMafia(game, number = null) {
 if (game.phase !== 'day') return false;
 const target = game.players.find(p => p.alive && p.number === number);
 if (number !== null && !target) return false;
 if (target) target.alive = false;
 game.phase = 'dusk'; checkWinner(game);
 if (!game.winner) game.round++;
 return true;
}
