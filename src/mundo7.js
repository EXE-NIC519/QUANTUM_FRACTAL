/* ===== VERSIÓN 18: vivero y farmacia por dentro ===== */
for (const s of [{ k: 'vivero', r: [6, 202, 28, 210], h: 2.6, pared: '#dff3dc', zoc: '#3f7a2e', piso: ['#c9a777', '#bd9a69'] }, { k: 'farmacia', r: [30, 175, 41, 182], h: 2.2, pared: '#f4fbf8', zoc: '#1f9d55', piso: ['#ffffff', '#dceee6'] }]) { SALAS.push(s); const [x0, y0, x1, y1] = s.r; pinta(x0 - 2, y0 - 1, x1 + 2, y1 + 2, 0); pinta(x0, y0, x1, y1, 47); pinta(x0 + 1, y0 + 1, x1 - 1, y1 - 1, 0); TECHO.push({ r: s.r, h: s.h }); }
pinta(8, 203, 26, 204, 48); pinta(9, 206, 21, 207, 48); deco('vivMesa', 17, 203.5); deco('vivCant', 15, 206.5);
pinta(32, 177, 38, 178, 48); deco('farMost', 35, 177.5); deco('farPres', 32, 179.4);
