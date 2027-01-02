require('./lib.cjs')({width:400,height:800},'baja',async p=>{const ev=f=>p.evaluate(f);const ok=(n,c,x='')=>console.log(c?'OK ':'FALLA',n,x);
// objetivos alcanzables desde varios puntos
ok('objetivos alcanzables',await ev(()=>{for(const [x,y] of [[78.5,72.5],[80,45],[40,79],[93,32],[300,300]]){__cc.teleport(x,y,0);for(let i=0;i<1500;i++){const s=__cc.spot();if(__cc.cell(s.x,s.y)||__cc.nearHome(s.x,s.y)||__cc.sea(s.x,s.y))return false}}return true}));
// las 7 misiones, teletransportando al objetivo
const r=await ev(()=>{const out=[];__cc.teleport(78.5,72.5,0);for(let k=0;k<9;k++){while(__cc.M[__cc.state().m%__cc.M.length].esp)__cc.m=__cc.state().m+1;__cc.start();let g=0;const m0=__cc.state().m;while(__cc.state().m==m0&&g++<60){const t=__cc.T;__cc.p.x=t.x;__cc.p.y=t.y;__cc.step()}out.push([__cc.state().m,__cc.state().coins]);document.querySelector('#pb button:last-child')?.click()}return out});ok('misiones 1-9',r.length==9&&r[8][0]==15,JSON.stringify(r));
ok('tiempo agotado',await ev(()=>{__cc.m=1;__cc.teleport(78.5,72.5,0);__cc.start();for(let i=0;i<1400;i++){__cc.step()}return !__cc.state().on}));
// no atravesar paredes: caminata al azar
ok('colisiones',await ev(()=>{__cc.teleport(85.5,67.5,0);for(let i=0;i<30000;i++){if(i%40==0){__cc.mv.x=Math.random()*2-1;__cc.mv.y=Math.random()*2-1}__cc.movePlayer(.03);if(__cc.cell(__cc.p.x,__cc.p.y))return false}__cc.mv.x=__cc.mv.y=0;return true}));
// policía: escapar / arresto
ok('arresto',await ev(()=>{__cc.teleport(103.5,103.5,0);__cc.police();for(let i=0;i<900&&__cc.state().cop;i++)__cc.step();return !__cc.state().cop&&Math.abs(__cc.p.x-76.5)<.1}));
// prensa larga
const t=await ev(()=>{__cc.teleport(85.5,90,0);const a=performance.now();for(let i=0;i<20000;i++)__cc.step();return (performance.now()-a)/20000});ok('20.000 pasos (13 min de juego)',true,t.toFixed(3)+' ms/paso '+JSON.stringify(await ev(()=>__cc.state())));
// soplón alcanzable
ok('soplón no pisa paredes',await ev(()=>{__cc.m=3;__cc.teleport(85.5,85.5,0);__cc.start();for(let i=0;i<1500&&__cc.state().on;i++){__cc.step();if(__cc.cell(__cc.T.x,__cc.T.y))return false}return true}));
})
