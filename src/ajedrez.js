/* ===== AJEDREZ: reglas completas (enroque, al paso, coronación, tablas) y rival con búsqueda =====
   Casillas 0..63 desde a8. Blancas positivas: 1 peón, 2 caballo, 3 alfil, 4 torre, 5 dama, 6 rey. */
const AJ = (() => {
  const DN = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]], DB = [[1, 1], [1, -1], [-1, 1], [-1, -1]], DR = [[1, 0], [-1, 0], [0, 1], [0, -1]], DQ = [...DB, ...DR];
  const inicio = () => ({ b: Int8Array.from([-4, -2, -3, -5, -6, -3, -2, -4, ...Array(8).fill(-1), ...Array(32).fill(0), ...Array(8).fill(1), 4, 2, 3, 5, 6, 3, 2, 4]), t: 1, c: 15, ep: -1, h: 0 });
  const ok = (f, r) => f >= 0 && f < 8 && r >= 0 && r < 8;
  function atacada(b, q, por) {
    const f = q & 7, r = q >> 3; for (const d of [-1, 1]) if (ok(f + d, r + por) && b[(r + por) * 8 + f + d] == por) return true;
    for (const [x, y] of DN) if (ok(f + x, r + y) && b[(r + y) * 8 + f + x] == 2 * por) return true; for (const [x, y] of DQ) if (ok(f + x, r + y) && b[(r + y) * 8 + f + x] == 6 * por) return true;
    for (const [D, k] of [[DB, 3], [DR, 4]]) for (const [x, y] of D) for (let a = f + x, c = r + y; ok(a, c); a += x, c += y) { const v = b[c * 8 + a]; if (v) { if (v == k * por || v == 5 * por) return true; break; } }
    return false;
  }
  /* Jugadas sin mirar si el rey queda en jaque. Cada una: [desde, hasta, corona] */
  function pseudo(s, cap) {
    const { b, t } = s, L = [];
    for (let q = 0; q < 64; q++) {
      const v = b[q] * t; if (v <= 0) continue; const f = q & 7, r = q >> 3;
      if (v == 1) {
        const y = r - t, fin = y == 0 || y == 7, pon = z => { if (fin) for (const k of cap ? [5] : [5, 4, 3, 2]) L.push([q, z, k * t]); else L.push([q, z, 0]); };
        if ((!cap || fin) && !b[y * 8 + f]) { pon(y * 8 + f); if (!cap && r == (t > 0 ? 6 : 1) && !b[(r - 2 * t) * 8 + f]) L.push([q, (r - 2 * t) * 8 + f, 0]); }
        for (const d of [-1, 1]) if (ok(f + d, y)) { const z = y * 8 + f + d; if (b[z] * t < 0 || z == s.ep) pon(z); }
      } else if (v == 2 || v == 6) { for (const [x, y] of v == 2 ? DN : DQ) if (ok(f + x, r + y)) { const z = (r + y) * 8 + f + x, w = b[z] * t; if (w < 0 || !w && !cap) L.push([q, z, 0]); } }
      else for (const [x, y] of v == 3 ? DB : v == 4 ? DR : DQ) for (let a = f + x, c = r + y; ok(a, c); a += x, c += y) { const z = c * 8 + a, w = b[z] * t; if (w > 0) break; if (w < 0 || !cap) L.push([q, z, 0]); if (w) break; }
    }
    if (!cap) { const k = t > 0 ? 60 : 4, K = t > 0 ? 1 : 4; if (b[k] == 6 * t && s.c & (K | K * 2) && !atacada(b, k, -t)) { if (s.c & K && !b[k + 1] && !b[k + 2] && b[k + 3] == 4 * t && !atacada(b, k + 1, -t)) L.push([k, k + 2, 0]); if (s.c & K * 2 && !b[k - 1] && !b[k - 2] && !b[k - 3] && b[k - 4] == 4 * t && !atacada(b, k - 1, -t)) L.push([k, k - 2, 0]); } }
    return L;
  }
  const PIERDE = q => q == 60 ? 3 : q == 63 ? 1 : q == 56 ? 2 : q == 4 ? 12 : q == 7 ? 4 : q == 0 ? 8 : 0;
  function mover(s, [d, h, c]) {
    const b = s.b.slice(), v = b[d], peon = Math.abs(v) == 1, come = b[h] || peon && h == s.ep; b[h] = c || v; b[d] = 0; if (peon && h == s.ep) b[h + 8 * s.t] = 0;
    if (Math.abs(v) == 6 && Math.abs(h - d) == 2) { const a = h > d ? d + 3 : d - 4; b[(d + h) / 2] = b[a]; b[a] = 0; }
    return { b, t: -s.t, c: s.c & ~PIERDE(d) & ~PIERDE(h), ep: peon && Math.abs(h - d) == 16 ? (d + h) / 2 : -1, h: come || peon ? 0 : s.h + 1 };
  }
  const jaque = (s, t = s.t) => atacada(s.b, s.b.indexOf(6 * t), -t), legales = s => pseudo(s).filter(m => !jaque(mover(s, m), s.t));
  const pobre = b => { const R = [...b].filter(v => v && Math.abs(v) != 6).map(Math.abs); return !R.length || R.length == 1 && (R[0] == 2 || R[0] == 3); };
  const clave = s => s.b.join('') + s.t + s.c + s.ep;
  const fin = (s, veces = 0) => !legales(s).length ? jaque(s) ? 'mate' : 'ahogado' : s.h >= 100 ? '50 jugadas' : pobre(s.b) ? 'falta de piezas' : veces >= 3 ? 'triple repetición' : '';
  const VAL = [0, 100, 320, 330, 500, 900, 0];
  function valor(s) { let e = 0; for (let q = 0; q < 64; q++) { const v = s.b[q]; if (!v) continue; const t = Math.sign(v), k = v * t, f = q & 7, r = t > 0 ? 7 - (q >> 3) : q >> 3, cen = 3.5 - Math.max(Math.abs(f - 3.5), Math.abs((q >> 3) - 3.5)); e += t * (VAL[k] + (k == 1 ? r * r * 1.6 + cen * 5 : k == 6 ? (r ? -18 * r : f > 4 || f < 3 ? 22 : 0) : k == 5 ? cen * 2 : k == 4 ? (r == 6 ? 18 : 0) : cen * 11 - (r ? 0 : 12))); } return e * s.t; }
  let nodos = 0;
  const orden = (s, L) => L.map(m => { const w = Math.abs(s.b[m[1]]); return [w ? VAL[w] * 10 + 5000 - VAL[Math.abs(s.b[m[0]])] : m[2] ? 4000 : 0, m]; }).sort((a, b) => b[0] - a[0]);
  function calma(s, a, b, d) { nodos++; const e = valor(s); if (e >= b) return e; if (e > a) a = e; if (!d) return a; for (const [, m] of orden(s, pseudo(s, 1))) { if (Math.abs(s.b[m[1]]) == 6) return 99999; const v = -calma(mover(s, m), -b, -a, d - 1); if (v > a) a = v; if (a >= b) break; } return a; }
  function busca(s, d, a, b, ply) {
    if (d <= 0) return calma(s, a, b, 5); nodos++; let hay = false;
    for (const [, m] of orden(s, pseudo(s))) { if (Math.abs(s.b[m[1]]) == 6) return 99999; const v = -busca(mover(s, m), d - 1, -b, -a, ply + 1); if (v == -99999) continue; hay = true; if (v > a) a = v; if (a >= b) break; }
    return hay ? a : jaque(s) ? -(90000 - ply) : 0;
  }
  /* nivel 0 fácil, 1 normal, 2 difícil */
  function elegir(s, nivel) { nodos = 0; const ruido = [130, 25, 4][nivel]; let mejor = null, top = -1e9; for (const [, m] of orden(s, legales(s))) { const v = -busca(mover(s, m), [0, 2, 3][nivel], -1e6, 1e6 > -top + ruido ? -top + ruido : 1e6, 1) + Math.random() * ruido; if (v > top) { top = v; mejor = m; } } return mejor; }
  return { inicio, legales, mover, jaque, fin, clave, elegir, get nodos() { return nodos; } };
})();
