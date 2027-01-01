/* ===== BARRIOS NUEVOS: oficios, paseo gastronómico, La Bajada, centro espacial y Luna ===== */
/* [manzana x, manzana y, tipo, cartel, nombre en el mapa ('' = solo en la lista), nombre en la lista] */
const SITIOS = [
  [12, 11, 27, 'VETERINARIA', 'Veterinaria'], [12, 14, 28, 'ARQUITECTURA', 'Arquitectos'], [9, 14, 29, 'BOMBEROS', 'Bomberos'], [12, 22, 30, 'CENTRO VECINAL', 'La Bajada'],
  [17, 14, 31, 'GASTRONOMÍA', '', 'Escuela de gastronomía'], [18, 14, 32, 'HAMBURGUESAS', '', 'Hamburguesería'], [19, 14, 33, 'VEGANO', 'Comidas', 'Comida vegana'],
  [20, 14, 34, 'ITALIANO', '', 'Comida italiana'], [21, 14, 35, 'FRANCÉS', '', 'Comida francesa'], [22, 14, 36, 'PARRILLA', '', 'Comida argentina']];
for (const s of SITIOS) { const k = SH.findIndex(q => q[0] == s[0] && q[1] == s[1]); if (k >= 0) SH.splice(k, 1); SH.push(s); NEW.push(s); block(s[0], s[1], s[2]); }
Object.assign(PISOS, { 27: 2, 28: 4, 29: 2, 30: 1, 31: 3, 32: 1, 33: 2, 34: 2, 35: 2, 36: 1 });
/* La Bajada: barrio con zonas de riesgo, que se puede mejorar entre todos */
const riesgo = (i, j) => i >= 10 && i < 15 && j >= 21 && j < 25, enBajada = (x, y) => riesgo(x / 6 | 0, y / 6 | 0);
deco('zonaRiesgo', 58.4, 126.4); deco('zonaRiesgo', 90.6, 126.4); deco('zonaRiesgo', 73.4, 126.4);
/* Interiores: salón de comidas y cocina escuela */
for (const s of [{ k: 'resto', r: [30, 196, 48, 208], h: 2.3, pared: '#f7ead0', zoc: '#7a3b2a', piso: ['#c98a58', '#bd7e4d'] }, { k: 'cocina', r: [43, 183, 53, 193], h: 2.3, pared: '#eef4f2', zoc: '#1f7a6a', piso: ['#f4f4f0', '#cfe3dc'] }]) { SALAS.push(s); const [x0, y0, x1, y1] = s.r; pinta(x0 - 2, y0 - 2, x1 + 2, y1 + 2, 0); pinta(x0, y0, x1, y1, 47); pinta(x0 + 1, y0 + 1, x1 - 1, y1 - 1, 0); TECHO.push({ r: s.r, h: s.h, t: s.k == 'resto' ? 0 : 1 }); }
pinta(34, 198, 44, 199, 48); deco('mostrador', 39, 198.5); pinta(45, 187, 51, 188, 48); deco('isla', 48, 187.5); deco('hornos', 48, 184.3);
const MESAS = [33.5, 37.5, 41.5, 45.5].flatMap(x => [[x, 202.2], [x, 205]]); for (const [x, y] of MESAS) add('mesaR', x, y);
/* Centro espacial, al oeste del pantano */
const PAD = { x: 23, y: 50 }; pinta(14, 41, 43, 61, 0); pinta(22, 49, 24, 51, 46); pinta(31, 46, 39, 50, 46); deco('plataforma', PAD.x, PAD.y); deco('centroE', 35, 48); deco('cartel', 35, 50.15, { t: 'CENTRO ESPACIAL', h: 2.1, l: 'z', w: 5 });
/* La Luna: un sector aparte de la grilla */
const LUNA = { x: 31, y: 353 }; pinta(8, 330, 54, 376, 0); pinta(30, 344, 32, 346, 46); deco('modulo', 31, 345);
for (let k = 0; k < 26; k++) deco('crater', 10 + rnd(k, 5) * 42, 332 + rnd(k, 9) * 42, .6 + rnd(k, 2) * 1.8); for (let k = 0; k < 44; k++) { const a = k * .1428, q = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); deco('cerro', 31 + Math.cos(a) / q * 22, 353 + Math.sin(a) / q * 22, 1.2 + rnd(k, 3) * 2.2); }
/* Marte: otro sector aparte, debajo de la Luna en la grilla */
pinta(8, 404, 62, 458, 0); pinta(34, 416, 36, 418, 46); deco('modulo', 35, 417); for (let k = 0; k < 50; k++) { const a = k * .1257, q = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); deco('cerroM', 35 + Math.cos(a) / q * 26, 431 + Math.sin(a) / q * 26, 2 + rnd(k, 3) * 3.4); }
for (let k = 0; k < 60; k++) { const x = 11 + rnd(k, 15) * 48, y = 407 + rnd(k, 19) * 48; if (!enR(x, y, 13, 433, 27, 447) && !enR(x, y, 28, 413, 47, 432)) deco('piedraM', x, y, .12 + rnd(k, 12) * .4); }
/* Plaza central: General San Martín al sur y Monumento a la Bandera al norte */
g[82][66] = g[74][66] = 0; pinta(66, 81, 67, 83, 46); pinta(65, 74, 68, 75, 46); deco('sanMartin', 66.5, 82); deco('bandera', 66.5, 74.5);
for (let k = FU.length - 1; k >= 0; k--) if (cell(FU[k].x, FU[k].y) || enR(FU[k].x, FU[k].y, 14, 41, 43, 61)) if (cell(FU[k].x, FU[k].y) >= 27) FU.splice(k, 1);
