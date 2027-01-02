/* ===== VERSIÓN 24: granja, central de fusión y salas interiores, al sur de la ciudad =====
   Ocupan manzanas enteras. Por adentro no circulan autos. */
for (const [x0, y0, x1, y1] of Z24) { for (let k = SH.length - 1; k >= 0; k--) { const X = 6 * SH[k][0] + 4, Y = 6 * SH[k][1] + 4; if (X >= x0 && X < x1 && Y >= y0 && Y < y1) SH.splice(k, 1); } pinta(x0, y0, x1, y1, 0); }
for (const s of [[9, 13, 73, 'CIENCIA', 'Ciencia', 'Ciencia y Tecnología'], [21, 16, 74, 'CELULARES', '', 'Tienda de celulares'], [22, 15, 75, 'DEPORTES', '', 'Ropa deportiva'], [16, 16, 76, 'ELEGANTE', '', 'Ropa elegante']]) { const k = SH.findIndex(q => q[0] == s[0] && q[1] == s[1]); if (k >= 0) SH.splice(k, 1); SH.push(s); NEW.push(s); block(s[0], s[1], s[2]); }
for (const s of [{ k: 'almacen', r: [56, 182, 70, 192], h: 2.3, pared: '#f3dfb4', zoc: '#2f6b3a', piso: ['#c9b08a', '#a8433a'] }, { k: 'tienda', r: [72, 182, 83, 192], h: 2.3, pared: '#eef1f6', zoc: '#2b3a55', piso: ['#e9edf2', '#d5dce6'] }, { k: 'ciencia', r: [56, 193, 83, 204], h: 2.6, pared: '#e8f4fb', zoc: '#1d6f8f', piso: ['#f4f8fb', '#d6e6f0'] }]) { SALAS.push(s); const [x0, y0, x1, y1] = s.r; pinta(x0, y0, x1, y1, 47); pinta(x0 + 1, y0 + 1, x1 - 1, y1 - 1, 0); TECHO.push({ r: s.r, h: s.h, t: 1 }); }
/* Almacén de Doña Tota: en la versión 23 quedó sobre el final de la pista del aeropuerto */
pinta(59, 185, 67, 186, 48); pinta(57, 183, 58, 184, 48); pinta(68, 185, 69, 189, 48); deco('almac', 63, 185.5);
pinta(74, 185, 80, 186, 48); deco('tda24', 77, 185.5);
/* Mesas de experimentos: dos filas de seis y, al fondo, inteligencia artificial y aeroespacial */
const EST24 = [...Array(14)].map((_, i) => i < 12 ? { i, x: 59 + i % 6 * 4, y: i < 6 ? 195 : 199 } : { i, x: 65 + (i - 12) * 8, y: 202 }); for (const e of EST24) { pinta(e.x - 1, e.y - 1, e.x + 1, e.y, 48); deco('est24', e.x, e.y - .5, e.i); }
/* Granja */
const [GX, GY] = Z24[0]; pinta(GX + 2, GY + 2, GX + 7, GY + 6, 46); pinta(GX + 8, GY + 3, GX + 9, GY + 4, 46); deco('granero', GX + 4.5, GY + 4); deco('silo', GX + 8.5, GY + 3.5); deco('tractor', GX + 10.6, GY + 4.4); deco('molino', GX + 14, GY + 1.6); deco('campo24', GX, GY);
/* Central de fusión */
const FUS = { x: Z24[1][0] + 9, y: Z24[1][1] + 6 }; pinta(FUS.x - 4, FUS.y - 3, FUS.x + 4, FUS.y + 3, 46); pinta(FUS.x - 7, FUS.y - 3, FUS.x - 5, FUS.y - 1, 46); pinta(FUS.x - 7, FUS.y + 1, FUS.x - 5, FUS.y + 3, 46); deco('fusion24', FUS.x, FUS.y);
/* Puente de mando de la nave nodriza (versión 28) */
{ const s = { k: 'puente', r: [43, 175, 53, 182], h: 2.6, pared: '#2b3358', zoc: '#5af0c8', piso: ['#3a4268', '#333a5c'] }; SALAS.push(s); const [x0, y0, x1, y1] = s.r; pinta(x0, y0, x1, y1, 47); pinta(x0 + 1, y0 + 1, x1 - 1, y1 - 1, 0); TECHO.push({ r: s.r, h: s.h }); }
const CONN = [['Motores', 45.5, 178.5, '#ff8c1a'], ['Escudo', 50.5, 178.5, '#5ad0ff'], ['Timón', 48, 176.9, '#e11d74']]; pinta(44, 178, 46, 179, 48); pinta(50, 178, 52, 179, 48); pinta(47, 176, 49, 177, 48); deco('puenteN', 48, 178);
