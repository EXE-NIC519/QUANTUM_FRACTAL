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
let festT = 0;
/* Si hay una ventana abierta, espera a que se cierre para no taparla */
function festejo(t, L = []) {
  if (panelOpen) return void setTimeout(() => festejo(t, L), 400);
  const f = $('fiesta'), papel1 = reduce ? '' : [...Array(26)].map((_, i) => `<i style="left:${i * 37 % 100}%;background:${['#e11d74', '#ffd23f', '#2fb3c8', '#54b56b', '#ff8c1a'][i % 5]};animation-delay:${i % 7 * .09}s"></i>`).join('');
  f.innerHTML = '<h2></h2>' + L.map(() => '<p></p>').join('') + papel1; set(f.querySelector('h2'), t); [...f.querySelectorAll('p')].forEach((e, i) => set(e, L[i])); f.hidden = false; clearTimeout(festT); festT = setTimeout(() => f.hidden = true, 2600 + L.length * 600); [523, 659, 784, 1046, 1318].forEach((h, k) => beep(h, .16, 'triangle', k * .09, .07));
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
  const i = M.indexOf(q); if (i < 0) return ''; const s = Math.round(mi25.t / 25), L = [1, s <= META[i] ? 1 : 0, mi25.mal ? 0 : 1], n = L[0] + L[1] + L[2], a = pro.b[i], xp = 40 + n * 20; pro.b[i] = { e: Math.max(n, a?.e | 0), s: a ? Math.min(s, a.s) : s }; xp24(xp);
  ult25 = { i, s, L, n, rec: a && s < a.s, mal: mi25.mal }; return `+${xp} XP`;
}
/* --- 2. Tres estrellas: terminarla, hacerlo en menos del tiempo indicado, y sin chocar ni ser buscado --- */
const META = [80, 30, 65, 45, 55, 60, 95, 300, 120, 120, 200]; let mi25 = { t: 0, mal: '' }, ult25 = null;
const estR = n => '★'.repeat(n) + '☆'.repeat(3 - n), nEst = () => Object.values(pro.b).reduce((a, o) => a + o.e, 0), choque25 = () => { if (on) mi25.mal ||= 'chocaste'; }, tpoM = s => s < 60 ? s + ' s' : `${s / 60 | 0} min ${s % 60} s`;
const start25 = start; start = function (...a) { start25(...a); mi25 = { t: 0, mal: cop ? 'te buscaba la policía' : '' }; };
function pasoMis() { if (!on || M.indexOf(mis) < 0) return; mi25.t++; if (cop) mi25.mal ||= 'te buscó la policía'; }
const resul25 = () => { const u = ult25; if (!u) return ''; return `<div class="estre" role="img" aria-label="${u.n} de 3 estrellas">${[1, 2, 3].map(k => `<b class="${k <= u.n ? 'si' : ''}">★</b>`).join('')}</div><p class="des">✓ Misión terminada</p><p class="des">${u.L[1] ? '✓' : '○'} ${tpoM(u.s)}, el tiempo indicado es ${tpoM(META[u.i])}${u.rec ? '. ¡Tu mejor tiempo!' : ''}</p><p class="des">${u.L[2] ? '✓ Sin choques ni policía' : `○ Esta vez ${u.mal}`}</p>`; };
function menuMis() {
  abrir('Mis misiones', `<p>Juntaste <b>${nEst()}</b> de ${M.length * 3} estrellas.</p>`, [...M.map((q, i) => [q.n, () => fichaM(i), pro.b[i] ? estR(pro.b[i].e) : '☆☆☆']), ['Cerrar', cerrar]]);
}
function fichaM(i) { const q = M[i], b = pro.b[i]; abrir(q.n, `<p>${q.d}</p><p class="des">★ Terminarla</p><p class="des">★ En menos de ${tpoM(META[i])}</p><p class="des">★ Sin chocar ni ser buscado por la policía</p>${b ? `<p><b>Tu mejor resultado: ${estR(b.e)} en ${tpoM(b.s)}</b></p>` : '<p>Todavía no la hiciste.</p>'}`, [['Jugarla', () => on ? toast('Terminá primero lo que estás haciendo.') : encargo(1, q), '', 'gr'], ['Volver', () => menuMis()]]); }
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
const guarda22 = () => ({ pro });
function carga22(s) { const o = v => v && typeof v == 'object' ? v : {}, q = o(s?.pro); pro = { libre: s && !s.pro || q.libre ? 1 : 0, z: 0, b: {}, log: {}, c: {} }; xpV = ''; ult25 = null; M.forEach((_, i) => { const r = o(o(q.b)[i]), e = clamp(r.e | 0, 0, 3); if (e) pro.b[i] = { e, s: clamp(r.s | 0, 0, 9999) }; }); }
$('niv').onclick = () => avent();
