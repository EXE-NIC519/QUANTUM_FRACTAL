/* ===== PROGRESO (versión 25): niveles de Tito, estrellas, dificultad, jefes, desafío del día y logros =====
   La experiencia se guarda en «ave» y el resto en «pro». Las partidas de antes conservan todo lo que ya usaban. */
let pro = { libre: 0, z: 0, b: {}, log: {}, c: {} };
/* --- 1. Niveles: qué se abre en cada uno --- */
const DESB = { 2: [['moto', 'Moto'], ['mecanico', 'Oficio: Operario']], 3: [['cuatri', 'Cuatriciclo'], ['maestro', 'Oficio: Maestro'], ['dron', 'Dron compañero']], 4: [['lancha', 'Lancha'], ['medico', 'Oficio: Médico']], 5: [['ingeniero', 'Oficio: Ingeniero'], ['yate', 'Yate']], 6: [['piloto', 'Oficio: Piloto'], ['estela', 'Estela de luz']], 7: [['tabla', 'Aerotabla']], 10: [['aura', 'Aura dorada']] };
const nivD = k => +Object.keys(DESB).find(n => DESB[n].some(q => q[0] == k)) || 1, falta = k => nivA() < nivD(k) && !(pro.libre && k != 'tabla');
const avisaF = k => { beep(200, .2); toast(`Se abre en el nivel ${nivD(k)}. Vas por el ${nivA()}. Las misiones son lo que más experiencia da.`); };
VEH.tabla = { n: 'Aerotabla', v: 8.8 }; ALTV.tabla = .34; VEHS.push('tabla');
DIBV.tabla = (o, y) => { const s = performance.now() * .001, h = y + .2 + Math.sin(s * 4) * .03; at(o.vx, h, o.vy, o.va, 1, Math.sin(s * 3) * .03); P('box', 0, 0, 0, 1.15, .07, .36, '#2b1b3d'); P('box', .6, .05, 0, .2, .06, .3, '#e11d74', .5); P('box', 0, .045, 0, .9, .02, .2, '#ffd23f'); for (const x of [-.4, .4]) P('luz', x, -.07, 0, .26, .06, .26, '#7df0ff'); P('luz', -.64, 0, 0, .1, .05, .24, '#ff8fe0'); };
/* Festejo: cartel con papelitos. No frena el juego ni tapa los botones */
let festT = 0, festQ = [];
/* Si hay una ventana abierta, espera a que se cierre para no taparla */
function festejo(t, L = []) { festQ.push([t, L]); if (festQ.length == 1) festeja(); }
function festeja() {
  if (!festQ.length) return; if (panelOpen) return void setTimeout(festeja, 300); const [t, L] = festQ[0];
  const f = $('fiesta'), papel1 = reduce ? '' : [...Array(26)].map((_, i) => `<i style="left:${i * 37 % 100}%;background:${['#e11d74', '#ffd23f', '#2fb3c8', '#54b56b', '#ff8c1a'][i % 5]};animation-delay:${i % 7 * .09}s"></i>`).join('');
  f.innerHTML = '<h2></h2>' + L.map(() => '<p></p>').join('') + papel1; set(f.querySelector('h2'), t); [...f.querySelectorAll('p')].forEach((e, i) => set(e, L[i])); f.hidden = false; clearTimeout(festT); festT = setTimeout(() => { f.hidden = true; festQ.shift(); festeja(); }, 2400 + L.length * 500); [523, 659, 784, 1046, 1318].forEach((h, k) => beep(h, .16, 'triangle', k * .09, .07));
}
/* En una partida vieja no se anuncia como nuevo lo que ya estaba abierto */
const nuevoN = b => (DESB[b] || []).filter(q => !pro.libre || q[0] == 'tabla' || !VEH[q[0]] && !JOBS[q[0]]).map(q => '¡Nuevo! ' + q[1]);
function subeN(b) { festejo(`¡Nivel ${b}!`, [`+$${b * 10} · ${titA()}`, ...nuevoN(b)]); }
/* Barra de experiencia en la pantalla */
let xpV = '';
function hudN() { const n = nivA(), a = xpDe(n), b = xpDe(n + 1), t = `${Math.floor(ave.xp - a)} de ${b - a} XP`; if (xpV == n + t) return; xpV = n + t; const e = $('niv'); set(e.children[0], 'Nivel ' + n); e.querySelector('u').style.width = (ave.xp - a) / (b - a) * 100 + '%'; set(e.children[2], t); }
function verNiv() {
  const n = nivA(); abrir('Tu camino', `<p>Estás en el nivel <b>${n}</b>. Te faltan <b>${Math.ceil(xpDe(n + 1) - ave.xp)}</b> puntos de experiencia (XP) para el ${n + 1}.</p><p>${txtDif()}</p>${Object.entries(DESB).map(([k, L]) => `<p class="des">${n >= k ? '✓' : '○'} <b>Nivel ${k}:</b> ${L.map(q => q[1]).join(', ')}</p>`).join('')}`, [['Nivel y desafíos', () => avent(), '', 'gr'], ['Cerrar', cerrar]]);
}
/* Cada misión terminada pasa por acá, antes de pagar */
function finMis(q) {
  const i = M.indexOf(q); if (i < 0) return ''; const s = Math.round(mi25.t / 25), L = [1, s <= META[i] ? 1 : 0, mi25.mal ? 0 : 1], n = L[0] + L[1] + L[2], a = pro.b[i], xp = 40 + n * 20; pro.b[i] = { e: Math.max(n, a?.e | 0), s: a?.s ? Math.min(s, a.s) : s }; xp24(xp);
  ult25 = { i, s, L, n, rec: a?.s && s < a.s, mal: mi25.mal }; return `+${xp} XP`;
}
/* --- 2. Tres estrellas: terminarla, hacerlo en menos del tiempo indicado, y sin chocar ni ser buscado --- */
const META = [80, 30, 65, 45, 55, 60, 95, 300, 120, 120, 200]; let mi25 = { t: 0, mal: '' }, ult25 = null;
const estR = n => '★'.repeat(n) + '☆'.repeat(3 - n), nEst = () => Object.values(pro.b).reduce((a, o) => a + o.e, 0), choque25 = () => { if (on) mi25.mal ||= 'chocaste'; }, tpoM = s => s < 60 ? s + ' s' : `${s / 60 | 0} min ${s % 60} s`;
const start25 = start; start = function (...a) { start25(...a); mi25 = { t: 0, mal: cop ? 'te buscaba la policía' : '' }; };
function pasoMis() { if (!on || M.indexOf(mis) < 0) return; mi25.t++; if (cop) mi25.mal ||= 'te buscó la policía'; }
const resul25 = () => { const u = ult25; if (!u) return ''; return `<div class="estre" role="img" aria-label="${u.n} de 3 estrellas">${[1, 2, 3].map(k => `<b class="${k <= u.n ? 'si' : ''}">★</b>`).join('')}</div><p class="des">✓ Misión terminada</p><p class="des">${u.L[1] ? '✓' : '○'} ${tpoM(u.s)}, el tiempo indicado es ${tpoM(META[u.i])}${u.rec ? '. ¡Tu mejor tiempo!' : ''}</p><p class="des">${u.L[2] ? '✓ Sin choques ni policía' : `○ Esta vez ${u.mal}`}</p>`; };
function menuMis() { abrir('Mis misiones', `<p>Juntaste <b>${nEst()}</b> de ${M.length * 3} estrellas. Cada zona termina con un jefe.</p>`, [...Z25.map((z, k) => [`${k + 1}. ${z.n}`, () => fichaZ(k), k > pro.z ? 'cerrada' : pro.z > k ? 'jefe ✓' : `${z.M.filter(i => pro.b[i]).length} de ${z.M.length}`, k == pro.z ? 'gr' : '']), ['Cerrar', cerrar]]); }
function fichaM(i) { const q = M[i], b = pro.b[i]; abrir(q.n, `<p>${q.d}</p><p class="des">★ Terminarla</p><p class="des">★ En menos de ${tpoM(META[i])}</p><p class="des">★ Sin chocar ni ser buscado por la policía</p>${b ? `<p><b>Tu mejor resultado: ${estR(b.e)}${b.s ? ' en ' + tpoM(b.s) : ''}</b></p>` : '<p>Todavía no la hiciste.</p>'}`, [['Jugarla', () => on ? toast('Terminá primero lo que estás haciendo.') : encargo(1, q), '', 'gr'], ['Volver', () => fichaZ(zonaM(i))]]); }
/* --- 3. Dificultad: va de 0 (nivel 1) a 1 (nivel 10), un poquito por nivel --- */
const dif25 = () => clamp((nivA() - 1) / 9, 0, 1), topeA = () => Math.round(calidad == 'baja' ? 11 + 5 * dif25() : 12 + 8 * dif25()), pedV = () => nivA() >= 7 ? 3 : nivA() >= 4 ? 2 : 1;
/* Varios pedidos a la vez en la cobranza y el reparto: se entregan en el orden que quieras */
let ped = []; const MULT = [0, 5], multi = q => MULT.includes(M.indexOf(q)), llenaP = q => { ped = Array.from({ length: Math.min(pedV(), q.q - n) }, () => spot()); return ped[0]; };
const start26 = start; start = function (...a) { ped = []; start26(...a); if (multi(mis) && pedV() > 1) { const o = llenaP(mis); T = { x: o.x, y: o.y }; time = tpoP(mis); toast(`Nivel ${nivA()}: ${ped.length} pedidos a la vez. Elegí el orden.`); } };
const sigPed = q => { if (!multi(q) || !ped.length) return null; const k = ped.findIndex(o => Math.hypot(o.x - T.x, o.y - T.y) < .1); ped.splice(Math.max(0, k), 1); return ped.length ? ped[0] : Object.assign(llenaP(q), { otra: 1 }); };
const tpoP = q => { const l = limite(q); if (!multi(q) || !ped.length || !l) return l; return ped.length < pedV() && n && !ped[0].otra ? time : Math.round(l * (1 + .6 * (ped.length - 1))); };
function pasoPed() { if (!on) { ped = []; return; } if (ped.length > 1) { const o = ped.reduce((a, b) => dist(a, p) <= dist(b, p) ? a : b); T = { x: o.x, y: o.y }; } }
function dibujaPed(dd) { if (!on) return; const s = performance.now() * .001; for (const o of ped) if (Math.hypot(o.x - T.x, o.y - T.y) > .1 && dd(o) < 60) { at(o.x, 0, o.y, s, 1); P('luz', 0, 3, 0, .22, 6, .22, cur().c); P('box', 0, .5 + Math.sin(s * 3) * .06, 0, .34, .16, .34, cur().c); } }
const txtDif = () => `Ahora: hasta ${topeA()} autos, ${Math.round(dif25() * 35)} % menos de tiempo, ${pedV()} ${pedV() > 1 ? 'pedidos' : 'pedido'} a la vez.`;
/* --- 4. Zonas y jefes: completar las misiones de una zona trae a su jefe; ganarle abre la siguiente --- */
M.push({ n: 'Fruta fresca', d: 'La granja tuvo una cosecha bárbara. Repartí los cajones antes de que se pongan feos.', q: 4, t: 44, c: '#7ad85a' }, { n: 'Turno en la central', d: 'La ciudad quiere luz. Andá a la central de fusión y estabilizá el plasma.', q: 1, t: 0, c: '#ff8fe0', esp: 'fusion' }, { n: 'El Don científico', d: 'Quiero entender el mundo, no solo las pizzas. Hacé un experimento en Ciencia y Tecnología.', q: 1, t: 0, c: '#5af0c8', esp: 'exp' });
META.push(85, 120, 120); MULT.push(11); Object.assign(LUG, { fusion: [FUS.x + 2.2, FUS.y + 6], exp: front(NEW.find(s => s[2] == 73)) });
const Z25 = [{ n: 'El Centro', M: [0, 1, 2], j: { n: 'Rayo Ramírez', t: 'bici', d: 'una carrera en bicicleta', x: 74.7, y: 90.3, v: 3.1, f: '¿Vos sos Tito? Nadie me ganó nunca en bici.', g: '¡Qué piernas! El barrio tiene nuevo campeón.', L: { shirt: '#ffd23f', sleeve: '#ffd23f', pants: '#1b1b22', hair: '#15110f', skin: SKIN[2], raya: '#1b1b22', vincha: 1 } } },
  { n: 'Barrio del Estadio', M: [3, 4, 5, 6], j: { n: 'Golazo Gómez', t: 'picado', d: 'un picado en El Ladrillo', x: 43, y: 110.9, f: 'Un picadito corto. Si me ganás, te doy la cinta.', g: 'Jugás en serio. La cinta de capitán es tuya.', L: { shirt: '#2e8b57', sleeve: SKIN[1], pants: '#ffffff', hair: '#4a2a18', skin: SKIN[1], raya: '#ffffff', corto: 1 } } },
  { n: 'Barrio del Aeropuerto', M: [7, 8, 9, 10], j: { n: 'Nafta Nora', t: 'auto', d: 'una carrera en auto', x: 56.7, y: 96.3, v: 4.2, f: 'Mi motor ronronea. ¿El tuyo arranca?', g: 'Me dejaste comiendo polvo. ¡Bien manejado!', L: { shirt: '#d62828', sleeve: '#d62828', pants: '#1b1b22', hair: '#b5451b', skin: SKIN[0], fem: 1, long: 1, lentes: 1 } } },
  { n: 'Zona Nueva', M: [11, 12, 13], j: { n: 'Capitana Hélice', t: 'vuelo', d: 'una carrera volando por los aros', x: 104.7, y: 186.3, v: 5.4, f: 'El cielo es mío. ¿Te animás a seguirme?', g: 'Volás mejor que yo. El cielo también es tuyo.', L: { shirt: '#3f2f8f', sleeve: '#3f2f8f', pants: '#1b1b22', hair: '#e8e2d0', skin: SKIN[3], fem: 1, capa: 1 } } }];
const zonaM = i => Z25.findIndex(z => z.M.includes(i)), cerM = i => zonaM(i) > pro.z && !(pro.libre && i < 11), zonaOk = k => Z25[k].M.every(i => pro.b[i]), jefeY = () => pro.z < 4 && zonaOk(pro.z) ? Z25[pro.z].j : null;
/* Qué encargo ofrece el Don: el que sigue, si su zona está abierta; si no, uno abierto sin hacer */
function sigM() { const k = m % M.length, A = [...M.keys()].filter(i => !cerM(i)), f = A.filter(i => !pro.b[i]); return A.includes(k) && (!pro.b[k] || !f.length) ? M[k] : f.length ? M[f[0]] : jefeY() && !pro.libre ? null : M[A[m % A.length]]; }
const candado = i => { beep(200, .2); const z = Z25[zonaM(i)]; toast(`«${M[i].n}» es de ${z.n}. Primero ganale a ${Z25[zonaM(i) - 1].j.n}.`); };
function verJefe(de) { const j = jefeY(); if (!j) return; abrir(j.n, `<p>${de ? `Don Muzzarella: «Terminaste todo en ${Z25[pro.z].n}. ${j.n} te quiere conocer.»` : `«${j.f}»`}</p><p>El desafío es <b>${j.d}</b>. Si ganás, ${pro.z < 3 ? `se abre <b>${Z25[pro.z + 1].n}</b>` : 'sos leyenda de Ciudad Cubo'}.</p>`, [[de ? 'Ir a buscar el desafío' : '¡Acepto!', () => de ? irJ() : empiezaJ(pro.z), '', 'gr'], ...(de ? [['Repetir misiones por estrellas', () => menuMis()]] : []), ['Ahora no', cerrar]]); }
function irJ() { const j = jefeY(); cerrar(); if (lejos(p.x, p.y) || sala(p.x, p.y)) return toast('Salí a la calle de Ciudad Cubo y buscá la corona en el mapa.'); gpsIr({ n: j.n, x: j.x, y: j.y }); }
/* Carreras: el rival va de punto en punto por la calle. Cada derrota lo cansa un poquito */
let jef = null; const vJ = k => Z25[k].j.v * (1 - Math.min(.24, (pro.c['j' + k] | 0) * .05)), okR = (a, b, x, y) => { const d = Math.hypot(x - a, y - b), c = Math.ceil(d); for (let i = 0; i <= c; i++) if (noCars(a + (x - a) * i / c, b + (y - b) * i / c)) return false; return true; };
function pistaJ(k) {
  const j = Z25[k].j; if (j.t == 'vuelo') { const L = [[122, 160.5, 6], [138, 152, 9], [146, 168, 7], [140, 184, 10], [126, 196, 6], [108, 202, 8], [94, 190, 11], [88, 172, 7], [98, 158, 9], [114, 152, 6]]; return { s: [109.5, 160.5], P: L }; }
  const n = k ? 7 : 5; for (let t = 0; t < 900; t++) { let x = clamp(snapRoad(j.x), 67.5, 133.5), y = clamp(snapRoad(j.y), 91.5, 139.5), h = 0; const s = [x, y], P = []; for (let c = 0; c < 60 && P.length < n; c++) { const d = pick([-18, -12, 12, 18]), X = h ? x : x + d, Y = h ? y + d : y; if (X < 62 || X > 142 || Y < 88 || Y > 158 || P.some(q => Math.hypot(q[0] - X, q[1] - Y) < 9) || !okR(x, y, X, Y)) continue; P.push([X, Y, 0]); x = X; y = Y; h = 1 - h; } if (P.length == n) return { s, P }; } return null;
}
function empiezaJ(k) {
  const j = Z25[k].j; if (on || viaje || partido || voley || inv || din || cri || cop || him) return toast('Terminá primero lo que estás haciendo.'); cerrar(); gps = null; if (j.t == 'picado') { empezarPartido(EST[0]); partido.jefe = 1; const c = partido.jug[4]; c.L = { ...j.L, f: 0 }; c.n = j.n; return; }
  const q = pistaJ(k); if (!q) return toast('La calle está cortada. Probá de nuevo.'); const a = Math.atan2(q.P[0][1] - q.s[1], q.P[0][0] - q.s[0]), lx = -Math.sin(a) * .5, ly = Math.cos(a) * .5; drive = bike = vuela = false; alt = 0; teleport(q.s[0] + lx, q.s[1] + ly, a); if (j.t == 'auto') { drive = true; Object.assign(my, { x: p.x, y: p.y, a, v: 0 }); } else if (j.t == 'bici') bike = 'bici'; else { vuela = true; alt = 3; vz = 0; }
  velo = 0; jef = { k, P: q.P, i: 0, ri: 0, t: -75, s: [p.x, p.y, a], r: { x: q.s[0] - lx, y: q.s[1] - ly, vx: q.s[0] - lx, vy: q.s[1] - ly, va: a, z: j.t == 'vuelo' ? 3 : 0, ph: 0, sp2: 0, L: j.L, n: j.n } }; botones();
}
function pasoJ() {
  const J = jef, j = J && Z25[J.k].j; if (!J) return; const fly = j.t == 'vuelo'; if (++J.t < 0) { if (J.t % 25 == -24 || J.t == -74) { beep(440, .15, 'square'); } p.x = J.s[0]; p.y = J.s[1]; my.v = velo = 0; if (!drive) p.a = J.s[2]; if (fly) alt = 3; return; } if (!J.t) { beep(880, .4, 'square'); toast('¡Ya!'); }
  if (!fly && vuela) { vuela = false; botones(); toast('En esta carrera no vale volar.'); } if (fly && (drive || bike)) { drive = bike = false; botones(); } if (j.t == 'bici' && (drive || bike && bike != 'bici')) { drive = false; bike = 'bici'; botones(); toast('Acá se corre en bici.'); } if (j.t == 'auto' && bike) { bike = false; botones(); }
  const q = J.P[J.i], R = j.t == 'bici' ? 1.5 : j.t == 'auto' ? 2.1 : 2.3; if (Math.hypot(q[0] - p.x, q[1] - p.y) < R && (!fly || Math.abs(q[2] - alt) < 2.6)) { J.i++; beep(780, .1); beep(1040, .16, 'sine', .08); if (J.i == J.P.length) return finJ(1); }
  const o = J.r, w = J.P[J.ri], dx = w[0] - o.x, dy = w[1] - o.y, dz = w[2] - o.z, d = Math.hypot(dx, dy, dz), v = Math.min(vJ(J.k) / 25, d); if (d > .01) { o.x += dx / d * v; o.y += dy / d * v; o.z += dz / d * v; o.va = Math.atan2(dy, dx); } if (d < .25) { J.ri++; if (J.ri == J.P.length) return finJ(0); } if (Math.hypot(p.x - q[0], p.y - q[1]) > 70) { jef = null; toast('Te fuiste de la carrera.', 'mal'); }
}
function finJ(g) {
  const k = jef ? jef.k : 1, j = Z25[k].j; jef = null; drive = bike = false; if (vuela) vuela = false; botones(); if (!g) { pro.c['j' + k] = (pro.c['j' + k] | 0) + 1; beep(160, .5, 'sawtooth'); save(); return abrir('Por poco', `<p>${j.n}: «Estuviste cerca. ¿Revancha?»</p>`, [['Revancha', () => empiezaJ(k), '', 'gr'], ['Después', cerrar]]); }
  const nue = k == pro.z, r = nue ? 150 * (k + 1) : 30; if (nue) pro.z++; gain(r); xp24(nue ? 150 : 30); fanfare(); save(); if (nue) festejo(k < 3 ? '¡Zona abierta!' : '¡Leyenda!', [k < 3 ? Z25[k + 1].n : 'Le ganaste a los cuatro jefes', `+$${r}`]); abrir(`¡Le ganaste a ${j.n}!`, `<p>«${j.g}»</p><div class="datos"><span>+$${r}</span><span>+${nue ? 150 : 30} XP</span></div>${nue && k < 3 ? `<p>Se abrió <b>${Z25[k + 1].n}</b> con ${Z25[k + 1].M.length} misiones.</p>` : ''}`, [nue && k < 3 ? ['Ver las misiones nuevas', () => fichaZ(k + 1), '', 'gr'] : ['¡Vamos!', cerrar, '', 'gr'], ['Seguir paseando', cerrar]]);
}
const finPartido25 = finPartido; finPartido = function () { if (!partido?.jefe) return finPartido25(); const g = partido.yo > partido.riv; partido = null; finJ(g ? 1 : 0); };
const guia8 = guia; guia = function () { if (!jef) return guia8(); const q = jef.P[jef.i], j = Z25[jef.k].j; return [jef.t < 0 ? `Largan en ${Math.ceil(-jef.t / 25)}` : `Aro ${jef.i + 1} de ${jef.P.length}${jef.ri > jef.i ? '. Vas segundo' : ''}`, q[0], q[1], `Contra ${j.n}`]; };
function dibujaJ(dt, who, dd) {
  const s = performance.now() * .001, j = jefeY(); if (j && !jef && !partido && !lejos(p.x, p.y) && !sala(p.x, p.y) && dd(j) < 60) { who(Object.assign(j, { vx: j.x, vy: j.y, va: j.va ?? 1.57, ph: 0, sp2: 0 }), { ...j.L, pose: dist(j, p) < 5 ? 'saludo' : '' }); at(j.x, 1.55 + Math.sin(s * 3) * .05, j.y, s, 1); P('cyl', 0, 0, 0, .3, .1, .3, '#ffc21a'); for (let k = 0; k < 5; k++) P('box', Math.cos(k * 1.257) * .13, .09, Math.sin(k * 1.257) * .13, .06, .12, .06, '#ffe98a'); P('luz', 0, 3, 0, .05, 5, .05, '#ffe98a'); }
  if (!jef) return; const J = jef, t = Z25[J.k].j.t, o = J.r; for (let k = J.i; k < Math.min(J.P.length, J.i + 2); k++) { const q = J.P[k], c = k == J.i ? '#39d98a' : '#ffd23f', a = k ? Math.atan2(q[1] - J.P[k - 1][1], q[0] - J.P[k - 1][0]) : J.s[2], R = t == 'vuelo' ? 1.9 : 1.25; at(q[0], t == 'vuelo' ? q[2] + .4 : 1.1, q[1], a, 1); for (let n = 0; n < 14; n++) { const b = n * .449; P('luz', 0, Math.sin(b) * R, Math.cos(b) * R, .16, .16, .3, c, 0, 0, -b); } if (k == J.i) P('luz', 0, t == 'vuelo' ? -4 : 4, 0, .12, 6, .12, c); }
  vis(o, dt); const d = dd(o); if (d > 60) return; if (t == 'auto') return car3(Object.assign(o, { c: '#1b1b22' }), 0, d); if (t == 'bici') DIBV.bici(o, 0); person3(o, { ...o.L, pose: t == 'bici' ? 'bici' : 'vuela' }, t == 'bici' ? ALTV.bici : o.z + .35, d);
}
function fichaZ(k) { const z = Z25[k], a = k <= pro.z; abrir(z.n, `<p>${pro.z > k ? `✓ Le ganaste a ${z.j.n}.` : a ? zonaOk(k) ? `<b>${z.j.n}</b> te espera: ${z.j.d}.` : `Completá las ${z.M.length} misiones y aparece ${z.j.n}.` : `Se abre al ganarle a ${Z25[k - 1].j.n}.`}</p>`, [...(jefeY() == z.j && !on ? [['Buscar a ' + z.j.n, () => irJ(), 'jefe', 'gr']] : []), ...z.M.map(i => [M[i].n, () => cerM(i) ? candado(i) : fichaM(i), cerM(i) ? 'cerrada' : pro.b[i] ? estR(pro.b[i].e) : '☆☆☆']), ...(pro.z > k ? [['Revancha con ' + z.j.n, () => empiezaJ(k), '$30']] : []), ['Volver', () => menuMis()]]); }
const guarda22 = () => ({ pro });
function carga22(s) { const o = v => v && typeof v == 'object' ? v : {}, q = o(s?.pro); pro = { libre: s && !s.pro || q.libre ? 1 : 0, z: 0, b: {}, log: {}, c: {} }; xpV = ''; ult25 = null; M.forEach((_, i) => { const r = o(o(q.b)[i]), e = clamp(r.e | 0, 0, 3); if (e) pro.b[i] = { e, s: clamp(r.s | 0, 0, 9999) }; }); pro.z = clamp(q.z | 0, 0, 4); for (let k = 0; k < 4; k++) pro.c['j' + k] = clamp(o(q.c)['j' + k] | 0, 0, 99); jef = null;
  /* Partida de antes: lo que ya cumplió para el Don cuenta con una estrella */
  if (s && !s.pro) for (let i = 0; i < Math.min(11, s.m | 0); i++) pro.b[i] = { e: 1, s: 0 }; }
$('niv').onclick = () => avent();
