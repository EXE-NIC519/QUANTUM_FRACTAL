/* ===== VERSIÓN 23: pizzería, heladería y almacén con su propio interior =====
   La pizzería y la heladería usan el salón de comidas, pero se visten distinto al entrar. El almacén tiene su sala. */
Object.assign(ENTRA, { almacen: [63, 190, 'Doña Tota atiende en el mostrador. Mirá las estanterías.'] });
Object.assign(PROP, {
  almac(G, x, z) {
    G.box(x - 4, 0, z - .5, x + 4, .46, z + .5, '#8a5a2e', TILE.madera); G.box(x - 4.05, .46, z - .54, x + 4.05, .52, z + .54, '#e9dcc0');
    for (let n = 0; n < 4; n++) { G.box(x - 4.6, .42 + n * .4, 183.02, x + 5.8, .46 + n * .4, 183.34, '#7a4a28'); for (let k = 0; k < 24; k++) { const h = .15 + (k * 5 + n * 3) % 4 * .04; G.cbox(x - 4.4 + k * .43, .46 + n * .4, 183.18, .26, h, .2, ['#d62828', '#ffd23f', '#2e7d32', '#3f7fd9', '#f4f4ee', '#e8892a', '#8a4a22'][(k * 3 + n * 5) % 7]); } }
    /* Balanza, caja registradora, campana con facturas y frascos de caramelos */
    G.cbox(x - 2.2, .52, z, .4, .12, .34, '#d9d4c4'); G.cbox(x - 2.2, .64, z - .1, .06, .3, .06, '#8b949c'); G.cbox(x - 2.2, .9, z - .1, .34, .24, .06, '#ffffff'); G.cbox(x - 2.2, .66, z + .06, .36, .03, .26, '#b8c4cc'); G.cbox(x + 2.6, .52, z, .46, .28, .36, '#33363d'); G.cbox(x + 2.6, .8, z - .1, .3, .14, .08, '#9fe0b0');
    G.cbox(x - .7, .52, z + .15, .8, .04, .4, '#ffffff'); for (let k = 0; k < 4; k++) G.mesh(ico, x - .98 + k * .19, .6, z + .15, .1, .06, .09, '#c9782a'); for (let k = 0; k < 4; k++) { G.cbox(x + .5 + k * .34, .52, z + .2, .22, .28, .22, ['#ff8fb5', '#ffd23f', '#7ad0ff', '#8fd97a'][k]); G.cbox(x + .5 + k * .34, .8, z + .2, .24, .04, .24, '#a8433a'); }
    /* Heladera de fiambres, bolsas de papa, cajones de verdura y estantería de la izquierda */
    G.box(68, 0, 185, 68.98, .5, 189, '#e8ecef'); G.box(68, .5, 185, 68.98, .56, 189, '#74acdf'); for (let k = 0; k < 6; k++) G.cbox(68.45, .56, 185.4 + k * .64, .5, .18, .4, ['#c8445a', '#ffe08a', '#e88a9a', '#fff3c4', '#a8323a', '#ffd06a'][k]); G.box(68.6, 1.1, 185, 68.98, 1.16, 189, '#cfe3ee');
    G.box(57.02, 0, 183.02, 57.9, 1.9, 183.9, '#dfe6ee'); G.wall(2, 57.91, 183.1, 183.85, .1, 1.8, TILE.liso, '#9fd0ea'); for (let k = 0; k < 3; k++) { const Z = 186 + k * 1.1; G.box(57.05, 0, Z - .45, 57.95, .3, Z + .45, '#c98a4a', TILE.madera); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) G.mesh(ico, 57.25 + a * .25, .36, Z - .26 + b * .26, .14, .13, .14, ['#d8402a', '#ff9f1a', '#6ab04a'][k]); }
    for (let k = 0; k < 2; k++) { G.cbox(57.5, 0, 189.5 + k * .8, .5, .6, .5, '#d8c090'); G.cbox(57.5, .6, 189.5 + k * .8, .3, .1, .3, '#b89a60'); } for (let k = 0; k < 5; k++) { G.cbox(x - 3 + k * 1.1, 1.72, 184.5, .02, .3, .02, '#6b4528'); G.cbox(x - 3 + k * 1.1, 1.3, 184.5, .15, .44, .15, k % 2 ? '#a8323a' : '#c86a3a'); }
  }
});
/* --- Almacén --- */
const TOTA = { n: 'Doña Tota', x: 63, y: 184.3, a: 1.57 }, CHAT = ['¡Hola, tesoro! ¿Qué andás necesitando?', 'El pan salió del horno recién.', '¿Te corto cien gramos de queso?', 'Llevate una bolsa de tela, así cuidamos el barrio.', 'Saludos a tu familia, ¿eh?', 'Acá nos conocemos todos desde hace años.'];
const entraAlm = () => entrarA('almacen');
function almacen(m) {
  abrir('Almacén de Doña Tota', `<p>${m || '«¡Hola, tesoro! ¿Qué andás necesitando?»'} Tenés $${coins}.</p>`, [...[2, 12, 10, 6, 7, 5, 4, 3, 11].map(i => { const c = COM[i]; return [c.n, () => { if (coins < c.$$) return almacen('«No te alcanza, pero si atendés un rato te ganás unos pesos.»'); coins -= c.$$; moch[i] = (moch[i] | 0) + 1; beep(760, .1); beep(980, .1, 'sine', .08); save(); almacen(`Va a tu mochila: ${c.n.toLowerCase()}.`); }, '$' + c.$$]; }), ['Atender el mostrador', () => vuelto(), 'hasta $50', 'gr'], ['Abrir la mochila', () => mochila()], ['Seguir mirando', cerrar]]);
}
/* Dar el vuelto: cinco clientes, cada uno paga con un billete */
function vuelto(k = 0, ok = 0) {
  if (k == 5) { const r = ok * 8 + (ok == 5 ? 10 : 0); if (r) gain(r); if (ok > 3) suma('in'); return almacen(`Diste bien el vuelto a ${ok} de 5 clientes. Cobraste $${r}.`); }
  const L = [...COM].filter(c => c.$$ < 7).sort(() => Math.random() - .5).slice(0, k < 2 ? 2 : 3), t = L.reduce((a, c) => a + c.$$, 0), b = [10, 20, 50, 100].filter(v => v > t)[k > 2 ? 1 : 0], v = b - t, op = new Set([v]); while (op.size < 4) { const o = v + pick([-10, -5, -2, -1, 1, 2, 5, 10]); if (o > 0) op.add(o); }
  abrir(`Cliente ${k + 1} de 5`, `<p>Lleva ${L.map(c => `${c.n.toLowerCase()} $${c.$$}`).join(', ')}.</p><p>Paga con un billete de <b>$${b}</b>. ¿Cuánto le das de vuelto?</p>`, [...op].sort((a, c) => a - c).map(o => ['$' + o, () => { const si = o == v; beep(si ? 900 : 180, .2, si ? 'sine' : 'square'); abrir(si ? '¡Justo!' : 'Casi', `<p>La compra sale $${t}. De $${t} a $${b} faltan $${v}.</p>`, [[k < 4 ? 'Siguiente cliente' : 'Terminar', () => vuelto(k + 1, ok + (si ? 1 : 0)), '', 'gr']]); }]), '', true);
}
/* --- Preparar pedidos: pizzas y helados --- */
const ARM = {
  7: { b: 'Preparar pizzas', n: 'Pizza', p: 'La pizza va con', l: '¡Al horno!', i: [['Muzza', '#fff3d0'], ['Tomate', '#d8402a'], ['Cebolla', '#d9a0c0'], ['Morrón', '#e8892a'], ['Aceitunas', '#4a6a2a'], ['Jamón', '#ff9fae']] },
  8: { b: 'Preparar helados', n: 'Helado', p: 'El helado va con', l: '¡Listo!', i: [['Dulce de leche', '#c98a4a'], ['Frutilla', '#f27ba5'], ['Chocolate', '#6a3c20'], ['Menta', '#8fd9a8'], ['Limón', '#f6f0a0'], ['Crema', '#fffaf0']] }
};
const fig23 = (t, L) => t == 7 ? `<svg viewBox="0 0 120 120" style="width:150px;height:150px;margin:6px auto"><circle cx="60" cy="60" r="56" fill="#c9782a"/><circle cx="60" cy="60" r="48" fill="#e2553a"/>${L.map((c, j) => j ? [0, 1, 2, 3, 4, 5, 6].map(k => { const a = k * .9 + j * .45, r = k % 2 ? 34 : 17 + j * 3; return `<circle cx="${60 + r * Math.cos(a)}" cy="${60 + r * Math.sin(a)}" r="${9 - j}" fill="${c[1]}" stroke="#5a2418" stroke-width="1.500"/>`; }).join('') : `<circle cx="60" cy="60" r="44" fill="${c[1]}"/>`).join('')}</svg>` : `<svg viewBox="0 0 120 150" style="width:120px;height:150px;margin:6px auto">${L.map((c, j) => `<circle cx="60" cy="${78 - j * 24}" r="24" fill="${c[1]}" stroke="#5a2418" stroke-width="2"/>`).join('')}<path d="M34 84h52L60 148z" fill="#d9a45b" stroke="#5a2418" stroke-width="2"/></svg>`;
function arma23(t, k = 0, ok = 0) {
  const A = ARM[t]; if (k == 4) { const r = ok * 9 + (ok == 4 ? 9 : 0); if (r) gain(r); return recep(`Salieron bien ${ok} de 4 pedidos. Cobraste $${r}.${ok == 4 ? ' ¡Sos un crack!' : ''}`); }
  const ped = [...A.i].sort(() => Math.random() - .5).slice(0, k < 1 ? 2 : 3), hecho = [];
  const ver = () => abrir(`Pedido ${k + 1} de 4`, `<p>${hecho.length ? 'Seguí el orden del pedido.' : `${A.p}: <b>${ped.map(c => c[0].toLowerCase()).join(', ')}</b>. ¡Acordate el orden!`}</p>${fig23(t, hecho)}`, A.i.map(c => [c[0], () => { if (c != ped[hecho.length]) { beep(180, .25, 'square'); return abrir('Ese no era', `<p>El pedido era: ${ped.map(q => q[0].toLowerCase()).join(', ')}.</p>`, [['Seguir', () => arma23(t, k + 1, ok), '', 'gr']]); } hecho.push(c); beep(600 + hecho.length * 150, .12); hecho.length < ped.length ? ver() : fin(); }]), '', true);
  const sig = b => arma23(t, k + 1, ok + b), fin = () => t == 7 && k % 2 ? punteria({ t: 'Horno de barro', txt: 'Sacá la pizza cuando la aguja pase por el verde.', b: '¡Sacar la pizza!', vel: 1.1, fin: b => b ? sig(1) : abrir('Se quemó un poco', '<p>La próxima sale.</p>', [['Seguir', () => sig(0), '', 'gr']]) }) : abrir(A.l, fig23(t, hecho), [[k < 3 ? 'Siguiente pedido' : 'Terminar', () => sig(1), '', 'gr']]); ver();
}
const SAL23 = { 7: ['¡Bienvenido a la pizzería! Sentí ese olorcito a horno.', '¡Marche una grande de muzza!'], 8: ['¡Bienvenido a la heladería! ¿Cucurucho o vasito?', 'Probá el dulce de leche, es una locura.'] };
function saluda23(t) { setTimeout(() => { if (sala(p.x, p.y)?.k == 'resto' && resto == t && sayT <= 0) speak(MOZO, pick(SAL23[t]), 90); }, 900); }
/* --- Botones claros y puertas marcadas --- */
const interior23 = interiorNuevo; interiorNuevo = function (s) {
  const c = (x, y, r) => Math.hypot(x - p.x, y - p.y) < r; if (s.k == 'almacen') return c(63, 186.6, 1.3) || c(61, 186.6, 1.2) || c(65, 186.6, 1.2) ? ['Comprar', () => almacen()] : ['Salir a la calle', () => { const q = volverA || [78.5, 72.5]; teleport(q[0], q[1], -1.57); }];
  if (s.k == 'resto' && ARM[resto] && !serv && c(45.9, 199.4, 1.3)) return [ARM[resto].b, () => arma23(resto)]; return interior23(s);
};
const ENT23 = { 7: 'Entrar a la pizzería', 8: 'Entrar a la heladería' }, accion23 = accion; accion = function () { const a = accion23(); if (!a || a[0] != 'Entrar') return a; const e = edificio(); return e && ENT23[e.t] ? [ENT23[e.t], a[1]] : a; };
let pue23 = [];
/* Los tres locales más cercanos: se buscan dos veces por segundo, no en cada cuadro */
function busca23() {
  pue23 = []; if (!started || sala(p.x, p.y) || viaj8 || crz || vuelo || on) return; const I = Math.floor(p.x / 6), J = Math.floor(p.y / 6), viejo = p.x > 50 && p.y > 50 && p.x < 156 && p.y < 212 && !enP(p.x, p.y);
  for (let i = I - 2; i <= I + 2; i++) for (let j = J - 2; j <= J + 2; j++) { const x = 6 * i + 4.5, y = 6 * j + 4.5, t = cell(x, y), d = Math.hypot(x - p.x, y - p.y); if (d > 12) continue; const c = t == 7 ? '#ff5a3a' : t == 8 ? '#ff8fd0' : viejo && t > 1 && t < 5 && !SH.some(s => s[0] == i && s[1] == j) && rotulo(i, j, t) == 'ALMACÉN' ? '#7ad84a' : 0; if (c) pue23.push({ x, y, d, c }); }
  pue23 = pue23.sort((a, b) => a.d - b.d).slice(0, 3);
}
const pasoNuevo14 = pasoNuevo; pasoNuevo = function () { pasoNuevo14(); if (tick % 12 == 0) busca23(); const k = sala(p.x, p.y)?.k; if (k == 'almacen' && sayT <= 0 && tick % 200 == 20 && !panelOpen) speak(TOTA, pick(CHAT), 90); if (k == 'resto' && ARM[resto] && p.x > 44.9 && p.y < 198.75) p.y = 198.75; };
const dibujaNuevo17 = dibujaNuevo; dibujaNuevo = function (dt, who, dd, R) {
  dibujaNuevo17(dt, who, dd, R); const s = performance.now() * .001, k = sala(p.x, p.y)?.k;
  if (!k) { for (const o of pue23) { const u = p.x - o.x, v = p.y - o.y, h = Math.abs(u) > Math.abs(v), X = o.x + (h ? Math.sign(u) * 1.85 : 0), Y = o.y + (h ? 0 : Math.sign(v) * 1.85); at(X, 0, Y, h ? 1.571 : 0, 1); P('luz', 0, .03, 0, .9, .02, .46, o.c); P('luz', 0, .045, 0, .74, .02, .3, '#fff8e0'); const y = .95 + Math.sin(s * 4) * .06; for (let n = 0; n < 3; n++) P('luz', 0, y - n * .05, 0, .3 - n * .1, .05, .06, o.c); } return; }
  if (k == 'almacen') return who(TOTA, { shirt: '#f2b6c8', sleeve: '#f2b6c8', hair: '#cfcfcf', fem: 1, long: 0, pants: '#3a5a8a', skin: SKIN[1], pose: Math.hypot(TOTA.x - p.x, TOTA.y - p.y) < 4 ? 'saludo' : '' });
  if (k != 'resto' || !ARM[resto]) return; const pz = resto == 7, c1 = pz ? '#f6efe0' : '#fff6fb', c2 = pz ? '#c8342a' : '#ffb3d2', B = (x, y, z, a, b, c, q) => P('caja', x, y, z, a, b, c, q);
  at(0, 0, 0, 0, 1); B(39, .006, 202, 16, .012, 10, c1); for (let a = 0; a < 8; a++) for (let b = a % 2; b < 5; b += 2) B(32 + a * 2, .012, 198 + b * 2, 1.98, .014, 1.98, c2);
  for (const x of [31.03, 46.97]) { B(x, 1.15, 202, .04, 2.3, 10, c1); for (let n = 0; n < 5; n++) B(x, pz ? .45 : 1.15, 198 + n * 2, .07, pz ? .9 : 2.28, pz ? 1.9 : .9, pz ? '#2e7d32' : '#9fe3ea'); }
  if (pz) {
    /* Horno de barro con fuego, cajas apiladas, y el pizzero que revolea la masa */
    at(46, 0, 197.9, 0, 1); P('box', 0, .28, 0, 1.7, .56, 1.5, '#a8553a'); P('ball', 0, .6, 0, 1.7, 1.3, 1.5, '#d99a6a'); B(0, .74, .68, .74, .44, .12, '#2a1410'); P('luz', 0, .6, .75, .58, .1 + Math.abs(Math.sin(s * 7)) * .08, .02, '#ff7a1a'); P('luz', .06, .6, .76, .3, .1 + Math.abs(Math.sin(s * 9 + 1)) * .12, .02, '#ffd23f'); P('cyl', 0, 1.7, -.2, .3, 1.2, .3, '#8a4a34'); for (let n = 0; n < 5; n++) P('box', -.74, .1 + n * .1, .62, .22, .09, .5, '#7a4a28');
    at(32.1, 0, 198, 0, 1); for (let n = 0; n < 9; n++) P('box', (n % 3) * .02, .06 + n * .11, 0, .62, .1, .62, n % 2 ? '#fff3dc' : '#e9d3a6'); P('luz', .03, 1.01, 0, .3, .02, .3, '#c8342a');
    const q = s * 1.6 % 1.6, h = Math.sin(Math.min(1, q) * Math.PI) * .55; at(39, 1.12 + h, 197.95, s * 5, 1); P('cyl', 0, 0, 0, .46 + h * .25, .035, .46 + h * .25, '#fff0cc');
    for (const [x, a] of [[34.6, 0], [43.4, 1]]) { at(x, 1.6, 197.14, 0, 1); P('cyl', 0, 0, 0, .74, .05, .74, '#c9782a', 0, 0, 1.571); P('cyl', 0, 0, .02, .62, .05, .62, '#ffd77a', 0, 0, 1.571); for (let n = 0; n < 6; n++) P('cyl', Math.cos(n * 1.05 + a) * .2, Math.sin(n * 1.05 + a) * .2, .04, .13, .05, .13, '#d8402a', 0, 0, 1.571); }
  } else {
    /* Cucurucho gigante, vitrina de gustos y heladera de palitos */
    at(46, 0, 197.9, s * .4, 1); for (let n = 0; n < 6; n++) P('cyl', 0, .09 + n * .15, 0, .16 + n * .11, .15, .16 + n * .11, n % 2 ? '#d9a45b' : '#c98a42'); P('ball', 0, 1.1, 0, .86, .72, .86, '#ff8fb5'); P('ball', 0, 1.52, 0, .7, .62, .7, '#fff3c4'); P('ball', 0, 1.88, 0, .5, .46, .5, '#7a4a28'); P('ball', 0, 2.12, 0, .14, .14, .14, '#d62828');
    at(0, 0, 0, 0, 1); B(39, .62, 198.24, 9.6, .14, .42, '#e8f6fb'); for (let n = 0; n < 12; n++) P('ball', 34.6 + n * .8, .71, 198.24, .62, .18, .34, ['#c98a4a', '#f27ba5', '#6a3c20', '#8fd9a8', '#f6f0a0', '#fffaf0', '#b08ad8', '#ff9f5a', '#7ad0ff', '#e8d0a0', '#d84a5a', '#c8e06a'][n]);
    at(32.1, 0, 198, 0, 1); P('box', 0, .36, 0, 1.3, .72, .8, '#ffffff'); P('box', 0, .74, 0, 1.3, .05, .8, '#8fd8f0'); for (let n = 0; n < 4; n++) { P('box', -.42 + n * .28, .95, 0, .16, .32, .07, ['#ff5a7d', '#ffd23f', '#5ac8fa', '#8fd97a'][n]); P('box', -.42 + n * .28, .78, 0, .04, .1, .03, '#e9d3a6'); }
  }
};
