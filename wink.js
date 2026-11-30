export function createWink(players = 5, minutes = players - 1, random = Math.random) {
 if (!Number.isInteger(players) || players < 3 || players > 30) throw new Error('errorPlayers');
 if (!Number.isInteger(minutes) || minutes < 1 || minutes > 60) throw new Error('winkErrorMinutes');
 const roles = ['messenger', 'detective', ...Array(players - 2).fill('contact')];
 for (let i = roles.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [roles[i], roles[j]] = [roles[j], roles[i]];
 }
 return { settings: { players, minutes }, players: roles.map((role, i) => ({number: i + 1, role})), phase: 'ready', deadline: null, received: [], outcome: null };
}
export function startWink(game, now = Date.now()) {
 if (game.phase !== 'ready') return false;
 game.phase = 'playing'; game.deadline = now + game.settings.minutes * 60000; return true;
}
export function expireWink(game, now = Date.now()) {
 if (game.phase !== 'playing' || now < game.deadline) return false;
 game.phase = 'finished'; game.outcome = 'timeout'; return true;
}
export function actWink(game, action, number, now = Date.now()) {
 if (game.phase !== 'playing' || expireWink(game, now)) return false;
 const player = game.players.find(p => p.number === number);
 if (!player) return false;
 if (action === 'guess') game.outcome = player.role === 'messenger' ? 'caught' : 'wrong';
 else if (action === 'receive') {
  if (player.role !== 'contact' || game.received.includes(number)) return false;
  game.received.push(number);
  if (game.received.length === game.settings.players - 2) game.outcome = 'delivered';
 } else return false;
 if (game.outcome) game.phase = 'finished';
 return true;
}
