/* Himno Nacional y Misión Futuro (civilización Tipo 2) */
require('./lib.cjs')({ width: 390, height: 780 }, 'baja', async p => {
  let mal = 0; const ok = (n, v, x = '') => { console.log((v ? 'OK  ' : 'FALLA ') + n, v ? '' : JSON.stringify(x)); if (!v) mal++; }, E = s => p.evaluate(q => ev(q), s), T = s => p.$eval(s, e => e.textContent), B = async t => p.evaluate(t => { const b = [...document.querySelectorAll('#pb button')].find(b => b.textContent.includes(t)); if (!b) return false; b.click(); return true; }, t);
  await E("cerrar();rain=0;tm=12;0");
  ok('versos en orden y dentro del audio', await E("LETRA.every((l,i)=>l[0]<l[1]&&(!i||l[0]>=LETRA[i-1][1]))&&LETRA.at(-1)[1]<=FINH"));
  await E("snd=true;teleport(64.8,75.6,0);0"); ok('la Bandera ofrece el himno', await E("accion()[0]=='La Bandera'")); await E("usar();0"); ok('panel del himno', (await T('#pc')).includes('Blas Parera')); await B('Izar');
  await p.waitForFunction(() => ev('!!him'), null, { timeout: 9000 }).catch(() => { }); ok('empieza la ceremonia', await E('!!him&&!!camFija')); ok('el audio alcanza', await E('him&&(!musH||him.s.buffer.duration>=FINH-1)'), 0);
  ok('arranca en el final', await E('him.desde==168')); await E("him.t0=ac.currentTime+him.desde-172;0"); await p.waitForTimeout(400); ok('muestra el verso justo', (await T('#letra')).includes('Sean eternos') && await E("$('letra').className=='canta'&&!$('letra').hidden"), await T('#letra'));
  const x0 = await E('p.x'); await E('mv.y=-1;0'); await p.waitForTimeout(400); await E('mv.y=0;0'); ok('en el acto no se camina', Math.abs(await E('p.x') - x0) < .01);
  await E("him.t0=ac.currentTime+him.desde-195;0"); await p.waitForTimeout(300); ok('la bandera sube', await E('izada>.6&&izada<1'), await E('izada')); await E("him.t0=ac.currentTime+him.desde-FINH-1;0"); await p.waitForTimeout(400); ok('termina y todo vuelve', await E("!him&&izada==1&&!camFija&&$('letra').hidden"));
  await E("cantaH(FINALH);0"); await p.waitForTimeout(1500); await E("usar();0"); ok('se puede cortar', await E('!him')); await E("snd=false;cantaH(0);0"); await p.waitForTimeout(200); ok('sin sonido, avisa', await E('!musH||!him')); await E('finH();snd=true;0');
  /* Misión Futuro */
  await E("teleport(49.5,83.9,-1.571);0"); ok('laboratorio', await E("accion()[0]=='Misión Futuro'&&tapado(49.5,81.5,0)"), await E('accion()')); await E("usar();0"); ok('arranca en 0,73', (await T('#pc')).includes('0,73')); await B('Empezar');
  const etapa = async i => { for (let k = 0; k < 9 && await E(`fut.e==${i}`); k++) { const r = await E(`{const q=ETAF[${i}][4].L.findIndex((_,k)=>!fut.h.includes(k)),[x,y]=ETAF[${i}][4].L[q];const A=[[0,0],[1,0],[-1,0],[0,1],[0,-1]].find(([a,b])=>!tapado(x+a,y+b,0));if(!A)'tapado '+q;else{teleport(x+A[0],y+A[1],0);const a=accionNueva();if(a?.[0]!=ETAF[${i}][4].v)'sin acción '+q+a;else{a[1]();''}}}`); if (r) return r; } return ''; };
  const pasa = async (i, r) => { ok(`etapa ${i + 1} ${await E(`ETAF[${i}][0]`)}`, await E(`fut.e==${i + 1}`), r || await E('fut')); };
  ok('el cielo está sucio', await E('{for(let k=0;k<40;k++)cieloLunar(.1);humoF>.4}')); await pasa(0, await etapa(0)); await pasa(1, await etapa(1)); await pasa(2, await etapa(2));
  const resp = async f => { for (let i = 0; i < 30; i++) { const q = await E(f); if (q === '') return; if (!await B(q)) return q; } };
  await E('sigueF();0'); await resp("fut.e>3?'':$('pb').textContent.includes('Sí, sirve')?(DATF.find(d=>$('pc').textContent.includes(d[0]))[1]?'Sí, sirve':'No, descartar'):'Seguir'"); await pasa(3);
  await E('sigueF();0'); await resp("fut.e>4?'':REGF.find(d=>$('pc').textContent.includes(d[0]))[1]"); await pasa(4); await pasa(5, await etapa(5));
  await E('sigueF();0'); ok('reactor con aguja', await E("!!document.querySelector('.aguja')")); await E('listoF();0'); await pasa(6); ok('Tipo 1', (await T('#pc')).includes('TIPO 1') && (await T('#pc')).includes('Tipo 1,00'));
  await E('sigueF();0'); await resp("fut.e>7?'':/Borró|Escondió|controlar/.test($('pc').textContent)?'Frenar':'Aprobar'"); await pasa(7);
  await E("alunizar();0"); await pasa(8, await etapa(8)); await E('cerrar();teleport(49.5,83.9,-1.571);sigueF();0');
  const r = await E("{const c=$('exp8');let n=0;while(fut.e<10&&c.isConnected&&n++<9000){const f=c.ang()+1.15/4.2*1;const w=md(Math.PI/2-(c.ang()+(1.15+c.L.length*.035)*(c.L.length%6>3?-1:1)/4.2),6.2832);if(c.L.every(o=>Math.abs(angDiff(o,w))>.36))c.lanza();c.paso(.016)}[fut.e,c.L.length,n]}"); ok('el enjambre se puede completar', r[0] == 10, r); ok('Tipo 2', (await T('#pc')).includes('TIPO 2'));
  await E("cerrar();for(let k=0;k<90;k++)cieloLunar(.1);0"); ok('cielo limpio y enjambre visible', await E('humoF<.02&&enjM.visible'), await E('humoF'));
  ok('se guarda', await E("{save();const s=guarda8();fut={on:0,e:0,h:[]};carga12(s);fut.e==10&&fut.on==1}")); ok('partida rota no rompe', await E("{carga12({fut:{e:99,h:'x'}});const a=fut.e==10;carga12({fut:{on:1,e:1,h:[0,0,77,2]}});a&&fut.h.length==2}")); ok('partida vieja', await E("{carga12({});fut.e==0&&!fut.on}"));
  console.log(mal ? mal + ' fallas' : 'todo bien'); if (mal) process.exitCode = 1;
});
