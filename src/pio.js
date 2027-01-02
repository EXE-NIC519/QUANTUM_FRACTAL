/* ===== PÍO FURIA: 120 niveles en 12 mundos =====
   Los 5 primeros están dibujados a mano en gamer.js. El resto se arma por código a partir de una semilla por nivel:
   cada semilla de SEMP se eligió probando que la torre no se caiga sola y que el nivel se pueda ganar (test/pio.cjs lo repite). */
const MUNP = [['Pradera', '#6cc3f2', '#dff4ff', '#9ed08a', '#5fa04a'], ['Playa', '#3fb6e8', '#fff3cf', '#7fd6e0', '#ecd08a'], ['Bosque', '#5aa7a0', '#d8f0d0', '#4f8f56', '#37693c'], ['Desierto', '#f2a65a', '#ffe9c0', '#dba35c', '#c98642'], ['Montaña', '#7f9fd0', '#eef4ff', '#a9b6c8', '#73849a'], ['Nieve', '#9fc8ee', '#ffffff', '#dbeaf6', '#f2f8fd'], ['Ciudad', '#8a6fc0', '#ffc9b0', '#6a5a90', '#4a4664'], ['Selva', '#2f9a6a', '#e0f6b0', '#2c7a4a', '#215a38'], ['Volcán', '#4a1f3a', '#ff8a4a', '#7a2f32', '#4a2028'], ['Noche', '#141a4a', '#5a4fa0', '#26306a', '#1c2450'], ['Galaxia', '#0c0a2a', '#7a3fa0', '#3a2a70', '#55409a'], ['Castillo final', '#2a1030', '#d84a5a', '#5a2444', '#3a1830']];
const mundoP = i => MUNP[Math.min(MUNP.length - 1, i / 10 | 0)];
const SEMP = /*SEMP*/'0470b2ee0mxr0fc6694znshjap727gg0hvqw55huc27cus2t50ke5cx3ie4e2sovft56lbb1lk3p99nl5cu02jdlrmqdz0hld4auy9j4qncc98ii1vr';
const azarP = s => { let a = (s * 2654435761 ^ 0x9e3779b9) >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
function pioArma(i, s) {
  const w = i / 10 | 0, R = azarP(i * 97 + s * 7919 + 11), E = a => a[R() * a.length | 0], n = (a, b) => Math.round(a + R() * (b - a)), B = [], pon = (x, y, a, h, m) => B.push([Math.round(x), y, a, h, m]), Z = (x, y) => pon(x, y, 34, 32, 'z');
  const mat = () => { const r = R(); return r < .12 + w * .045 ? 'p' : r < .72 ? 'm' : 'v'; };
  /* Cada pieza recibe dónde empieza y devuelve el ancho que ocupa */
  const PZ = {
    suelto(x) { Z(x + 17, 0); return 34; },
    torre(x) { const k = n(1, w > 4 ? 3 : 2); let y = 0; for (let q = 0; q < k; q++) { const h = n(34, 54); pon(x + 23, y, 46 - q * 6, h, mat()); y += h; } Z(x + 23, y); return 46; },
    mesa(x) { const h = n(44, 84), a = n(88, 112), m = mat(); pon(x + 10, 0, 20, h, m); pon(x + a - 10, 0, 20, h, m); pon(x + a / 2, h, a + 8, 16, mat()); Z(x + a / 2, h + 16); if (R() < .3 + w * .05) Z(x + a / 2, 0); else if (w > 1 && R() < .5) pon(x + a / 2, 0, 30, 34, 't'); return a + 4; },
    casa(x) { const h = n(50, 74), a = n(112, 132), m = mat(), m2 = mat(), h2 = n(44, 58); pon(x + 11, 0, 22, h, m); pon(x + a - 11, 0, 22, h, m); pon(x + a / 2, h, a + 8, 16, mat()); pon(x + 22, h + 16, 18, h2, m2); pon(x + a - 22, h + 16, 18, h2, m2); pon(x + a / 2, h + 16 + h2, a - 16, 14, mat()); Z(x + a / 2, h + 16); R() < .5 ? Z(x + a / 2, h + 30 + h2) : Z(x + a / 2, 0); return a + 4; },
    muro(x) { const h = n(60, 76 + w * 4); pon(x + 13, 0, 26, h, R() < .4 + w * .05 ? 'p' : 'm'); Z(x + 50, 0); return 68; },
    barril(x) { pon(x + 15, 0, 30, 34, 't'); Z(x + 52, 0); return 70; },
    escalon(x) { const h = n(36, 48); pon(x + 20, 0, 40, h, mat()); pon(x + 62, 0, 40, h, mat()); pon(x + 62, h, 36, h - 6, mat()); Z(x + 20, h); Z(x + 62, h * 2 - 6); return 84; }
  };
  const L = w < 1 ? ['suelto', 'torre', 'mesa', 'muro', 'escalon'] : w < 3 ? ['torre', 'mesa', 'muro', 'escalon', 'casa', 'barril'] : ['torre', 'mesa', 'mesa', 'muro', 'escalon', 'casa', 'casa', 'barril'], tope = w < 2 ? 2 : w < 6 ? 3 : 4; let x = n(w < 3 ? 320 : 290, 345), c = 0;
  while (c < tope && x < 500) { const k = E(L), a = { suelto: 34, torre: 46, mesa: 116, casa: 136, muro: 68, barril: 70, escalon: 84 }[k]; if (x + a > 585) { if (x + 46 > 585) break; x += PZ.torre(x) + n(14, 34); c++; continue; } x += PZ[k](x) + n(14, 34); c++; }
  const zs = B.filter(b => b[4] == 'z').length, tipos = w < 1 ? 'rra' : w < 2 ? 'raz' : w < 5 ? 'razn' : 'raznng'; let aves = ''; for (let q = clamp(zs + (w < 4 ? 2 : 1), 3, 6); q--;) aves += E(tipos); if (B.filter(b => b[4] == 'p').length > 1 && !/[ng]/.test(aves)) aves = 'n' + aves.slice(1); return [aves, B];
}
[...SEMP].forEach((c, k) => PIOS.push(pioArma(k + 5, parseInt(c, 36))));
/* Estrellas de cada nivel, guardadas como un texto de números */
const estrP = (i, e) => { const a = [...(recG.pe || '').padEnd(i + 1, '0')]; a[i] = Math.max(+a[i], e); recG.pe = a.join(''); }, deP = i => +(recG.pe || '')[i] || 0;
function nivelesPio() {
  const g = recG.pio | 0, t = [...(recG.pe || '')].reduce((a, c) => a + +c, 0), sig = Math.min(g, PIOS.length - 1);
  abrir('Pío Furia', `<p>Los zapallos ladrones se llevaron los huevos. Estirá la gomera y recuperalos.</p><p>Ganaste ${Math.min(g, PIOS.length)} de ${PIOS.length} niveles. Estrellas: ${t} de ${PIOS.length * 3}.</p>`, [[g >= PIOS.length ? 'Jugar el último' : 'Seguir: nivel ' + (sig + 1), () => pio(sig), '', 'gr'], ...MUNP.map((m, w) => [`${w + 1}. ${m[0]}`, () => w * 10 <= g ? mundoPio(w) : toast(`Primero terminá el mundo ${MUNP[w - 1][0]}.`), g >= w * 10 + 10 ? 'ganado' : w * 10 <= g ? `${g - w * 10} de 10` : 'cerrado']), ['Volver', () => mundoGamer()]]);
}
function mundoPio(w) { const g = recG.pio | 0; abrir(`Mundo ${w + 1}: ${MUNP[w][0]}`, '', [...PIOS.slice(w * 10, w * 10 + 10).map((_, k) => { const i = w * 10 + k, e = deP(i); return [`Nivel ${i + 1}`, () => i <= g ? pio(i) : toast('Primero ganá el nivel anterior.'), e ? '★'.repeat(e) : i < g ? '✓' : i > g ? '🔒' : '', i == g ? 'gr' : '']; }), ['Ver los mundos', () => nivelesPio()]], '', true); }
