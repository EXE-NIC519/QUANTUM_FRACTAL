/* ===== MUNDO GAMER: paseo de homenajes, terreno de bloques y puntos de memes (al noroeste) ===== */
const TB = { x0: 13, y0: 9, x1: 33, y1: 25 }, enTB = (x, y) => enR(x, y, TB.x0, TB.y0, TB.x1, TB.y1), enGamer = (x, y) => enR(x, y, 8, 6, 44, 38);
pinta(8, 6, 44, 38, 0);
/* [tipo, x, y, cartel] */
const JGS = [['hondazo', 12.5, 30, 'PÍO FURIA'], ['dash', 18.5, 30, 'CUBO DASH'], ['zona', 24.5, 30, 'ZONA FINAL'], ['pupo', 30.5, 30, 'PUPO'], ['muroMeme', 36.5, 30, 'MEMES']];
for (const [k, x, y, t] of JGS) { pinta(x - 1, y - 1, x + 2, y + 1, 51); deco(k, x + .5, y); deco('cartel', x + .5, y + 1.06, { t, h: .16, l: 'z', w: 2.6 }); }
for (const x of [13.4, 32.6]) deco('posteB', x, 25.6); deco('cartel', 23, 25.6, { t: 'MUNDO BLOQUE', h: 1.75, l: 'z', w: 4 }); for (const x of [21.1, 24.9]) deco('posteB', x, 25.55);
for (const [x, y] of [[9.5, 34], [15.5, 35.5], [22, 35.5], [28, 35.5], [34, 35.5], [40.5, 34]]) add('banco', x, y); for (const [x, y] of [[10, 28], [40.5, 28], [10, 20], [36.5, 20], [36.5, 12]]) add('arbusto', x, y, (x | 0) % 4);
