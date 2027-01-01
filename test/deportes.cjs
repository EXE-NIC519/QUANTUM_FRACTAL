/* Cubotris, tiro, arco, Juegos Cubolímpicos y oficios nuevos */
const ok = (n, v) => { console.log(v ? 'OK' : 'FALLA', n); if (!v) process.exitCode = 1; };
require('./lib.cjs')({ width: 390, height: 780 }, 'baja', async p => {
  const E = s => p.evaluate(q => ev(q), s), clk = t => p.click(`#pb >> text=${t}`), T = s => p.textContent(s), W = s => p.waitForFunction(q => ev(q), s);
  await E('cerrar();coins=100;0');
  ok('línea completa', await E('{const q=triNuevo();q.B.fill(1,190,199);q.k=0;q.c=[[0,0],[0,1],[0,2],[0,3]];q.x=9;q.y=16;const l=triBaja(q);l==1&&q.lin==1&&q.pts==100&&q.B.filter(Boolean).length==3&&q.B[199]>0}'));
  ok('girar 4 veces vuelve igual', await E('[0,1,2,3,4,5,6].every(k=>{const q=triNuevo();q.k=k;q.c=PZT[k].map(c=>[...c]);q.y=6;const f=()=>q.c.map(c=>c.join()).sort().join("|"),a=f();for(let i=0;i<4;i++)triGira(q);return f()==a})'));
  ok('no sale del tablero', await E('{const q=triNuevo();for(let i=0;i<20;i++)triMueve(q,-1);const a=q.c.every(c=>c[0]+q.x>=0);for(let i=0;i<20;i++)triMueve(q,1);a&&q.c.every(c=>c[0]+q.x<10)}'));
  ok('termina al llenarse', await E('{const q=triNuevo();let n=0;while(!q.fin&&n++<5000)triBaja(q);!!q.fin}'));
  await E('cubotris();0'); await clk('Girar'); await clk('Soltar'); ok('Cubotris en pantalla', await p.isVisible('#arcade')); await E('cerrar();0');
  ok('Villa libre', await E("[[17.5,76.4],[9,66.8],[26.2,66.8],[17,72]].every(q=>!cell(...q)&&!sea(...q))")); await E('teleport(9,66.9,-1.57);0'); ok('acción tiro', await E("accion()[0]=='Tiro al blanco'")); await E('usar();0'); await clk('Blanco de papel');
  ok('primero la seguridad', (await T('#pt')).startsWith('Seguridad')); for (let k = 0; k < 4; k++) await clk('Entendido'); ok('polígono', await p.isVisible('#arcade'));
  ok('puntaje del blanco', await E('puntosT(0)==10&&puntosT(20)==9&&puntosT(151)==0'));
  for (let k = 0; k < 40 && !/Medalla|esfuerzo/i.test(await T('#pt')); k++) { await E('teclaE();0'); await p.waitForTimeout(600); } await p.waitForFunction(() => /Medalla|esfuerzo/i.test(document.querySelector('#pt').textContent)); ok('resultado del tiro', (await T('#pc')).includes('de 100'));
  await E("cerrar();tiroB('arco');0"); { const b = await p.locator('#arcade').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height * .6); await p.mouse.down(); await p.waitForTimeout(1100); await p.mouse.up(); await p.waitForTimeout(100); ok('flecha lanzada', await p.isVisible('#arcade')); } await E('cerrar();0');
  for (const m of ['latas', 'platos']) { await E(`tiroB('${m}');teclaE();0`); await p.waitForTimeout(200); ok(m, await p.isVisible('#arcade')); await E('cerrar();0'); }
  ok('ángulo ideal rinde más', await E("['largo','jaba'].every(k=>{const a=DOST[k].ang;return marcaD(k,1,a)==DOST[k].max&&marcaD(k,1,a+25)<marcaD(k,1,a)&&marcaD(k,.3,a)<marcaD(k,1,a)})"));
  await E('cien();0'); await p.evaluate(() => { let k = 0; self.__t = setInterval(() => ev(`teclaJ&&teclaJ(${k++ % 2 ? 1 : -1},0)`), 70); }); await p.waitForFunction(() => /Medalla|esfuerzo/i.test(document.querySelector('#pt').textContent), null, { timeout: 32000 }); await p.evaluate(() => clearInterval(self.__t)); console.log('   100 m:', (await T('#pb')).slice(0, 0) + (await T('#pc')).match(/[\d.]+ s/)[0]); ok('medalla en 100 metros', await E('med.cien>0'));
  await E('cerrar();save();med={};reset(load());0'); ok('medallas guardadas', await E('med.cien>0'));
  ok('caños siempre con solución', await E('[...Array(60)].every(()=>{const q=redNueva();q.C=q.sol.map((v,i)=>v||q.C[i]);flujo(q);return q.ok})'));
  ok('todo empleo tiene edificio y oficio', await E("Object.entries(JOBS).filter(([k,j])=>!SH.some(s=>s[2]==j.t)).map(q=>q[0]).join()==''"));
  ok('locales nuevos en su lugar', await E('[52,53,54,55,56,57,58,59].every(t=>{const s=SH.find(q=>q[2]==t);if(!s)return false;p.x=6*s[0]+4.5;p.y=6*s[1]+6.4;const a=accion();return a&&a[0]==(t==58?"Entrar al vivero":"Entrar")&&!cell(p.x,p.y)})'));
  await E('coins=0;on=false;0'); for (const k of ['electromecanico', 'panadero', 'agricultor', 'cientifico', 'enfermero', 'recolector', 'policia', 'electricista', 'plomero', 'cartero', 'colectivero']) { await E(`cerrar();TRAB.${k}(1);0`); const a = await p.isVisible('#pb'); if (!a) ok('oficio ' + k, false); } ok('todos los oficios abren', true);
  await E("cerrar();TRAB.electromecanico(1);0"); for (const t of ['Avisar y parar la máquina', 'Cortar la energía y poner candado y tarjeta', 'Verificar que no quede energía', 'Reparar y sacar las herramientas', 'Retirar el candado y probar', 'Registrar el trabajo']) await clk(t); ok('pasos en orden', (await T('#pt')).includes('Ajuste')); await E('cerrar();0');
  await E("trab='cartero';TRAB.cartero();0"); ok('reparto de cartas', await E('on&&mis.pago==70'));
  await E('idle();cerrar();celular();0'); ok('celular', (await T('#pb')).includes('Cubolímpicos'));
});
