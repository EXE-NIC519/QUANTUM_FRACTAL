/* ===== EL CONTINENTE: el mapa crece de 481 a 9000 celdas por lado =====
   No se guarda en memoria: cada celda se calcula con una cuenta fija, así el mundo es siempre igual.
   Cada 240 celdas hay una ruta y una vía; en los cruces, ciudades. La ciudad original es el cruce (0, 0). */
const W5 = 9000, NN5 = 37, VX5 = 8740, VY5 = 8800, enP = (a, b) => a >= 480 || b >= 480, r5 = (a, b, k = 0) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(k + 11, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const vn = (x, y, k) => { const a = Math.floor(x), b = Math.floor(y), s = t => t * t * (3 - 2 * t), u = s(x - a), v = s(y - b), m = (p1, q1, t) => p1 + (q1 - p1) * t; return m(m(r5(a, b, k), r5(a + 1, b, k), u), m(r5(a, b + 1, k), r5(a + 1, b + 1, k), u), v); };
const CIU = [[6, 2, 'San Salvador de Jujuy'], [6, 3, 'Salta', 1], [7, 5, 'Tucumán', 1], [14, 4, 'Posadas'], [12, 5, 'Corrientes'], [11, 4, 'Resistencia'], [12, 3, 'Formosa'], [8, 6, 'Santiago del Estero'], [5, 6, 'Catamarca'], [5, 7, 'La Rioja'], [8, 8, 'Córdoba', 1], [11, 8, 'Santa Fe'], [12, 8, 'Paraná'], [11, 9, 'Rosario', 1], [3, 8, 'San Juan'], [3, 10, 'Mendoza', 1], [6, 10, 'San Luis'], [13, 11, 'Buenos Aires', 2], [14, 12, 'La Plata', 1], [15, 14, 'Mar del Plata', 1], [8, 12, 'Santa Rosa'], [11, 14, 'Bahía Blanca'], [5, 13, 'Neuquén'], [3, 15, 'Bariloche'], [9, 15, 'Viedma'], [9, 16, 'Trelew'], [7, 17, 'Comodoro Rivadavia'], [3, 17, 'El Calafate'], [5, 18, 'Río Gallegos'], [6, 19, 'Ushuaia'], [16, 11, 'Montevideo', 1], [18, 12, 'Punta del Este'], [13, 1, 'Asunción', 1], [1, 10, 'Santiago de Chile', 1], [18, 5, 'Florianópolis'], [2, 0, 'Puerto Cubo'],
  [22, 2, 'Brasilia', 1], [25, 1, 'Salvador de Bahía'], [28, 3, 'Recife'], [23, 6, 'San Pablo', 2], [26, 7, 'Curitiba'], [21, 9, 'Porto Alegre'], [31, 1, 'Lima', 1], [34, 2, 'Cusco'], [30, 5, 'La Paz'], [33, 6, 'Quito', 1], [35, 8, 'Bogotá', 1], [29, 9, 'Caracas'], [32, 11, 'La Habana'], [24, 12, 'Ciudad de Panamá'], [35, 13, 'San José'], [27, 14, 'Ciudad de México', 2],
  [2, 22, 'Barcelona', 1], [5, 24, 'Sevilla'], [8, 21, 'Valencia'], [12, 23, 'Lisboa', 1], [16, 21, 'Berlín', 1], [19, 24, 'Viena'], [23, 20, 'Ámsterdam'], [26, 23, 'Atenas'], [30, 19, 'Estambul', 1], [34, 21, 'Moscú', 1],
  [3, 30, 'Marrakech'], [7, 33, 'Dakar'], [11, 29, 'Ciudad del Cabo', 1], [15, 33, 'Bombay', 1], [19, 30, 'Bangkok'], [22, 34, 'Seúl', 1], [26, 29, 'Singapur'], [29, 33, 'Shanghái', 1], [33, 28, 'Dubái', 1], [35, 35, 'Auckland']];
const NOM5 = [['Villa', 'Colonia', 'Paso', 'Estación', 'Puerto', 'Barrio'], ['Esperanza', 'del Sol', 'La Loma', 'Los Cubos', 'Don Pepe', 'Las Rosas', 'El Ceibo', 'Tres Ladrillos', 'Buena Vista', 'Mate Amargo', 'El Hornero', 'Las Lilas']], nodos = new Map();
function nodo(ni, nj) {
  const k = ni + ',' + nj; if (nodos.has(k)) return nodos.get(k); const x = 240 * ni + 91.5, y = 240 * nj + 151.5, c = CIU.find(q => q[0] == ni && q[1] == nj); let n = null;
  if (ni >= 0 && nj >= 0 && ni < NN5 && nj < NN5 && (x > 540 || y > 540) && (c || r5(ni, nj, 1) < .5)) n = { ni, nj, ci: 40 * ni + 15, cj: 40 * nj + 25, x, y, R: c ? [8, 10, 14][c[3] | 0] : 3 + (r5(ni, nj, 2) * 3 | 0), g: c ? 1 + (c[3] | 0) : 0, n: c ? c[2] : NOM5[0][r5(ni, nj, 3) * 6 | 0] + ' ' + NOM5[1][r5(ni, nj, 4) * 12 | 0] };
  nodos.set(k, n); return n;
}
const nodoDe = (a, b) => nodo(Math.round((a - 91.5) / 240), Math.round((b - 151.5) / 240)), manz5 = (i, j) => { const n = nodo(Math.round((i - 15) / 40), Math.round((j - 25) / 40)); return n && Math.abs(i - n.ci) <= n.R && Math.abs(j - n.cj) <= n.R ? n : null; }, ciudadEn = (x, y) => enP(x, y) ? manz5(Math.floor(x / 6), Math.floor(y / 6)) : null;
const md = (v, m1) => (v % m1 + m1) % m1, ruta5 = (a, b) => a < VX5 && b < VY5 && (md(b - 150, 240) < 3 && (b > 480 || a >= 480) || md(a - 90, 240) < 3), via5 = (a, b) => a < VX5 && b < VY5 && (md(b - 147, 240) < 3 || md(a - 87, 240) < 3);
/* Puentes que unen la ciudad original con el continente */
const puente = (a, b) => a >= 150 && a < 480 && b >= 147 && b < 153 || a >= 90 && a < 93 && b >= 210 && b < 480;
const relieve = (a, b) => { const c = (v, m1) => v <= 0 ? 0 : v >= m1 ? 1 : v / m1; let e = vn(a / 190, b / 190, 1) * .65 + vn(a / 70, b / 70, 2) * .25 + vn(a / 25, b / 25, 3) * .1; e -= c(46 - Math.max(a - 480, b - 480), 46) * .6 + c(34 - Math.min(W5 - 15 - a, W5 - 15 - b, a, b), 34) * .8; const n = nodoDe(a, b); if (n) e += c(44 - Math.max(Math.abs(a - n.x), Math.abs(b - n.y)) + n.R * 6 + 4, 44) * .75; return e; };
/* Castillo medieval: isla cuadrada, laguna alrededor, puente al norte y campo de torneos. Devuelve [tipo, celda] o null */
const CAS = { x: 690, y: 270 }, ALTC = { 90: 4, 92: 6.4, 93: 7.4 };
function cast5(a, b) {
  const x = a - CAS.x, y = b - CAS.y, ax = Math.abs(x), ay = Math.abs(y); if (ax > 58 || ay > 58) return ax < 2 && b >= 153 && b < CAS.y ? [10, 0] : null; const q = Math.pow(x ** 4 + y ** 4, .25), m1 = Math.max(ax, ay), pue = ax < 2 && y < 0;
  if (q >= 20 && q < 31) return pue ? [10, 0] : [0, 0]; if (q >= 31 && q < 33) return [pue ? 10 : 1, 0]; if (q < 20) { const X = x < 0 ? -x : x - 1, Y = y < 0 ? -y : y - 1; const m2 = Math.max(X, Y); if (m2 > 15) return [2, 0]; if (m2 > 13) return ax < 2 && y < 0 ? [10, 0] : [10, 90 + (X > 11 && Y > 11 ? 2 : 0)]; if (X > 11 && Y > 11) return [10, 92]; return x >= -4 && x <= 4 && y >= 6 && y < 13 ? [10, 93] : [Math.hypot(x, y + 3) < 5.6 ? 1 : 10, 0]; }
  if (pue) return [10, 0]; if (x >= 9 && x < 51 && y >= -52 && y < -45) return [1, 0]; if (Math.abs(Math.hypot(x, y) - 41) < 1.5) return [1, 0]; return [2, m1 > 54 && !(y < 0 && x > 8 && x < 52) && r5(a, b, 12) < .12 ? 5 : 0];
}
/* Tipos: 0 mar, 1 playa, 2 campo, 3 ruta, 4 vía, 5 ciudad, 6 cultivo, 7 desierto, 8 nieve, 9 selva */
function tipo5(a, b) {
  const cs = cast5(a, b); if (cs) return cs[0];
  if (via5(a, b)) return 4; if (ruta5(a, b)) return 3; if (manz5(a / 6 | 0, b / 6 | 0)) return 5; const e = relieve(a, b); if (e < .36) return 0; if (e < .39) return 1;
  const m1 = (vn(a / 300, b / 300, 7) - .5) * .22, cl = v => v <= 5000 ? v / 5000 : 1 - (v - 5000) / 4000 * .95, l = cl(b) + m1, o = cl(a) + m1; /* pasando los 5000 el clima vuelve: nieve, llanura y otra vez selva y desierto */
  return l > .8 ? 8 : o < .28 ? l > .66 ? 8 : 7 : l < .27 ? 9 : r5(a / 12 | 0, b / 12 | 0, 5) < .24 ? 6 : 2;
}
const roca5 = (a, b) => { const A = a / 3 | 0, B = b / 3 | 0, t = tipo5(3 * A + 1, 3 * B + 1), k = { 7: .11, 8: .05, 2: .003, 9: .004 }[t]; return k && r5(A, B, 21) < k && tipo5(3 * A, 3 * B) == t && tipo5(3 * A + 2, 3 * B + 2) == t ? 1.2 + r5(A, B, 22) ** 2 * (t == 2 ? 1.5 : 5.5) : 0; };
/* Manzana por manzana: servicios fijos cerca del centro y viviendas alrededor. 71 es la estación de tren */
const SERV5 = { '2,-2': 71, '1,0': 61, '0,1': 60, '1,1': 64, '-2,0': 15, '-2,1': 26, '0,-2': 65, '1,-2': 7, '2,0': 8, '2,1': 62, '0,2': 63, '1,2': 66, '2,2': 68, '-2,2': 69, '-2,-2': 25, '3,0': 70, '3,1': 67, '3,2': 72 };
const SIG5 = { 7: 'PIZZA', 8: 'HELADOS', 15: 'SÚPER CUBO', 25: 'CIBER 2003', 26: 'BANCO CUBO', 60: 'CINE', 61: 'BATIDOS', 62: 'MUSEO', 63: 'ELECTRO CUBO', 64: 'SHOPPING', 65: 'HOTEL', 66: 'BIBLIOTECA', 67: 'TEATRO', 68: 'FARMACIA', 69: 'NAFTA', 70: 'MUNICIPIO', 71: 'TRENES', 72: 'ACUARIO' };
function edif5(n, i, j) {
  const x = i - n.ci, y = j - n.cj; if (x == -1 || y == -1) return 0; if (!x && !y) return 5; const s = SERV5[x + ',' + y]; if (s) return s; const r = r5(i, j, 6), d = Math.max(Math.abs(x), Math.abs(y)) / n.R;
  return r < .07 ? 5 : n.g && r < .07 + (1 - d) * (.25 + n.g * .15) ? 10 : r > (n.g ? 1.15 - d * .6 : .55) ? 11 : 2 + (r5(i, j, 8) * 3 | 0);
}
const local5 = (i, j) => { const n = manz5(i, j), t = n && edif5(n, i, j); return SIG5[t] ? [i, j, t, SIG5[t]] : undefined; };
/* Caché por sectores de 24 × 24: celda y tipo */
const cache5 = new Map();
function sec5(cx, cz) {
  const k = cx * 1000 + cz; let s = cache5.get(k); if (s) return s; if (cache5.size > 260) { let q = 0; for (const c of cache5.keys()) { if (q++ > 90) break; cache5.delete(c); } } s = { c: new Uint8Array(576), t: new Uint8Array(576) }; const X = cx * 24, Z = cz * 24;
  for (let b = 0; b < 24; b++) for (let a = 0; a < 24; a++) s.t[b * 24 + a] = tipo5(X + a, Z + b);
  for (let b = 0; b < 24; b++) for (let a = 0; a < 24; a++) {
    const A = X + a, B = Z + b, t = s.t[b * 24 + a]; let v = 0; const cs = cast5(A, B); if (A < 1 || B < 1) v = 1; else if (cs) v = cs[1];
    else if (t == 5) { if (A % 6 > 2 && B % 6 > 2) { v = edif5(manz5(A / 6 | 0, B / 6 | 0), A / 6 | 0, B / 6 | 0); if (v == 5) v = (A + B) % 2 ? 5 : 0; } }
    else if (t == 2 || t > 5) { if (roca5(A, B)) v = 80; else { const h = r5(A, B, 12), f = vn(A / 40, B / 40, 13) > .62; v = h < (t == 9 ? .15 : t == 6 ? 0 : t == 7 ? .006 : t == 8 ? .035 : f ? .12 : .012) ? 5 : 0; } }
    s.c[b * 24 + a] = v;
  }
  cache5.set(k, s); return s;
}
const cel5 = (a, b) => a < 0 || b < 0 || a >= W5 || b >= W5 ? 1 : sec5(a / 24 | 0, b / 24 | 0).c[b % 24 * 24 + a % 24], t5 = (a, b) => (a |= 0, b |= 0, a < 0 || b < 0 || a >= W5 || b >= W5 ? 0 : sec5(a / 24 | 0, b / 24 | 0).t[b % 24 * 24 + a % 24]);
const vial = (x, y) => { x |= 0; y |= 0; if (!enP(x, y)) return x >= 150 ? y >= 150 : true; const t = t5(x, y); return t == 3 || (t == 5 || t == 4 && !!manz5(x / 6 | 0, y / 6 | 0)) && !cel5(x, y); };
/* Estaciones de tren: [x, y] del andén */
const andenDe = n => n ? { x: 6 * (n.ci + 2) + 4.5, y: 6 * n.cj - 1.5 } : { x: 136.5, y: 148.5 };
const COL5 = ['#2f93c4', '#ecd9a0', '#7ab85e', '#5b5b63', '#8a7a68', '#f4ead2', '#d9c04f', '#d8b27a', '#eef4f8', '#3f8a45', '#a79c8d'];
