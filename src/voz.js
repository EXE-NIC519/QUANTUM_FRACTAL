/* ===== VOZ PROPIA DEL JUEGO =====
   Muchos celulares y visores no traen voz, o la traen y no suena. Esta se fabrica con cuentas: no usa grabaciones ni internet.
   1) textoV: números y signos a palabras. 2) fonV: letras a sonidos, con acento rioplatense. 3) ondaV: sonidos a onda.
   Es una voz robótica y solo habla español. */
const FV = 16000, UNI = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' '), DECV = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'], CENV = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
function numV(n) { n = Math.floor(n); if (n < 30) return UNI[n]; if (n < 100) return DECV[n / 10 | 0] + (n % 10 ? ' y ' + UNI[n % 10] : ''); if (n == 100) return 'cien'; if (n < 1000) return CENV[n / 100 | 0] + (n % 100 ? ' ' + numV(n % 100) : ''); if (n < 1e6) return (n < 2000 ? '' : numV(n / 1000) + ' ') + 'mil' + (n % 1000 ? ' ' + numV(n % 1000) : ''); return String(n).split('').map(c => UNI[+c]).join(' '); }
const textoV = t => String(t).toLowerCase().replace(/(\d)[.](\d{3})\b/g, '$1$2').replace(/\$\s*(\d+)/g, '$1 pesos').replace(/(\d+)\s*%/g, '$1 por ciento').replace(/(\d+):(\d\d)/g, (_, a, b) => `${+a}${+b ? ' y ' + +b : ''}`).replace(/(\d+),(\d+)/g, '$1 coma $2').replace(/\d+/g, d => numV(+d)).replace(/…/g, ',').replace(/[^a-záéíóúüñ.,;:?!¿¡ ]+/g, ' ');
/* [F1, F2, F3, duración en ms, voz, ruido, centro del ruido, ancho del ruido] */
const FONV = { a: [780, 1350, 2550, 95, 1], e: [470, 1950, 2600, 88, 1], i: [290, 2300, 3000, 80, 1], o: [480, 900, 2500, 90, 1], u: [320, 720, 2300, 80, 1], y: [300, 2200, 2900, 48, .8], w: [320, 750, 2300, 48, .8],
  m: [270, 1000, 2200, 68, .34], n: [270, 1550, 2500, 62, .34], N: [270, 2150, 2800, 85, .34], l: [340, 1350, 2700, 58, .5], r: [400, 1450, 2300, 24, .16], b: [280, 850, 2200, 52, .24], d: [290, 1650, 2600, 46, .24], g: [290, 1500, 2300, 50, .24],
  p: [320, 800, 2200, 78, 0, .5, 900, 900, 1], t: [320, 1750, 2650, 74, 0, .55, 3600, 1800, 1], k: [320, 1600, 2300, 80, 0, .6, 1700, 800, 1], c: [300, 1900, 2700, 110, 0, .75, 3000, 1500, 2], s: [320, 1700, 2600, 92, 0, .5, 5600, 2200], S: [320, 1900, 2700, 86, .12, .6, 2900, 1300], f: [320, 1100, 2300, 84, 0, .26, 4200, 5000], j: [420, 1500, 2400, 80, 0, .42, 1700, 1200] };
function palV(w) {
  const V = 'aeiouáéíóúü', sin = c => ({ á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' }[c] || c), R = []; w = w.replace(/^ps/, 's').replace(/sh/g, 'S');
  for (let i = 0; i < w.length; i++) {
    const c = w[i], n = w[i + 1] || '', q = w[i - 1] || ''; let f = c;
    if (V.includes(c)) { const b = sin(c), fuerte = x => 'aeoáéó'.includes(x) && x; if (c == 'i' && fuerte(n) && !'i'.includes(q)) f = 'y'; else if (c == 'u' && (fuerte(n) || n == 'i' || n == 'í')) f = 'w'; else if (c == 'i' && fuerte(q)) f = 'y'; else if (c == 'u' && fuerte(q)) f = 'w'; else { R.push({ f: b, t: 'áéíóú'.includes(c) ? 1 : 0, v: 1 }); continue; } }
    else if (c == 'c') { if (n == 'h') { f = 'c'; i++; } else f = 'eiéí'.includes(n) && n ? 's' : 'k'; }
    else if (c == 'q') { f = 'k'; if (n == 'u') i++; } else if (c == 'g') { if ('eiéí'.includes(n) && n) f = 'j'; else { f = 'g'; if (n == 'u' && 'eiéí'.includes(w[i + 2] || '-')) i++; } }
    else if (c == 'l' && n == 'l') { f = 'S'; i++; } else if (c == 'y') f = n && V.includes(n) ? 'S' : 'i'; else if (c == 'r') { if (n == 'r') { i++; f = 'R'; } else f = !q || 'nls'.includes(q) ? 'R' : 'r'; }
    else if (c == 'h') continue; else if (c == 'v') f = 'b'; else if (c == 'z') f = 's'; else if (c == 'x') { R.push({ f: 'k' }); f = 's'; } else if (c == 'ñ') f = 'N'; else if (c == 'w') f = 'w'; else if (!FONV[c]) continue;
    if (f == 'R') R.push({ f: 'r' }, { f: 'a', x: 1 }, { f: 'r' }, { f: 'a', x: 1 }, { f: 'r' }); else if (f == 'i') R.push({ f, v: 1 }); else R.push({ f });
  }
  const vo = R.filter(o => o.v); if (vo.length && !vo.some(o => o.t) && !/^(el|la|los|las|un|de|del|a|al|y|o|en|con|por|que|se|te|me|mi|tu|su|lo|le|es)$/.test(w)) vo[Math.max(0, vo.length - (/[aeiouns]$/.test(w) ? 2 : 1))].t = 1; return R;
}
/* Una oración entera: los sonidos se encadenan y las resonancias se deslizan de uno a otro */
function ondaV(frase, tono = 1, vel = 1) {
  const preg = /\?/.test(frase), excl = /!/.test(frase), L = []; for (const w of textoV(frase).split(/\s+/)) { const F = palV(w.replace(/[^a-záéíóúüñ]/g, '')); L.push(...F); if (/[,;:]$/.test(w)) L.push({ p: 190 }); } if (!L.some(o => o.f)) return null;
  const PASO = 80, C = { f1: [], f2: [], f3: [], v: [], r: [], rf: [], rb: [], h: [] }, pon = (ms, o) => { for (let k = Math.max(1, Math.round(ms * FV / 1000 / PASO / vel)); k--;) for (const q in C) C[q].push(o[q]); }; let u = FONV.a; pon(30, { f1: 700, f2: 1300, f3: 2500, v: 0, r: 0, rf: 2000, rb: 1000, h: 0 });
  L.forEach((o, i) => {
    if (o.p) return pon(o.p, { f1: u[0], f2: u[1], f3: u[2], v: 0, r: 0, rf: 2000, rb: 1000, h: 0 }); const sg = L[i + 1], B = FONV[o.f], ult = !L.slice(i + 1).some(q => q.v), sv = sg?.f && FONV[sg.f], f = [...B]; if (o.f == 'k' || o.f == 'g' || o.f == 'j') { const a = sv || u; f[1] = clamp(a[1] * 1.08, 800, 2400); if (f[6]) f[6] = clamp(a[1] * 1.15, 950, 2700); }
    const ms = o.x ? 16 : f[3] * (o.t ? 1.28 : 1) * (ult && o.v ? 1.35 : 1), b = { f1: f[0], f2: f[1], f3: f[2], v: o.x ? .5 : f[4] * (o.t ? 1.12 : 1), r: f[5] || 0, rf: f[6] || 2000, rb: f[7] || 1000, h: o.t ? 1 : 0 };
    if (f[8]) { const s = f[8] == 2 ? 48 : ms - 20; pon(s, { ...b, r: 0 }); pon(f[8] == 2 ? 68 : o.f == 't' ? 12 : 18, b); } else pon(ms, b); if (o.v) u = B;
  }); pon(60, { f1: u[0], f2: u[1], f3: u[2], v: 0, r: 0, rf: 2000, rb: 1000, h: 0 });
  const suav = (A, r) => { const n = A.length, S = new Float32Array(n + 1), R = new Float32Array(n); for (let i = 0; i < n; i++) S[i + 1] = S[i] + A[i]; for (let i = 0; i < n; i++) { const a = Math.max(0, i - r), b = Math.min(n, i + r + 1); R[i] = (S[b] - S[a]) / (b - a); } return R; };
  const esc = .94 + (tono - .8) * .36, F = [suav(C.f1, 4), suav(C.f2, 5), suav(C.f3, 5)], V = suav(C.v, 1), N1 = C.r, H = suav(C.h, 8), n = C.v.length, X = new Float32Array(n * PASO), f0 = 112 * Math.pow(tono, 1.7), y = new Float32Array(12), K = new Float32Array(18); let fase = 0, g1 = 0, sem = 7, r1 = 0, r2 = 0, va = 0, na = 0, max = 0, ante = 0;
  const res = (k, f, b) => { const r = Math.exp(-Math.PI * b / FV), c = 2 * r * Math.cos(2 * Math.PI * f / FV), d = -r * r; K[k * 3] = 1 - c - d; K[k * 3 + 1] = c; K[k * 3 + 2] = d; };
  for (let i = 0; i < n; i++) {
    const t = i / n, hz = f0 * (1.1 - t * .2 + H[i] * .2 + (excl ? .1 : 0) + (preg && t > .72 ? (t - .72) * 1.5 : t > .85 ? -(t - .85) * .7 : 0)) * (1 + Math.sin(i * .9) * .008); res(0, F[0][i] * esc, 75); res(1, F[1][i] * esc, 95); res(2, F[2][i] * esc, 150); res(3, 3450 * esc, 220); res(4, C.rf[i], C.rb[i]);
    for (let j = 0; j < PASO; j++) {
      va += (V[i] - va) * .02; na += (N1[i] - na) * (N1[i] > na ? .05 : .03); fase += hz / FV; if (fase >= 1) fase -= 1; const g = fase < .42 ? .5 - .5 * Math.cos(Math.PI * fase / .42) : fase < .6 ? Math.cos(Math.PI * .5 * (fase - .42) / .18) : 0, dg = g - g1; g1 = g; sem = (sem * 1103515245 + 12345) & 0x7fffffff; const ru = sem / 0x40000000 - 1; let s = (dg * 9 + ru * .012) * va;
      for (let k = 0; k < 4; k++) { const o = K[k * 3] * s + K[k * 3 + 1] * y[k * 2] + K[k * 3 + 2] * y[k * 2 + 1]; y[k * 2 + 1] = y[k * 2]; y[k * 2] = o; s = o; }
      const q = ru * .5 + K[13] * r1 + K[14] * r2, z = (q - r2) * na * .2 * (1 - Math.exp(-Math.PI * C.rb[i] / FV)) * 2; r2 = r1; r1 = q; const e = (s - ante * .92) * 4 + z * 2; ante = s; X[i * PASO + j] = e; if (e > max) max = e; else if (-e > max) max = -e;
    }
  }
  if (max) for (let i = 0; i < X.length; i++) X[i] = Math.tanh(X[i] / max * 1.5) * .9; return X;
}
/* Cola de oraciones: se fabrica una por vez para no trabar el dibujo */
let colaV = null; const hablaV = () => !!colaV;
function callaV() { const c = colaV; colaV = null; try { if (c?.s) { c.s.onended = null; c.s.stop(); } } catch (e) { } }
function hablaJ(t, tono = 1, vel = 1) {
  if (!ac) initSound(); if (!ac) return false; if (ac.state != 'running') ac.resume?.(); callaV(); const c = colaV = { L: String(t).slice(0, 420).match(/[^.?!]+[.?!]*/g) || [], s: null };
  const sigue = () => { if (colaV != c) return; const f = c.L.shift(); if (!f || !snd) { colaV = null; return; } if (f == 'risa') return void suenaR(c, sigue); const X = ondaV(f, tono, vel); if (!X) return sigue(); const b = ac.createBuffer(1, X.length, FV), s = ac.createBufferSource(), g = ac.createGain(); b.copyToChannel(X, 0); s.buffer = b; g.gain.value = .75; s.connect(g).connect(ac.destination); s.onended = sigue; c.s = s; s.start(); }; sigue(); return true;
}
addEventListener('pointerdown', () => { if (ac && ac.state != 'running') ac.resume?.(); }, true);

/* ===== VOCES GRABADAS =====
   Frases fijas dichas por una voz sintética libre (Kokoro, licencia Apache 2.0) y tres risas de dominio público (CC0). Cómo se hacen: carpeta voces/.
   Cada grabación ocupa un tramo del texto base64 de #vocesA: se abre recién cuando hace falta. */
const VOCES = /*VOCES*/[], bancoV = new Map(), claveV = t => llano(t).replace(/[^a-z0-9?]+/g, ' ').trim(); { let i = 0; for (const [t, g, n] of VOCES) { const k = g == 'r' ? t : claveV(t), o = bancoV.get(k) || {}; const l = Math.ceil(n / 3) * 4; o[g] = [i, l]; bancoV.set(k, o); i += l; } }
let textoB = null; const memoB = new Map();
function audioB(d) {
  let q = memoB.get(d[0]); if (q) return q; textoB ??= $('vocesA')?.textContent || ''; q = new Promise(ok => { try { const t = atob(textoB.substr(d[0], d[1])), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); ac.decodeAudioData(u.buffer, ok, () => ok(null))?.catch?.(() => ok(null)); } catch (e) { ok(null); } });
  if (memoB.size > 24) memoB.delete(memoB.keys().next().value); memoB.set(d[0], q); return q;
}
/* Qué oraciones del texto están grabadas. Con tono de mujer (1,1 o más) se prefiere esa voz */
function frasesB(t, tono) {
  const a = tono >= 1.1 ? 'f' : 'm', busca = s => { const o = bancoV.get(claveV(s)); return o && (o[a] || o.f || o.m); }, L = []; let todo = true;
  for (const s of String(t).match(/[^.!?…]+[.!?…]*/g) || []) { if (!claveV(s)) continue; const d = busca(s); if (d) { L.push(d); continue; } const P1 = s.includes(':') ? s.split(':').map(busca).filter(Boolean) : []; L.push(...P1); todo = false; } return { L, todo: todo && L.length > 0 };
}
/* Más lento o más rápido sin cambiar el tono: se superponen pedacitos buscando dónde encajan mejor */
function estiraB(X, v, fs) {
  const N = fs * .03 | 0, H = N >> 1, B = N >> 2, n = Math.max(1, Math.floor((X.length / v - N) / H)), Y = new Float32Array((n + 1) * H + N), W = Float32Array.from({ length: N }, (_, i) => .5 - .5 * Math.cos(6.2832 * i / N)); let sig = 0;
  for (let k = 0; k < n; k++) { const c = k * H * v | 0; let m = -1e9, e = c; if (k) for (let d = -B; d <= B; d += 4) { const a = c + d; if (a < 0 || a + N > X.length || sig + H > X.length) continue; let s = 0; for (let i = 0; i < H; i += 8) s += X[a + i] * X[sig + i]; if (s > m) { m = s; e = a; } } for (let i = 0; i < N && e + i < X.length; i++) Y[k * H + i] += X[e + i] * W[i]; sig = e + H; } return Y;
}
function suenaB(b, tasa, vol, fin) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = tasa; g.gain.value = vol; s.connect(g).connect(ac.destination); s.onended = fin; s.start(); return s; }
function hablaB(L, tono = 1, vel = 1) {
  if (!ac) initSound(); if (!ac) return false; if (ac.state != 'running') ac.resume?.(); callaV(); const c = colaV = { L: [...L], s: null }, tasa = clamp(1 + ((tono >= 1.1 ? tono - 1.27 : tono - .92) * .45), .93, 1.07);
  const sigue = async () => { if (colaV != c) return; const d = c.L.shift(); if (!d || !snd) { colaV = null; return; } if (d == 'risa') { await suenaR(c, sigue); return; } let b = await audioB(d); if (colaV != c) return; if (!b) return sigue(); if (vel != 1) { const Y = estiraB(b.getChannelData(0), vel, b.sampleRate); b = ac.createBuffer(1, Y.length, b.sampleRate); b.copyToChannel(Y, 0); } c.s = suenaB(b, tasa, 1, sigue); }; sigue(); return true;
}
/* Risas: una sola o varias juntas, cada vez en otro orden y con otro tono */
async function suenaR(c, fin) { const K1 = mezcla(['risa0', 'risa1', 'risa2']).slice(0, c.n || 2), R = await Promise.all(K1.map(k => audioB(bancoV.get(k).r))); if (colaV != c) return; let f = 0; const B = R.filter(Boolean); if (!B.length) return fin(); c.R = B.map((b, i) => { const s = suenaB(b, .94 + Math.random() * .14, .6, () => ++f == B.length && fin()); return s; }); c.s = { stop() { c.R.forEach(s => { s.onended = null; s.stop(); }); } }; }
let nRisa = 0; const hayR = () => !!bancoV.get('risa0')?.r;
function rie(n = 2) { if (!snd) return; nRisa++; if (!hayR() || !ac) return risa(); if (colaV) { colaV.n = n; colaV.L.push('risa'); return; } const ya = () => { if (!colaV && snd) { const c = colaV = { L: [], s: null, n }; suenaR(c, () => { if (colaV == c) colaV = null; }); } }; sisU ? setTimeout(ya, 1600) : ya(); }
