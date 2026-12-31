/* ===== PANTALLA, CONTROLES Y MINIJUEGOS ===== */
/* Retrato de Tito: el dibujo del juego original */
function retrato(cv) { const x = cv.getContext("2d"), W = 240, H = 180, r = (c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h); }; x.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
const P=(c,pts)=>{x.fillStyle=c;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()},L=(pts,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
r('#3a2a5e',0,0,W,H);P('#1f2a44',[[30,180],[50,140],[95,128],[145,128],[190,140],[210,180]]);P('#161e33',[[88,130],[120,158],[152,130],[145,122],[95,122]]);L([[108,150],[106,176]],2,'#ddd');L([[132,150],[134,176]],2,'#ddd');
P('#a86f48',[[97,110],[143,110],[145,140],[95,140]]);
P('#c68a5e',[[78,35],[162,35],[166,90],[160,120],[138,140],[102,140],[80,120],[74,90]]);
P('#b57a50',[[74,90],[80,120],[102,140],[104,130],[86,114],[82,92]]);P('#b57a50',[[166,90],[160,120],[138,140],[136,130],[154,114],[158,92]]);
L([[76,88],[82,119],[103,139],[137,139],[158,119],[164,88]],2.5,'#6e4329');L([[86,100],[100,116]],1.5,'#9a6440');L([[154,100],[140,116]],1.5,'#9a6440');L([[120,128],[120,137]],1.5,'#6e4329');
const g2=beard/100;if(g2>.6)P('#2b1b14',[[80,108],[102,132],[138,132],[160,108],[158,122],[140,140+g2*22],[100,140+g2*22],[82,122]]);
for(let i=0;i<g2*420;i++){const a=82+(i*37)%77,b=100+(i*23)%40;if(b>121||a<102||a>138)r('#2b1b14',a,b,2,2)}
L([[96,130],[105,150],[120,158],[135,150],[144,130]],4,'#ffcc33');x.fillStyle='#ffcc33';x.beginPath();x.arc(120,161,6,0,7);x.fill();r('#ffcc33',73,94,4,4);
const e=hair/100;
if(style=='cresta'){P('#2b1b14',[[104,40],[108,16-e*14],[116,28],[122,8-e*8],[130,28],[136,16-e*12],[138,40]]);r('#6b5142',78,36,26,10);r('#6b5142',138,36,24,10)}
else if(style=='rapado')P('#5a4033',[[76,46],[80,32-e*14],[104,24-e*18],[140,25-e*18],[162,36-e*12],[164,48],[140,40],[100,40]]);
else{P('#2b1b14',[[80,44],[82,22-e*16],[108,12-e*14],[146,14-e*12],[164,32-e*8],[158,44],[120,36]]);r('#6b5142',75,46,8,22);r('#6b5142',159,46,8,22)}
if(e>.6)P('#2b1b14',[[78,38],[68,70],[70,70+e*45],[82,82],[84,44]]),P('#2b1b14',[[162,38],[172,70],[170,70+e*45],[158,82],[156,44]]);
L([[87,61],[110,64]],4,'#2b1b14');L([[130,64],[153,61]],4,'#2b1b14');r('#c68a5e',142,56,3,11);for(const a of[93,135]){r('#fff',a,69,13,6);r('#3b2414',a+4,69,6,6)}
L([[120,68],[116,95],[125,97]],2,'#8a5432');L([[104,111],[120,114],[138,109]],3,'#7a3b32')}
const $ = i => document.getElementById(i), panel = $('panel'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let camYaw = -1.57, camPitch = .22, primera = false, dragging = 0, shake = 0, raf = 0, timer = 0, toastT = 0;
const set = (el, t) => { if (el.textContent != t) el.textContent = t; };
function toast(t, cls = '') { const a = $('aviso'); a.textContent = t; a.className = 'ver ' + cls; clearTimeout(toastT); toastT = setTimeout(() => a.className = cls, 2600 + t.length * 35); }

/* Ventanas: botones = [texto, acción, detalle a la derecha, clase] */
function abrir(title, body = '', btns = [], cls = '', two = false) {
  cancelAnimationFrame(raf); clearTimeout(timer); panelOpen = true; stopMove(); panel.hidden = false; $('hoja').className = cls; $('pt').textContent = title; $('pc').innerHTML = body; const B = $('pb'); B.className = two ? 'dos' : ''; B.replaceChildren();
  for (const [t, fn, em, c] of btns) { const b = document.createElement('button'); b.innerHTML = t.startsWith('<') ? t : ''; if (!b.innerHTML) b.append(Object.assign(document.createElement('span'), { textContent: t })); if (em) b.append(Object.assign(document.createElement('em'), { textContent: em })); b.className = c || ''; b.onclick = () => { beep(700, .05); fn(); }; B.append(b); }
  B.querySelector('button')?.focus({ preventScroll: true }); panel.scrollTop = 0;
}
function cerrar() { cancelAnimationFrame(raf); clearTimeout(timer); panel.hidden = true; panelOpen = false; paused = false; document.activeElement?.blur(); }
const salir = ['Salir', cerrar];

/* Don Muzzarella */
function encargo(tel, q = M[m % M.length]) { const l = limite(q); abrir(q.n, `<p>Don Muzzarella: «${q.d}»</p><div class="datos"><span>Premio $${premio()}</span><span>${l ? l + ' segundos' + (q.q > 1 ? ' por entrega' : '') : 'Sin límite de tiempo'}</span><span>Nivel ${nivel()}</span></div>`, [['Aceptar', () => { cerrar(); start(q); if (q.esp) toast('Seguí la luz de color. En el mapa podés pedir un taxi.'); }, '', 'gr'], ['Elegir otro encargo', () => abrir('Encargos del Don', '', [...M.map(o => [o.n, () => encargo(tel, o)]), ['Volver', () => encargo(tel, q)]])], ['Ahora no', cerrar]]); if (!tel) talk(q.d); }
function panelWin(q, r) { abrir('¡Misión cumplida!', `<p>${q.n}: cobraste $${r}. Llevás ${hechas} ${hechas == 1 ? 'encargo hecho' : 'encargos hechos'}.</p>`, [['Otro encargo', () => encargo(1), '', 'gr'], ['Pasear por la ciudad', cerrar]]); }

/* Locales de comida */
const FOOD = { 7: [['Muzza', '#fff3d0'], ['Fugazza', '#d9a0c0'], ['Napolitana', '#d8402a']], 8: [['Frutilla', '#f27ba5'], ['Menta', '#8fd9a8'], ['Chocolate', '#7a4a28']] };
const dibujo = (t, c) => t == 7 ? `<svg class="comida" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" fill="#c9782a"/><circle cx="26" cy="26" r="20" fill="#ffd77a"/>${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${26 + 12 * Math.cos(k * 1.05)}" cy="${26 + 12 * Math.sin(k * 1.05)}" r="4.500" fill="${c}"/>`).join('')}<circle cx="26" cy="26" r="3" fill="#2e7d32"/></svg>` : `<svg class="comida" viewBox="0 0 52 52"><path d="M13 24h26L26 51z" fill="#d9a45b"/><circle cx="26" cy="18" r="14" fill="${c}"/><circle cx="21" cy="13" r="3.500" fill="#fff" opacity=".6"/></svg>`;
function local(s, msg) { const pz = s[2] == 7; abrir(pz ? 'Pizzería' : 'Heladería', `<p>${msg || '¡Bienvenido, Tito! ¿Qué va a ser?'}</p>`, [
  ['Comer algo', () => { if (coins < 10) return local(s, 'No te alcanza. Probá trabajar un turno.'); coins -= 10; beep(500, .15); local(s, '¡Qué rico!'); }, '$10'], ['Trabajar un turno', () => turno(s), 'hasta $50'],
  ['Robar comida', () => { cerrar(); police(); toast('¡Te vieron! Escapá en bici o en auto.', 'mal'); }, 'llaman a la policía'], salir]); }
function turno(s, k = 0, ok = 0) {
  const list = FOOD[s[2]]; if (k == 5) { const r = ok * 8 + (ok == 5 ? 10 : 0); if (r) gain(r); return local(s, `Atendiste bien a ${ok} de 5 clientes. Cobraste $${r}.${ok == 5 ? ' ¡Turno perfecto!' : ''}`); }
  const want = pick(list), lim = 3600 - k * 400, mix = [...list].sort(() => Math.random() - .5); let done = false; const go = good => { if (done) return; done = true; beep(good ? 900 : 180, .2, good ? 'sine' : 'square'); turno(s, k + 1, ok + (good ? 1 : 0)); };
  abrir(`Cliente ${k + 1} de 5`, `<p>«Quiero ${want[0]}, por favor»</p><div class="tiempo"><i></i></div>`, mix.map(q => [dibujo(s[2], q[1]) + `<span>${q[0]}</span>`, () => go(q == want)])); const bar = $('pc').querySelector('i'), t0 = performance.now(); (function f() { const q = 1 - (performance.now() - t0) / lim; bar.style.width = q * 100 + '%'; if (q <= 0) go(false); else if (!done) raf = requestAnimationFrame(f); })();
}
/* Puntería: aguja que va y viene. Sirve para el horno, la fábrica y el gimnasio */
function punteria({ t, txt, b, veces = 1, vel = 1, fin }, k = 0) {
  const w = 26 - k * 3, a = 10 + Math.random() * (80 - w); abrir(t, `<p>${txt}${veces > 1 ? ` Paso ${k + 1} de ${veces}.` : ''}</p><div class="aguja"><u style="left:${a}%;width:${w}%"></u><i></i></div>`, [[b, () => { cancelAnimationFrame(raf); const ok = pos >= a - 1 && pos <= a + w + 1; beep(ok ? 900 : 160, .2, ok ? 'sine' : 'square'); if (!ok) return fin(false); k + 1 < veces ? punteria({ t, txt, b, veces, vel, fin }, k + 1) : fin(true); }, '', 'gr'], salir]);
  const nd = $('pc').querySelector('.aguja i'), t0 = performance.now(); let pos = 0; (function f() { pos = 50 - 50 * Math.cos((performance.now() - t0) / 1000 * 2.6 * vel * (1 + k * .2)); nd.style.left = pos + '%'; raf = requestAnimationFrame(f); })();
}
const horno = () => punteria({ t: 'Horno de barro', txt: 'Sacá la pizza cuando la aguja pase por el verde.', b: '¡Sacar la pizza!', vel: 1.2, fin: ok => { if (ok) gain(15); abrir(ok ? '¡En su punto!' : 'Se quemó', `<p>${ok ? 'Ganaste $15.' : 'La próxima sale.'}</p>`, [['Otra vez', horno, '', 'gr'], salir]); } });
const fabrica = s => punteria({ t: s[4] == 'Microondas' ? 'Fábrica de microondas' : 'Fábrica de ' + s[4].toLowerCase(), txt: 'Ajustá cada pieza cuando la aguja esté en el verde.', b: 'Ajustar', veces: 3, fin: ok => { if (ok) gain(25); abrir(ok ? '¡Producto terminado!' : 'Pieza fallada', `<p>${ok ? 'Cobraste $25.' : 'El capataz te mira serio.'}</p>`, [['Armar otro', () => fabrica(s), '', 'gr'], salir]); } });
/* Memoria */
const ICO = ['🍕', '🍦', '🚲', '🐱'];
function memo(len = 3) {
  const seq = [...Array(len)].map(() => pick(ICO)); abrir('Memorizá el orden', `<div class="memo">${seq.join('')}</div>`, []); let pos = 0; timer = setTimeout(() => { abrir('Tocá en orden', '<div class="memo"></div>', ICO.map(i => [i, () => { const el = $('pc').firstChild; if (i != seq[pos]) { beep(160, .3, 'square'); return abrir('Ese no era', `<p>El orden era ${seq.join(' ')}</p>`, [['Otra vez', () => memo(), '', 'gr'], salir]); } el.textContent += i; if (++pos == len) { const r = len * 4; gain(r); abrir('¡Perfecto!', `<p>Ganaste $${r}. ¿Te animás a ${len + 1}?</p>`, [['Subir a ' + (len + 1), () => memo(len + 1), '$' + (len + 1) * 4, ''], salir]); } }]), '', true); }, 1100 + len * 550);
}
/* Celular */
const nokia = (t, b, l) => abrir(t, b, l, 'nokia');
function celular(msg = '') {
  nokia(`${hhmm()} · 30/12/2003`, msg ? `<p style="margin:0">${msg}</p>` : '', [['Mapa y TaxiCubo', plano, '$5'], ['Planeta Cubo', () => planeta()], ['Amigos', () => menuAmigos()], ['Policía 911', emergencia, robo ? '¡te robaron!' : ''], ['Don Muzzarella', () => on ? celular('Don: «Seguí la luz de color y el mapa».') : encargo(1)], ['Mi trabajo y estudios', carnet], ['Pizza a domicilio', () => { if (coins < 15) return celular('No te alcanza para la pizza.'); coins -= 15; celular('Llegó tu pizza. ¡Riquísima!'); }, '$15'],
  ['Minijuegos', () => nokia('Minijuegos', '', [['Memoria', () => memo()], ['Horno de barro', horno], ['Volver', () => celular()]])], [rain ? 'Parar la lluvia' : 'Hacer llover', () => { rain = rain ? 0 : 1500; cerrar(); }], ['Dormir hasta mañana', () => { tm = 8; hair = Math.min(100, hair + 15); beard = Math.min(100, beard + 20); cerrar(); toast('Nuevo día en Ciudad Cubo.'); }], ['Cerrar', cerrar]]);
}
const hhmm = () => `${tm | 0}:${String(tm % 1 * 60 | 0).padStart(2, '0')}`;
/* Mapa grande con taxi: 2 px por celda en una imagen precalculada */
const mapaBase = (() => { const c = mk(N * 2, N * 2), q = c.getContext('2d'), B = { 7: '#e0402f', 8: '#f27fb0', 10: '#9aa5b1', 11: '#d8b98a', 14: '#ffd23f', 15: '#2c9a5c', 16: '#ffffff', 17: '#3f7fd9', 18: '#6d5fd0', 19: '#b07a4a', 20: '#8494a3', 21: '#5aa878', 22: '#a5788f', 23: '#d6478a', 6: '#8c3f2c', 12: '#8c3f2c' }; for (let b = 0; b < N; b++) for (let a = 0; a < N; a++) { const v = g[b][a], u = a % 6, w = b % 6; q.fillStyle = sea(a, b) ? '#2f93c4' : pier(a, b) && b < 40 ? '#a87848' : swamp(a, b) ? '#5f8a5c' : a >= 54 && b < 54 ? '#ecd9a0' : suelo(a, b) && v != 5 ? (v == 40 || v == 42 || v == 45 ? '#3f6fa8' : v == 43 ? estadioDe(a, b).c : suelo(a, b)[1]) : a < 54 || v == 5 || plaza(a, b) ? (v == 5 ? '#4d8f42' : '#7ab85e') : v > 1 ? B[v] || '#c98f7a' : u > 2 && w > 2 ? '#7ab85e' : '#f4ead2'; q.fillRect(a * 2, b * 2, 2, 2); } return c; })();
function plano(af) {
  if (lejos(p.x, p.y)) return planeta(enCiudad() || undefined);
  af = af === true; const A = af ? 0 : 46, B = af ? 62 : 26, S = 80, H = 98; abrir(af ? 'Afueras' : 'Ciudad Cubo', '<canvas id="plano" width="1040" height="1274" aria-label="Mapa"></canvas><p id="pinfo" style="margin:10px 0 0">Tocá un lugar para ir en TaxiCubo por $5.</p>', [[af ? 'Ver el centro' : 'Ver aeropuerto, universidad y estadios', () => plano(!af)], ['Ver el planeta', () => planeta()], ['Cerrar', cerrar]]);
  const cv = $('plano'), q = cv.getContext('2d'), k = 1040 / S, places = af ? [['Universidad', 42, 68, 42, 76, -1.57], ['Aeropuerto', 42, 97, 53.2, 97.5, 3.14], ['El Ladrillo', 40, 121, 40.5, 110.4, 1.57], ['La Muzza', 40, 145, 40.5, 134.6, 1.57], ['Pista', 13, 116, 53.2, 97.5, 3.14], ['Mi casa', 78, 78, 78.5, 72.5, 1.57]] : [['Mi casa', 78, 78, 78.5, 72.5, 1.57], ['Plaza', 66.5, 78.5, 72.5, 78.5, 3.14], ['Playa', 80.5, 47, 80.5, 55.5, -1.57], ['Crucero', 93.5, 34, 93.5, 41.5, -1.57], ['Tren', 97.5, 81.5, 95.5, 82.5, 0], ['Tren playa', 97.5, 56.5, 95.5, 56.5, 0], ...NEW.map(s => [s[4], ...center(s), ...front(s), 1.57])]; if (on || viaje || emp || junta) places.push(T.x < 54 ? T.y < 85 ? ['Misión', 42, 76, 42, 76, -1.57] : T.y < 110 ? ['Misión', T.x, T.y, 53.2, 97.5, 3.14] : ['Misión', T.x, T.y, 40.5, 110.4, 1.57] : ['Misión', T.x, T.y, snapRoad(T.x), snapRoad(T.y), p.a]);
  q.imageSmoothingEnabled = false; q.drawImage(mapaBase, A * 2, B * 2, S * 2, H * 2, 0, 0, 1040, 1274); const lado = { Barbería: [0, -24], Escuela: [22, 12], Tren: [22, 14], Hospital: [22, 12], Empleo: [0, -24], Bicis: [0, -24], 'Tren playa': [22, 12], Crucero: [22, 12] }; q.font = '400 38px "Lilita One",Impact,sans-serif'; q.lineJoin = 'round';
  for (const [t, x, y] of places) { const X = (x - A) * k, Y = (y - B) * k; if (X < 0 || X > 1040 || Y < 0 || Y > 1274) continue; q.fillStyle = t == 'Misión' ? '#e11d74' : '#2b1b3d'; q.beginPath(); q.arc(X, Y, 12, 0, 7); q.fill(); q.fillStyle = '#fff3da'; q.beginPath(); q.arc(X, Y, 5, 0, 7); q.fill(); q.lineWidth = 8; q.strokeStyle = '#fff3da'; const [lx, ly] = lado[t] || [0, 46]; q.textAlign = lx ? 'left' : 'center'; q.strokeText(t, X + lx, Y + ly); q.fillStyle = t == 'Misión' ? '#e11d74' : '#2b1b3d'; q.fillText(t, X + lx, Y + ly); }
  for (const o of proofs) { q.fillStyle = '#ffd23f'; q.strokeStyle = '#2b1b3d'; q.lineWidth = 4; q.fillRect((o.x - A) * k - 13, (o.y - B) * k - 10, 26, 20); q.strokeRect((o.x - A) * k - 13, (o.y - B) * k - 10, 26, 20); }
  q.save(); q.translate(clamp((p.x - A) * k, 20, 1020), clamp((p.y - B) * k, 20, 1254)); q.rotate(p.a); q.fillStyle = '#e11d74'; q.strokeStyle = '#fff'; q.lineWidth = 6; q.beginPath(); q.moveTo(26, 0); q.lineTo(-17, -17); q.lineTo(-9, 0); q.lineTo(-17, 17); q.closePath(); q.stroke(); q.fill(); q.restore();
  cv.onclick = e => { const r = cv.getBoundingClientRect(), X = A + (e.clientX - r.left) / r.width * S, Y = B + (e.clientY - r.top) / r.height * H, c = places.map(o => [Math.hypot(o[1] - X, o[2] - Y - 1), o]).sort((a, b) => a[0] - b[0])[0]; if (c[0] > 7) return; const o = c[1], no = vuelo || partido ? 'Ahora no podés.' : wanted ? 'El taxi no para con la policía cerca.' : sail || dive ? 'El taxi no llega hasta el agua.' : coins < 5 ? 'No te alcanza para el taxi.' : ''; if (no) return set($('pinfo'), no); abrir('TaxiCubo', `<p>¿Vamos a ${o[0] == 'Misión' ? 'tu objetivo' : '«' + o[0] + '»'}?</p>`, [['Vamos', () => { coins -= 5; drive = bike = false; botones(); teleport(o[3], o[4], o[5]); cerrar(); toast('Llegaste en TaxiCubo.'); }, '$5', 'gr'], ['Volver al mapa', () => plano(af)]]); };
}
/* Pausa y opciones */
let calidad = 'auto';
function pausa() {
  paused = true; abrir('Pausa', '', [['Seguir jugando', cerrar, '', 'gr'], ['Sonido y voces', () => { snd = !snd; prefs(); pausa(); }, snd ? 'Sí' : 'No'], ['Música', () => { mus = !mus; prefs(); pausa(); }, mus ? 'Sí' : 'No'], ['Gráficos', () => { calidad = { auto: 'alta', alta: 'baja', baja: 'auto' }[calidad]; grafica(); prefs(); pausa(); }, { auto: 'Automáticos', alta: 'Altos', baja: 'Livianos' }[calidad]],
  ['Empezar de cero', () => abrir('¿Empezar de cero?', '<p>Se borran la plata y las misiones guardadas.</p>', [['Sí, borrar todo', () => { reset(); save(); updateChunks(p.x, p.y, true); botones(); cerrar(); }], ['No, volver', pausa, '', 'gr']])]]);
}
const prefs = () => { try { localStorage.setItem(KEY + '-op', JSON.stringify({ snd, mus, calidad })); } catch (e) { } };
try { const o = JSON.parse(localStorage.getItem(KEY + '-op')); if (o) { snd = o.snd !== false; mus = o.mus !== false; if (['alta', 'baja'].includes(o.calidad)) calidad = o.calidad; } } catch (e) { }
let ratio = 2, sombras = true;
function grafica(q = calidad) { ratio = q == 'baja' ? 1 : 2; sombras = q != 'baja'; viewR = q == 'baja' ? 2 : 3; aplicar(); }
function aplicar() { renderer.setPixelRatio(Math.min(devicePixelRatio || 1, ratio)); sun.castShadow = sombras; size(); }
function size() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 72 : 60; camera.updateProjectionMatrix(); const c = $('buceo'), d = Math.min(2, devicePixelRatio || 1); c.width = w * d; c.height = h * d; }
addEventListener('resize', size);

/* Qué se puede hacer donde estás parado */
function accion() {
  if (vuelo) return vuelo.tipo == 'pasajero' ? ['Adelantar vuelo', () => { const f = vuelo.fin; vuelo = null; botones(); f(); }] : null; const esE = partido?.e || estadioDe(p.x, p.y); if (esE && dist(esE.b, p) < 1.1) return ['¡Patear!', chutar]; if (partido) return null;
  if (dive) return ['Salir del agua', () => finBuceo('Volviste a la playa.')]; if (sail) return ['Bajar del crucero', () => dock('Bajaste del crucero.')];
  if (drive) return Math.abs(my.v) < 2.5 ? ['Bajar del auto', () => { drive = false; my.v = 0; my.a = p.a; for (const d of [-1.57, 1.57, 3.14, 0]) { const X = p.x + Math.cos(p.a + d) * .75, Y = p.y + Math.sin(p.a + d) * .75; if (!cell(X, Y) && !sea(X, Y)) { p.x = X; p.y = Y; break; } } botones(); }] : null;
  const near = (o, d) => Math.hypot(o.x - p.x, o.y - p.y) < d; if (!on && near(beto, 1.9)) return ['Hablar con el Don', () => encargo()]; if (enR(p.x, p.y, 74, 74, 82, 82) && bajoTecho()) return ['Salir a la calle', () => { teleport(78, 73.2, 0); beep(300, .2, 'triangle'); }];
  if (near({ x: 78, y: 73 }, 1.5) && alt < .5 && !on) return ['Entrar a casa', () => { teleport(78, 76.3, 1.57); beep(300, .2, 'triangle'); }]; const zn = accionSala() || accionMundo(); if (zn) return zn; if (sala(p.x, p.y) || lejos(p.x, p.y)) return null; if (robo?.t > 1000 && !patr && !wanted) return ['Llamar al 911', emergencia]; if (junta && near(junta, 2.4)) return ['Unirse a la juntada', () => juntada()]; const za = accionZona(near); if (za !== undefined) return za;
  if (near(MAYOR, 1.8) || near(HERO, 1.4)) return ['Hablar', talkMayor]; if (near(my, 1.7)) return ['Subir al auto', () => { drive = true; bike = false; p.x = my.x; p.y = my.y; p.a = my.a; my.v = 0; camYaw = my.a; botones(); beep(110, .5, 'sawtooth'); }];
  if (near(ship, 9) && !enAgua() && alt < 1) return ['Subir al crucero', () => { sail = 1; bike = false; botones(); beep(150, 1.5, 'sawtooth'); toast('¡Buen viaje! Deslizá para mirar alrededor.'); }]; if (near(pepe, 1.9)) return ['Bucear con Pepe', bucear];
  const st = STA.findIndex(q => Math.hypot(q[0] - p.x, q[1] - p.y) < 2.6); if (st >= 0) { const q = STA[1 - st]; return ['Tomar el tren', () => { teleport(q[0] - 2, q[1] + 1, 3.14); beep(330, .8); toast(`Llegaste a la estación ${q[2]}.`); }]; }
  const s = SH.find(q => { const c = center(q); return Math.max(Math.abs(c[0] - p.x), Math.abs(c[1] - p.y)) < 2.35; }); if (!s || alt > .8) return null; const t = s[2], jb = accionLaboral(t); if (jb) return jb;
  if (t < 9) return cop ? null : ['Entrar', () => local(s)]; if (t == 23) return ['Entrar al gimnasio', () => entrarSala('gimnasio')]; if (t > 18) return ['Trabajar', () => fabrica(s)]; if (t == 18) return ['Entrar a la barbería', () => entrarSala('barberia')]; if (t == 14) return ['Entrar a clase', () => memo()];
  if (t == 15) return ['Comprar $5', () => { if (coins < 5) return toast('No te alcanza.'); coins -= 5; toast('Compraste ' + pick(['alfajores', 'yerba', 'galletitas', 'una gaseosa', 'figuritas']) + ' en Súper Cubo.'); }];
  if (t == 16) return ['Chequeo médico', () => toast('El médico te revisó: ¡estás perfecto!', 'bien')]; return ['Comprar pasaje', ventas];
}
let act = null;
function botones() { $('b').classList.toggle('on', bike); $('v').classList.toggle('on', primera); $('volar').classList.toggle('on', vuela); $('bajar').hidden = !vuela; const no = !!(drive || sail || dive || vuelo); $('saltar').hidden = no; $('volar').hidden = no || !!partido; $('b').hidden = no || !!partido; }
const usar = () => { if (panelOpen) return; const a = accion(); if (a) { a[1](); refresh(); } };
const bici = () => { if (panelOpen || drive || sail || dive) return; if (vuela) return toast('Primero aterrizá.'); if (enAgua()) return toast('La bici no flota.'); bike = !bike; beep(bike ? 1500 : 900, .12); botones(); };

/* HUD */
const mini = $('mini').getContext('2d'), v3 = new THREE.Vector3();
function refresh() {
  set($('plata').querySelector('b'), String(coins)); set($('hora'), `${rain ? 'Lluvia' : phase()} ${hhmm()}`); const q = cur(), M1 = $('mision'), d = Math.hypot(T.x - p.x, T.y - p.y) * 3 | 0, gu = (!on || q.esp) && guia();
  if (vuelo) { set(M1.children[0], vuelo.aros ? `Piloto · ${vuelo.aros.length} aros` : vuelo.tipo == 'llegada' ? 'Aterrizando' : 'Vuelo ' + (viaje?.dest.v || 'CB 2003')); set(M1.children[1], `Altura ${vuelo.z * 90 | 0} m · ${vuelo.v * 42 | 0} km/h`); } else if (partido) { set(M1.children[0], `Vos ${partido.yo} - ${partido.riv} Rival`); set(M1.children[1], `Quedan ${partido.t} s. Tu equipo es el rosa.`); } else if (gu && gu[0]) { set(M1.children[0], on ? q.n : viaje ? 'Viaje a ' + (viaje.dest?.n || 'otro país') : rut ? 'Gimnasio' : emp ? 'Buscando trabajo' : 'Juntada'); set(M1.children[1], `${gu[0]}. A ${d} m`); } else if (on) { set(M1.children[0], `${q.n} ${q.q > 1 ? `${n}/${q.q}` : ''}${q.t ? ` · ${time} s` : ''}`); set(M1.children[1], `${q.d} A ${d} m`); } else { set(M1.children[0], 'Buscá a Don Muzzarella'); set(M1.children[1], d > 40 ? `En tu casa, a ${d} m. También atiende por celular.` : 'Es el del traje negro, en tu casa.'); }
  M1.className = on && q.t && time < 10 ? 'prisa' : ''; $('busca').hidden = !cop; $('busca').querySelector('u').style.width = wanted / 10 + '%'; act = accion(); const A = $('accion'); A.hidden = !act; if (act) set(A, act[0]);
  const S = 232, k = 4.6, c = mini, X = P0.vx, Y = P0.vy; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#7ab85e'; c.fillRect(0, 0, S, S); c.translate(S / 2, S / 2); c.rotate(-camYaw - Math.PI / 2); c.scale(k, k); c.imageSmoothingEnabled = false; c.drawImage(mapaBase, -X, -Y, N, N);
  const dot = (o, col, r) => { c.fillStyle = '#2b1b3d'; c.beginPath(); c.arc(o.x - X, o.y - Y, r + .5, 0, 7); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(o.x - X, o.y - Y, r, 0, 7); c.fill(); }, edge = o => { const a = o.x - X, b = o.y - Y, h = Math.hypot(a, b), f = h > 21 ? 21 / h : 1; return { x: X + a * f, y: Y + b * f }; };
  if ((on || viaje || emp || junta) && !vuelo && !partido && !home(p.x, p.y) && p.x > 54 && T.x > 54) { c.strokeStyle = on ? q.c : '#39d98a'; c.lineWidth = 1.1; c.beginPath(); const gx = snapRoad(X), gy = snapRoad(Y), onX = Math.abs(X - gx) < Math.abs(Y - gy); c.moveTo(0, 0); if (onX) { c.lineTo(gx - X, 0); c.lineTo(gx - X, T.y - Y); } else { c.lineTo(0, gy - Y); c.lineTo(T.x - X, gy - Y); } c.lineTo(T.x - X, T.y - Y); c.globalAlpha = .8; c.stroke(); c.globalAlpha = 1; }
  if (!drive) dot(edge(my), my.c, 1.3); for (const o of proofs) dot(edge(o), '#ffd23f', 1.4); if (cop) dot(edge(cop), tick % 10 < 5 ? '#f33' : '#37f', 1.8); dot(edge(T), on ? q.c : '#fff', 1.9);
  c.setTransform(1, 0, 0, 1, S / 2, S / 2); c.rotate(p.a - camYaw - Math.PI / 2); c.fillStyle = '#e11d74'; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(15, 0); c.lineTo(-10, -10); c.lineTo(-5, 0); c.lineTo(-10, 10); c.closePath(); c.stroke(); c.fill();
}
function globo() { const G = $('globo'); if (!say || !sayO || dive || panelOpen) { G.hidden = true; return; } v3.set(sayO.vx ?? sayO.x, 1.05, sayO.vy ?? sayO.y).project(camera); if (v3.z > 1) { G.hidden = true; return; } G.hidden = false; set(G, say); const w = G.offsetWidth; G.style.transform = `translate(${clamp((v3.x + 1) / 2 * innerWidth - w / 2, 8, innerWidth - w - 8)}px,${clamp((1 - v3.y) / 2 * innerHeight - 40, 150, innerHeight - 240)}px)`; }

/* Buceo */
function bucear() { const q = (c, k) => [...Array(c)].map(() => ({ k, x: Math.random(), y: .28 + Math.random() * .62, v: pick([-1, 1]) * (k == 'shark' ? 70 : k == 'pulpo' ? 18 : 42), c: pick(['#ffb02e', '#ff6f91', '#7ee0c8']) })); dive = { x: .5, y: .15, air: 45, got: 0, s: 1, list: [...q(9, 'pez'), ...q(3, 'shark'), ...q(2, 'pulpo'), ...q(6, 'perla')] }; bike = false; botones(); $('buceo').hidden = false; toast('Juntá perlas y esquivá tiburones.'); }
function finBuceo(t, c) { const k = dive.got; dive = null; $('buceo').hidden = true; toast(`${t} Perlas: ${k}.`, c); save(); }
function buceo(dt, t) {
  const cv = $('buceo'), x = cv.getContext('2d'), Z = Math.max(1.5, Math.min(innerWidth, innerHeight) / 200) * cv.width / innerWidth, W = cv.width / Z, H = cv.height / Z, d = dive; x.setTransform(Z, 0, 0, Z, 0, 0);
  if (!panelOpen) { d.x = clamp(d.x + mv.x * 95 * dt / W, .04, .96); d.y = clamp(d.y + mv.y * 85 * dt / H, .1, .93); if (Math.abs(mv.x) > .2) d.s = Math.sign(mv.x); d.air -= dt; }
  const k = x.createLinearGradient(0, 0, 0, H); k.addColorStop(0, '#4cc4e6'); k.addColorStop(.5, '#1573a8'); k.addColorStop(1, '#062a4a'); x.fillStyle = k; x.fillRect(0, 0, W, H);
  const E = (X, Y, a, b, c, q = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(X, Y, a, b, q, 0, 7); x.fill(); }, tri = (c, ...a) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i < a.length; i += 2) x[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); x.fill(); };
  x.globalAlpha = .13; for (let i = 0; i < 6; i++) { const X = (i * 61 + Math.sin(t * .3 + i) * 20) % (W + 60); tri('#fff', X, 0, X + 18, 0, X - 30, H * .8, X - 70, H * .8); } x.globalAlpha = 1; E(W * .3, H + 8, W * .5, 22, '#a8935c'); E(W * .8, H + 6, W * .5, 26, '#c9b377');
  for (let i = 6; i < W; i += 19) { x.strokeStyle = i % 2 ? '#2f8a4c' : '#c2477f'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath(); x.moveTo(i, H - 6); x.quadraticCurveTo(i + Math.sin(t * 1.3 + i) * 9, H - 24, i + Math.sin(t * 1.3 + i) * 5, H - 32 - i % 17); x.stroke(); }
  const px = d.x * W, py = d.y * H; for (const o of d.list) {
    if (o.k != 'perla' && !panelOpen) { o.x += o.v * dt / W; if (o.x < -.15) o.x = 1.15; if (o.x > 1.15) o.x = -.15; } const X = o.x * W, Y = o.y * H + Math.sin(t * 1.6 + o.x * 9) * 3, s = o.v < 0 ? -1 : 1;
    if (o.k == 'pez') { tri('#ff7a1a', X - 5 * s, Y, X - 12 * s, Y - 5, X - 12 * s, Y + 5); E(X, Y, 8, 5, o.c); E(X + 4 * s, Y - 1, 1.2, 1.2, '#111'); } else if (o.k == 'shark') { tri('#5b6d7d', X - 20 * s, Y, X - 33 * s, Y - 11, X - 28 * s, Y, X - 33 * s, Y + 9); tri('#6b7d8d', X - 6 * s, Y - 5, X - 5 * s, Y - 17, X + 7 * s, Y - 5); E(X, Y, 24, 8, '#8296a6'); E(X + 3 * s, Y + 3, 18, 4, '#dfe8ee'); E(X + 15 * s, Y - 2, 1.6, 1.6, '#111'); }
    else if (o.k == 'pulpo') { x.strokeStyle = '#c2477f'; x.lineWidth = 3.5; for (let j = -3; j < 4; j += 2) { x.beginPath(); x.moveTo(X + j * 2, Y + 8); x.quadraticCurveTo(X + j * 4 + Math.sin(t * 3 + j) * 5, Y + 17, X + j * 3 + Math.sin(t * 3 + j + 1) * 5, Y + 26); x.stroke(); } E(X, Y, 11, 12, '#d65a93'); E(X - 4, Y, 2.5, 3, '#fff'); E(X + 4, Y, 2.5, 3, '#fff'); E(X - 4, Y + 1, 1.2, 1.5, '#111'); E(X + 4, Y + 1, 1.2, 1.5, '#111'); } else { E(X, Y + 3, 9, 4, '#e8a0b4'); E(X, Y, 4, 4, '#fff'); E(X - 1.2, Y - 1.2, 1.3, 1.3, '#cfe8ff'); }
    const D = Math.hypot(X - px, Y - py); if (o.k == 'perla' && D < 14) { gain(5); d.got++; o.x = .06 + Math.random() * .88; o.y = .4 + Math.random() * .5; } if (o.k == 'shark' && D < 19 && !panelOpen) return finBuceo('¡Un tiburón te asustó!', 'mal');
  }
  const s = d.s; x.save(); x.translate(px, py); x.scale(s, 1); const a = Math.sin(t * 7) * 4; tri('#ffd23f', -13, -1, -27, -6 + a, -27, 1 + a); tri('#ffd23f', -13, 2, -27, 2 - a, -27, 9 - a); E(-2, 0, 13, 5.5, '#16243c'); E(-4, -6, 9, 3, '#b9c2cb'); E(13, -3, 6.5, 6.5, '#c68a5e'); E(11, -7, 6, 3, '#2b1b14'); x.fillStyle = '#9fe0ff'; x.fillRect(13, -6, 7, 5); x.strokeStyle = '#16243c'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(6, 2); x.lineTo(17, 8 + a * .4); x.stroke(); x.restore();
  for (let i = 0; i < 5; i++) { const b = (t * .5 + i * .2) % 1; E(px + s * 18 + Math.sin(t * 4 + i) * 3, py - 8 - b * 40, 1 + i % 3, 1 + i % 3, 'rgba(255,255,255,.6)'); }
  $('buceo').style.setProperty('--a', d.air); set($('mision').children[0], `Aire ${Math.ceil(d.air)} s`); set($('mision').children[1], `Perlas ${d.got}. Cada una vale $5.`); $('mision').className = d.air < 10 ? 'prisa' : ''; if (d.air <= 0) finBuceo('Te quedaste sin aire y subiste.');
}

/* Controles */
const J = $('joy'), knob = J.firstElementChild, keys = {};
function stopMove() { for (const k in keys) keys[k] = 0; mv.x = mv.y = 0; subir = bajar = 0; joyId = null; if (typeof knob != 'undefined') knob.style.transform = ''; }
var joyId = null;
const joy = e => { const q = J.getBoundingClientRect(); let a = (e.clientX - q.left - q.width / 2) / 48, b = (e.clientY - q.top - q.height / 2) / 48; const d = Math.hypot(a, b); if (d > 1) { a /= d; b /= d; } knob.style.transform = `translate(${a * 40}px,${b * 40}px)`; mv.x = Math.abs(a) < .14 ? 0 : a; mv.y = Math.abs(b) < .14 ? 0 : b; };
J.onpointerdown = e => { joyId = e.pointerId; J.setPointerCapture(joyId); joy(e); }; J.onpointermove = e => { if (e.pointerId === joyId) joy(e); }; J.onpointerup = J.onpointercancel = e => { if (e.pointerId === joyId) stopMove(); };
let drag = null; const C = canvasEl;
C.onpointerdown = e => { if (drag) return; C.setPointerCapture(e.pointerId); drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; dragging = 1; }; C.onpointermove = e => { if (!drag || e.pointerId != drag.id) return; camYaw += (e.clientX - drag.x) * .0065; camPitch = clamp(camPitch + (e.clientY - drag.y) * .005 * 1, -.75, 1.15); drag.x = e.clientX; drag.y = e.clientY; }; C.onpointerup = C.onpointercancel = () => { drag = null; dragging = 0; };
const keyMove = () => { const x = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0), y = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0), h = Math.hypot(x, y) || 1; if (joyId == null) { mv.x = x / h; mv.y = y / h; } };
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (!started) return; if (k == 'escape') { if (panelOpen && pose) { p.y = P0.y = P0.vy = p.y + (sala(p.x, p.y).k == 'barberia' ? 2 : p.y < 165 ? .9 : -.9); pose = ''; camFija = ejer = null; } return panelOpen ? cerrar() : pausa(); } if (panelOpen) return; if (k.startsWith('arrow') || k == ' ') e.preventDefault(); if (e.repeat) return; keys[k] = 1; keyMove(); if (k == 'b') bici(); if (k == 'e' || k == 'enter') { e.preventDefault(); usar(); } if (k == 'f') celular(); if (k == 'c') $('v').click(); if (k == 'm') plano(p.x < 54 && p.y > 60); if (k == ' ') vuela ? subir = 1 : saltar(); if (k == 'v') alternarVuelo(); if (k == 'q') bajar = 1; if (k == 'x') chutar(); });
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = 0; if (e.key == ' ') subir = 0; if (e.key.toLowerCase() == 'q') bajar = 0; if (joyId == null) keyMove(); }); addEventListener('blur', stopMove);
$('b').onclick = bici; $('saltar').onpointerdown = e => { e.preventDefault(); if (vuela) { subir = 1; $('saltar').setPointerCapture(e.pointerId); } else saltar(); }; $('saltar').onpointerup = $('saltar').onpointercancel = () => subir = 0; $('volar').onclick = alternarVuelo; $('bajar').onpointerdown = e => { e.preventDefault(); bajar = 1; $('bajar').setPointerCapture(e.pointerId); }; $('bajar').onpointerup = $('bajar').onpointercancel = () => bajar = 0; $('accion').onclick = usar; $('f').onclick = () => celular(); $('mapa').onclick = () => plano(p.x < 54 && p.y > 60); $('pausa').onclick = pausa; $('v').onclick = () => { primera = !primera; camPitch = primera ? .05 : .22; botones(); };
panel.onclick = e => { if (e.target == panel && paused) cerrar(); }; document.addEventListener('visibilitychange', () => { if (document.hidden && started) { save(); if (started && !panelOpen) pausa(); } }); document.addEventListener('contextmenu', e => e.preventDefault());

/* Cámara */
const cam = { d: 2.1 }, look = new THREE.Vector3();
const solido = (x, y, h) => { const v = cell(x, y), t = techo(x, y); if (!v || v == 5 || v == 1) return !!t && !bajoTecho() && h < t.h + .1; return h < alto(x, y) + .1; };
function camara(dt, t) {
  if (!started) { const q = reduce ? 20 : t * .9 % 60; camera.position.set(87.4 + q, 1.35 + Math.sin(t * .15) * .3, 67.5); look.set(94 + q, 1.75, 66.6 + Math.sin(t * .1) * 1.2); camera.lookAt(look); return true; }
  if (camFija) { camera.position.set(...camFija.p); look.set(...camFija.l); if (camera.fov0 != camFija.f) { camera.fov = camera.fov0 = camFija.f || 62; camera.updateProjectionMatrix(); } camera.lookAt(look); return false; } if (camera.fov0) { camera.fov0 = 0; camera.fov = innerWidth < innerHeight ? 72 : 60; camera.updateProjectionMatrix(); }
  const tc = !vuelo && bajoTecho(), dentro = tc && !tc.t, first = !sail && !vuelo && (primera || dentro), far = vuelo ? 7.5 : sail ? 9 : drive ? 3.1 : bike ? 2.5 : 2.1, H = vuelo ? vuelo.z + 1 : sail ? 2 : alt + (drive ? .75 : .72), cp = Math.cos(camPitch), sp = Math.sin(camPitch), cx = Math.cos(camYaw), cz = Math.sin(camYaw), X = sail ? ship.vx ?? p.x : P0.vx, Y = sail ? ship.vy ?? p.y : P0.vy, wet = enAgua() && !sail && !vuelo ? -.25 : 0;
  if (first) { const h = (drive ? .62 : .66) + alt + wet + Math.abs(Math.cos(P0.ph)) * .02 * Math.min(1, P0.sp2), o = camPitch - .0; camera.position.set(X + (drive ? -cx * .1 : 0), h, Y + (drive ? -cz * .1 : 0)); look.set(X + cx, h - Math.tan(clamp(o, -1, 1)) * .9, Y + cz); cam.d = .4; }
  else { let d = 0; const pt = Math.max(-.12, camPitch); const c = Math.cos(pt), s = Math.sin(pt); for (; d < far; d += .08) { const h = H + s * (d + .16); if (solido(X - cx * c * (d + .2), Y - cz * c * (d + .2), h) && !sail && !vuelo) break; } cam.d += (d - cam.d) * (d < cam.d ? 1 : Math.min(1, dt * 4)); camera.position.set(X - cx * c * cam.d, Math.max(.12, Math.min(tc ? tc.h - .22 : 99, H + wet + s * cam.d)), Y - cz * c * cam.d); look.set(X + cx * .6, H + wet + .08, Y + cz * .6); }
  if (shake > 0) { shake -= dt; camera.position.y += Math.sin(t * 90) * shake * .12; } camera.lookAt(look); return first;
}

