/* ===== PERSONAJES, AUTOS Y ANIMALES: se arman cada cuadro con pocas piezas instanciadas ===== */
const CAP = 5200, matI = () => new THREE.MeshLambertMaterial();
const INST = {};
for (const [k, geo, mat, n] of [
  ['box', new THREE.RoundedBoxGeometry(1, 1, 1, 1, .1), matI(), CAP], ['caja', new THREE.BoxGeometry(1, 1, 1), null, CAP], ['ball', new THREE.IcosahedronGeometry(.5, 2), matI(), 900],
  ['cyl', new THREE.CylinderGeometry(.5, .5, 1, 14), matI(), 700], ['luz', new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial(), 900]]) {
  const m = new THREE.InstancedMesh(geo, mat || INST.box.m.material, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.setColorAt(0, new THREE.Color()); m.frustumCulled = false; m.count = 0; m.castShadow = k != 'luz'; m.receiveShadow = k != 'luz'; scene.add(m); INST[k] = { m, n: 0, max: n };
}
const base = new THREE.Matrix4(), mA = new THREE.Matrix4(), mB = new THREE.Matrix4(), eu = new THREE.Euler(), qt = new THREE.Quaternion(), vp = new THREE.Vector3(), vs = new THREE.Vector3(), cT = new THREE.Color();
const at = (x, y, z, a, s = 1, rz = 0, rx = 0) => base.compose(vp.set(x, y, z), qt.setFromEuler(eu.set(rx, -a, rz, 'YZX')), vs.set(s, s, s));
/* pieza: posición local, tamaño, color, rotación (z = balanceo adelante/atrás) y desplazamiento desde la bisagra */
function P(k, x, y, z, sx, sy, sz, c, rz = 0, hinge = 0, rx = 0, ry = 0) {
  let I = INST[k]; if (I.n >= I.max) return;
  mA.compose(vp.set(x, y, z), qt.setFromEuler(eu.set(rx, ry, rz)), vs.set(1, 1, 1)); if (hinge) mA.multiply(mB.makeTranslation(0, hinge, 0)); mA.multiply(mB.makeScale(sx, sy, sz)); mA.premultiply(base);
  /* Lo que no entra en la pantalla no se dibuja y lo que se ve chiquito va con cajas simples: de 108 triángulos a 12 */
  if (!mira.ok) { mira.ok = 1; camera.getWorldDirection(mira.d); const t = Math.tan(camera.fov * .00873) * Math.hypot(1, camera.aspect); mira.c = 1 / Math.hypot(1, t); mira.s = t * mira.c; mira.k = calidad == 'baja' ? .07 : .03; }
  const e = mA.elements, q = camera.position, X = e[12] - q.x, Y = e[13] - q.y, Z = e[14] - q.z, d2 = X * X + Y * Y + Z * Z, t2 = Math.max(e[0] * e[0] + e[1] * e[1] + e[2] * e[2], e[4] * e[4] + e[5] * e[5] + e[6] * e[6], e[8] * e[8] + e[9] * e[9] + e[10] * e[10]), f = X * mira.d.x + Y * mira.d.y + Z * mira.d.z;
  if (Math.sqrt(Math.max(0, d2 - f * f)) * mira.c - f * mira.s > Math.sqrt(t2) * .87 + .4 && (!sombras || d2 > 196)) return;
  if (k == 'box' && t2 < d2 * mira.k * mira.k) I = INST.caja;
  I.m.setMatrixAt(I.n, mA); I.m.setColorAt(I.n++, cT.set(c));
}
const mira = { d: new THREE.Vector3(), ok: 0 }, flush = () => { mira.ok = 0; for (const k in INST) { const I = INST[k]; I.m.count = I.n; I.n = 0; I.m.instanceMatrix.needsUpdate = true; I.m.instanceColor.needsUpdate = true; } };

/* Posición suavizada: la lógica corre a 25 Hz y el dibujo a la velocidad de la pantalla */
function vis(o, dt) {
  if (o.vx == null || Math.hypot(o.x - o.vx, o.y - o.vy) > 1.6) { o.vx = o.x; o.vy = o.y; o.va ??= o.a ?? 1.57; o.sp2 = 0; }
  const k = 1 - Math.exp(-dt * 13), dx = (o.x - o.vx) * k, dy = (o.y - o.vy) * k, m = Math.hypot(dx, dy); o.vx += dx; o.vy += dy;
  o.sp2 += ((dt ? m / dt : 0) - o.sp2) * Math.min(1, dt * 8);
  if (m > dt * .12) o.va += angDiff(Math.atan2(dy, dx), o.va) * Math.min(1, dt * 9);
  o.ph = (o.ph || 0) + m * 7.5; return o;
}
const groundY = (x, y) => { if (sea(x, y)) return -.3; if (enP(x, y) && !ciudadEn(x, y)) return 0; if (x < 54 || y < 54) return 0; if (home(x, y) || plaza(x, y)) return .05; const u = x % 6, v = y % 6, r = q => q > .6 && q < 2.4; return r(u) || r(v) ? 0 : .04; };

function person3(o, L, y, d) {
  /* L: {shirt, pants, hair, skin, k, long, style, hairLen, beard, hat, swim, chain, badge, tool, pose} */
  if (L.casco || L.olla || L.mono || L.boina) L = { ...L, style: 'rapado', hairLen: 0, long: L.swim ? L.long : 0 };
  const S = .7 * (L.k || 1), sp = o.sp2 || 0, w = Math.min(1, sp / 1.6), sw = Math.sin(o.ph || 0) * .75 * w, bob = Math.abs(Math.cos(o.ph || 0)) * .025 * w, skin = L.skin || '#d9a07a', pants = L.pants || '#2c3e66', shoe = L.shoe || '#1d1d24', F1 = L.f || 0, sent = L.pose == 'sentado', run = L.pose == 'cinta', vu = L.pose == 'vuela', vv = vu ? Math.min(1, sp / 5) : 0, sit = L.pose == 'bici', ped = L.quieto ? 0 : .45, swims = L.pose == 'nada' || L.pose == 'vuela';
  at(o.vx ?? o.x, y + bob, o.vy ?? o.y, L.a ?? o.va, S, vu ? -.12 - vv * 1.22 : swims ? -1.15 : sit ? -.12 : L.pose == 'abdominal' ? 1.45 - F1 * .75 : 0);
  const legC = L.swim ? skin : pants, lA = sit ? .9 + Math.sin(o.ph * 1.2) * ped : sent || L.pose == 'abdominal' ? (sent ? 1.45 : .9) : run ? Math.sin(performance.now() * .012) * .8 : L.pose == 'baile' ? Math.max(0, Math.sin(F1)) * .7 : vu ? -.12 : swims ? Math.sin(tick * .5) * .4 : sw, lB = sit ? .9 - Math.sin(o.ph * 1.2) * ped : sent || L.pose == 'abdominal' ? lA : run ? -lA : L.pose == 'baile' ? Math.max(0, -Math.sin(F1)) * .7 : vu ? .3 - vv * .35 : swims ? -lA : -sw;
  for (const [z, r] of [[-.08, lA], [.08, lB]]) { P('box', 0, .44, z, .13, .42, .13, legC, r, -.2); P('box', .035, .44, z, .22, .08, .14, L.swim ? skin : shoe, r, -.41); }
  if (L.swim) P('box', 0, .42, 0, .17, .13, .31, L.swim);
  P('box', 0, .61, 0, .18, .36, .32, L.swim && !L.long ? skin : L.swim || L.shirt);
  if (L.long && !L.swim) P('box', 0, .42, 0, .22, .16, .34, L.shirt);
  const br = { pesas: 1.1 + F1 * 1.9, barra: 3, bolsa: .7, abdominal: 1.6, sentado: .8, cinta: 0 }[L.pose], aA = L.pose == 'baile' ? 2 + Math.sin(F1) * .9 : run ? -lA * .9 : L.pose == 'bolsa' ? .8 + F1 * .9 : br !== undefined ? br : L.pose == 'saludo' ? 2.5 + Math.sin(tick * .4) * .3 : sit ? 1.1 : vu ? .3 + vv * 2.75 : swims ? 2 + Math.sin(tick * .25) : -sw * .9, aB = L.pose == 'baile' ? 2 - Math.sin(F1) * .9 : run ? lA * .9 : br !== undefined ? br : sit ? 1.1 : vu ? .25 - vv * .5 : swims ? 2 - Math.sin(tick * .25) : sw * .9;
  for (const [z, r] of [[-.205, aA], [.205, aB]]) { P('box', 0, .76, z, .1, .2, .095, L.swim ? skin : L.shirt, r, -.08); P('box', 0, .76, z, .085, .18, .085, L.sleeve || skin, r, -.25); }
  P('box', 0, .81, 0, .09, .1, .1, skin); if (L.vestido || L.pollera) { const c = L.vestido ? L.shirt : L.falda || '#46527a'; P('box', 0, .46, 0, .24, .12, .36, c); P('box', 0, .36, 0, .29, .12, .41, c); }
  if (L.jet) { P('box', -.17, .64, 0, .16, .4, .3, '#dfe6ec'); P('box', .1, .66, 0, .04, .1, .16, '#2f66d0'); } if (L.mochila) { P('box', -.15, .62, 0, .13, .3, .26, '#e11d74'); P('box', -.22, .57, 0, .04, .14, .18, '#a3134f'); } if (L.franja) { P('box', 0, .56, 0, .19, .04, .33, L.franja); for (const z of [-.08, .08]) P('box', 0, .2, z, .138, .035, .138, L.franja); } if (L.muscu) for (const z of [-.13, .13]) P('box', 0, .775, z, .185, .04, .07, skin);
  P('box', .01, .95, 0, .24, .25, .25, skin); if (L.navi) { P('box', -.01, 1.12, 0, .31, .08, .32, '#fff'); P('box', -.03, 1.22, 0, .24, .16, .24, '#d62828'); P('box', -.09, 1.33, 0, .16, .12, .15, '#d62828', .5); P('ball', -.19, 1.35, 0, .1, .1, .1, '#fff'); }
  ropa24(L, skin); if (L.vent || L.olla || L.mono || L.poncho) trajeH(L); const H = L.hair || '#2b1b14', e = L.hairLen ?? .3;
  if (L.pose == 'pesas') { const Y = .76 - Math.cos(br) * .38, X1 = Math.sin(br) * .38; P('box', X1, Y, 0, .05, .05, 1, '#cfd6dc'); for (const z of [-.48, -.38, .38, .48]) P('cyl', X1, Y, z, .28, .07, .28, '#e11d74', 0, 0, 1.571); }
  if (PELO[L.style]) PELO[L.style](H);
  else if (L.style == 'rulos') for (let k = 0; k < 11; k++) { const a = k * 2.4, q = k / 11; P('ball', -.02 + Math.cos(a) * .11 * (1.2 - q * .5), 1.06 + q * .07 + e * .04, Math.sin(a) * .12, .13, .13, .13, H); P('ball', -.1, .95 + (k % 3) * .05, -.12 + k * .024, .1, .1, .1, H); }
  else if (L.style == 'cresta') P('box', -.01, 1.09 + e * .04, 0, .25, .13 + e * .1, .07, H); else if (L.style == 'rapado') P('box', -.01, 1.055, 0, .245, .05 + e * .08, .255, H);
  else { P('box', -.015, 1.075, 0, .27, .09 + e * .07, .275, H); P('box', -.095, .98, 0, .09, .2, .272, H); }
  if (!PELO[L.style] && (L.long || e > .6 || L.style == 'largo')) P('box', -.13, .86, 0, .08, .34, .26, H);
  if (L.gorro) gorro3(); if (L.gorroChef) { P('cyl', -.01, 1.14, 0, .25, .12, .25, '#fff'); P('ball', -.01, 1.23, 0, .33, .16, .33, '#fff'); } if (L.casco) { P('ball', -.01, 1.02, 0, .36, .34, .36, typeof L.casco == 'string' ? L.casco : '#e11d74'); P('box', .13, 1, 0, .08, .09, .26, '#26324a'); }
  if (L.hat) { P('box', 0, 1.1, 0, .28, .09, .28, L.hat); P('box', .15, 1.07, 0, .14, .025, .26, L.brim || L.hat); if (L.badge) P('box', .142, 1.105, 0, .012, .05, .05, '#ffd23f'); }
  if (d < 11) {
    for (const z of [-.06, .06]) { P('box', .13, .97, z, .015, .05, .05, '#fff'); P('box', .137, .967, z, .015, .036, .028, '#241a18'); P('box', .131, 1.015, z, .02, .016, .07, H); }
    P('box', .14, .93, 0, .035, .05, .04, skin); P('box', .131, .885, 0, .012, .018, .09, '#8a3b34');
    if (L.beard > .25 && BARBA[L.be]) BARBA[L.be](H); else if (L.beard > .25 && L.be == 'bigote') P('box', .137, .912, 0, .02, .03, .13, H); else if (L.beard > .25 && L.be == 'candado') { P('box', .137, .912, 0, .018, .022, .11, H); P('box', .13, .85, 0, .03, .07, .09, H); for (const z of [-.055, .055]) P('box', .134, .885, z, .016, .05, .014, H); } else if (L.beard > .25) { P('box', .075, .865, 0, .125, .075 + L.beard * .05, .2, H); P('box', .133, .908, 0, .014, .016, .11, H); }
    if (L.chain) { P('box', .085, .74, 0, .03, .03, .19, '#ffcc33'); P('ball', .1, .69, 0, .05, .05, .05, '#ffcc33'); }
    if (L.fem) { P('box', .133, .885, 0, .014, .024, .08, '#c8384a'); for (const z of [-.06, .06]) P('box', .137, .998, z, .016, .012, .062, '#1b1414'); } if (L.lentes) { for (const z of [-.06, .06]) P('box', .147, .968, z, .012, .07, .085, '#1b1b22'); P('box', .145, .98, 0, .012, .015, .05, '#1b1b22'); } if (L.cierre) { P('box', .092, .62, 0, .012, .34, .025, '#e9edf2'); P('box', .06, .8, 0, .08, .05, .2, L.shirt); }
    if (L.suit) { P('box', .088, .67, 0, .012, .22, .1, '#fff'); P('box', .094, .65, 0, .012, .2, .035, '#c01f2f'); }
    if (L.badge && !L.chain) P('box', .092, .69, -.08, .012, .06, .05, '#ffd23f');
  }
  if ((L.pose == 'vuela' || L.capa) && !L.vent && !L.poncho && !L.mono) { const f = Math.sin(tick * .5) * .1; P('box', -.13, .8, 0, .03, .3, .32, '#e11d74', -.12 - f, -.15); P('box', -.17, .54, 0, .03, .34, .4, '#c41463', -.25 - f * 2, -.13); }
  if (L.moust) P('box', .137, .91, 0, .02, .03, .13, H);
}
function bike3(o, y) {
  at(o.vx, y, o.vy, L_a(o), 1); const r = -(o.ph || 0) * .55;
  for (const x of [-.3, .32]) { P('cyl', x, .17, 0, .34, .035, .34, '#1c1c22', 0, 0, 1.571); P('cyl', x, .17, 0, .26, .04, .26, '#cfd6dc', 0, 0, 1.571); for (const q of [0, 1.05, 2.1]) P('box', x, .17, 0, .27, .018, .045, '#5c636d', r + q); }
  const c = '#e8403a'; P('box', .02, .32, 0, .44, .035, .035, c, .12); P('box', -.12, .24, 0, .035, .28, .035, c, .25); P('box', .08, .23, 0, .34, .035, .035, c, .75); P('box', .27, .32, 0, .035, .34, .035, c, .2); P('box', -.17, .39, 0, .17, .04, .1, '#2b1b3d'); P('box', .23, .49, 0, .035, .035, .34, '#2b1b3d');
}
const L_a = o => o.va;
function car3(o, y, d) {
  at(o.vx, y, o.vy, o.va, 1); const c = o.c, dk = '#1d2027';
  P('box', 0, .19, 0, 1.2, .19, .56, c); P('box', 0, .12, 0, 1.1, .1, .5, dk); P('box', -.06, .36, 0, .62, .2, .48, c); P('box', -.06, .365, 0, .645, .125, .44, '#8fc3dc'); P('box', -.06, .365, 0, .5, .125, .492, '#7fb3cc'); P('box', -.06, .36, 0, .06, .16, .494, c);
  for (const x of [-.36, .36]) for (const z of [-.26, .26]) { P('cyl', x, .11, z, .22, .08, .22, '#16161a', 0, 0, 1.571); P('cyl', x, .11, z * 1.03, .12, .08, .12, '#c5ccd3', 0, 0, 1.571); }
  for (const z of [-.19, .19]) { P(night > .3 ? 'luz' : 'box', .6, .21, z, .03, .06, .11, '#fff3c4'); P(night > .3 || o.sp < .02 ? 'luz' : 'box', -.6, .21, z, .03, .06, .11, '#e02a22'); }
  if (d < 10) { P('box', .605, .13, 0, .03, .05, .2, '#f2f2f2'); P('box', -.605, .13, 0, .03, .05, .2, '#f2f2f2'); P('box', .62, .12, 0, .02, .03, .54, '#c5ccd3'); }
  if (o.mine) { P('box', -.55, .4, 0, .12, .03, .5, dk); for (const z of [-.2, .2]) P('box', -.53, .33, z, .05, .13, .04, dk); for (const z of [-.1, .1]) P('box', .12, .288, z, .95, .006, .07, '#fff'); }
  if (o.crash) for (let n = 0; n < 5; n++) { const k = ((tick * .03 + n * .2) % 1); P('ball', .4, .4 + k * .9, (n - 2) * .08, .15 + k * .3, .15 + k * .3, .15 + k * .3, '#777'); }
}
function pet3(o, y) {
  const b = o.pet == 'pájaro', k = o.pet == 'perro' ? 1 : .68, c = o.c, s = Math.sin((o.ph || 0) * 2) * .5;
  at(o.vx, y + (b ? .75 + Math.sin(tick * .1 + o.k * 9) * .1 : 0), o.vy, o.va, k);
  if (b) { P('ball', 0, 0, 0, .18, .12, .11, c); P('ball', .09, .05, 0, .09, .09, .09, c); P('box', .15, .045, 0, .05, .02, .02, '#f2b134'); const f = Math.sin(tick * .9) * .7; P('box', 0, .04, -.05, .09, .015, .2, c, 0, 0, f); P('box', 0, .04, .05, .09, .015, .2, c, 0, 0, -f); return; }
  P('box', 0, .2, 0, .34, .14, .14, c); P('box', .2, .3, 0, .15, .14, .14, c); P('box', .28, .27, 0, .08, .07, .08, o.pet == 'perro' ? '#efe3d0' : c); P('box', .32, .285, 0, .02, .025, .03, '#111');
  for (const z of [-.05, .05]) { P('box', .13, .16, z, .05, .16, .05, c, s, -.07); P('box', -.13, .16, z, .05, .16, .05, c, -s, -.07); P('box', .272, .33, z * .8, .015, .025, .025, '#111'); P('box', o.pet == 'conejo' ? .17 : .18, o.pet == 'conejo' ? .43 : .38, z, .035, o.pet == 'conejo' ? .18 : .07, .04, c); }
  if (o.pet == 'conejo') P('ball', -.18, .22, 0, .08, .08, .08, '#fff'); else P('box', -.2, .3, 0, .04, .2, .04, c, .6 + Math.sin(tick * .6) * .2);
}
function sea3(o) {
  const bob = Math.sin(tick * .1 + o.x) * .05, a = o.v < 0 ? Math.PI : 0;
  if (o.ani == 'shark') { at(o.vx, -.1 + bob, o.vy, a, 1); P('box', 0, -.12, 0, 1.1, .24, .28, '#64788a'); P('box', 0, .1, 0, .22, .3, .04, '#54677a', .5); P('box', -.58, -.02, 0, .12, .34, .04, '#54677a', .4); }
  else if (o.ani == 'caiman') { at(o.vx, .02, o.vy, a, 1); P('box', 0, .1, 0, .8, .15, .28, '#4a7a34'); P('box', .52, .1, 0, .36, .1, .19, '#5a8c3f'); P('box', -.6, .07, 0, .5, .08, .1, '#4a7a34', 0, 0, 0, Math.sin(tick * .1) * .2); for (let k = -3; k < 4; k++) P('box', k * .11, .19, 0, .06, .06, .1, '#2f5522', .7); for (const x of [-.25, .25]) for (const z of [-.18, .18]) P('box', x, .04, z, .1, .08, .12, '#3c6629'); for (const z of [-.06, .06]) P('ball', .42, .19, z, .06, .06, .06, '#ffd23f'); }
  else { at(o.vx, .02 + bob, o.vy, a, 1); P('box', 0, 0, 0, 1, .05, .26, '#ff8c1a'); P('box', 0, .028, 0, .9, .01, .05, '#fff'); o.sp2 = 0; person3({ vx: o.vx, vy: o.vy, va: a + 1.3 }, { swim: '#18324f', pose: '', skin: '#c68a5e', hair: '#d9b25f' }, .04 + bob, 8); }
}
function ship3() {
  at(ship.vx, 0, ship.vy, ship.rum != null && (crz || !sail) ? ship.rum : sail < 0 ? Math.PI : 0, 1); const B = (x, l, w, lo, hi, c) => P('box', x, (lo + hi) / 2, 0, l * 2, hi - lo, w * 2, c);
  B(5, .8, .7, -.1, .75, '#1b2f57'); B(0, 4.6, 1.3, -.2, .15, '#b01f1f'); B(0, 4.6, 1.3, .1, .7, '#1b2f57'); B(0, 4.5, 1.25, .68, .73, '#c9a36b');
  for (let k = -8; k < 9; k++) P('luz', k * .5, .45, 0, .16, .12, 2.63, '#ffe9a0');
  [[0, 3.7, 1.1, .7], [-.2, 3.3, 1, 1.05], [-.4, 2.8, .9, 1.4], [-.2, 2, .8, 1.75]].forEach(([d, l, w, z]) => { B(d, l, w, z, z + .34, '#fff'); P('box', d, z + .19, 0, l * 2 - .3, .12, w * 2 + .02, '#6fa6c4'); });
  for (let k = -2; k < 3; k++) for (const z of [-1.18, 1.18]) P('box', k * 1.3, .86, z, .7, .17, .18, '#ff7a1a');
  for (const d of [-1.4, -.2]) { P('cyl', d, 2.35, 0, .55, .6, .55, '#d62828'); P('cyl', d, 2.65, 0, .58, .12, .58, '#15151a'); for (let n = 0; n < 4; n++) { const k = (tick * .012 + n * .25) % 1; P('ball', d - k * 1.6, 2.8 + k * .8, 0, .2 + k * .5, .2 + k * .5, .2 + k * .5, '#d9dde2'); } }
  P('cyl', 1.5, 2.5, 0, .06, 1, .06, '#ddd');
}
function train3(o, i) {
  at(o.vx, 0, o.vy, Math.PI / 2, 1); P('box', 0, .2, 0, 2.6, .16, .8, '#2a2d33'); P('box', 0, .62, 0, 2.6, .8, .92, '#2e8b57'); P('box', 0, .42, 0, 2.62, .1, .94, '#ffd23f'); P('box', 0, 1.04, 0, 2.5, .08, .84, '#cfd6da');
  for (let k = -3; k < 4; k++) P(night > .3 ? 'luz' : 'box', k * .34, .76, 0, .24, .26, .94, night > .3 ? '#ffdf9a' : '#a9d4ee'); for (const x of [-1.31, 1.31]) P('luz', x, .35, 0, .02, .1, .5, '#fff3c4');
  for (const x of [-.9, -.5, .5, .9]) for (const z of [-.32, .32]) P('cyl', x, .13, z, .24, .08, .24, '#16161a', 0, 0, 1.571);
}

/* --- Dibujo de todo lo que se mueve --- */
const beamM = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 9, 20, 1, true).translate(0, 4.5, 0), new THREE.MeshBasicMaterial({ transparent: true, opacity: .3, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, alphaMap: (() => { const c = mk(4, 64), q = c.getContext('2d'), k = q.createLinearGradient(0, 0, 0, 64); k.addColorStop(0, '#000'); k.addColorStop(1, '#fff'); q.fillStyle = k; q.fillRect(0, 0, 4, 64); return new THREE.CanvasTexture(c); })() })); scene.add(beamM);
const titoLook = () => { const L = aspecto(); return { ...L, navi: navi && gorroN && !L.casco && !L.olla && !L.boina && !L.mono && bike != 'moto' && bike != 'cuatri' && !uniT, falda: pj.pantalon, hair: tinte == 'arco' ? `hsl(${tick * 3 % 360},85%,55%)` : tinte, gorro: junta?.fiesta && Math.hypot(junta.x - P0.vx, junta.y - P0.vy) < 5, casco: L.casco || bike == 'moto' || bike == 'cuatri', quieto: bike != 'bici' }; };
function drawActors(dt, first) {
  const px = P0.vx, py = P0.vy, dd = o => Math.hypot(o.x - camera.position.x, o.y - camera.position.z), R = 30;
  const who = (o, L) => { const d = dd(o); if (d > R) return; vis(o, dt); if (o.sp2 < .15 && Math.hypot(o.x - p.x, o.y - p.y) < 2.2) o.va += angDiff(Math.atan2(p.y - o.y, p.x - o.x), o.va) * Math.min(1, dt * 5); person3(o, L, groundY(o.vx, o.vy), d); };
  who(beto, { shirt: '#1b1b22', sleeve: '#1b1b22', pants: '#1b1b22', hair: '#111', suit: 1, moust: 1, hat: '#1b1b22', k: 1.08, pose: Math.hypot(beto.x - p.x, beto.y - p.y) < 6 && !on ? 'saludo' : '' });
  for (const o of people) who(o, { shirt: o.c, hair: o.h, skin: o.s, pants: o.pt, k: o.k, long: o.f, swim: o.swim, navi: navi && !o.swim && o.f && o.k == 1, ...(o.ray > 0 ? { ...CHAM, navi: 0 } : 0) });
  who(pepe, { swim: '#111827', skin: '#c68a5e', hair: '#888', beard: .6, k: 1.05, hat: '#ffd23f' });
  who(MAYOR, { shirt: '#d97757', sleeve: '#d97757', hair: '#444', suit: 1, k: 1.1 }); who(HERO, { shirt: '#0f8b8d', sleeve: '#0f8b8d', pants: '#ff8c1a', hair: '#ff8c1a', hat: '#ffd23f', k: 1.05 });
  for (const o of lg) who(o, { swim: o.swim, hair: '#d9b25f', skin: '#c68a5e' }); for (const o of FUT) who(o, { shirt: o.c, hair: o.h, pants: '#fff' });
  for (const o of DET) { who(o, { shirt: '#7a8a4a', hair: '#6b3b1f', hat: '#c9b06a' }); if (dd(o) < R) { at(o.vx, 0, o.vy, o.va, 1); P('box', .3, .22, .14, .03, .5, .03, '#444', .5); P('cyl', .43, .03, .14, .26, .03, .26, '#ffd23f'); } }
  for (const o of gang) if (!o.preso) who(o, { shirt: o.col || '#5b2a86', sleeve: o.col || '#5b2a86', hair: '#c22', style: 'cresta', hairLen: .8, k: 1.05, pants: '#15151a' });
  if (cop) { who(cop, { shirt: '#1f4fbf', pants: '#142a66', hair: '#111', hat: '#0d1b4c', badge: 1, k: 1.05 }); at(cop.vx ?? cop.x, .95, cop.vy ?? cop.y, 0, 1); P('luz', 0, 0, 0, .1, .05, .1, tick % 10 < 5 ? '#ff2a2a' : '#3a7bff'); }
  for (const o of cars) { const d = dd(o); if (d < 40) { vis(o, dt); auto8(o, d); } }
  for (const o of pets) if (dd(o) < 20) { vis(o, dt); pet3(o, groundY(o.vx, o.vy)); }
  for (const o of AN) if (dd(o) < 40) { vis(o, dt); sea3(o); }
  if (dd(TR[1]) < 70) TR.forEach((o, i) => { vis(o, dt); train3(o, i); }); if (dd(ship) < 75 || sail && !viaj8) { vis(ship, dt); ship3(); }
  if (dd(ball) < R) { vis(ball, dt); at(ball.vx, .09 + Math.abs(Math.sin(tick * .14)) * .2, ball.vy, tick * .1, 1); P('ball', 0, 0, 0, .17, .17, .17, '#fff'); P('box', 0, 0, 0, .12, .12, .12, '#222'); }
  for (const o of proofs) if (dd(o) < 45) { at(o.x, .5 + Math.sin(tick * .1) * .08, o.y, tick * .05, 1); P('luz', 0, 0, 0, .04, .24, .34, '#ffd23f'); P('box', 0, .13, -.09, .04, .06, .14, '#ffd23f'); }
  if (dd({ x: 66.5, y: 78.5 }) < 26) { at(66.5, .98, 78.5, 0, 1); for (let n = 0; n < 22; n++) { const k = (tick * .035 + n / 22) % 1, a = n * 2.4; P('ball', Math.cos(a) * k * .42, .32 * Math.sin(k * 3.3) - k * .25, Math.sin(a) * k * .42, .05, .05, .05, '#c8ecfb'); } }
  if (dd({ x: 78, y: 74 }) < R) for (const [x, s] of [[77, 1], [79, -1]]) { doorK += ((g[74][77] ? 0 : 1) - doorK) * Math.min(1, dt * 4); at(x, 0, 74.5, s > 0 ? 0 : Math.PI, 1); P('box', 0, .58, 0, .98, 1.1, .08, '#8a5228', 0, 0, 0, 0); INST.box.n--; mA.makeRotationY(s * doorK * 1.4); base.multiply(mA); P('box', .5, .58, 0, .96, 1.1, .08, '#8a5228'); P('ball', .85, .55, .06 * s, .08, .08, .08, '#ffd23f'); }
  /* Tito y su vehículo */
  my.mine = 1; if (!drive) { my.va = my.a; my.vx = my.x; my.vy = my.y; } else { my.vx = P0.vx; my.vy = P0.vy; my.va = P0.va; }
  if (dd(my) < 40 && !(drive && first)) car3(my, 0, dd(my));
  const y = groundY(px, py), wet = enAgua() && !sail;
  if (!drive && !sail && !vuelo && !first && !viaj8) { if (bike) DIBV[bike](P0, Math.max(y, alt)); person3(P0, { ...titoLook(), f: pose ? esfuerzo() : tick * .3, pose: pose || (baile && junta && Math.hypot(junta.x - p.x, junta.y - p.y) < 4 ? 'baile' : '') || (vuela && alt > .3) ? pose || (vuela && alt > .3 ? 'vuela' : 'baile') : bike ? 'bici' : wet ? 'nada' : '', ...(vuela ? { capa: 1 } : 0) }, wet ? -.28 : Math.max(y, alt) + (bike ? ALTV[bike] : 0) + (vuela && alt > .3 ? .35 : 0) + (pose == 'barra' ? .36 + esfuerzo() * .22 : pose == 'cinta' ? .1 : pose == 'abdominal' ? .14 : pose == 'bici' || pose == 'sentado' ? .06 : 0), 1); }
  if (drive && first) { at(P0.vx, 0, P0.vy, P0.va, 1); P('box', .42, .3, 0, .4, .04, .56, my.c); }
  /* Objetivo */
  const c = on ? cur().c : viaje ? '#7fd0ff' : emp ? '#5af0c8' : '#ffd23f'; beamM.visible = !vuelo && !viaj8 && !crz && !partido && !voley && Math.hypot(T.x - px, T.y - py) > (on || viaje || emp ? 1.3 : 9); actoresZona(dt, who, dd, R); dibujaNuevo(dt, who, dd, R); beamM.position.set(T.vx ?? T.x, 0, T.vy ?? T.y); beamM.material.color.set(c); beamM.material.opacity = .28 + Math.sin(tick * .15) * .08;
  if (on && !cur().esp) { const run = cur().run; if (run) { vis(T, dt); person3(T, { shirt: '#e8f0ff', hair: '#d9b25f', pants: '#8a3b34', hat: '#e8403a' }, groundY(T.vx, T.vy), 5); } else { T.vx = T.x; T.vy = T.y; at(T.x, .45, T.y, tick * .06, 1); const k = cur().obj; if (k == 'maletin') { P('box', 0, 0, 0, .12, .26, .38, '#5b3520'); P('box', 0, .16, 0, .05, .05, .14, '#ffd23f'); } else if (k == 'aro') { for (let n = 0; n < 16; n++) { const a = n * .3927; P('luz', 0, .35 + Math.sin(a) * .7, Math.cos(a) * .7, .08, .15, .15, n % 2 ? '#fff' : c); } } else if (k == 'gato') { P('box', 0, -.1, 0, .3, .14, .14, '#e08a3a'); P('box', .18, .02, 0, .14, .13, .14, '#e08a3a'); for (const z of [-.045, .045]) P('box', .17, .11, z, .04, .07, .04, '#e08a3a'); } else P('box', 0, 0, 0, .24, .24, .24, c, .78); } at(T.vx, 1.5 + Math.sin(tick * .12) * .1, T.vy, tick * .08, 1); P('luz', 0, 0, 0, .16, .16, .16, c, .785, 0, .785); }
  flush();
}
let doorK = 0;
/* --- Aeropuerto, universidad, estadios y avión --- */
const LOOK = { ventas: { shirt: '#e11d74', hair: '#4a2a18', long: 1 }, checkin: { shirt: '#1d4f8f', hair: '#15110f', skin: '#9a6440' }, segu: { shirt: '#f2f2f2', hat: '#1c2433', badge: 1, pants: '#1c2433' }, migra: { shirt: '#17633f', hat: '#0e4229', badge: 1 }, puerta: { shirt: '#1d4f8f', hair: '#d9b25f', long: 1 }, shop: { shirt: '#ffd23f', hair: '#8a4a22' }, viajero: { shirt: '#7b4fb5', hair: '#4a2a18' }, alumno: { shirt: '#f2b134', hair: '#15110f' }, profe: { shirt: '#5a2430', sleeve: '#5a2430', hair: '#ccc', suit: 1, beard: .7 }, pista: { shirt: '#ff8c1a', hat: '#ffd23f', pants: '#33363d' } };
function avion3(o, k = 1) {
  at(o.x, o.z + .62, o.y, o.a, k, o.pitch || 0, o.roll || 0); const w = '#f4f7fa', b = '#1d4f8f', rosa = '#e11d74';
  P('box', 0, 0, 0, 4.4, .72, .72, w); P('box', 2.35, -.04, 0, .5, .56, .56, w); P('box', 2.62, -.08, 0, .24, .36, .36, w); P('box', 0, -.18, 0, 4.42, .1, .73, rosa); P('box', -2.5, .08, 0, .8, .4, .4, w);
  P('box', 2.38, .12, 0, .3, .16, .5, '#26324a'); for (let i = -5; i < 6; i++) P(night > .3 ? 'luz' : 'box', i * .34, .08, 0, .16, .16, .74, night > .3 ? '#ffe2a0' : '#6fa6c4');
  for (const s of [-1, 1]) { P('box', -.1, -.2, s * 1.4, 1, .08, 2.4, '#dfe6ec', 0, 0, 0, s * .28); P('box', -2.6, .2, s * .6, .5, .06, 1, '#dfe6ec', 0, 0, 0, s * .28); P('cyl', .15, -.36, s * 1.15, .3, .8, .3, b, 1.571); P('luz', -.45, -.17, s * 2.6, .1, .07, .07, s > 0 ? '#2aff7a' : '#ff3030'); if (o.z < 3) { P('cyl', -.3, -.52, s * .35, .26, .1, .26, '#16161a', 0, 0, 1.571); P('box', -.3, -.4, s * .35, .05, .24, .05, '#888'); } }
  P('box', -2.55, .6, 0, .7, .9, .08, rosa, .35); P('luz', -2.75, 1.08, 0, .05, .05, .05, tick % 20 < 5 ? '#ff3030' : '#802020'); if (o.z < 3) P('cyl', 1.8, -.52, 0, .2, .1, .2, '#16161a', 0, 0, 1.571);
}
function actoresZona(dt, who, dd, R) {
  dibujaSocial(dt, who, dd, R); for (const o of STAFF) if (dd(o) < R) who(o, LOOK[o.r]);
  const av = vuelo || AVION; if (dd(av) < 70) { avion3(av); if (!vuelo) { at(24.7, 0, 97, 0, 1); for (let k = 0; k < 4; k++) P('box', .1 - k * .17, .08 + k * .09, 0, .2, .05, .5, '#cfd6dd'); } }
  for (const a of [44, 40, 32]) if (g[96][a] && Math.hypot(a - camera.position.x, 97 - camera.position.z) < R) { at(a + .5, 0, 97, 0, 1); for (const z of [-.9, .9]) P('box', 0, .3, z, .12, .6, .12, '#444'); P('box', 0, .45, 0, .06, .1, 1.8, '#d62828'); for (let k = -2; k < 3; k++) P('box', 0, .45, k * .36, .065, .102, .16, '#fff'); }
  for (const e of EST) if (dd({ x: e.cx, y: e.cy }) < 32) { const b = e.b; vis(b, dt); at(b.vx, .13, b.vy, 0, 1); P('ball', 0, 0, 0, .26, .26, .26, '#fff', -(b.x + b.y) * 6); P('box', 0, 0, 0, .19, .19, .19, '#222', -(b.x + b.y) * 6); }
  if (partido) for (const o of partido.jug) who(o, { style: o.L?.style, shirt: o.arq ? '#39d98a' : o.eq ? '#33363d' : '#e11d74', sleeve: o.arq ? '#39d98a' : undefined, pants: '#fff', hair: o.h, skin: o.s });
  if (vuelo?.aros) vuelo.aros.forEach((o, i) => { if (dd(o) > 90) return; at(o.x, o.z, o.y, o.a, 1); const c = i ? '#fff3da' : '#39d98a'; for (let n = 0; n < 20; n++) { const a = n * .31416; P('luz', 0, Math.sin(a) * 2.3, Math.cos(a) * 2.3, .18, .3, .3, n % 2 ? c : '#e11d74'); } });
}
