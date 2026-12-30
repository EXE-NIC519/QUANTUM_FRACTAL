/* ===== REGLAS DEL JUEGO: misiones, policía, tránsito, economía y guardado ===== */
let p, m = 0, n = 0, T, bike = false, coins = 20, time = 0, bot, on = false, tick = 0, note = '';
let people = [], cop = null, wanted = 0, robbed = 0, cars = [], pets = [], drive = false, sail = 0, dive = null;
let fz = 0, tm = 9, rain = 0, hair = 20, beard = 10, style = 'fade', caso = 0, proofs = [], say = '', sayT = 0, sayO = null, tdir = -1, wait = 0;
let started = false, paused = false, panelOpen = false, hechas = 0;
const beto = { x: 76.3, y: 76, a: 1.57 }, my = { x: 83, y: 76, a: -1.57, v: 0, c: '#e11d74' }, P0 = { x: 76.5, y: 80.5, va: -1.57 };
const M = [
  { n: 'Cobranza', d: 'Los locales me deben. Andá a cobrar, con buenos modales.', q: 4, t: 0, c: '#ffd23f' },
  { n: 'El maletín', d: 'Entregá este maletín y no preguntes qué tiene.', q: 1, t: 50, c: '#ff8c1a', obj: 'maletin' },
  { n: 'La receta', d: 'La banda del Gorgonzola robó mi receta. Recuperá las pistas.', q: 3, t: 0, c: '#ff4fd8' },
  { n: 'El soplón', d: 'Alcanzá al soplón antes de que hable.', q: 1, t: 75, c: '#e8f0ff', run: 1 },
  { n: 'Carrera de barrio', d: 'Pasá por todos los aros. Te conviene el auto del garaje.', q: 6, t: 34, c: '#39d98a', obj: 'aro' },
  { n: 'Reparto caliente', d: 'Tres pizzas, tres clientes. Que no lleguen frías.', q: 3, t: 42, c: '#ff6a3d' },
  { n: 'Gatos perdidos', d: 'A mi abuela se le escaparon los gatos. Traelos sanos.', q: 5, t: 0, c: '#ffb26b', obj: 'gato' }];
const nivel = () => 1 + (m / M.length | 0), premio = () => 100 + (nivel() - 1) * 25, limite = q => q.t ? Math.max(q.t * .6, q.t * (1 - (nivel() - 1) * .08)) | 0 : 0;
const KEY = 'ciudad-cubo-2003';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ m, coins, fz, hair, beard, style, caso: caso == 3 ? 3 : 0, tm, hechas })); } catch (e) { } };
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
function reset(s) {
  p = { x: 76.5, y: 80.5, a: -1.57 }; Object.assign(P0, { x: p.x, y: p.y, vx: p.x, vy: p.y, va: -1.57, ph: 0, sp2: 0 });
  m = s?.m | 0; coins = s ? s.coins | 0 : 20; fz = s?.fz | 0; hair = s?.hair ?? 20; beard = s?.beard ?? 10; style = ['cresta', 'rapado'].includes(s?.style) ? s.style : 'fade'; caso = s?.caso == 3 ? 3 : 0; tm = clamp(+s?.tm || 9, 0, 23.9); hechas = s?.hechas | 0;
  bike = drive = false; sail = 0; dive = null; proofs = []; people = []; pets = []; cars = []; cop = null; wanted = robbed = rain = 0; Object.assign(my, { x: 83, y: 76, a: -1.57, v: 0 }); idle(); camYaw = -1.57; camPitch = .22;
}
function idle() { on = false; n = 0; T = { x: beto.x, y: beto.y }; }
function start() { const q = M[m % M.length]; on = true; n = 0; T = spot(); time = limite(q); bot = { x: T.x, y: T.y }; beep(520, .15); beep(780, .3, 'sine', .15); }
/* Un punto alcanzable: sobre una esquina, en tierra firme y fuera de la casa */
function spot(far = 4) { let o, k = 0; do { const c = (v, r) => clamp((v / 6 | 0) + (Math.random() * (2 * r + 1) | 0) - r, 9, 78); o = { x: 1.5 + 6 * c(p.x, far), y: 1.5 + 6 * c(p.y, far) }; } while (k++ < 200 && (Math.hypot(o.x - p.x, o.y - p.y) < 8 || cell(o.x, o.y) || nearHome(o.x, o.y))); return o; }
const SKIN = ['#f0c8a0', '#d9a07a', '#c68a5e', '#9a6440', '#6e4630'];
function person() {
  let o, k = 0; const common = () => ({ k: pick([1, 1, .95, .68]), f: Math.random() < .5, s: pick(SKIN), pt: pick(['#2c3e66', '#3a3a44', '#6b5a44', '#7a2f3f']), c: pick(['#e8403a', '#3f7fd9', '#f2b134', '#7b4fb5', '#2e8b57', '#ff7fb0', '#f4eedc']), h: pick(['#15110f', '#4a2a18', '#8a4a22', '#d9b25f']) });
  if (p.y < 58 && p.x > 54) return { ...common(), x: Math.max(56, p.x + Math.random() * 26 - 13), y: 41 + Math.random() * 11, ax: 'x', d: pick([-.02, .02]), swim: pick(['#e8403a', '#3f7fd9', '#ff3fa4', '#f2b134']) };
  do { const ax = pick(['x', 'y']), line = q => 6 * clamp((q / 6 | 0) + (Math.random() * 5 | 0) - 2, 9, 78) + pick([.3, 2.7]), al = q => Math.max(55, q + Math.random() * 28 - 14); o = ax == 'y' ? { x: line(p.x), y: al(p.y), ax } : { x: al(p.x), y: line(p.y), ax }; } while (k++ < 25 && (cell(o.x, o.y) || nearHome(o.x, o.y) || people.length > 20 && Math.hypot(o.x - p.x, o.y - p.y) < 8));
  return Object.assign(o, common(), { d: pick([-.026, .026]) });
}
function stroll(o) { const q = o[o.ax] + o.d, X = o.ax == 'x' ? q : o.x, Y = o.ax == 'y' ? q : o.y; if (cell(X, Y) || nearHome(X, Y) && !nearHome(o.x, o.y)) o.d = -o.d; else o[o.ax] = q; return Math.hypot(o.x - p.x, o.y - p.y) > 20; }
function life() {
  people.forEach((o, i) => { if (stroll(o)) people[i] = person(); });
  if (!cop) return; const near = Math.hypot(cop.x - p.x, cop.y - p.y);
  if (near < .8) { coins = coins / 2 | 0; cop = null; wanted = 0; drive = bike = false; Object.assign(my, { x: 83, y: 76, a: -1.57, v: 0 }); teleport(76.5, 80.5, -1.57); toast('¡Arrestado! Pagaste una multa y volviste a casa.', 'mal'); idle(); return; }
  if (--wanted <= 0 || near > 24) { cop = null; wanted = 0; toast('Perdiste a la policía.', 'bien'); return; }
  const c = cop; if (Math.hypot(c.tx - c.x, c.ty - c.y) < .15) { const gx = snapRoad(p.x), gy = snapRoad(p.y); if (c.x != gx && (Math.abs(gx - c.x) > Math.abs(gy - c.y) || c.y == gy)) c.tx = c.x + Math.sign(gx - c.x) * 6; else if (c.y != gy) c.ty = c.y + Math.sign(gy - c.y) * 6; else { c.tx = p.x; c.ty = p.y; } }
  let dx = c.tx - c.x, dy = c.ty - c.y; if (near < 4) { dx = p.x - c.x; dy = p.y - c.y; } const d = Math.hypot(dx, dy) || 1, v = Math.min(.105, d);
  if (!cell(c.x + dx / d * v, c.y + dy / d * v)) { c.x += dx / d * v; c.y += dy / d * v; } else { c.x = c.tx = snapRoad(c.x); c.y = c.ty = snapRoad(c.y); }
}
function police() { const x0 = snapRoad(p.x), y0 = snapRoad(p.y), x1 = x0 + (x0 < 240 ? 12 : -12); cop = { x: x1, y: y0, tx: x1, ty: y0 }; wanted = 1000; siren(); }
const lane = (v, d, mm) => snapRoad(v) + (mm == 'x' ? .45 : -.45) * Math.sign(d);
function car() { const mm = pick(['x', 'y']), k = mm == 'x' ? 'y' : 'x', o = { m: mm, d: pick([-.12, .12]), sp: .1, crash: 0, c: pick(['#d62828', '#2f66d0', '#f2b134', '#eeeeee', '#33363d', '#2e8b57', '#e2856a', '#8fc3dc']) }; o[k] = lane(Math.max(56, p[k] + Math.random() * 36 - 18), o.d, mm); o[mm] = Math.max(56, p[mm] + pick([-1, 1]) * (14 + Math.random() * 12)); o.va = mm == 'x' ? (o.d > 0 ? 0 : Math.PI) : (o.d > 0 ? 1.57 : -1.57); return o; }
const noCars = (x, y) => cell(x, y) || nearHome(x, y) || plaza(x, y) || y < 54.4 || x < 54.4 || Math.abs(x - 97.5) < 1.2 && y < 87;
function traffic() {
  if (cars.length < 14) { const o = car(); if (!noCars(o.x, o.y)) cars.push(o); }
  cars.forEach((o, i) => {
    const again = () => { const c = car(); if (!noCars(c.x, c.y)) cars[i] = c; else { cars.splice(i, 1); } };
    if (Math.hypot(o.x - p.x, o.y - p.y) > 30) return again(); if (o.crash) { if (!--o.crash) again(); return; }
    const s = Math.sign(o.d), k = o.m == 'x' ? 'y' : 'x', ahead = q => { const f = (q[o.m] - o[o.m]) * s; return f > 0 && f < 1.9 && Math.abs(q[k] - o[k]) < .6; }, other = cars.find(q => q != o && ahead(q));
    if (other && Math.abs(other[o.m] - o[o.m]) < 1.25 && Math.random() < .002) { o.crash = other.crash = 150; if (dist(o, p) < 12) beep(90, .4, 'sawtooth'); return; }
    if (ahead(p) && !o.horn && o.sp < .03) { o.horn = 90; beep(pick([380, 440]), .25, 'square'); } if (o.horn) o.horn--;
    o.sp = ahead(p) || other ? Math.max(0, o.sp - .009) : Math.min(.12, o.sp + .003); const q = o[o.m] + s * o.sp, mid = snapRoad(q);
    if ((o[o.m] - mid) * (q - mid) < 0 && Math.random() < .25) { const nd = pick([-.12, .12]); o[o.m] = lane(mid, nd, k); o.m = k; o.d = nd; return; }
    const X = o.m == 'x' ? q : o.x, Y = o.m == 'y' ? q : o.y; if (noCars(X + (o.m == 'x' ? s * .6 : 0), Y + (o.m == 'y' ? s * .6 : 0))) { if (dist(o, p) > 12) again(); else { o.d = -o.d; o[k] = lane(o[k], o.d, o.m); } } else o[o.m] = q;
  });
  while (pets.length < 12) { const q = person(); delete q.swim; q.pet = pick(['perro', 'perro', 'gato', 'conejo', 'pájaro']); q.c = pick(['#8a5a2b', '#33302e', '#e8e2d0', '#d9902f', '#8d8d8d']); pets.push(q); }
  pets = pets.filter(o => !stroll(o)); tm = (tm + .0025) % 24; if (rain > 0) rain--; else if (Math.random() < .0002) rain = 900;
  if (robbed > 0) robbed--; else if (!drive && gang.some(o => dist(o, p) < 1.1)) { const q = Math.min(10, coins); robbed = 250; if (q) { coins -= q; toast(`Los pandilleros te sacaron $${q}. ¡Alejate!`, 'mal'); beep(140, .4, 'square'); } }
}
const phase = () => tm >= 5 && tm < 8 ? 'Amanecer' : tm >= 8 && tm < 18 ? 'Día' : tm >= 18 && tm < 20.5 ? 'Atardecer' : 'Noche';

/* Mundo vivo */
const gang = [[91, 73], [91.6, 73.4], [67, 91], [67.7, 91.3], [103, 85], [103.5, 85.6]].map(([x, y]) => ({ x: x + .5, y: y + .5 }));
const pepe = { x: 80.5, y: 44 }, ship = { x: 100, y: 31 }, TR = [0, 1, 2].map(i => ({ x: 97.5, y: 70 + i * 2.8 }));
const AN = []; for (let i = 0; i < 8; i++) AN.push({ ani: 'surf', x: 64 + i * 6 + Math.random() * 3, y: 33 + Math.random() * 4, v: .02 }); for (let i = 0; i < 6; i++) AN.push({ ani: 'shark', x: 60 + i * 9, y: 18 + Math.random() * 11, v: .04 }); for (let i = 0; i < 7; i++) AN.push({ ani: 'caiman', x: 45 + Math.random() * 8, y: 41 + Math.random() * 19, v: .004 });
const MAYOR = { x: 66.5, y: 76 }, HERO = { x: 68, y: 76 }, lg = [[70, 41], [100, 41]].map(([x, y]) => ({ x: x + .8, y: y + .3, swim: '#d62828' }));
const DET = [[66, 48], [84, 46], [104, 50]].map(([x, y]) => ({ x, y, x0: x, d: .008, found: 0 }));
const FUT = [{ x: 74, y: 50, n: 'Rulo Gambeta', c: '#f2b134', h: '#b5451b' }, { x: 76.5, y: 50.3, n: 'Nico Golazo', c: '#2e8b57', h: '#15110f' }], ball = { x: 75, y: 50 };
const LINES = ['¡Qué calor hace hoy!', '¿Viste el crucero del puerto?', 'Mi gato se escapó otra vez.', 'La pizza de la esquina es la mejor.', 'Ojo con los pandilleros, vecino.', '¿Me prestás una moneda? Es broma.', 'El tren a la playa es rapidísimo.', '¡Qué facha, Tito!', 'Hay un auto rosa en tu garaje, ¿es tuyo?', 'En la fábrica pagan bien.'];
const speak = (o, t, d = 110) => { say = t; sayT = d; sayO = o; talk(t); };
function world() {
  AN.forEach(o => { o.x += o.v * (o.ani == 'shark' ? .7 : 1); const l = o.ani == 'caiman' ? [45, 53] : [58, 130]; if (o.ani != 'caiman' && o.y > 28 && Math.abs(o.x - 93.5) < 2.4) o.v = Math.sign(o.x - 93.5) * Math.abs(o.v); if (o.x < l[0] || o.x > l[1]) o.v = -o.v; });
  if (wait > 0) wait--; else { TR.forEach(o => o.y += .1 * tdir); const h = Math.min(...TR.map(o => o.y)), t = Math.max(...TR.map(o => o.y)); if (tdir < 0 && h <= 56 || tdir > 0 && t >= 84) { tdir = -tdir; wait = 200; if (dist(TR[1], p) < 25) beep(330, .6); } }
  if (sayT > 0) sayT--; else { const near = o => dist(o, p) < 1.7, o = !drive && people.find(near), f = FUT.find(near); if (near(pepe)) speak(pepe, '¿Buceamos?'); else if (f) speak(f, f.n + ': ¿Jugamos un picadito?'); else if (o) speak(o, pick(LINES), 90); else if (say) { say = ''; sayO = null; } if (!say) sayT = 12; }
  ball.x = 75.25 + Math.sin(tick * .07) * 1.1;
  DET.forEach(o => { if (o.found) o.found--; else { o.x += o.d; if (Math.abs(o.x - o.x0) > 3) o.d = -o.d; if (Math.random() < .004) { o.found = 120; if (dist(o, p) < 4) { speak(o, '¡Encontré ' + pick(['una moneda antigua', 'un reloj', 'un anillo', 'una llave oxidada', 'una tapita']) + '!'); beep(1200, .25); } } } });
  if (sail) { ship.x += .07 * sail; if (ship.x > 170) sail = -1; if (ship.x <= 100 && sail < 0) dock('Fin del paseo en crucero.'); else { p.x = ship.x; p.y = ship.y; } }
  else if (sea(p.x, p.y) && AN.some(o => o.ani == 'shark' && dist(o, p) < 1)) { teleport(93.5, 41, -1.57); toast('¡Tiburón! El salvavidas te sacó del agua.', 'mal'); }
  if (caso == 1) { const i = proofs.findIndex(o => dist(o, p) < 1.1); if (i >= 0) { proofs.splice(i, 1); beep(900, .3); if (proofs.length) toast(`Prueba encontrada (${3 - proofs.length} de 3).`, 'bien'); else { caso = 2; toast('Tenés las 3 pruebas. Llevalas al Alcalde Claude, en la plaza.', 'bien'); } } }
  const v = Math.hypot(p.x - 78, p.y - 74.5) < 2.2 ? 0 : 13; g[74][77] = g[74][78] = v;
}
function dock(t) { sail = 0; ship.x = 100; teleport(93.5, 32, 1.57); toast(t); }
function talkMayor() {
  if (caso == 1) toast(`Pepito Farol: «Faltan ${proofs.length} carpetas amarillas. Mirá el mapa».`);
  else if (caso == 2) { gain(150); caso = 3; toast('Alcalde Claude: «Con estas pruebas decide la justicia». +$150', 'bien'); save(); }
  else if (caso == 3) toast('Alcalde Claude: «Gracias por ayudar, Tito».');
  else { caso = 1; proofs = [[56.5, 79.5], [95.5, 73.5], [79.5, 55.5]].map(([x, y]) => ({ x, y })); toast('Alcalde Claude: «El Concejal Billetera desvía plata. Juntá 3 carpetas amarillas con Pepito Farol».'); }
}
const gain = q => { coins += q; beep(880, .1); beep(1320, .22, 'sine', .08); };
function teleport(x, y, a = p.a) { p = { x, y, a }; Object.assign(P0, { x, y, vx: x, vy: y, va: a }); camYaw = a; people = []; cars = []; pets = []; updateChunks(x, y, true); }

/* Paso fijo de 40 ms, igual que el original */
function step() {
  tick++; world(); traffic(); while (people.length < 30) people.push(person()); life();
  if (tick % 125 == 0) { hair = Math.min(100, hair + 3); beard = Math.min(100, beard + 4); }
  if (tick % 250 == 0 && started) save(); if (!on || !started) return; const q = M[m % M.length];
  if (q.run) { const dx = bot.x - T.x, dy = bot.y - T.y, d = Math.hypot(dx, dy); if (d < .1) { T.x = bot.x; T.y = bot.y; for (let k = 0; k < 12; k++) { const ax = pick(['x', 'y']), o = pick([6, -6]), b = { ...bot }; b[ax] += o; const mid = { ...bot }; mid[ax] += o / 2; if (b[ax] > 55 && b[ax] < 476 && ![b, mid].some(c => cell(c.x, c.y) || nearHome(c.x, c.y))) { bot = b; break; } } } else { T.x += dx / d * .075; T.y += dy / d * .075; } }
  if (q.t && tick % 25 == 0) { time--; if (time < 10) beep(660, .08, 'square'); if (time <= 0) { toast('Se te acabó el tiempo. Pedile otra oportunidad al Don.', 'mal'); idle(); return; } }
  if (dist(T, p) < 1) { if (++n >= q.q) { const r = premio(); gain(r); m++; hechas++; idle(); save(); fanfare(); panelWin(q, r); } else { beep(780, .12); beep(1040, .2, 'sine', .1); T = spot(q.obj == 'aro' ? 2 : 4); bot = { x: T.x, y: T.y }; time = Math.max(time, 0) && q.obj == 'aro' ? Math.min(time + 12, 40) : limite(q); } }
}
/* Movimiento continuo del jugador */
const mv = { x: 0, y: 0 };                         // joystick o teclado, -1..1
function walk(dx, dy) {
  const hit = (a, b) => FU.some(f => { const d = Math.hypot(f.x - a, f.y - b); return d < .38 && d < Math.hypot(f.x - p.x, f.y - p.y); }), noSea = (a, b) => (drive || bike) && sea(a, b) && !sea(p.x, p.y), R = drive ? .4 : .22;
  const edge = (a, b) => a < 1.5 || a > 479 || b < 6;
  if (!cell(p.x + dx + Math.sign(dx) * R, p.y) && !hit(p.x + dx, p.y) && !noSea(p.x + dx, p.y) && !edge(p.x + dx, p.y)) p.x += dx;
  if (!cell(p.x, p.y + dy + Math.sign(dy) * R) && !hit(p.x, p.y + dy) && !noSea(p.x, p.y + dy) && !edge(p.x, p.y + dy)) p.y += dy;
}
function movePlayer(dt) {
  const mag = Math.min(1, Math.hypot(mv.x, mv.y));
  if (drive) {
    const gas = -mv.y; my.v += (gas > .1 ? 4.6 * gas : gas < -.1 ? (my.v > 0 ? 9 : 3) * gas : 0) * dt; my.v -= my.v * (.5 + (Math.abs(gas) < .1 ? .7 : 0)) * dt; my.v = clamp(my.v, -2, 7.6);
    p.a += mv.x * Math.min(1, Math.abs(my.v) / 2) * Math.sign(my.v) * 2.1 * dt; const ox = p.x, oy = p.y, k = my.v * dt; walk(Math.cos(p.a) * k, Math.sin(p.a) * k);
    if (Math.hypot(p.x - ox, p.y - oy) < Math.abs(k) * .5) { if (Math.abs(my.v) > 2) { beep(80, .2, 'sawtooth'); shake = .25; } my.v *= -.25; }
    my.x = p.x; my.y = p.y; my.a = p.a; camYaw += angDiff(p.a, camYaw) * Math.min(1, dt * (dragging ? 0 : 3.2)); P0.va = p.a; P0.vx = p.x; P0.vy = p.y; P0.x = p.x; P0.y = p.y; return;
  }
  if (mag > .12 && !sail) {
    const h = camYaw + Math.atan2(mv.x, -mv.y), v = mag * (sea(p.x, p.y) ? 1.3 : bike ? 4.4 : 2.35 + Math.min(fz, 20) * .03); p.a += angDiff(h, p.a) * Math.min(1, dt * 12); walk(Math.cos(h) * v * dt, Math.sin(h) * v * dt);
    if (!dragging) camYaw += mv.x * (.6 + .9 * Math.min(1, -mv.y + .6)) * dt * 1.5;
  }
  const m0 = Math.hypot(p.x - P0.vx, p.y - P0.vy); P0.x = P0.vx = p.x; P0.y = P0.vy = p.y; P0.va += angDiff(p.a, P0.va) * Math.min(1, dt * 12); P0.ph += m0 * (bike ? 3 : 6.5); P0.sp2 += (m0 / Math.max(dt, .001) - P0.sp2) * Math.min(1, dt * 12);
}

/* ===== SONIDO (todo generado, sin archivos) ===== */
let snd = true, mus = true, ac = null, noise = null, motor = null, nextN = 0, stepN = 0;
function initSound() { const A = self.AudioContext || self.webkitAudioContext; if (!A || ac) return; try { ac = new A(); const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; s.loop = true; f.type = 'lowpass'; g.gain.value = 0; s.connect(f).connect(g).connect(ac.destination); s.start(); noise = { f, g, b }; const o = ac.createOscillator(), og = ac.createGain(), of = ac.createBiquadFilter(); o.type = 'sawtooth'; of.frequency.value = 420; og.gain.value = 0; o.connect(of).connect(og).connect(ac.destination); o.start(); motor = { o, g: og }; } catch (e) { ac = null; } }
function beep(fr, t, type = 'sine', delay = 0, vol = .06) { if (!snd || !ac) return; const o = ac.createOscillator(), g = ac.createGain(), a = ac.currentTime + delay; o.type = type; o.frequency.value = fr; g.gain.setValueAtTime(vol, a); g.gain.exponentialRampToValueAtTime(.0008, a + t); o.connect(g).connect(ac.destination); o.start(a); o.stop(a + t); }
const fanfare = () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .35, 'triangle', i * .12, .09)), siren = () => { for (let k = 0; k < 6; k++) beep(k % 2 ? 620 : 880, .28, 'square', k * .28, .03); };
function talk(t) { try { if (!snd || !self.speechSynthesis || speechSynthesis.speaking) return; const u = new SpeechSynthesisUtterance(t); u.lang = 'es-AR'; u.volume = .8; speechSynthesis.speak(u); } catch (e) { } }
/* Cumbia propia: 4 acordes, bajo, güiro y melodía */
const CH4 = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], MEL = [76, 0, 74, 72, 0, 74, 72, 69, 72, 0, 69, 67, 69, 0, 0, 0, 72, 0, 74, 76, 0, 79, 76, 74, 74, 0, 71, 0, 74, 0, 0, 0], hz = n => 440 * 2 ** ((n - 69) / 12);
function audioTick() {
  if (!ac) return; const live = snd && !paused && document.visibilityState != 'hidden', beach = p.y < 60 && p.x >= 54; noise.g.gain.value = !live ? 0 : rainK > .1 ? .09 * rainK : beach ? .045 + .03 * Math.sin(tick * .05) : .008; noise.f.frequency.value = rainK > .1 ? 3000 : beach ? 600 : 250;
  motor.g.gain.value = live && drive ? .035 : 0; motor.o.frequency.value = 48 + Math.abs(my.v) * 17;
  if (!live || !mus || !started) { nextN = 0; return; } if (nextN < ac.currentTime - .3) nextN = ac.currentTime + .05;
  while (nextN < ac.currentTime + .15) { const s = stepN % 16, c = CH4[(stepN / 16 | 0) % 4], dl = nextN - ac.currentTime; if (s == 0 || s == 8) beep(hz(c[0] - 12), .4, 'triangle', dl, .1); if (s == 6 || s == 14) beep(hz(c[2] - 12), .25, 'triangle', dl, .08); if (s % 8 == 4) for (const q of c) beep(hz(q), .1, 'square', dl, .008); const e = MEL[(stepN / 2 | 0) % 32]; if (stepN % 2 == 0 && e && (stepN / 64 | 0) % 3) beep(hz(e), .22, 'triangle', dl, .035); if (s % 4 == 0 || s % 4 == 2) beep(6000 + (s % 4) * 900, .035, 'square', dl, .004); stepN++; nextN += .145; }
}
