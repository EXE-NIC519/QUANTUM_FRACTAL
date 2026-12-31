require('./lib.cjs')({width:400,height:300},'baja',async p=>{const ev=f=>p.evaluate(f),ok=(n,c,x='')=>console.log(c?'OK ':'FALLA',n,x);
const lab=await ev(()=>{const o={};for(const s of __cc.SH.slice(-12).concat([__cc.SH[0]])){__cc.teleport(6*s[0]+4.5,6*s[1]+2.4,1.57);o[s[3]]=__cc.accion()?.[0]}return o});ok('acciones en los 13 locales',Object.values(lab).every(Boolean),JSON.stringify(lab));
ok('puertas accesibles',await ev(()=>__cc.SH.every(s=>!__cc.cell(6*s[0]+4.5,6*s[1]+2.4))));
await ev(()=>{__cc.coins=100;const s=__cc.SH.find(q=>q[3]=='GIMNASIO');__cc.teleport(6*s[0]+4.5,6*s[1]+2.4,0);__cc.usar()});
const hit=()=>p.evaluate(()=>new Promise(r=>{const f=()=>{const i=document.querySelector('.aguja i'),u=document.querySelector('.aguja u');const x=parseFloat(i.style.left),a=parseFloat(u.style.left);if(x>a&&x<a+parseFloat(u.style.width)){document.querySelector('#pb .gr').click();r(document.querySelector('#pt').textContent)}else setTimeout(f,5)};f()}));
ok('gimnasio: se entra',await p.evaluate(()=>ev("sala(p.x,p.y)?.k=='gimnasio'")));
await ev(()=>{const s=__cc.SH.find(q=>q[3]=='FÁBRICA DE BICIS');__cc.teleport(6*s[0]+4.5,6*s[1]+2.4,0);__cc.usar()});await hit();await hit();ok('fábrica',(await hit())=='¡Producto terminado!'&&await ev(()=>__cc.state().coins==125));await p.keyboard.press('Escape');
await ev(()=>{const s=__cc.SH.find(q=>q[3]=='ESCUELA');__cc.teleport(6*s[0]+4.5,6*s[1]+2.4,0);__cc.usar()});const seq=[...await p.textContent('.memo')];await p.waitForFunction(()=>document.querySelector('#pt').textContent=='Tocá en orden');for(const c of seq)await p.click(`#pb button:has-text("${c}")`);ok('memoria',(await p.textContent('#pt'))=='¡Perfecto!');await p.keyboard.press('Escape');
// caso del concejal
ok('caso del Alcalde',await ev(()=>{const c0=__cc.state().coins;__cc.teleport(66.5,75.2,0);__cc.usar();for(const [x,y] of [[56.5,79.5],[95.5,73.5],[79.5,55.5]]){__cc.teleport(x,y,0);__cc.step()}__cc.teleport(66.5,75.2,0);__cc.usar();return __cc.state().caso==3&&__cc.state().coins==c0+150}));
// crucero completo, tren, buceo
ok('crucero ida y vuelta',await ev(()=>{__cc.teleport(93.5,32,0);__cc.usar();[...document.querySelectorAll('#panel button')].find(b=>/Paseo/.test(b.textContent)).click();const a=__cc.state().sail;for(let i=0;i<2200;i++)__cc.step();return a==1&&!__cc.state().sail&&Math.abs(__cc.p.y-32)<.1}));
ok('tren',await ev(()=>{__cc.teleport(96,81.5,0);__cc.usar();for(let i=0;i<400;i++)__cc.movePlayer(.04);return __cc.p.y<60&&!__cc.cell(__cc.p.x,__cc.p.y)}));
ok('buceo',await ev(()=>{__cc.teleport(80.5,45,0);__cc.usar();const a=__cc.state().dive;__cc.usar();return a&&!__cc.state().dive}));
await ev(()=>__cc.plano());const b=await p.locator('#plano').boundingBox();await p.locator('#plano').click({position:{x:b.width*(80.5-46)/80,y:b.height*(47-26)/98}});await p.click('#pb .gr');ok('taxi a la playa',await ev(()=>Math.abs(__cc.p.x-80.5)<1&&Math.abs(__cc.p.y-55.5)<1))})
