/* ===== MUNDO: la misma ciudad del juego original, en el rincón de 481 x 481 celdas donde empezó todo =====
   Cada manzana mide 6x6: 3 de calle + 3 de edificio. 0 = se puede caminar, >0 = sólido. */
const N = 481;
const g = [...Array(N)].map((_, b) => Uint8Array.from({ length: N }, (_, a) =>
  !a || !b || a == N - 1 || b == N - 1 ? 1 :
  a % 6 > 2 && b % 6 > 2 ? ((a / 6 | 0) + (b / 6 | 0)) % 5 == 2 ? ((a + b) % 2 ? 5 : 0) : 2 + ((a / 6 | 0) + 2 * (b / 6 | 0)) % 3 : 0));

const T_PIZZA = 7, T_HELADO = 8;
const block = (i, j, t) => { for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) g[6 * j + 3 + b][6 * i + 3 + a] = t; };

/* Locales de comida: [manzana x, manzana y, tipo, cartel] */
let SH = [];
for (let j = 9; j < 80; j++) for (let i = 9; i < 80; i++) {
  if (i >= 10 && i <= 13 && (j == 12 || j == 13)) continue;            // plaza y casa
  if ((i * 7 + j * 3) % 11 == 4) SH.push([i, j, 7 + (i + j) % 2, (i + j) % 2 ? 'HELADOS' : 'PIZZA']);
}
/* Edificios con función propia: [x, y, tipo, cartel, nombre corto para el mapa] */
const NEW = [
  [15, 12, 14, 'ESCUELA', 'Escuela'], [14, 11, 15, 'SÚPER CUBO', 'Súper'], [15, 14, 16, 'HOSPITAL', 'Hospital'],
  [18, 13, 17, 'AEROLÍNEA CUBO', 'Aerolínea'], [13, 11, 18, 'BARBERÍA', 'Barbería'],
  [11, 16, 19, 'FÁBRICA DE SILLAS', 'Sillas'], [13, 16, 20, 'FÁBRICA DE AUTOS', 'Autos'],
  [15, 16, 21, 'FÁBRICA DE BICIS', 'Bicis'], [17, 16, 22, 'MICROONDAS', 'Microondas'],
  [12, 15, 25, 'CIBER 2003', 'Ciber'], [10, 15, 26, 'BANCO CUBO', 'Banco'], [14, 13, 24, 'EMPLEO', 'Empleo'], [11, 11, 23, 'GIMNASIO', 'Gimnasio'], [17, 11, 23, 'GIMNASIO', 'Gimnasio'], [13, 19, 23, 'GIMNASIO', 'Gimnasio']];
SH = SH.filter(s => !NEW.some(n => n[0] == s[0] && n[1] == s[1]));
SH.push(...NEW);
for (let j = 0; j < 80; j++) for (let i = 0; i < 80; i++) {
  const t = (i * 3 + j * 11) % 17 == 5 ? 11 : (i * 5 + j * 7) % 6 == 2 ? 10 : 0;
  if (t && !(i == 12 && j == 12)) block(i, j, t);
}
for (const [i, j, t] of SH) block(i, j, t);

/* Casa de Tito, con garaje */
const home = (a, b) => a >= 75 && a < 81 && b >= 75 && b < 81;
const nearHome = (a, b) => a > 73.4 && a < 85 && b > 73.4 && b < 82.6;
for (let b = 74; b < 82; b++) for (let a = 74; a < 82; a++)
  g[b][a] = a == 74 || a == 81 || b == 74 || b == 81 || b == 78 && a != 76 && a != 79 || a == 78 && b > 78 ? 6 : 0;
for (const [a, b] of [[81, 76], [74, 79], [79, 81]]) g[b][a] = 12;
for (let b = 74; b < 79; b++) for (let a = 82; a < 85; a++) g[b][a] = a == 84 || b == 78 || b == 74 && a == 84 ? 6 : 0;

/* Plaza, zona verde, playa y pantano */
const plaza = (a, b) => a >= 61 && a < 72 && b >= 73 && b < 84;
for (let b = 73; b < 84; b++) for (let a = 61; a < 72; a++) g[b][a] = 0;
for (const [a, b] of [[62, 74], [66, 74], [70, 74], [62, 78], [70, 80], [62, 82], [66, 82], [70, 82]]) g[b][a] = 5;
for (let b = 1; b < N - 1; b++) for (let a = 1; a < 54; a++) g[b][a] = (a * 7 + b * 13) % 23 == 0 ? 5 : 0;
for (let b = 1; b < 54; b++) for (let a = 44; a < N - 1; a++) g[b][a] = 0;
const pier = (a, b) => a >= 92 && a < 95 && b > 28;
const sea = (a, b) => enP(a, b) ? !t5(a, b) : a >= 54 && b < 40 && !pier(a, b) || oceano(a, b);
const swamp = (a, b) => a >= 44 && a < 54 && b >= 40 && b < 62;
const cell = (a, b) => enP(a, b) ? cel5(a | 0, b | 0) : (g[b | 0] || [])[a | 0] ?? 1;

/* Objetos fijos (con colisión) */
const FU = [], add = (kind, x, y, v = 0) => FU.push({ kind, x, y, v });
add('sofa', 75.4, 75.5); add('tele', 80.6, 75.5); add('mesa', 80.5, 77.4); add('cama', 75.5, 80.5);
add('ropero', 75.4, 79.4); add('inodoro', 80.6, 80.5); add('lavatorio', 80.6, 79.4); add('fuente', 66.5, 78.5);
for (const [a, b] of [[64.5, 76.5], [68.5, 76.5], [64.5, 80.5], [68.5, 80.5]]) add('banco', a, b);
for (let j = 9; j < 18; j += 2) for (let i = 9; i < 18; i++) if (!plaza(6 * i + 4.5, 6 * j + 2.7)) add('banco', 6 * i + 4.5, 6 * j + 2.7);
for (let b = 63; b < 105; b++) for (let a = 31; a < 54; a++) if ((a * 5 + b * 11) % 19 == 0 && !g[b][a]) add('arbusto', a + .5, b + .5, (a + b) % 4);
[[62, 76], [62, 80], [64, 74], [68, 74], [71, 76], [71, 80], [64, 82], [68, 82], [64, 75], [69, 81], [69, 75], [63, 81]].forEach(([a, b], i) => add('arbusto', a + .5, b + .5, i % 4));
for (const [a, b] of [[65.2, 77.2], [67.8, 77.2], [65.2, 79.8], [67.8, 79.8]]) add('maceta', a, b);
['#e8403a', '#3f7fd9', '#f2b134', '#39a86b', '#ff3fa4', '#7b4fb5', '#e8403a', '#3f7fd9'].forEach((c, i) => add('sombrilla', 62 + i * 5.5 + (i % 2) * 1.5, 43.5 + (i * 3) % 8, c));
add('torre', 70, 41); add('torre', 100, 41);
add('cartelTren', 95.6, 81.5); add('cartelTren', 95.6, 55.5);

/* Paradas y lugares fijos */
const STA = [[97.5, 81.5, 'Centro'], [97.5, 55.5, 'Playa']];
const center = q => [6 * q[0] + 4.5, 6 * q[1] + 4.5];
const MUSEO = [8, 11], front = q => q[2] == 62 ? [52.5, 72.6] : [6 * q[0] + 4.5, 6 * q[1] + 2.4];
const snapRoad = v => 6 * Math.round((v - 1.5) / 6) + 1.5;
const pick = a => a[Math.random() * a.length | 0];
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
