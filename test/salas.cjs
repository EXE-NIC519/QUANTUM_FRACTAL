require('./lib.cjs')({width:400,height:400},'baja',async p=>{const E=c=>p.evaluate(c=>ev(c),c),ok=(n,c,x='')=>{console.log(c?'OK ':'FALLA',n,x);if(!c)process.exitCode=1};const clk=t=>p.locator('#pb button',{hasText:t}).first().click(),pt=()=>p.textContent('#pt'),esp=ms=>p.waitForTimeout(ms);
await E("coins=500;0");
// peluquería
ok('entra a la barbería por la puerta',await E("{const f=front(NEW.find(s=>s[2]==18));teleport(f[0],f[1],1.57);usar();sala(p.x,p.y)?.k=='barberia'}"));
ok('camina hasta el sillón',await E("p.a=camYaw=-1.57;mv.y=-1;for(let i=0;i<300&&accion()[0]!='Sentarse';i++)movePlayer(.03);mv.y=0;accion()[0]=='Sentarse'"));await E("usar();0");
await clk('Cabello');await clk('Rulos');await esp(1900);await clk('Barba');await clk('Candado');await esp(1900);await clk('Color');await clk('Azul');await esp(1900);ok('corte, barba y color',await E("style=='rulos'&&barbaE=='candado'&&tinte=='#2f66d0'&&coins==470"));
await p.keyboard.press('Escape');ok('se levanta del sillón',await E("!pose&&!camFija&&!panelOpen&&!cell(p.x,p.y)"));ok('sale a la calle',await E("p.y=191;usar();!sala(p.x,p.y)&&!cell(p.x,p.y)&&p.x>54"));
// gimnasio: rutina de fuerza completa
await E("{const f=front(NEW.find(s=>s[2]==23));teleport(f[0],f[1],1.57);usar();p.x=43.4;p.y=167;usar()}0");await clk('Fuerza');
const serie=()=>p.evaluate(()=>new Promise(r=>{let n=0;const f=()=>{const i=document.querySelector('.aguja i'),u=document.querySelector('.aguja u');if(!i)return r(n);const x=parseFloat(i.style.left),a=parseFloat(u.style.left);if(x>a+3&&x<a+parseFloat(u.style.width)-3){n++;document.querySelector('#pb .gr').click();return setTimeout(f,250)}setTimeout(f,5)};f()}));
for(let k=0;k<3;k++){await E(`{const q=maq(rut.L[${k}]);p.x=q.x;p.y=q.y+.8;usar()}0`);const n=await serie();if(n!=8)ok('ocho repeticiones',0,n);await clk('Seguir')}ok('rutina completa suma fuerza y resistencia',await E("fz==4&&res==1&&!rut"));
ok('no se atraviesan las paredes del gimnasio',await E("{let m=0;for(let i=0;i<20000;i++){if(i%40==0){mv.x=Math.random()*2-1;mv.y=Math.random()*2-1}movePlayer(.03);if(!sala(p.x,p.y)||cell(p.x,p.y))m++}mv.x=mv.y=0;m==0}"));ok('sale del gimnasio',await E("salirSala(SALAS[1]);!sala(p.x,p.y)&&p.x>54"));
// las 12 ciudades
ok('12 ciudades: se llega a pie del aeropuerto al monumento y hay gente y autos',await E("MUNDO.every(d=>{people=[];cars=[];teleport(d.x0+10,d.y0+25.5,0);for(let i=0;i<200;i++)step();const v=people.filter(o=>isla(o.x,o.y)==d&&!sea(o.x,o.y)&&!cell(o.x,o.y)).length;camYaw=p.a=0;Object.assign(p,{x:d.x0+10,y:d.y0+25.5,a:0});wanted=0;cop=null;mv.y=-1;for(let i=0;i<400&&accion()?.[0]!='Visitar';i++)movePlayer(.03);mv.y=0;return v>15&&accion()?.[0]=='Visitar'&&cars.every(c=>!sea(c.x,c.y))&&SIGN['AEROPUERTO']&&MON[d.k]})&&true"));})
