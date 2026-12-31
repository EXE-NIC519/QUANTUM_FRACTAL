// Genera src/tierra.js: máscara de continentes de 2° x 2° (Natural Earth, dominio público)
import { readFileSync, writeFileSync } from 'node:fs'; import { feature } from 'topojson-client';
const t = JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json')), f = feature(t, t.objects.land), polys = (f.features || [f]).flatMap(q => q.geometry.type == 'Polygon' ? [q.geometry.coordinates] : q.geometry.coordinates);
const inR = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > y != r[j][1] > y && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const bytes = new Uint8Array(180 * 90 / 8); let n = 0;
for (let b = 0; b < 90; b++) for (let a = 0; a < 180; a++) { const x = -179 + a * 2, y = 89 - b * 2; if (polys.some(p => inR(p[0], x, y) && !p.slice(1).some(h => inR(h, x, y)))) { const k = b * 180 + a; bytes[k >> 3] |= 1 << (k & 7); n++; } }
writeFileSync('src/tierra.js', `/* Continentes en celdas de 2 grados. Generado con tools/tierra.mjs a partir de Natural Earth (dominio público) */\nconst TIERRA = Uint8Array.from(atob('${Buffer.from(bytes).toString('base64')}'), c => c.charCodeAt(0));\n`); console.log('celdas de tierra', n);
