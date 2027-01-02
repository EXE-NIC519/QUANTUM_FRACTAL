// Versión 25: niveles, estrellas, dificultad, jefes, desafío del día y logros, en tamaño de celular
let bad = 0; const ok = (n, v) => { console.log(v ? 'OK' : 'FALLA', n); if (!v) { bad++; process.exitCode = 1; } };
require('./lib.cjs')({ width: 360, height: 740 }, 'baja', async p => {
  const E = s => p.evaluate(q => ev(q), s), B = t => p.locator('#pb button', { hasText: t }).first().click(), T = s => p.textContent(s), F = `const fin=()=>{let g=0;while(on&&g++<60){teleport(T.x,T.y,0);step()}};`;
  // 1. Niveles y desbloqueos
  await E('cerrar();localStorage.removeItem(KEY);reset(null);started=true;refresh();0'); ok('partida nueva: nivel 1 y cosas cerradas', await E("nivA()==1&&!pro.libre&&falta('moto')&&falta('piloto')&&falta('tabla')&&!falta('bici')&&!falta('cadete')"));
  ok('barra en pantalla', (await T('#niv')).startsWith('Nivel 1') && await p.locator('#niv').isVisible()); const r = await p.evaluate(() => { const a = document.getElementById('niv').getBoundingClientRect(), b = document.getElementById('mapa').getBoundingClientRect(), c = document.getElementById('mision').getBoundingClientRect(); return a.right <= b.left && a.bottom <= c.top && a.height >= 30; }); ok('no tapa el mapa ni la misión', r);
  await E('teleport(73.5,91.5,0);vehiculos();0'); await B('Moto'); ok('moto cerrada avisa', await E('!bike') && /nivel 2/.test(await T('#aviso')));
  await E(F + `start(M[0]);fin();0`); ok('misión terminada da XP', await E('!on&&ave.xp>=60&&M.length>0') && /XP/.test(await T('#pc'))); await E('cerrar();xp24(100);0'); await p.waitForTimeout(900); ok('festejo al subir', await p.locator('#fiesta').isVisible() && /Moto/.test(await T('#fiesta')));
  await E('cerrar();vehiculos();0'); await B('Moto'); ok('moto abierta', await E("bike=='moto'")); await E("bike=false;save();reset(load());started=true;0"); ok('guardado automático conserva el nivel', await E("nivA()==2&&!pro.libre&&!falta('moto')&&falta('cuatri')"));
  ok('partida vieja: conserva todo abierto', await E("(()=>{const s=load();delete s.pro;delete s.ave;s.coins=77;reset(s);started=true;return pro.libre==1&&nivA()==1&&!falta('moto')&&!falta('piloto')&&falta('tabla')&&coins==77})()"));
}).then(() => console.log(bad ? bad + ' fallas' : 'todo bien'));
