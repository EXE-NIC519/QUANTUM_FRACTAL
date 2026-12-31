/* Los tres niveles gráficos dibujan de verdad, sin errores de la placa */
require('./lib.cjs')({ width: 300, height: 500 }, 'alta', async p => {
  let mal = 0; const ok = (n, v, x = '') => { console.log((v ? 'OK  ' : 'FALLA ') + n, v ? '' : JSON.stringify(x)); if (!v) mal++; }, E = s => p.evaluate(q => ev(q), s), ruido = []; p.on('console', m => { if (/GL_|WebGL|Shader/.test(m.text())) ruido.push(m.text().slice(0, 300)); });
  await E("cerrar();rain=0;tm=12;teleport(73.5,91,1.57);0"); await p.waitForTimeout(800); ok('en Altos hay resplandor', await E('gfx==2&&!sinPost&&!!rtA'), await E('[gfx,sinPost]'));
  const mira = () => E("{dibuja3();const c=mk(24,40),q=c.getContext('2d');q.drawImage(canvasEl,0,0,24,40);const d=q.getImageData(0,0,24,40).data;let s=0,v=new Set();for(let i=0;i<d.length;i+=4){s+=d[i]+d[i+1]+d[i+2];v.add(d[i]>>4<<8|d[i+1]>>4<<4|d[i+2]>>4)}[s/d.length*4/3|0,v.size]}");
  for (const n of [2, 1, 0]) for (const [t, s] of [['de día', 'rain=0;rainK=0;tm=12'], ['con lluvia', 'rain=900;rainK=1'], ['de noche', 'rain=0;rainK=0;tm=23']]) { await E(`ponGfx(${n});${s};0`); await p.waitForTimeout(250); const [m, c] = await mira(); ok(`nivel ${n} ${t}`, m > 12 && m < 235 && c > 40, [m, c]); }
  ok('la placa no protesta', !ruido.length, ruido.slice(0, 3));
  await E("ponGfx(2);sinPost=true;ponGfx(2);0"); ok('si no lo soporta, baja solo', await E('gfx==1&&!rtA')); await E("sinPost=false;grafica('baja');0"); ok('Livianos queda como antes', await E('gfx==0&&ratio==1')); await E("grafica('alta');0"); ok('vuelve a Altos', await E('gfx==2'));
  await E("renderer.debug.onShaderError();0"); await p.waitForTimeout(200); ok('si un material no compila, vuelve a los de siempre', await E('gfx==0')); await E("malSh=sinPost=false;grafica('alta');0");
  await E('innerWidth;size();0'); const [m, c] = await mira(); ok('cambiar el tamaño no rompe la imagen', m > 12 && c > 40, [m, c]);
  /* Automático: empieza sin resplandor y, si el equipo es lento (acá lo es), apaga primero las mejoras visuales */
  await E("calidad='auto';grafica('auto');0"); ok('Automático empieza sin resplandor', await E('gfx==1&&!rtA')); await p.waitForFunction(() => ev('gfx==0'), null, { timeout: 15000 }).catch(() => { }); ok('si va lento, apaga las mejoras', await E('gfx==0&&!rtA'), await E('gfx'));
  console.log(mal ? mal + ' fallas' : 'todo bien'); if (mal) process.exitCode = 1;
});
