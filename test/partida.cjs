require('./lib.cjs')({width:400,height:300},'baja',async p=>{const ev=f=>p.evaluate(f),ok=(n,c,x='')=>console.log(c?'OK ':'FALLA',n,x),w=t=>p.waitForTimeout(t);
ok('la puerta no arranca como pared',await ev(()=>__cc.cell(77.5,74.5)!=6));ok('empieza en casa',await ev(()=>__cc.state().x==76.5));
// caminar de verdad con teclado hasta el Don y aceptar
await p.keyboard.down('w');await p.waitForFunction(()=>__cc.p.y<77.6,null,{timeout:20000});await p.keyboard.up('w');await w(300);await p.keyboard.press('e');await w(300);ok('dialogo del Don',(await p.textContent('#pt'))=='Cobranza');await p.click('#pb button');ok('mision activa',await ev(()=>__cc.state().on));
// auto
await ev(()=>{__cc.teleport(83,75,0)});await p.keyboard.press('e');ok('subir al auto',await ev(()=>__cc.state().drive));
const d=await ev(()=>{__cc.p.a=-1.57;__cc.mv.y=-1;const y=__cc.p.y;for(let i=0;i<40;i++)__cc.movePlayer(.03);__cc.mv.y=0;return [y,__cc.p.y,__cc.state().v]});ok('acelera',d[1]<d[0]-1,JSON.stringify(d));
await ev(()=>{for(let i=0;i<300;i++)__cc.movePlayer(.03);__cc.usar()});ok('bajar del auto',await ev(()=>!__cc.state().drive&&!__cc.cell(__cc.p.x,__cc.p.y)));
await ev(()=>{__cc.coins=777;for(let i=0;i<260;i++)__cc.step()});await p.reload();await p.waitForFunction(()=>self.__cc,null,{timeout:20000});ok('continuar',(await p.textContent('#jugar'))=='Continuar');await p.click('#jugar');ok('plata guardada',(await ev(()=>__cc.state().coins))==777)})
