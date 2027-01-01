/* Defensa Civil: los seis simulacros de punta a punta */
require('./lib.cjs')({ width: 390, height: 780 }, 'baja', async p => {
  let mal = 0; const ok = (n, v, x = '') => { console.log((v ? 'OK  ' : 'FALLA ') + n, v ? '' : JSON.stringify(x)); if (!v) mal++; }, E = s => p.evaluate(q => ev(q), s), T = s => p.$eval(s, e => e.textContent);
  await E('cerrar();rain=0;tm=12;teleport(73.5,84.5,0);0'); ok('lugares accesibles', await E('[CASAC,PLAZAC,REFC,VECC,[73.5,84.5]].every(q=>!tapado(q[0],q[1],0))'));
  await E('kitC(new Set([0,1,2,3,4,6]));0'); await p.click('#pb >> text=Cerrar la mochila'); ok('las velas no van', (await T('#pc')).includes('incendio') && await E('!defC.kit')); await E('kitC(new Set([0,1,2,3,4,5]));0'); await p.click('#pb >> text=Cerrar la mochila'); ok('mochila lista', await E('defC.kit==1'));
  const resp = `{const Q=Object.values(CRI).flatMap(c=>[...c.pas.filter(s=>s.q).map(s=>s.q),...c.des]).find(q=>$('pc').textContent.includes(q[0])),b=[...document.querySelectorAll('#pb button')].find(b=>Q?b.textContent==Q[1]:/Seguir/.test(b.textContent));b?.click();!!b}`;
  for (const k of ['inu', 'ter', 'hur', 'tor', 'cal', 'fri']) {
    await E(`empiezaC('${k}');0`); let r = '', vio = { z: 0, sh: 0 };
    for (let i = 0; i < 90 && await E('!!cri'); i++) { const e = await E("panelOpen?'p':pasoAct()?.ya?'y':pasoAct()?.x?'x':'?'"); if (e == 'p') { if (!await E(resp)) { r = 'trabado ' + await T('#pc'); break; } } else if (e == 'y') { vio.sh ||= await E('{for(let k=0;k<5;k++)pasoC();accion()?.[0]==pasoAct()?.b||!!cri.ag}'); await E("{const a=accion();if(!cri.ag)a[1]();for(let k=0;k<75&&cri.ag;k++)pasoC()}0"); } else if (e == 'x') { await E('{const s=pasoAct();for(let k=0;k<120;k++)pasoC();teleport(s.x[0],s.x[1],0)}0'); vio.z = Math.max(vio.z, await E('cri.i')); const b = await E('accion()?.[0]==pasoAct().b'); if (!b) { r = 'sin botón ' + await E('[pasoAct().b,accion()?.[0]]'); break; } await E('usar();0'); } }
    ok(`${k}: completo con 3 estrellas`, await E(`!cri&&defC.ok.${k}==3`), r || await E('[cri&&cri.paso,defC]')); if (k != 'ter') ok(`${k}: el clima llega`, vio.z > .5, vio);
  }
  ok('los seis dan el diploma', (await T('#pc')).includes('Completaste')); ok('vuelve el clima', await E('rain<=0&&!aguaC.visible||rain==0'));
  await E("cerrar();empiezaC('ter');pasoAct();cri.lim=1;pasoC();0"); ok('si no te cubrís, se explica y se repite', await E('cri.err==1&&panelOpen') && (await T('#pc')).includes('agacharse')); await E('finC();cerrar();0');
  await E("empiezaC('inu');0"); await E('{const b=[...document.querySelectorAll("#pb button")].find(b=>b.textContent.includes("fotos"));b.click()}0'); ok('una respuesta mala enseña', (await T('#pc')).includes('electricidad') && await E('cri.err==1')); await E('cerrar();defensa();0'); ok('se puede dejar', await E('{[...document.querySelectorAll("#pb button")].find(b=>b.textContent.includes("Terminar")).click();!cri}'));
  ok('cada pregunta tiene explicación', await E('Object.values(CRI).every(c=>[...c.pas.filter(s=>s.q).map(s=>s.q),...c.des].every(q=>q.length==5&&new Set(q.slice(1,4)).size==3))')); await E('telC();0'); ok('teléfonos', /103.*100.*107.*911/s.test(await T('#pc')));
  ok('se guarda', await E("{const s=JSON.parse(JSON.stringify(guarda8()));defC={kit:0,ok:{}};carga15(s);defC.kit==1&&hechasC()==6}")); ok('partida rota', await E("{carga15({defC:{kit:5,ok:{inu:99,zz:3,ter:'x'}}});defC.kit===1&&defC.ok.inu==3&&hechasC()==1}")); ok('partida vieja', await E('{carga15({});hechasC()==0}'));
  console.log(mal ? mal + ' fallas' : 'todo bien'); if (mal) process.exitCode = 1;
});
