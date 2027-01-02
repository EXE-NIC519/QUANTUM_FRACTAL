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
M.push({ n: 'Vuelo internacional', d: 'Llevale estos alfajores a mi prima, en otro país. Te pago el pasaje: hacé todos los trámites del aeropuerto.', q: 1, t: 0, c: '#7fd0ff', esp: 'vuelo' },
  { n: 'Un laburo honesto', d: 'Mi vieja dice que te busque un empleo de verdad. Conseguí uno en la oficina EMPLEO.', q: 1, t: 0, c: '#5af0c8', esp: 'empleo' },
  { n: 'A estudiar', d: 'En esta familia se estudia. Aprobá una materia en la Universidad.', q: 1, t: 0, c: '#ffb26b', esp: 'estudio' },
  { n: 'Clásico de barrio', d: 'Aposté una pizza a que ganás un partido. No me hagas quedar mal.', q: 1, t: 0, c: '#39d98a', esp: 'gol' });
let mis = null, alt = 0, vz = 0, vuela = false, subir = 0, bajar = 0, viaje = null, vuelo = null, partido = null, emp = null, trab = null, tit = {}, pas = false, vuelos = 0, multas = 0;
const AVION = { x: 22.6, y: 97, z: 0, a: -1.57 };
const cur = () => on && mis || M[m % M.length], enAgua = () => sea(p.x, p.y) && alt < .1 && !enBote() && !viaj8, bajoTecho = () => { const t = techo(p.x, p.y); return t && alt < t.h - .25 ? t : null; };
/* Adónde te guía la luz cuando no hay un encargo común */
const LUG = { empleo: [88.5, 80.4], estudio: [42, 71.6], gol: [40.5, 114.2] };
function guia() { if (enLuna(p.x, p.y)) return guiaLuna(); if (inc) return ['Apagá las llamas', inc.x, inc.y, 'Incendio']; if (rut && sala(p.x, p.y)) { const q = maq(rut.L[rut.i]); return ['Rutina: ' + q.n.toLowerCase(), q.x, q.y]; } const e = on && cur().esp; if (viaje && (!on || e == 'vuelo')) { if (viaje.paso < 7) return AIR[viaje.paso]; const d = viaje.dest; return album[d.k] && viaje.foto ? ['Volvé al aeropuerto cuando quieras', ...aeropM(d)] : ['Sacate una foto en ' + d.mon, d.cx - 3.9, d.cy]; } if (junta && !on && !emp) return ['Te esperan en: ' + junta.n.toLowerCase(), junta.x, junta.y]; if (emp && (!on || e == 'empleo')) return ['Presentate a la entrevista', ...front(NEW.find(s => s[2] == JOBS[emp].t))]; if (e) return e == 'vuelo' ? AIR[0] : [cur().n, ...LUG[e]]; return ['', beto.x, beto.y]; }
function cumplir(esp) { if (on && cur().esp == esp) { const q = cur(), r = premio(), x = finMis(q); gain(r); m++; hechas++; idle(); save(); fanfare(); return `Misión del Don cumplida: «${q.n}», +$${r}${x ? ', ' + x : ''}.`; } save(); return ''; }
const nivel = () => nivA(), premio = () => Math.min(300, 100 + (nivel() - 1) * 12), limite = q => q.t ? Math.round(q.t * (1 - dif25() * .35)) : 0;
const KEY = 'ciudad-cubo-2003';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ m, coins, fz, hair, beard, style, caso: caso == 3 ? 3 : 0, tm, hechas, v: 2, trab, tit, pas, vuelos, res, tinte, barbaE, album, apodo, amigos: guardaAmigos(), ...guardaVivir(), pj, val, medalla, dil: dilHechos, rec, barr, entr, lunas, ...guardaGamer(), ...guarda7(), ...guarda8() })); } catch (e) { } };
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && !s.v) s.m = (s.m / 7 | 0) * M.length + s.m % 7; return s; } catch (e) { return null; } };
function reset(s) {
  p = { x: 76.5, y: 80.5, a: -1.57 }; Object.assign(P0, { x: p.x, y: p.y, vx: p.x, vy: p.y, va: -1.57, ph: 0, sp2: 0 });
  m = s?.m | 0; coins = s ? s.coins | 0 : 20; fz = s?.fz | 0; hair = s?.hair ?? 20; beard = s?.beard ?? 10; style = CORTES.some(q => q[1] == s?.style) ? s.style : 'fade'; caso = s?.caso == 3 ? 3 : 0; tm = clamp(+s?.tm || 9, 0, 23.9); hechas = s?.hechas | 0;
  trab = JOBS[s?.trab] ? s.trab : null; tit = s?.tit && typeof s.tit == 'object' ? s.tit : {}; pas = !!s?.pas; vuelos = s?.vuelos | 0; viaje = vuelo = partido = emp = mis = null; alt = vz = 0; vuela = false; barreras(0);
  res = clamp(s?.res | 0, 0, 20); tinte = TINTES.some(q => q[1] == s?.tinte) ? s.tinte : '#2b1b14'; barbaE = BARBAS.some(q => q[1] && q[1] == s?.barbaE) ? s.barbaE : 'completa'; album = {}; for (const d of MUNDO) if (s?.album?.[d.k]) album[d.k] = 1; apodo = limpio(s?.apodo); cargaAmigos(s?.amigos); cargaVivir(s); cargaPj(s); cargaNuevo(s); cargaGamer(s); carga7(s); carga8(s); rut = ejer = camFija = null; pose = ''; miga.length = 0;
  bike = drive = false; sail = 0; dive = null; proofs = []; people = []; pets = []; cars = []; cop = null; wanted = robbed = rain = 0; Object.assign(my, { x: 83, y: 76, a: -1.57, v: 0 }); idle(); camYaw = -1.57; camPitch = .22;
}
function idle() { on = false; n = 0; T = { x: beto.x, y: beto.y }; }
function start(q = M[m % M.length]) { mis = q; on = true; n = 0; T = q.pts ? { x: q.pts[0][0], y: q.pts[0][1] } : spot(); time = limite(q); bot = { x: T.x, y: T.y }; beep(520, .15); beep(780, .3, 'sine', .15); }
/* Un punto alcanzable: sobre una esquina, en tierra firme y fuera de la casa */
function spot(far = 4) { let o, k = 0; do { const c = (v, r) => clamp((v / 6 | 0) + (Math.random() * (2 * r + 1) | 0) - r, 9, enP(p.x, p.y) ? 780 : 78); o = { x: 1.5 + 6 * c(p.x, far), y: 1.5 + 6 * c(p.y, far) }; } while (k++ < 200 && (Math.hypot(o.x - p.x, o.y - p.y) < 8 || cell(o.x, o.y) || sea(o.x, o.y) || nearHome(o.x, o.y) || enP(o.x, o.y) && !ciudadEn(o.x, o.y))); return o; }
const SKIN = ['#f0c8a0', '#d9a07a', '#c68a5e', '#9a6440', '#6e4630'];
function person() {
  let o, k = 0; const common = () => ({ k: pick([1, 1, .95, .68]), f: Math.random() < .5, s: pick(SKIN), pt: pick(['#2c3e66', '#3a3a44', '#6b5a44', '#7a2f3f']), c: pick(['#e8403a', '#3f7fd9', '#f2b134', '#7b4fb5', '#2e8b57', '#ff7fb0', '#f4eedc']), h: pick(['#15110f', '#4a2a18', '#8a4a22', '#d9b25f']) });
  if (p.y < 58 && p.x > 54 && p.x < 144) return { ...common(), x: Math.max(56, p.x + Math.random() * 26 - 13), y: 41 + Math.random() * 11, ax: 'x', d: pick([-.02, .02]), swim: pick(['#e8403a', '#3f7fd9', '#ff3fa4', '#f2b134']) };
  do { const ax = pick(['x', 'y']), line = q => 6 * clamp((q / 6 | 0) + (Math.random() * 5 | 0) - 2, enP(p.x, p.y) ? 0 : 9, enP(p.x, p.y) ? 832 : 78) + pick([.3, 2.7]), al = q => Math.max(55, q + Math.random() * 28 - 14); o = ax == 'y' ? { x: line(p.x), y: al(p.y), ax } : { x: al(p.x), y: line(p.y), ax }; } while (k++ < 25 && (cell(o.x, o.y) || sea(o.x, o.y) || nearHome(o.x, o.y) || people.length > 38 && Math.hypot(o.x - p.x, o.y - p.y) < 8));
  return Object.assign(o, common(), { d: pick([-.026, .026]) });
}
function stroll(o) { const q = o[o.ax] + o.d, X = o.ax == 'x' ? q : o.x, Y = o.ax == 'y' ? q : o.y; if (cell(X, Y) || !o.swim && sea(X, Y) || nearHome(X, Y) && !nearHome(o.x, o.y)) o.d = -o.d; else o[o.ax] = q; return Math.hypot(o.x - p.x, o.y - p.y) > 20; }
function life() {
  people.forEach((o, i) => { if (stroll(o)) people[i] = person(); }); if (p.x > 140 || sea(p.x, p.y)) people = people.filter(o => o.swim || !sea(o.x, o.y));
  if (!cop) return; const near = Math.hypot(cop.x - p.x, cop.y - p.y);
  if (near < .8 && alt < .9) { coins = coins / 2 | 0; cop = null; wanted = 0; drive = bike = false; Object.assign(my, { x: 83, y: 76, a: -1.57, v: 0 }); teleport(76.5, 80.5, -1.57); toast('¡Arrestado! Pagaste una multa y volviste a casa.', 'mal'); idle(); return; }
  if (--wanted <= 0 || near > 24) { cop = null; wanted = 0; toast('Perdiste a la policía.', 'bien'); return; }
  const c = cop; if (Math.hypot(c.tx - c.x, c.ty - c.y) < .15) { const gx = snapRoad(p.x), gy = snapRoad(p.y); if (c.x != gx && (Math.abs(gx - c.x) > Math.abs(gy - c.y) || c.y == gy)) c.tx = c.x + Math.sign(gx - c.x) * 6; else if (c.y != gy) c.ty = c.y + Math.sign(gy - c.y) * 6; else { c.tx = p.x; c.ty = p.y; } }
  let dx = c.tx - c.x, dy = c.ty - c.y; if (near < 4) { dx = p.x - c.x; dy = p.y - c.y; } const d = Math.hypot(dx, dy) || 1, v = Math.min(.105, d);
  if (!cell(c.x + dx / d * v, c.y + dy / d * v)) { c.x += dx / d * v; c.y += dy / d * v; } else { c.x = c.tx = snapRoad(c.x); c.y = c.ty = snapRoad(c.y); }
}
function police() { const x0 = snapRoad(p.x), y0 = snapRoad(p.y), x1 = x0 + (x0 < 240 ? 12 : -12); cop = { x: x1, y: y0, tx: x1, ty: y0 }; wanted = 1000; siren(); }
const lane = (v, d, mm) => snapRoad(v) + (mm == 'x' ? .45 : -.45) * Math.sign(d);
function car() { const mm = pick(['x', 'y']), k = mm == 'x' ? 'y' : 'x', o = { m: mm, tp: pick(TIPV), d: pick([-.12, .12]), sp: .1, crash: 0, c: pick(['#d62828', '#2f66d0', '#f2b134', '#eeeeee', '#33363d', '#2e8b57', '#e2856a', '#8fc3dc']) }; o[k] = lane(Math.max(56, p[k] + Math.random() * 36 - 18), o.d, mm); o[mm] = Math.max(56, p[mm] + pick([-1, 1]) * (14 + Math.random() * 12)); o.va = mm == 'x' ? (o.d > 0 ? 0 : Math.PI) : (o.d > 0 ? 1.57 : -1.57); return o; }
const noCars = (x, y) => cell(x, y) || enZ24(x, y) || sea(x, y) || plazaM(x, y) || (enP(x, y) || puente(x, y) ? !vial(x, y) : lejos(x, y) && !distrito(x / 6 | 0, y / 6 | 0)) || nearHome(x, y) || plaza(x, y) || y < 54.4 || x < 54.4 || Math.abs(x - 97.5) < 1.2 && y < 87;
const largoV = o => o.tp == 'colectivo' || o.tp == 'camion' ? .6 : 0;
const campo8 = () => enP(p.x, p.y) && !ciudadEn(p.x, p.y) || puente(p.x, p.y);
function traffic() {
  /* Calles cortadas durante una invasión o con dinosaurios sueltos */
  if ((inv || din) && !lejos(p.x, p.y)) cars = [];
  else if (cars.length < topeA()) { const o = car(); if (!noCars(o.x, o.y)) cars.push(o); }
  cars.forEach((o, i) => {
    const again = () => { const c = car(); if (!noCars(c.x, c.y)) cars[i] = c; else { cars.splice(i, 1); } };
    if (Math.hypot(o.x - p.x, o.y - p.y) > 30) return again(); if (o.crash) { if (!--o.crash) again(); return; }
    const s = Math.sign(o.d), k = o.m == 'x' ? 'y' : 'x', ahead = q => { const f = (q[o.m] - o[o.m]) * s; return f > 0 && f < 1.9 + largoV(q) + largoV(o) && Math.abs(q[k] - o[k]) < .6; }, other = cars.find(q => q != o && ahead(q));
    if (other && Math.abs(other[o.m] - o[o.m]) < 1.25 && Math.random() < .002) { o.crash = other.crash = 150; if (dist(o, p) < 12) beep(90, .4, 'sawtooth'); return; }
    /* Bocina a quien cruza mal; en la senda peatonal se frena sin tocar */
    const peaton = [...(alt < .6 && !drive ? [p] : []), ...people].find(q => { const f = (q[o.m] - o[o.m]) * s; return f > 0 && f < 3.4 && Math.abs(q[k] - o[k]) < .75; });
    if (o.horn) o.horn--; if (peaton && !o.horn && infraccion(peaton.x, peaton.y)) { o.horn = 110; const vol = clamp(.07 - dist(o, p) * .004, 0, .07); if (vol > .006) for (const [f, d] of [[415, 0], [523, 0], [415, .22], [523, .22]]) beep(f, d ? .4 : .16, 'square', d, vol); if (dist(o, p) < 9) { sayO = o; say = peaton == p ? '¡Piiip! ¡Por la senda peatonal!' : '¡Piiip!'; sayT = 70; } if (peaton == p) multas++; }
    o.sp = ahead(p) && alt < 1 || other || people.some(q => ahead(q) && Math.abs(q[o.m] - o[o.m]) < 1.3) ? Math.max(0, o.sp - .009) : Math.min(.12, o.sp + .003); const q = o[o.m] + s * o.sp, mid = snapRoad(q);
    if ((o[o.m] - mid) * (q - mid) < 0 && Math.random() < .25 && [-2.5, 2.5].every(q => !noCars(k == 'x' ? o.x + q : mid, k == 'x' ? mid : o.y + q))) { const nd = pick([-.12, .12]); o[o.m] = lane(mid, nd, k); o.m = k; o.d = nd; return; }
    const X = o.m == 'x' ? q : o.x, Y = o.m == 'y' ? q : o.y; if (noCars(X + (o.m == 'x' ? s * .6 : 0), Y + (o.m == 'y' ? s * .6 : 0))) { if (dist(o, p) > 12) again(); else { o.d = -o.d; o[k] = lane(o[k], o.d, o.m); } } else o[o.m] = q;
  });
  while (pets.length < (campo8() ? 0 : 12)) { const q = person(); delete q.swim; q.pet = pick(['perro', 'perro', 'gato', 'conejo', 'pájaro']); q.c = pick(['#8a5a2b', '#33302e', '#e8e2d0', '#d9902f', '#8d8d8d']); pets.push(q); }
  pets = pets.filter(o => !stroll(o)); tm = (tm + .0025 * (tm > 8 && tm < 18 ? 1 + dif25() * .8 : 1)) % 24; if (rain > 0) rain--; else if (Math.random() < .0002 * (1 + dif25() * 2.5)) rain = 900;
  if (robbed > 0) robbed--; else if (!drive && gang.some(o => !o.preso && dist(o, p) < 1.1) && alt < .6) { const q = Math.min(10 + (coins * .1 | 0), 60, coins); robbed = 250; if (q && !patr) { const c = gang.find(o => !o.preso && dist(o, p) < 1.1); robo = { sum: q, t: 1500, c: { x: c.x, y: c.y } }; } if (q) { coins -= q; toast(`${gang.find(o => !o.preso && dist(o, p) < 1.1)?.b || 'Los pandilleros'} te sacaron $${q}. ¡Llamá a la policía!`, 'mal'); beep(140, .4, 'square'); } }
}
const phase = () => tm >= 5 && tm < 8 ? 'Amanecer' : tm >= 8 && tm < 18 ? 'Día' : tm >= 18 && tm < 20.5 ? 'Atardecer' : 'Noche';

/* Mundo vivo */
const gang = [[91, 73], [91.6, 73.4], [67, 91], [67.7, 91.3], [103, 85], [103.5, 85.6]].map(([x, y]) => ({ x: x + .5, y: y + .5 }));
const pepe = { x: 80.5, y: 44 }, ship = { x: 100, y: 31 }, TR = [0, 1, 2].map(i => ({ x: 97.5, y: 70 + i * 2.8 }));
const AN = []; for (let i = 0; i < 8; i++) AN.push({ ani: 'surf', x: 64 + i * 6 + Math.random() * 3, y: 33 + Math.random() * 4, v: .02 }); for (let i = 0; i < 6; i++) AN.push({ ani: 'shark', x: 60 + i * 9, y: 18 + Math.random() * 11, v: .04 }); for (let i = 0; i < 7; i++) AN.push({ ani: 'caiman', x: 45 + Math.random() * 8, y: 41 + Math.random() * 19, v: .004 });
const MAYOR = { x: 66.5, y: 76 }, HERO = { x: 68, y: 76 }, lg = [[70, 41], [100, 41]].map(([x, y]) => ({ x: x + .8, y: y + .3, swim: '#d62828' }));
const DET = [[66, 48], [84, 46], [104, 50]].map(([x, y]) => ({ x, y, x0: x, d: .008, found: 0 }));
const FUT = [{ x: 74, y: 50, n: 'Rulo Gambeta', c: '#f2b134', h: '#b5451b' }, { x: 76.5, y: 50.3, n: 'Nico Golazo', c: '#2e8b57', h: '#15110f' }], ball = { x: 75, y: 50 };
const LINES = ['¡Qué calor hace hoy!', '¿Viste el crucero del puerto?', 'Mi gato se escapó otra vez.', 'La pizza de la esquina es la mejor.', 'Ojo con los pandilleros, vecino.', '¿Me prestás una moneda? Es broma.', 'El tren a la playa es rapidísimo.', '¡Qué facha!', 'Hay un auto rosa en tu garaje, ¿es tuyo?', 'En la fábrica ajusté tantas tuercas que anoche le apreté la nariz al gato.'];
const speak = (o, t, d = 110) => { say = t; sayT = Math.max(d, t.length * 1.7); sayO = o; talk(t); };
function world() {
  AN.forEach(o => { o.x += o.v * (o.ani == 'shark' ? .7 : 1); const l = o.ani == 'caiman' ? [45, 53] : [58, 130]; if (o.ani != 'caiman' && o.y > 28 && Math.abs(o.x - 93.5) < 2.4) o.v = Math.sign(o.x - 93.5) * Math.abs(o.v); if (o.x < l[0] || o.x > l[1]) o.v = -o.v; });
  if (wait > 0) wait--; else { TR.forEach(o => o.y += .1 * tdir); const h = Math.min(...TR.map(o => o.y)), t = Math.max(...TR.map(o => o.y)); if (tdir < 0 && h <= 56 || tdir > 0 && t >= 84) { tdir = -tdir; wait = 200; if (dist(TR[1], p) < 25) beep(330, .6); } }
  if (sayT > 0) sayT--; else { const near = o => dist(o, p) < 1.7, o = !drive && people.find(near), f = FUT.find(near); if (near(pepe)) speak(pepe, '¿Buceamos?'); else if (f) speak(f, f.n + ': ¿Jugamos un picadito?'); else if (o) speak(o, isla(p.x, p.y) ? pick(isla(p.x, p.y).hola) : Math.random() < .2 ? `¡Qué hacés, ${yo()}!` : pick(LINES), 90); else if (!drive && VECINOS.find(near)) { const w = VECINOS.find(near); speak(w, w.t, 90); } else if (Math.random() < .12 && siguen().find(near)) speak(siguen().find(near), pick([`¿A dónde vamos, ${yo()}?`, '¡Qué buen paseo!', '¿Comemos algo?', 'Te sigo.']), 80); else if (say) { say = ''; sayO = null; } if (!say) sayT = 12; }
  ball.x = 75.25 + Math.sin(tick * .07) * 1.1;
  DET.forEach(o => { if (o.found) o.found--; else { o.x += o.d; if (Math.abs(o.x - o.x0) > 3) o.d = -o.d; if (Math.random() < .004) { o.found = 120; if (dist(o, p) < 4) { speak(o, '¡Encontré ' + pick(['una moneda antigua', 'un reloj', 'un anillo', 'una llave oxidada', 'una tapita']) + '!'); beep(1200, .25); } } } });
  if (crz) pasoCrz(); else if (sail) { ship.x += .07 * sail; if (ship.x > 170) sail = -1; if (ship.x <= 100 && sail < 0) dock('Fin del paseo en crucero.'); else { p.x = ship.x; p.y = ship.y; } }
  else if (enAgua() && AN.some(o => o.ani == 'shark' && dist(o, p) < 1)) { teleport(93.5, 41, -1.57); toast('¡Tiburón! El salvavidas te sacó del agua.', 'mal'); }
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
const gain = q => { ev24('plata', q); coins += q; beep(880, .1); beep(1320, .22, 'sine', .08); };
function teleport(x, y, a = p.a) { if (!lejos(x, y) && viaje?.paso == 7 && !vuelo) { viaje = null; barreras(0); } miga.length = 0; sayT = 0; say = ''; pose = ''; camFija = null; if (cohete) finCohete(); alt = vz = 0; vuela = false; voley = null; velo = 0; if (partido) partido = null; if (enBote()) bike = false; verC = null; p = { x, y, a }; Object.assign(P0, { x, y, vx: x, vy: y, va: a }); camYaw = a; people = []; cars = []; pets = []; updateChunks(x, y, true); botones(); }

/* Paso fijo de 40 ms, igual que el original */
function step() {
  tick++; const h0 = tm; if (viaj8) { tm = (tm + .0025) % 24; if (tm < h0 - 12) amanece(); sayT = 0; say = ''; return; } if (vuelo) { tm = (tm + .0025) % 24; if (tm < h0 - 12) amanece(); return; } if (cohete || enLuna(p.x, p.y)) { people = []; cars = []; pets = []; rain = 0; pasoNuevo(); if (tick % 250 == 0) save(); const G = guia(); T.x = G[1]; T.y = G[2]; return; } world(); pasoNuevo(); traffic(); futbol(); pasoSocial(); const tope = campo8() ? 0 : inv && inv.f != 'organiza' ? 14 : din ? 18 : calidad == 'baja' ? 30 : 52; let nv = 0; while (people.length < tope && !sala(p.x, p.y) && nv++ < (lejos(p.x, p.y) ? 6 : 60)) people.push(person()); pasoVoley(); if (turbo) turbo--; life(); if (tm < h0 - 12) amanece();
  if (tick % 125 == 0) { hair = Math.min(100, hair + 3); beard = Math.min(100, beard + 4); }
  if (tick % 250 == 0 && started) save(); if (!started) return; if (!on || cur().esp) { const G = guia(); T.x = G[1]; T.y = G[2]; return; } const q = cur();
  if (q.run) { const dx = bot.x - T.x, dy = bot.y - T.y, d = Math.hypot(dx, dy); if (d < .1) { T.x = bot.x; T.y = bot.y; for (let k = 0; k < 12; k++) { const ax = pick(['x', 'y']), o = pick([6, -6]), b = { ...bot }; b[ax] += o; const mid = { ...bot }; mid[ax] += o / 2; if (b[ax] > 55 && b[ax] < 476 && ![b, mid].some(c => cell(c.x, c.y) || nearHome(c.x, c.y))) { bot = b; break; } } } else { T.x += dx / d * .075; T.y += dy / d * .075; } }
  if (q.t && tick % 25 == 0) { time--; if (time < 10) beep(660, .08, 'square'); if (time <= 0) { toast('Se te acabó el tiempo. Pedile otra oportunidad al Don.', 'mal'); idle(); return; } }
  if (dist(T, p) < 1 && alt < 1.6) { if (q == M[5]) ev24('pizza'); if (++n >= q.q) { if (q.fin) { idle(); return q.fin(); } if (q.pago) { gain(q.pago); idle(); fanfare(); return abrir('Turno terminado', `<p>Repartiste todo. Cobraste $${q.pago}.</p>`, [['Seguir', cerrar, '', 'gr']]); } const r = premio(), x = finMis(q); gain(r); m++; hechas++; idle(); save(); fanfare(); panelWin(q, r, x); } else { beep(780, .12); beep(1040, .2, 'sine', .1); T = q.pts ? { x: q.pts[n][0], y: q.pts[n][1] } : { ...(sigPed(q) || spot(q.obj == 'aro' ? 2 : 4)) }; bot = { x: T.x, y: T.y }; time = Math.max(time, 0) && q.obj == 'aro' ? Math.min(time + 12, 40) : tpoP(q); } }
}
/* Movimiento continuo del jugador */
const mv = { x: 0, y: 0 };                         // joystick o teclado, -1..1
function walk(dx, dy) {
  const hit = (a, b) => FU.some(f => { const d = Math.hypot(f.x - a, f.y - b); return alt < .45 && !(bike == 'cuatri' && f.kind == 'arbusto') && d < (f.r || .38) && d < Math.hypot(f.x - p.x, f.y - p.y); }), noSea = (a, b) => enBote() ? !sea(a, b) : (drive || bike) && alt < .1 && sea(a, b) && !sea(p.x, p.y), R = drive ? .4 : .22;
  const edge = (a, b) => a < 1.5 || a > W5 - 4 || b > W5 - 4 || b < 6 || p.x < 56 && p.y > 329 && p.y < 377 && !(a > 10.5 && a < 51.5 && b > 332.5 && b < 373.5) || enMarte(p.x, p.y) && !(a > 11.5 && a < 58.5 && b > 407.5 && b < 454.5);
  if (!tapado(p.x + dx + Math.sign(dx) * R, p.y, alt) && !hit(p.x + dx, p.y) && !noSea(p.x + dx, p.y) && !edge(p.x + dx, p.y)) p.x += dx;
  if (!tapado(p.x, p.y + dy + Math.sign(dy) * R, alt) && !hit(p.x, p.y + dy) && !noSea(p.x, p.y + dy) && !edge(p.x, p.y + dy)) p.y += dy;
}
function movePlayer(dt) {
  if (vuelo) return volar(dt); if (cohete) return; velV += ((vuela && Math.hypot(mv.x, mv.y) > .85 ? 10 : 5) + (vuela && pj.uni == 'hierro' ? 5 : 0) - velV) * Math.min(1, dt * .9); const mag = Math.min(1, Math.hypot(mv.x, mv.y));
  if (drive) {
    const gas = -mv.y; my.v += (gas > .1 ? 4.6 * gas : gas < -.1 ? (my.v > 0 ? 9 : 3) * gas : 0) * dt; my.v -= my.v * (.5 + (Math.abs(gas) < .1 ? .7 : 0)) * dt; my.v = clamp(my.v, -2, 7.6);
    p.a += mv.x * Math.min(1, Math.abs(my.v) / 2) * Math.sign(my.v) * 2.1 * dt; const ox = p.x, oy = p.y, k = my.v * dt; walk(Math.cos(p.a) * k, Math.sin(p.a) * k);
    if (Math.hypot(p.x - ox, p.y - oy) < Math.abs(k) * .5) { if (Math.abs(my.v) > 2) { beep(80, .2, 'sawtooth'); shake = .25; choque25(); } my.v *= -.25; }
    my.x = p.x; my.y = p.y; my.a = p.a; camYaw += angDiff(p.a, camYaw) * Math.min(1, dt * (dragging ? 0 : 3.2)); P0.va = p.a; P0.vx = p.x; P0.vy = p.y; P0.x = p.x; P0.y = p.y; return;
  }
  const ox8 = p.x, oy8 = p.y; if (bike) velo += clamp((mag > .12 ? VEH[bike].v : 0) - velo, -14 * dt, (bike == 'bici' ? 12 : 5) * dt); if (bike && bike != 'bici' && mag <= .12 && velo > .3) for (let k = 0; k < 2; k++) walk(Math.cos(p.a) * velo * dt / 2, Math.sin(p.a) * velo * dt / 2);
  if (mag > .12 && !sail) {
    const h = camYaw + Math.atan2(mv.x, -mv.y), v = mag * (vuela ? velV : enAgua() ? 1.3 : bike ? velo : 2.35 + Math.min(res, 20) * .035 + (turbo ? .6 : 0)); p.a += angDiff(h, p.a) * Math.min(1, dt * 12); for (let k = 0; k < 2; k++) walk(Math.cos(h) * v * dt / 2, Math.sin(h) * v * dt / 2); if (bike && velo > 4 && Math.hypot(p.x - ox8, p.y - oy8) < v * dt * .15) { velo *= .3; beep(90, .15, 'sawtooth'); choque25(); }
    if (!dragging) camYaw += mv.x * (.6 + .9 * Math.min(1, -mv.y + .6)) * dt * 1.5;
  }
  /* Salto, gravedad y vuelo */
  if (!sail) { const t = bajoTecho(), piso = apoyo(p.x, p.y, alt); if (vuela) { vz += (((subir ? 1 : 0) - (bajar ? 1 : 0)) * (bajar ? 8 : 5) - vz) * (1 - Math.exp(-dt * 6)); alt = Math.min(22, alt + vz * dt); if (alt <= piso + .01 && vz < 0) { if (vz < -4) estallido(p.x, p.y, piso, .75); vuela = false; vz = 0; alt = piso; botones(); } } else if (alt > piso || vz > 0) { vz -= (enMarte(p.x, p.y) ? 3.7 : enLuna(p.x, p.y) ? 1.7 : 9.5) * dt; alt += vz * dt; } if (alt <= piso) { if (vz < -2) beep(120, .08); alt = piso; vz = 0; } if (t && alt > t.h - .95) { alt = Math.max(0, t.h - .95); vz = Math.min(0, vz); } }
  const m0 = Math.hypot(p.x - P0.vx, p.y - P0.vy); P0.x = P0.vx = p.x; P0.y = P0.vy = p.y; P0.va += angDiff(p.a, P0.va) * Math.min(1, dt * 12); P0.ph += m0 * (bike ? 3 : 6.5); P0.sp2 += (m0 / Math.max(dt, .001) - P0.sp2) * Math.min(1, dt * 12);
}

const enSuelo = () => alt <= apoyo(p.x, p.y, alt) + .02;
function saltar() { if (panelOpen || drive || sail || dive || vuelo || vuela || cohete || !enSuelo()) return; vz = Math.max(enGamer(p.x, p.y) || tbDe(p.x, p.y, 1.5) && !enLuna(p.x, p.y) ? 4.9 : 0, 3.7 + Math.min(fz, 20) * .06); alt += .02; beep(420, .12, 'triangle'); beep(620, .12, 'triangle', .06); }
function alternarVuelo() { if (panelOpen || dive || vuelo || viaj8 || crz) return; if (drive || sail) return toast('Primero bajate.'); if (partido || voley) return toast('En el partido no vale volar.'); if (!vuela && bajoTecho()) return toast('Salí al aire libre para volar.'); if (enLuna(p.x, p.y)) return toast('Acá hay poca gravedad: saltá y vas a flotar.'); if (cohete) return; vuela = !vuela; if (vuela) { bike = false; estallido(p.x, p.y, alt, 1); alt += .1; vz = 14; velV = 5; toast('¡A volar! Joystick a fondo para ir más rápido. ▲ sube y ▼ baja en picada.'); } botones(); }

/* ===== FÚTBOL ===== */
const gol = e => ({ izq: e.cx - 8, der: e.cx + 8 });
function patear(e, a, v) { e.b.wx = Math.cos(a) * v; e.b.wy = Math.sin(a) * v; if (dist(e.b, p) < 14) beep(190, .09, 'triangle', 0, .1); }
function futbol() {
  const e = partido?.e || EST.find(e => enR(p.x, p.y, e.x0, e.y0, e.x1, e.y1)); if (!e) return; const b = e.b, G = gol(e); if (b.pausa) { if (!--b.pausa) { Object.assign(b, { x: e.cx, y: e.cy, wx: 0, wy: 0, vx: null }); if (partido) partido.jug.forEach(o => { o.x = o.x0; o.y = o.y0; }); } return; }
  b.x += b.wx; b.y += b.wy; b.wx *= .965; b.wy *= .965; const boca = Math.abs(b.y - e.cy) < 1.42;
  if (!boca && Math.abs(b.x - e.cx) > 8.5) { b.x = clamp(b.x, G.izq - .5, G.der + .5); b.wx *= -.7; } if (Math.abs(b.y - e.cy) > 5.5) { b.y = clamp(b.y, e.cy - 5.5, e.cy + 5.5); b.wy *= -.7; }
  const d = dist(b, p); if (d < .42 && alt < .4 && !drive) { const v = Math.max(.1, Math.min(.2, P0.sp2 * .055)); if (Math.hypot(mv.x, mv.y) > .12) { b.wx = Math.cos(p.a) * v; b.wy = Math.sin(p.a) * v; } }
  if (partido) { const P = partido; if (Math.hypot(p.x - e.cx, p.y - e.cy) > 16) { partido = null; toast('Abandonaste el partido.', 'mal'); return; }
    for (const q of [0, 1]) { const L = P.jug.filter(o => o.eq == q && !o.arq), c = L.sort((a, z) => dist(a, b) - dist(z, b))[0]; for (const o of P.jug) if (o.eq == q) { let tx, ty; const s = q ? 1 : -1; if (o.arq) { tx = e.cx + s * 7.5; ty = clamp(b.y, e.cy - 1.2, e.cy + 1.2); } else if (o == c && !(q == 0 && d < 1.2)) { tx = b.x; ty = b.y; } else { tx = clamp((b.x + o.x0) / 2 + s, G.izq + 1, G.der - 1); ty = (b.y + o.y0 * 2) / 3; }
      const dx = tx - o.x, dy = ty - o.y, D = Math.hypot(dx, dy), v = o.arq ? .05 : q ? partido.jefe ? .066 : .062 : .07; if (D > .1) { o.x += dx / D * Math.min(v, D); o.y += dy / D * Math.min(v, D); } if (o.cd) o.cd--; else if (dist(o, b) < .45) { o.cd = 22; const gx = q ? G.izq : G.der; patear(e, Math.atan2(e.cy + (Math.random() - .5) * 3.4 - b.y, gx - b.x) + (Math.random() - .5) * .5, o.arq ? .3 : .2 + Math.random() * .1); } } }
    if (tick % 25 == 0 && --P.t <= 0) return finPartido(); }
  if (boca && Math.abs(b.x - e.cx) > 8.25) { b.pausa = 45; const mio = b.x > e.cx; if (partido) partido[mio ? 'yo' : 'riv']++; toast(partido ? `${mio ? '¡GOOOL!' : 'Gol rival.'} ${partido.yo} a ${partido.riv}` : '¡Golazo!', mio || !partido ? 'bien' : 'mal'); if (mio || !partido) { fanfare(); talk('¡Gol!'); } }
}
function empezarPartido(e, am) { cerrar(); vuela = bike = false; alt = 0; botones(); const J = (eq, dx, dy, arq) => ({ eq, arq, x: e.cx + dx, y: e.cy + dy, x0: e.cx + dx, y0: e.cy + dy, h: pick(['#15110f', '#4a2a18', '#d9b25f']), s: pick(SKIN) }); partido = { e, t: 80, yo: 0, riv: 0, jug: [J(0, -7.5, 0, 1), J(0, -3, -2.5), J(0, -3, 2.5), J(1, 7.5, 0, 1), J(1, 3, -2), J(1, 3, 2)] }; if (am) partido.jug.slice(0, 3).forEach((o, i) => { const f = AMIGOS[i]; o.L = f.L; o.h = f.L.hair; o.s = f.L.skin; o.n = nom(f); }); Object.assign(e.b, { x: e.cx, y: e.cy, wx: 0, wy: 0, pausa: 0 }); p.x = P0.vx = e.cx - 1.5; p.y = P0.vy = e.cy; p.a = P0.va = camYaw = 0; people = []; toast('¡Arrancó! Atacás hacia el arco de adelante.'); beep(1800, .5); }
function chutar() { const e = partido?.e || EST.find(e => enR(p.x, p.y, e.x0, e.y0, e.x1, e.y1)); if (!e || dist(e.b, p) > 1.1) return; const G = gol(e), a = Math.atan2(e.cy - e.b.y, G.der - e.b.x), h = Math.abs(angDiff(a, p.a)) < .6 ? a + (Math.random() - .5) * .28 : p.a; patear(e, h, .46); }
function finPartido() { const { yo, riv, e, jug } = partido; partido = null; const g0 = yo > riv, r = g0 ? 70 : yo == riv ? 25 : 10; gain(r); const x = g0 ? cumplir('gol') : ''; if (g0) fanfare(); abrir(g0 ? '¡Ganaste!' : yo == riv ? 'Empate' : 'Perdiste', `<p>Final: ${yo} a ${riv}. Cobraste $${r}. ${x}</p>`, [['Revancha', () => empezarPartido(e, jug[0].n), '', 'gr'], ['Terminar', cerrar]]); }

/* ===== VUELOS ===== */
const RUTA = [[22.6, 88, 0], [20, 84.500, 0], [14.500, 82, 0], [13, 86, 0], [13, 118, 0], [13, 134, 2.5], [16, 160, 7], [40, 176, 11], [84, 160, 13], [104, 120, 13], [98, 70, 13], [92, 36, 12], [84, 2, 13]];
const LLEGA = [[40, 26, 11], [18, 40, 8], [13, 62, 3.6], [13, 84, .15], [13, 90, 0], [13, 138, 0], [17, 143.500, 0], [22, 143, 0], [23.500, 136, 0], [23, 112, 0], [22.6, 97, 0]];
function despegar(tipo, fin) { cerrar(); vuela = false; alt = 0; vuelo = { ...AVION, tipo, fin, ruta: RUTA.map(q => [...q]), k: 0, v: 1, pitch: 0, roll: 0 }; if (tipo == 'piloto') { vuelo.ruta = vuelo.ruta.slice(0, 8); vuelo.aros = [[84, 166, 13], [112, 140, 12], [112, 104, 14], [84, 84, 12], [100, 60, 13], [76, 40, 12]].map(([x, y, z], i, A) => ({ x, y, z, a: Math.atan2((A[i + 1]?.[1] ?? 20) - (A[i - 1]?.[1] ?? 170), (A[i + 1]?.[0] ?? 60) - (A[i - 1]?.[0] ?? 40)) })); } on = on && cur().esp ? on : false; people = []; cars = []; camYaw = -1.57; camPitch = .28; botones(); toast(tipo == 'piloto' ? 'Torre: «Autorizado a despegar». Después tomás el mando.' : 'Tripulación: «Bienvenidos a bordo. Iniciamos el rodaje».'); beep(200, 1.4, 'sawtooth', 0, .03); }
function aterrizar(fin) { vuelo = { x: 70, y: 8, z: 13, a: 2.6, tipo: 'llegada', ruta: LLEGA.map(q => [...q]), k: 0, v: 11, pitch: 0, roll: 0, fin }; camYaw = 2.6; camPitch = .28; people = []; cars = []; p.x = vuelo.x; p.y = vuelo.y; updateChunks(p.x, p.y, true); botones(); toast('Comandante: «Iniciamos el descenso a Ciudad Cubo».'); }
function volar(dt) {
  const V = vuelo, mando = V.aros && V.k >= V.ruta.length; let ta, tz, tv;
  if (mando) {
    if (!V.aviso) { V.aviso = 1; toast('¡Tenés el mando! Izquierda y derecha para girar, arriba y abajo para la altura.', 'bien'); }
    const o = V.aros[0]; ta = V.a + mv.x * .9; tz = clamp(V.z - mv.y * 4, 9.6, 22); tv = 9; if (Math.hypot(o.x - V.x, o.y - V.y, o.z - V.z) < 3) { V.aros.shift(); beep(880, .15); beep(1320, .25, 'sine', .1); toast(V.aros.length ? `Aro logrado. Faltan ${V.aros.length}.` : '¡Ruta completa! El piloto automático aterriza.', 'bien'); if (!V.aros.length) { V.aros = null; V.ruta = LLEGA.map(q => [...q]); V.k = 0; V.tipo = 'llegada'; } }
    V.x = clamp(V.x, 12, 230); V.y = clamp(V.y, -10, 240);
  } else { const w = V.ruta[V.k]; if (!w) { const f = V.fin; vuelo = null; botones(); return f(); } const D = Math.hypot(w[0] - V.x, w[1] - V.y), suelo = V.z < .3; ta = Math.atan2(w[1] - V.y, w[0] - V.x); tz = V.z + (w[2] - V.z) * Math.min(1, V.v * dt / Math.max(D, .1)) / Math.max(dt, .001) * 1; tz = V.z + (w[2] - V.z) / Math.max(D, .5) * V.v; tv = V.tipo == 'llegada' ? (V.k < 4 ? 11 : V.k == 4 ? 9 : V.k == 5 && D > 22 ? 7 : 3.4) : V.k < 4 ? 3 : 12; if (D < (suelo ? 1.1 : 4)) V.k++; }
  const giro = angDiff(ta, V.a), gm = (V.z < .3 ? 1.9 : 1.15) * dt, da = clamp(giro, -gm, gm); V.a += da; V.v += clamp(tv - V.v, -3.4 * dt, 2.6 * dt); const z0 = V.z; V.z = Math.max(0, V.z + clamp(tz - V.z, -4, 4) * dt * (mando ? 1.6 : 1)); if (!mando && V.ruta[V.k]?.[2] == 0 && V.z < .12) V.z = 0;
  V.x += Math.cos(V.a) * V.v * dt; V.y += Math.sin(V.a) * V.v * dt; V.pitch += (clamp((V.z - z0) / Math.max(dt, .001) / Math.max(V.v, 1), -.3, .35) - V.pitch) * Math.min(1, dt * 3); V.roll += ((V.z > .5 ? clamp(da / Math.max(dt, .001), -1, 1) * .5 : 0) - V.roll) * Math.min(1, dt * 3);
  p.x = V.x; p.y = V.y; Object.assign(P0, { x: V.x, y: V.y, vx: V.x, vy: V.y }); if (!dragging) camYaw += angDiff(V.a, camYaw) * Math.min(1, dt * 1.8);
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
  motor.g.gain.value = live && (drive || vuelo || bike && bike != 'bici') ? .035 : 0; motor.o.frequency.value = vuelo ? 60 + vuelo.v * 7 : bike ? 62 + velo * 19 : 48 + Math.abs(my.v) * 17;
  if (!live || !mus || !started) { nextN = 0; return; } if (nextN < ac.currentTime - .3) nextN = ac.currentTime + .05;
  while (nextN < ac.currentTime + .15) { const s = stepN % 16, c = CH4[(stepN / 16 | 0) % 4], dl = nextN - ac.currentTime; if (s == 0 || s == 8) beep(hz(c[0] - 12), .4, 'triangle', dl, .1); if (s == 6 || s == 14) beep(hz(c[2] - 12), .25, 'triangle', dl, .08); if (s % 8 == 4) for (const q of c) beep(hz(q), .1, 'square', dl, .008); const e = MEL[(stepN / 2 | 0) % 32]; if (stepN % 2 == 0 && e && (stepN / 64 | 0) % 3) beep(hz(e), .22, 'triangle', dl, .035); if (s % 4 == 0 || s % 4 == 2) beep(6000 + (s % 4) * 900, .035, 'square', dl, .004); stepN++; nextN += .145; }
}
