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
function festejo(t, L = []) {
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
  const n = nivA(); abrir('Tu camino', `<p>Estás en el nivel <b>${n}</b>. Te faltan <b>${Math.ceil(xpDe(n + 1) - ave.xp)}</b> puntos de experiencia (XP) para el ${n + 1}.</p>${Object.entries(DESB).map(([k, L]) => `<p class="des">${n >= k ? '✓' : '○'} <b>Nivel ${k}:</b> ${L.map(q => q[1]).join(', ')}</p>`).join('')}`, [['Nivel y desafíos', () => avent(), '', 'gr'], ['Cerrar', cerrar]]);
}
/* Cada misión terminada pasa por acá, antes de pagar */
function finMis(q) { const i = M.indexOf(q); if (i < 0) return ''; const xp = 60; xp24(xp); return `+${xp} XP`; }
const guarda22 = () => ({ pro });
function carga22(s) { const o = v => v && typeof v == 'object' ? v : {}, q = o(s?.pro); pro = { libre: s && !s.pro || q.libre ? 1 : 0, z: 0, b: {}, log: {}, c: {} }; xpV = ''; }
$('niv').onclick = () => avent();
