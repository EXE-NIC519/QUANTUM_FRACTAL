/* ===== INVASIÓN EN EQUIPO =====
   Un celular (el que la empezó) mueve a los extraterrestres y reparte su posición. Los demás le mandan
   el daño ACUMULADO que hicieron a cada uno: así, si se pierde un mensaje, el siguiente lo corrige.
   Los disparos enemigos los resuelve cada celular para su propio jugador. */
const FASES = ['organiza', 'oleada', 'pausa', 'senal', 'final', 'cae', 'fin', 'chau']; let adios = null, vistoI = '';
function equipo() { return inv && RED ? RED.lista().filter(o => o.x > 2 && (inv.g ? o.id == inv.g || o.ih?.i == inv.id : o.ih?.i == inv.id)).map(o => o.ih ? o : Object.assign(o, { ih: { i: '', d: 0, s: 0, h: [] } })) : []; }
function jugadores() { return [p, ...(inv?.g ? [] : equipo().filter(o => !lejos(o.x, o.y)))]; }
function invitados() { return RED && !inv ? RED.lista().filter(o => o.iv && FASES.indexOf(o.iv.f) < 5).map(o => [`Sumarme a ${o.n}`, () => unirse(o.id), 'en equipo', 'gr']) : []; }
/* Lo que mando */
function extraE() {
  const e = tirL[0] ? { tl: tirL } : {}; if (adios) { if (performance.now() - adios.t > 4000) adios = null; else return { ...e, iv: { i: adios.i, f: adios.f, o: 0, al: [], n: [] } }; } if (!inv) return e;
  if (inv.g) return { ...e, ih: { i: inv.id, d: inv.def.length, s: inv.s ? 1 : 0, h: Object.entries(inv.h).slice(-40).map(([k, d]) => [+k, d]) } }; const d = v => Math.round(v * 10);
  return { ...e, iv: { i: inv.id, f: inv.f, o: inv.o, al: inv.al.slice(0, 30).map(o => [o.id, 'vgp'.indexOf(o.k), d(o.x), d(o.y), o.hp, o.lleva ? Math.max(1, d(o.ll)) : 0]), n: inv.nuc ? inv.nuc.map(o => Math.max(0, o.hp)) : [] } };
}
/* Lo que recibo: se revisa campo por campo */
function extraOk(q, e) {
  const ent = v => Number.isInteger(v) && Math.abs(v) < 1e7, t = q.tl; if (Array.isArray(t) && t.length == 4 && t.every(Number.isFinite)) e.tl = [num(t[0], 0, 1e9) | 0, num(t[1], 0, 2) | 0, num(t[2], -1e4, 1e4), num(t[3], -1.5, 1.5)];
  const v = q.iv; if (v && idOk(v.i) && FASES.includes(v.f) && Array.isArray(v.al) && Array.isArray(v.n)) e.iv = { i: v.i, f: v.f, o: num(v.o, 0, 3) | 0, al: v.al.slice(0, 30).filter(a => Array.isArray(a) && a.length == 6 && a.every(Number.isFinite) && ent(a[0]) && a[1] >= 0 && a[1] < 3).map(a => [a[0], a[1] | 0, num(a[2], 540, 1500) / 10, num(a[3], 540, 2100) / 10, num(a[4], 0, 99), num(a[5], 0, 10) / 10]), n: v.n.slice(0, 3).map(h => num(h, 0, 999)) };
  const h = q.ih; if (h && idOk(h.i) && Array.isArray(h.h)) e.ih = { i: h.i, d: num(h.d, 0, 6) | 0, s: h.s ? 1 : 0, h: h.h.slice(0, 40).filter(a => Array.isArray(a) && ent(a[0]) && Number.isFinite(a[1])).map(a => [a[0], num(a[1], 0, 500)]) }; return e;
}
function avisaInv(R, o) {
  if (o.tl) { if (o.tv != null && o.tl[0] > o.tv && Math.hypot(o.x - p.x, o.y - p.y) < 40) { const [, w, a, b] = o.tl, c = Object.values(ARMA)[w][3], z = o.z + .65; tiraL({ x: o.x, y: o.y, z }, { x: o.x + Math.cos(a) * 9, y: o.y + Math.sin(a) * 9, z: z + Math.tan(b) * 9 }, 0, c, 0, 3); } o.tv = o.tl[0]; }
  const v = o.iv; if (!v || v.i == vistoI || inv?.id == v.i || FASES.indexOf(v.f) > 4) return; vistoI = v.i; if (panelOpen || inv) return toast(`${o.n} empezó una invasión. Sumate desde el celular.`, 'mal'); abrir('¡Invasión en equipo!', `<p>Una nave nodriza ataca la ciudad y ${o.n} pide refuerzos.</p>`, [['¡Me sumo!', () => unirse(o.id), '', 'gr'], ['Ahora no', cerrar]]);
}
function unirse(id) { const o = RED?.M.get(id), v = o?.iv; if (!v || FASES.indexOf(v.f) > 5) { cerrar(); return toast('Esa invasión ya terminó.'); } if (!libreInv()) return cerrar(); if (inv) finInv(); preparaInv(); vistoI = v.i; inv = { id: v.i, g: id, f: 'organiza', def: [], tor: [], al: [], o: v.o, t: 0, perd: 0, nz: 16, cin: 60, h: {}, hg: {}, sin: 0 }; botones(); fanfare(); toast(`¡Te sumaste al equipo de ${o.n}! Vos también podés sumar vecinos.`, 'bien'); siguoH(); }
function despide(f) { if (inv && !inv.g) adios = { i: inv.id, f, t: performance.now() }; }
/* Si se corta el que dirige, cada uno sigue la batalla por su cuenta */
function relevo() { const I = inv; I.g = null; I.id = nuevoId(); I.h = {}; I.hg = {}; vistoI = I.id; for (const o of I.al) { o.a = 0; o.w ??= Math.random() * 6; if (o.lleva) o.ll ||= .1; } toast('Se cortó la conexión con quien dirigía. ¡Seguís vos al mando!', 'mal'); }
function siguoH() {
  const I = inv, v = RED?.M.get(I.g)?.iv; if (!v || v.i != I.id) { if (++I.sin > 35 || !RED?.M.has(I.g)) relevo(); return; } I.sin = 0; I.o = v.o;
  if (v.f == 'fin') return victoria(); if (v.f == 'chau') { finInv(); if (panelOpen) cerrar(); return toast('Quien dirigía terminó la invasión.'); }
  if (v.f != I.f) { const a = I.f; I.f = v.f; I.t = 0; if (v.f == 'oleada') toast(`¡Oleada ${v.o} de 3! Mantené apretado el botón rosa para disparar.`, 'mal'); if (v.f == 'pausa' || v.f == 'senal') { ener = 100; gain(20 * v.o); toast('¡Oleada superada en equipo!', 'bien'); } if (v.f == 'final') { batalla(); } if (v.f == 'cae') { if (a != 'final') batalla(); I.al = []; ganaInv(); } }
  const vivos = new Set(); for (const [id, k, x, y, hp, ll] of v.al) { vivos.add(id); let o = I.al.find(o => o.id == id); if (!o) { o = { id, k: 'vgp'[k], cd: 40 + Math.random() * 50, z: [.6, .9, 4][k], w: Math.random() * 6, nac: 25, x, y }; I.al.push(o); } Object.assign(o, { x, y, hp }); if (ll) { o.lleva ||= { c: '#d6478a', h: '#15110f', s: SKIN[0], pt: '#33507a' }; o.ll = ll; } else o.lleva = null; }
  I.al = I.al.filter(o => { if (vivos.has(o.id)) return true; if (I.f != 'cae') revienta(o); if (I.h[o.id]) gain(3); return false; });
  if (I.nuc) I.nuc.forEach((o, i) => { const h = v.n[i] ?? o.hp; if (h <= 0 && o.hp > 0) { revienta(o); toast('¡Núcleo destruido!', 'bien'); } o.hp = h; }); for (const k in I.h) if (k > 0 && !vivos.has(+k)) delete I.h[k];
}
/* Diez veces por segundo, haya o no un menú abierto */
function redInv() {
  if (!inv) return; if (inv.g) siguoH(); else for (const o of equipo()) {
    for (const [id, d] of o.ih.h) { const k = o.id + '/' + id, a = inv.hg[k] || 0; if (d <= a) continue; inv.hg[k] = d; const q = blancos().find(q => q.id == id); if (q) golpeA(q, d - a); }
    if (o.ih.s && inv.f == 'senal') { batalla(); toast(`${o.n} trajo a los aliados de Saturno. ¡A los núcleos rojos!`, 'bien'); }
  }
  if (inv && panelOpen && equipo().length) for (let k = 0; k < 2 && inv; k++) pasoInv();
}
