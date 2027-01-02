/* ===== VERSIÓN 28: el dron compañero te cuida y videos en la compu del ciber =====
   El dron solo actúa si hay peligro cerca: pandillas con ganas de robar o extraterrestres. No apunta a vecinos, animales ni policías. */
const DROM = { taser: ['Chispazo', 'Un cosquilleo eléctrico de dibujito. Frena a un pandillero por carga y demora a los extraterrestres.'], laser: ['Láser', 'Les derrite los cordones a los pandilleros que estén juntos y gasta dos cargas. A los extraterrestres les pega más fuerte.'], off: ['Descansar', 'El dron te acompaña, pero no dispara.'] };
let droM = 'taser', droB = 3, droR = 0, droC = 0, droT = null;
const posDr = () => ({ x: P0.vx - Math.cos(P0.va - .9) * .55, y: P0.vy - Math.sin(P0.va - .9) * .55, z: groundY(P0.vx, P0.vy) + alt + 1.25 }), hayDr = () => nivA() >= 3 && !(drive || sail || vuelo || dive || cohete || viaj8 || sala(p.x, p.y) || camFija);
const libreDr = (o, z) => { const d = posDr(); for (let k = 1; k < 8; k++) if (tapado(d.x + (o.x - d.x) * k / 8, d.y + (o.y - d.y) * k / 8, d.z + (z - d.z) * k / 8)) return false; return true; };
function tiroDr(o, z, m = droM) { droT = { x: o.x, y: o.y, z, m, t: .45 }; if (m == 'laser') { beep(1500, .18, 'sawtooth', 0, .04); beep(600, .2, 'sine', .05, .05); } else for (let k = 0; k < 4; k++) beep(900 + k % 2 * 500, .05, 'square', k * .06, .04); for (let n = 0; n < 7; n++) chispa({ x: o.x, y: o.y, z, vx: Math.random() * 3 - 1.5, vy: Math.random() * 3 - 1.5, vz: Math.random() * 2, c: m == 'laser' ? '#ff6a8a' : '#ffe14a', k: 'luz', s: .08, T: .5 }); }
function pasoDr() {
  if (droB < 3 && ++droR >= 500) { droR = 0; droB++; } if (droC > 0) droC--; if (droM == 'off' || droC > 0 || !hayDr()) return;
  if (inv) { const z = o => alZ(o), o = inv.al.filter(o => !(o.nac > 0) && Math.hypot(o.x - p.x, o.y - p.y) < 8 && libreDr(o, z(o))).sort((a, b) => dist(a, p) - dist(b, p))[0]; if (!o) return; droC = 50; tiroDr(o, z(o)); if (droM == 'taser') o.cd = (o.cd || 0) + 60; return golpeA(o, droM == 'laser' ? 2 : 1); }
  const c = droM == 'laser' ? 2 : 1; if (droB < c || alt > 2 || lejos(p.x, p.y)) return; const o = gang.find(o => !o.preso && dist(o, p) < 3.2 && libreDr(o, .6)); if (!o) return;
  droB -= c; droC = 40; tiroDr(o, .6); for (const q of droM == 'laser' ? gang.filter(q => !q.preso && dist(q, o) < 1.8) : [o]) q.preso = 3000; speak(o, droM == 'laser' ? pick(['¡Me derritió los cordones!', '¡Ese dron no juega!']) : pick(['¡Ay, se me pararon los pelos!', '¡Me dejó peinado de científico!']));
  if (robo && !patr) { gain(robo.sum); toast(`Tu dron recuperó los $${robo.sum}. Carga: ${droB} de 3.`, 'bien'); robo = null; } else toast(`Tu dron te cuidó. Carga: ${droB} de 3.`, 'bien');
}
function menuDr(m) {
  const n = nivA(); if (n < 3) return abrir('Dron guardián', `<p>Lo ganás en el nivel 3. Estás en el nivel ${n}: te faltan ${xpDe(3) - ave.xp} puntos de experiencia.</p>`, [['Ver desafíos', () => avent(), '', 'gr'], ['Cerrar', cerrar]]);
  abrir('Dron guardián', `<p>${m || 'Si se acerca una pandilla o un extraterrestre, el dron te defiende solo. No lastima a nadie: los hace rendirse.'}</p><p><b>${DROM[droM][0]}:</b> ${DROM[droM][1]}</p><p><b>Carga: ${droB} de 3.</b> Recupera una cada 20 segundos.</p>`, [...Object.entries(DROM).map(([k, q]) => [q[0], () => { droM = k; beep(700, .1); save(); menuDr(); }, droM == k ? 'elegido' : '', droM == k ? 'elige' : '']), ...(droM == 'off' ? [] : [['Probar el disparo', () => { cerrar(); if (!hayDr()) return toast('Salí a la calle y a pie para probarlo.'); tiroDr({ x: p.x + Math.cos(camYaw) * 4, y: p.y + Math.sin(camYaw) * 4 }, alt + .7); }, '', 'gr']]), ['Cerrar', cerrar]]);
}
function dibujaDr(dt) {
  if (!droT) return; droT.t -= dt; if (droT.t <= 0 || !hayDr()) return void (droT = null); const a = posDr(), b = droT, x = b.x - a.x, y = b.y - a.y, z = b.z - a.z, L = Math.hypot(x, y, z), w = Math.atan2(y, x), e = Math.asin(z / L);
  if (b.m == 'laser') { at(a.x, a.z, a.y, w, 1, e); P('luz', L / 2, 0, 0, L, .04, .04, '#fff'); P('luz', L / 2, 0, 0, L, .1, .1, '#ff3a5a'); return; }
  let u = [0, 0, 0]; for (let k = 1; k < 8; k++) { const f = k / 7, j = k < 7 ? .16 : 0, v = [x * f + (Math.random() - .5) * j, y * f + (Math.random() - .5) * j, z * f + (Math.random() - .5) * j], d = v.map((c, i) => c - u[i]), l = Math.hypot(...d); at(a.x + (u[0] + v[0]) / 2, a.z + (u[2] + v[2]) / 2, a.y + (u[1] + v[1]) / 2, Math.atan2(d[1], d[0]), 1, Math.asin(d[2] / l)); P('luz', 0, 0, 0, l, .05, .05, k % 2 ? '#ffe14a' : '#bff4ff'); u = v; }
}
const pasoNuevo16 = pasoNuevo; pasoNuevo = function () { pasoNuevo16(); pasoDr(); };
const dibujaNuevo19 = dibujaNuevo; dibujaNuevo = function (dt, who, dd, R) { dibujaNuevo19(dt, who, dd, R); dibujaDr(dt); };
const guarda23 = () => ({ droM }); function carga23(s) { droM = Object.hasOwn(DROM, s?.droM) ? s.droM : 'taser'; droB = 3; droR = droC = 0; droT = null; }
/* --- Videos: YouTube no se puede meter adentro del juego, así que la compu abre su página en otra pestaña --- */
const VIDT = ['Cómo funciona la fusión nuclear', 'Lanzamiento de cohetes', 'Experimentos caseros de ciencia', 'Cómo aprende una inteligencia artificial', 'Ajedrez para principiantes', 'Animales de la Patagonia'], ytU = t => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(t.trim().slice(0, 100));
function videos() {
  save(); const A = (u, t, c = '') => `<a class="enl ${c}" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
  venta('Videos', `<p>Se abre YouTube afuera del juego y necesita internet. Tu partida ya quedó guardada. Si sos menor, miralo con un adulto.</p><input id="ytq" type="search" maxlength="100" placeholder="¿Qué querés ver?" aria-label="Buscar un video" enterkeyhint="search">${A('https://www.youtube.com/', 'Buscar en YouTube', 'gr')}<p>Ideas para ver:</p>${VIDT.map(t => A(ytU(t), t)).join('')}${A('https://www.youtubekids.com/', 'YouTube Kids, para los más chicos')}`, [['Volver', () => escritorio()]]);
  const i = $('ytq'), a = document.querySelector('.enl.gr'); i.oninput = () => a.href = i.value.trim() ? ytU(i.value) : 'https://www.youtube.com/'; i.onkeydown = e => { e.stopPropagation(); if (e.key == 'Enter') { e.preventDefault(); a.click(); } };
}
