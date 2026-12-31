/* ===== GPS Y BRÚJULA: puntos cardinales, recorrido más corto e indicaciones paso a paso =====
   El norte es hacia la playa de Ciudad Cubo (y negativa). Una celda son 3 metros. */
const RUM = ['este', 'sudeste', 'sur', 'sudoeste', 'oeste', 'noroeste', 'norte', 'noreste'];
const rumbo = a => RUM[(Math.round(a / (Math.PI / 4)) % 8 + 8) % 8], hacia = (a, b) => rumbo(Math.atan2(b.y - a.y, b.x - a.x));
const distG = c => { const m = c * 3; return m < 1000 ? `${Math.max(5, Math.round(m / 5) * 5)}\u00a0m` : `${(m / 1000).toFixed(m < 1e4 ? 1 : 0).replace('.', ',')}\u00a0km`; };
let gps = null, gpsVoz = true, norteF = false, pinG = null;
/* En qué tierra está un punto: solo se puede ir por la calle dentro de la misma */
const zonaG = (x, y) => enP(x, y) || puente(x | 0, y | 0) ? 'C' : enLuna(x, y) ? 'L' : isla(x, y)?.k || (sala(x, y) || lejos(x, y) ? 'X' : 'C');
/* --- Recorrido a pie de calle: Dijkstra con costo por doblar, así salen caminos con pocas vueltas --- */
function sendaG(A, B) {
  const D = isla(A.x, A.y), X0 = D ? D.x0 - 5 : 1, Y0 = D ? D.y0 - 5 : 28, W = D ? 58 : 150, H = D ? 58 : 182, ad = (x, y) => x >= X0 && y >= Y0 && x < X0 + W && y < Y0 + H, libre = (x, y) => ad(x, y) && !cell(x, y) && !sea(x, y);
  const cerca = o => { let m = null, md1 = 1e9; for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) { const x = (o.x | 0) + a, y = (o.y | 0) + b, d = Math.hypot(x + .5 - o.x, y + .5 - o.y); if (d < md1 && libre(x, y)) { md1 = d; m = [x, y]; } } return m; }, a0 = cerca(A), b0 = cerca(B); if (!a0 || !b0) return null;
  const C = new Int32Array(W * H * 4).fill(1e9), V = new Int32Array(W * H * 4).fill(-1), DX = [1, 0, -1, 0], DY = [0, 1, 0, -1], cos = (x, y) => D || x >= 54 && y >= 54 ? x % 6 == 1 || y % 6 == 1 ? 10 : x % 6 < 3 || y % 6 < 3 ? 15 : 20 : suelo(x, y) ? 11 : 14;
  const cub = []; let nc = 0; const mete = (c, s) => { (cub[c] ||= []).push(s); if (c > nc) nc = c; }, fin = (b0[1] - Y0) * W + b0[0] - X0, ini = (a0[1] - Y0) * W + a0[0] - X0; for (let d = 0; d < 4; d++) { C[ini * 4 + d] = 0; mete(0, ini * 4 + d); }
  let ult = -1; for (let k = 0; k <= nc && ult < 0; k++) { const L = cub[k]; if (!L) continue; for (let i = 0; i < L.length; i++) { const s = L[i], c = C[s]; if (c < k) continue; const n = s >> 2, d = s & 3; if (n == fin) { ult = s; break; } const x = n % W + X0, y = (n / W | 0) + Y0; for (let e = 0; e < 4; e++) { if (e == (d + 2) % 4 && c) continue; const u = x + DX[e], v = y + DY[e]; if (!libre(u, v)) continue; const q = c + cos(u, v) + (e == d ? 0 : 40), t = ((v - Y0) * W + u - X0) * 4 + e; if (q < C[t]) { C[t] = q; V[t] = s; mete(q, t); } } } cub[k] = null; }
  if (ult < 0) return null; const R = []; for (let s = ult; s >= 0; s = V[s]) { const n = s >> 2; R.push([n % W + X0 + .5, (n / W | 0) + Y0 + .5]); } return R.reverse();
}
/* Deja solo las esquinas */
const limpiaG = P1 => { const R = sinRep(P1); return R.filter((q, i) => { if (!i || i == R.length - 1) return true; const a = R[i - 1], b = R[i + 1]; return Math.abs(angDiff(Math.atan2(q[1] - a[1], q[0] - a[0]), Math.atan2(b[1] - q[1], b[0] - q[0]))) > .02; }); };
const CR0 = { x: 91.5, y: 151.5 };
function rutaG(A, B) {
  const viejo = o => !enP(o.x, o.y) && o.x < 151 && o.y < 210, a = viejo(A), b = viejo(B); let P1 = null;
  if (isla(A.x, A.y) || a && b) P1 = sendaG(A, B); else if (a) { const s = sendaG(A, CR0); if (s) P1 = [...s, ...camino8(CR0, B)]; } else if (b) { const s = sendaG(CR0, B); if (s) P1 = [...camino8(A, CR0), ...s]; }
  P1 ||= isla(A.x, A.y) ? [[snapRoad(A.x), A.y], [snapRoad(A.x), snapRoad(B.y)], [B.x, snapRoad(B.y)]] : camino8(A, B); return limpiaG([[A.x, A.y], ...P1, [B.x, B.y]]);
}
function vozG(t) { if (!gpsVoz || !snd) return; try { speechSynthesis.cancel(); } catch (e) { } talk(t); }
const FUERA = { L: 'la Luna o Marte', X: 'un lugar cerrado' };
function gpsIr(o) {
  const z = zonaG(p.x, p.y), zb = zonaG(o.x, o.y); if (z == 'X') return toast('Salí a la calle y volvé a pedir el recorrido.'); if (z != zb) return toast(`Por la calle no se llega a ${o.n}. Tomá un avión, el crucero o el cohete.`); if (z == 'L') return toast('En la Luna y en Marte todavía no hay calles. Guiate con la brújula.');
  if (dist(o, p) < 2) return toast('Ya estás ahí.'); cerrar(); gps = { n: o.n, x: o.x, y: o.y, c: o.c, z, dicho: '', t: 0, fuera: 0 }; trazaG(); beep(880, .1); beep(1175, .15, 'sine', .1); const g = gps.pts, i = enRuta(g, 1.5); vozG(`Destino: ${o.n}. Arrancá hacia el ${rumbo(i.a)}.`); toast(`Destino: ${o.n}. Arrancá hacia el ${rumbo(i.a)}.`, 'bien');
}
function trazaG() { const G1 = gps; G1.pts = rutaG(p, G1); G1.L = largo8(G1.pts); G1.s = 0; G1.t = tick; G1.dicho = ''; G1.giros = girosG(G1.pts); }
/* Dónde se dobla: se compara el rumbo un poco antes y un poco después de cada esquina */
function girosG(P1) { const R = []; let s = 0; const L = largo8(P1); for (let i = 1; i < P1.length - 1; i++) { s += Math.hypot(P1[i][0] - P1[i - 1][0], P1[i][1] - P1[i - 1][1]); if (s < 1 || L - s < 1.2) continue; const g1 = angDiff(enRuta(P1, s + 1.7).a, enRuta(P1, Math.max(0, s - 1.7)).a), u = R.at(-1); if (Math.abs(g1) < .6 || u && s - u.s < 2 && Math.sign(u.g) == Math.sign(g1)) continue; R.push({ s, g: g1, a: enRuta(P1, s + 1.7).a }); } return R; }
/* A qué altura del recorrido estás: el punto más cercano, sin saltar lejos de donde ibas */
function ubicaG() { const P1 = gps.pts; let s = 0, m = [1e9, 0], c = [1e9, 0]; for (let i = 0; i < P1.length - 1; i++) { const [a, b] = P1[i], u = P1[i + 1][0] - a, v = P1[i + 1][1] - b, l = Math.hypot(u, v); if (l) { const f = clamp(((p.x - a) * u + (p.y - b) * v) / (l * l), 0, 1), d = Math.hypot(a + u * f - p.x, b + v * f - p.y), q = s + l * f; if (d < m[0]) m = [d, q]; if (Math.abs(q - gps.s) < 25 && d < c[0]) c = [d, q]; } s += l; } return c[0] < 5 ? c : m; }
const velG = () => drive ? 6.5 : vuela ? 9 : bike && VEH[bike] ? VEH[bike].v * .85 : 2.2;
function pasoGps() {
  if (!gps || !started) return; const z = zonaG(p.x, p.y); gps.espera = z == 'X' || viaj8 || vuelo || crz || cohete; if (gps.espera) return; if (z != gps.z) { gps = null; return toast('Cambiaste de lugar: el recorrido terminó.'); }
  if (tick % 3) return; const [d, s] = ubicaG(); gps.s = s; const q = Math.hypot(gps.x - p.x, gps.y - p.y);
  if (q < 1.9 || gps.L - s < 1 && d < 2) { const o = gps; gps = null; fanfare(); vozG(`Llegaste a destino: ${o.n}.`); toast(`Llegaste a destino: ${o.n}.`, 'bien'); if (o.c) llega8(o.c); return; }
  if (vuela || sail || enBote()) { gps.libre = 1; return; } if (gps.libre) { gps.libre = 0; trazaG(); return; }
  if (d > 5 && tick - gps.t > 60) { trazaG(); vozG('Recalculando.'); toast('Recalculando el recorrido…'); return; }
  const g1 = gps.giros.find(o => o.s > s + .4), r = g1 && g1.s - s; if (g1 && r < Math.max(6, velG() * 2.2) && gps.dicho != g1.s) { gps.dicho = g1.s; vozG(ordenG(g1)); }
}
const ordenG = g1 => Math.abs(g1.g) > 2.4 ? 'Pegá la vuelta' : g1.g > 0 ? 'Doblá a la derecha' : 'Doblá a la izquierda';
/* Lo que dice el cartel: [ángulo de la flecha, título, detalle] */
function textoG() {
  const G1 = gps, q = Math.hypot(G1.x - p.x, G1.y - p.y); if (G1.espera) return [0, G1.n, 'El recorrido sigue cuando vuelvas a la calle.']; const min = c => { const s = c / velG(); return s < 55 ? `${Math.max(5, Math.round(s / 5) * 5)}\u00a0s` : `${Math.round(s / 60) || 1}\u00a0min`; };
  if (G1.libre) { const a = Math.atan2(G1.y - p.y, G1.x - p.x); return [angDiff(a, camYaw), `Al ${rumbo(a)}`, `${G1.n} · ${distG(q)}`]; }
  const s = G1.s, det = `${G1.n} · ${distG(G1.L - s)} · ${min(G1.L - s)}`, ir = enRuta(G1.pts, s + 1), g1 = G1.giros.find(o => o.s > s + .4), mov = Math.hypot(mv.x, mv.y) > .3 || drive && Math.abs(my.v) > 1, contra = !mov && Math.abs(angDiff(ir.a, camYaw)) > 1.2 || mov && Math.abs(angDiff(ir.a, p.a)) > 2.2; if (contra) return [angDiff(ir.a, camYaw), `Andá al ${rumbo(ir.a)}`, det];
  if (!g1) return [0, `Seguí al ${rumbo(ir.a)}`, det]; const r = g1.s - s; return r > 45 ? [0, `Seguí al ${rumbo(ir.a)} ${distG(r)}`, det] : [Math.abs(g1.g) > 2.4 ? 3.14 : g1.g > 0 ? 1.571 : -1.571, r < 2.5 ? ordenG(g1) : `En ${distG(r)}, ${ordenG(g1).toLowerCase()}`, det];
}
/* --- Menú --- */
function gpsMenu(m) {
  const go = o => () => gpsIr(o), D = isla(p.x, p.y), lug = L => () => abrir('¿A dónde vamos?', '<p>El GPS te marca el recorrido en el piso y en el mapa.</p>', [...L.map(([n, x, y, c]) => [n, go({ n, x, y, c }), distG(Math.hypot(x - p.x, y - p.y)) + ' al ' + hacia(p, { x, y })]), ['Volver', () => gpsMenu()]]);
  const am = RED ? RED.lista().filter(o => o.x > 2 && zonaG(o.x, o.y) == zonaG(p.x, p.y)).map(o => [o.n, o.x, o.y]) : [], obj = (on || viaje || emp || junta || inv || din) && !home(p.x, p.y);
  abrir('CuboGPS', `<p>${m || `Estás mirando al <b>${rumbo(camYaw)}</b>.${gps ? ' Destino: ' + gps.n + '.' : D ? ' ' + D.n + '.' : ''}`}</p>`, [...(gps ? [['Terminar recorrido', () => { gps = null; cerrar(); toast('Recorrido terminado.'); }, '', 'gr']] : []), ...(obj ? [['Mi objetivo', go({ n: 'tu objetivo', x: T.x, y: T.y }), distG(dist(T, p))]] : []),
    ...(D ? [['Lugares de ' + D.n, lug([[D.mon[0].toUpperCase() + D.mon.slice(1), D.cx - 4.2, D.cy], ['Aeropuerto', D.x0 + 7.3, D.y0 + 25.5], ['Playa y puerto', D.x0 + 25.5, D.y0 - 1.5]])]] : [['Lugares de Ciudad Cubo', () => lug([...LUG8(), ...NEW.filter(s => s[2] < 60).map(s => [s[5] || s[4], ...front(s)])].sort((a, b) => a[0].localeCompare(b[0])))()], ['Otras ciudades', () => lug(ciudades().sort((a, b) => dist(a, p) - dist(b, p)).map(n => [n.n, n.x + 6, n.y + 1.2, n]))()], ['Elegir en el mapa', () => enP(p.x, p.y) ? mapa5() : plano()]]),
    ...(am.length ? [['Ir con un amigo', lug(am), am.length + ' cerca']] : []), ...(pinG && zonaG(pinG.x, pinG.y) == zonaG(p.x, p.y) ? [['Volver a mi marca', go(pinG), distG(dist(pinG, p))]] : []), ['Marcar este lugar', () => { if (zonaG(p.x, p.y) == 'X') return toast('Marcá un lugar al aire libre.'); pinG = { n: 'tu marca', x: p.x, y: p.y }; save(); gpsMenu('Lugar marcado. Podés volver cuando quieras.'); }],
    ['Mapa redondo', () => { norteF = !norteF; save(); gpsMenu(); }, norteF ? 'norte arriba' : 'gira con vos'], ['Voz del GPS', () => { gpsVoz = !gpsVoz; save(); gpsMenu(); }, gpsVoz ? 'Sí' : 'No'], ['Cerrar', cerrar]]);
}
/* --- Dibujo: línea en los mapas, brújula y flechas en el piso --- */
const giroM = () => norteF ? -Math.PI / 2 : camYaw;
function lineaG(c, w, tr) { if (!gps || gps.espera) return; c.save(); c.lineJoin = c.lineCap = 'round'; for (const [col, k] of [['#fff', 1.7], ['#2f7bff', 1]]) { c.strokeStyle = col; c.lineWidth = w * k; c.beginPath(); c.moveTo(...tr(p.x, p.y)); if (!gps.libre) { let s = 0; gps.pts.forEach((q, i) => { if (i) s += Math.hypot(q[0] - gps.pts[i - 1][0], q[1] - gps.pts[i - 1][1]); if (s > gps.s + .3) c.lineTo(...tr(q[0], q[1])); }); } c.lineTo(...tr(gps.x, gps.y)); c.stroke(); } c.restore(); }
function brujula(c, S) { c.setTransform(1, 0, 0, 1, S / 2, S / 2); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; const R = S / 2 - 21; ['N', 'E', 'S', 'O'].forEach((t, i) => { const a = -Math.PI / 2 + i * Math.PI / 2 - giroM() - Math.PI / 2, x = Math.cos(a) * R, y = Math.sin(a) * R; c.fillStyle = i ? '#2b1b3d' : '#d01f2e'; c.beginPath(); c.arc(x, y, i ? 14 : 18, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `400 ${i ? 21 : 27}px "Lilita One",Impact,sans-serif`; c.fillText(t, x, y + 1); }); c.textBaseline = 'alphabetic'; }
function rosaG(q, x, y, r) { q.save(); q.translate(x, y); q.fillStyle = 'rgba(255,243,218,.94)'; q.strokeStyle = '#2b1b3d'; q.lineWidth = 6; q.beginPath(); q.arc(0, 0, r, 0, 7); q.fill(); q.stroke(); for (let k = 0; k < 4; k++) { q.save(); q.rotate(k * Math.PI / 2); q.fillStyle = k ? '#2b1b3d' : '#d01f2e'; q.beginPath(); q.moveTo(0, -r * .46); q.lineTo(r * .13, 0); q.lineTo(-r * .13, 0); q.fill(); q.restore(); } q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = `400 ${r * .42}px "Lilita One",Impact,sans-serif`; ['N', 'E', 'S', 'O'].forEach((t, k) => { q.fillStyle = k ? '#2b1b3d' : '#d01f2e'; q.fillText(t, Math.sin(k * Math.PI / 2) * r * .72, -Math.cos(k * Math.PI / 2) * r * .72); }); q.restore(); }
const dibujaNuevo6 = dibujaNuevo; dibujaNuevo = function (dt, who, dd, R) {
  dibujaNuevo6(dt, who, dd, R); if (!gps || gps.espera) return; if (!gps.libre) for (let k = 1; k < 15; k++) { const s = gps.s + k * 1.6 - tick * .05 % 1.6; if (s > gps.L || s < gps.s + .7) continue; const q = enRuta(gps.pts, s), y = Math.max(0, groundY(q.x, q.y)); at(q.x, y, q.y, q.a, 1); for (const l of [-1, 1]) P('luz', 0, .07, l * .17, .52, .04, .17, '#3f8cff', l * .8); }
  if (dd(gps) < 70) { at(gps.x, 0, gps.y, tick * .04, 1); for (let k = 0; k < 6; k++) P('luz', 0, 2.2 + k * .9, 0, .16, .5, .16, '#3f8cff'); P('luz', 0, 1.5 + Math.sin(tick * .1) * .12, 0, .5, .5, .5, '#3f8cff', .785, 0, .785); }
};
const pasoNuevo6 = pasoNuevo; pasoNuevo = function () { pasoNuevo6(); pasoGps(); };
const refresh2 = refresh; refresh = function () { refresh2(); brujula(mini, 232); const b = $('gps'), n = $('rumbo'), r = rumbo(camYaw); set(n, r[0].toUpperCase() + r.slice(1)); n.hidden = !!sala(p.x, p.y); b.hidden = !gps; $('mision').hidden = !!gps && !on && !viaje && !inv && !viaj8 && !crz && !vuelo; if (!gps) return; const [a, t, d] = textoG(); b.children[0].style.rotate = a.toFixed(2) + 'rad'; set(b.children[1].children[0], t); set(b.children[1].children[1], d); };
$('gps').onclick = $('rumbo').onclick = () => gpsMenu();
const guarda11 = () => ({ gpsVoz, norteF, pinG });
function carga11(s) { gps = null; gpsVoz = s?.gpsVoz !== false; norteF = s?.norteF === true; const m = s?.pinG; pinG = m && Number.isFinite(m.x) && Number.isFinite(m.y) ? { n: 'tu marca', x: clamp(m.x, 1, W5 - 2), y: clamp(m.y, 1, W5 - 2) } : null; }
