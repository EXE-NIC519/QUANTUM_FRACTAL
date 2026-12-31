/* ===== VILLA OLÍMPICA, TERRENOS NUEVOS Y LOCALES DE OFICIOS ===== */
let estac = 'verano', navi = false;
/* Estaciones: solo cambian el barrio, no las ciudades del mundo ni la Luna */
const enBarrio = (x, y) => enP(x, y) || x < 150 && y < 210 && !(x < 54 && y > 156);
const pasto = c => ({ otono: { '#6aa84f': '#b8973f', '#69a850': '#bd9a42', '#86c364': '#d9822b' }, primavera: { '#6aa84f': '#76c353', '#69a850': '#76c353', '#86c364': '#ff9ec4' }, invierno: { '#6aa84f': '#a9b59a', '#69a850': '#a9b59a', '#86c364': '#c9d2bf' } })[estac]?.[c] || c;
const COPA = { otono: [['#d9632a', '#ee8a35', '#b9481f'], ['#e8b030', '#f4c84a', '#cc9220'], ['#b5362a', '#cf4d36', '#932a22']], primavera: [['#ff9ec4', '#ffb9d5', '#ee82ae'], ['#8f6fd0', '#a98be0', '#7a59bd'], ['#66b84a', '#7fce5e', '#52a03c']] };
const VILLA = { x0: 5, y0: 63, x1: 30, y1: 79 }, enVilla = (x, y) => enR(x, y, VILLA.x0, VILLA.y0, VILLA.x1, VILLA.y1);
pinta(4, 62, 31, 79, 0); deco('podio', 17.5, 66); deco('pebetero', 21.5, 65.6); deco('stand', 9, 65.4, 'tiro'); deco('stand', 26.2, 65.4, 'arco'); deco('cartel', 9, 66.45, { t: 'TIRO', h: 1.5, l: 'z', w: 2.4 }); deco('cartel', 26.2, 66.45, { t: 'ARQUERÍA', h: 1.5, l: 'z', w: 2.6 });
for (const x of [14.4, 20.6]) deco('posteB', x, 64.2); deco('cartel', 17.5, 64.2, { t: 'VILLA OLÍMPICA', h: 1.75, l: 'z', w: 6 }); for (const x of [8, 12, 23, 27]) add('banco', x, 68.6);
/* Terrenos para construir. El primero es Mundo Bloque */
const TBS = [{ k: 'bloque', n: 'Mundo Bloque', ...TB, ir: [23, 27.4, -1.57] }, { k: 'nuevo', n: 'Barrio Nuevo', x0: 45, y0: 9, x1: 53, y1: 35, ir: [49, 37.6, -1.57] }, { k: 'playa', n: 'Playa', x0: 122, y0: 42, x1: 140, y1: 52, ir: [131, 53.2, -1.57] }, { k: 'luna', n: 'La Luna', x0: 14, y0: 356, x1: 26, y1: 368 }, { k: 'marte', n: 'Marte', x0: 14, y0: 434, x1: 26, y1: 446 }];
const tbDe = (x, y, m = 0) => TBS.find(t => x >= t.x0 - m && x < t.x1 + m && y >= t.y0 - m && y < t.y1 + m);
pinta(44, 6, 54, 38, 0); pinta(121, 41, 141, 53, 0); for (const x of [46.2, 51.8]) deco('posteB', x, 35.5); deco('cartel', 49, 35.5, { t: 'BARRIO NUEVO', h: 1.75, l: 'z', w: 4.4 });
for (let k = DE.length - 1; k >= 0; k--) if ((DE[k].kind == 'crater' || DE[k].kind == 'cerro') && tbDe(DE[k].x, DE[k].y, 3)) DE.splice(k, 1); for (let k = FU.length - 1; k >= 0; k--) if (tbDe(FU[k].x, FU[k].y)) FU.splice(k, 1);
/* Locales de oficios */
for (const s of [[14, 12, 52, 'COMISARÍA', 'Comisaría'], [16, 14, 53, 'CORREO', '', 'Correo'], [14, 14, 54, 'TALLER', '', 'Taller técnico'], [15, 15, 55, 'RECICLADO', '', 'Planta de reciclado'], [11, 15, 56, 'PANADERÍA', '', 'Panadería'], [16, 13, 57, 'COLECTIVOS', '', 'Terminal de colectivos'], [10, 14, 58, 'VIVERO', '', 'Vivero y huerta'], [16, 15, 59, 'LABORATORIO', '', 'Laboratorio']]) { const k = SH.findIndex(q => q[0] == s[0] && q[1] == s[1]); if (k >= 0) SH.splice(k, 1); SH.push(s); NEW.push(s); block(s[0], s[1], s[2]); }
Object.assign(PISOS, { 52: 2, 53: 2, 54: 1, 55: 1, 56: 2, 57: 1, 58: 1, 59: 3 });
