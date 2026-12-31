// Vehículos, interiores nuevos, banco, ciudades navegables. node test/vivir.cjs
const S=require('./lib.cjs'),ok=(n,c,x='')=>{console.log(c?'OK ':'FALLA',n,c?'':JSON.stringify(x));if(!c)process.exitCode=1};
S({width:400,height:800},'baja',async p=>{const e=c=>p.evaluate(c=>ev(c),c);
const T=()=>e("({t:document.querySelector('#hoja h2')?.textContent,b:[...document.querySelectorAll('#pb button')].map(b=>b.textContent),x:document.querySelector('#pc')?.textContent,o:panelOpen,ac:accion()?.[0],c:coins})");
const btn=async s=>{const r=await p.evaluate(s=>{const b=[...document.querySelectorAll('#pb button')].find(b=>b.textContent.includes(s));if(b)b.click();return !!b},s);if(!r)ok('botón '+s,false,(await T()).b)};
let r=await e("({v:document.getElementById('version').textContent})");ok('muestra la versión',/Versión 10.1/.test(r.v),r);
await e("tm=11;coins=900;teleport(85.5,90,0);vehiculos();0");r=await T();ok('elige vehículo',['Bicicleta','Moto','Cuatriciclo'].every(q=>r.b.some(b=>b.includes(q))),r.b);
const corre=async k=>e(`(()=>{cerrar();teleport(91.5,70.5,1.57);bike='${k}';velo=0;camYaw=p.a;let m=0;for(let i=0;i<60;i++){mv.x=0;mv.y=-1;movePlayer(.03);m=Math.max(m,velo)}mv.y=0;const y=p.y;for(let i=0;i<60;i++)movePlayer(.03);return{m,fin:velo,d:Math.hypot(p.x-91.5,p.y-70.5)}})()`);
const M=await corre('moto'),C=await corre('cuatri'),B=await corre('bici');ok('moto > cuatri > bici',M.m>C.m&&C.m>B.m&&M.d>4,[M,C,B]);ok('frena sola',M.fin<.3,M);
await btn;await e("bike=false;teleport(85.5,90,0);vehiculos();0");await btn('Moto');r=await e("({b:bike,o:panelOpen})");ok('sube a la moto',r.b=='moto'&&!r.o,r);await e("bajarse();0");ok('se baja',await e("bike===false"));
r=await e("(()=>{teleport(85.5,43,-1.57);const w=aguaCerca()||(teleport(85.5,41.5,-1.57),aguaCerca());if(!w)return{w};ponTito(...w);bike='acua';velo=0;let tierra=0,sal=enAgua();for(let i=0;i<500;i++){p.a=camYaw=Math.sin(i*.05)*3;mv.y=-1;movePlayer(.03);if(!sea(p.x,p.y))tierra++}mv.y=0;return{w,tierra,sal,m:velo}})()");ok('moto de agua: solo por el mar y sin tiburones',r.w&&r.tierra==0&&!r.sal,r);
r=await e("(()=>{ponTito(85.5,30);bike='acua';for(let k=0;k<40&&!tierraCerca();k++)ponTito(p.x,p.y+.5);const a=accion()?.[0];bajarse();return{a,b:bike,s:sea(p.x,p.y)}})()");ok('baja a tierra',r.a=='Bajar a tierra'&&!r.b&&!r.s,r);
// Entradas
const puerta=async (t,lj)=>e(`(()=>{const D=${lj??-1}<0?null:MUNDO[${lj??0}],s=SH.find(q=>q[2]==${t}&&(D?q[0]>=D.x0/6&&q[0]<D.x0/6+8&&q[1]>=D.y0/6&&q[1]<D.y0/6+8:!lejos(q[0]*6,q[1]*6)));if(!s)return 'sin local';const x=6*s[0]+4.5,y=6*s[1]+4.5;for(const [a,b] of [[0,2.2],[0,-2.2],[2.2,0],[-2.2,0]])if(!cell(x+a,y+b)){teleport(x+a,y+b);const c=accion();if(c)return c[0]}return 'nada'})()`);
for(const [t,n] of [[25,'Entrar al ciber'],[26,'Entrar al banco'],[15,'Entrar al súper']])ok(n,await puerta(t)==n,await puerta(t));
const F=[];for(let i=0;i<12;i++){if(await e(`!!MUNDO[${i}].casa`))continue;for(const t of [15,25,26,7,8]){const a=await puerta(t,i);if(!/^Entrar/.test(a))F.push([i,t,a])}}ok('las ciudades tienen súper, ciber, banco, pizzería y heladería abiertos',!F.length,F);
r=await e("(()=>{const o=[];for(let i=9;i<22;i++)for(let j=9;j<22;j++){const t=cell(6*i+4.5,6*j+4.5),q=t>1&&t<5&&!SH.some(s=>s[0]==i&&s[1]==j)&&rotulo(i,j,t);if(q){teleport(6*i+4.5,6*j+6.6);o.push([q,accion()?.[0]])}}return o})()");const K=new Set(r.filter(q=>q[1]).map(q=>q[0]));ok('se entra a los comercios con cartel',['KIOSCO','ALMACÉN','LIBRERÍA','FERRETERÍA','CIBER 2003'].filter(k=>K.has(k)).length>=4,[...K,r.length]);
// Súper
await e("accion;teleport(85.5,90);entrarA('super');teleport2=0".replace(';teleport2=0',';0'));r=await e("(()=>{const o=[];for(const c of COM){let hit=0;for(let a=0;a<16&&!hit;a++){const x=c.x+Math.cos(a*.3927)*.7,y=c.y+Math.sin(a*.3927)*.7;if(!cell(x,y)){p.x=x;p.y=y;const q=accion();if(q&&q[0].startsWith(c.n))hit=1}}if(!hit)o.push(c.n)}return o})()");ok('todos los productos se alcanzan',!r.length,r);
await e("sumar(0);sumar(2);p.x=19;p.y=182.4;0");r=await T();ok('paga en caja',r.ac=='Pagar $4',r.ac);await e("accion()[1]();0");await btn('Pagar');r=await e("({m:{...moch},c:carro,$:coins})");ok('la compra va a la mochila',r.m[0]==1&&r.m[2]==1&&r.$==896&&!Object.keys(r.c).length,r);
await e("mochila();0");await btn('Manzanas');r=await e("({t:turbo,m:moch[0]})");ok('comer da energía',r.t>1000&&!r.m,r);
await e("cerrar();teleport(19,184.2);volverA=[85.5,90];accion()[1]();0");r=await e("[p.x,p.y]");ok('sale por donde entró',r[0]==85.5&&r[1]==90,r);
// Banco
await e("entrarA('banco');cuentas();0");await btn('Abrir una cuenta');ok('pide DNI',/DNI/.test((await T()).x));await e("tramites();0");await btn('DNI');await btn('Salí');await btn('Pasaporte');r=await e("[dni,pas,coins]");ok('DNI y pasaporte',r[0]&&r[1]&&r[2]==881,r);
await btn('Registro');for(let i=0;i<3;i++)await p.evaluate(()=>ev("(()=>{const q=VIAL.find(q=>document.querySelector('#pc').textContent.includes(q[0]));[...document.querySelectorAll('#pb button')].find(b=>b.textContent.includes(q[1])).click()})()"));ok('registro de conducir',await e("reg"),await T());
await e("cuentas();0");await btn('Abrir una cuenta');await e("cajaBanco();0");await btn('Depositar todo');r=await e("[coins,bco.saldo]");ok('deposita',r[0]==0&&r[1]==866,r);
await e("cuentas();0");await btn('Plazo fijo de $300');await btn('Pedir un préstamo');r=await e("[bco.saldo,bco.deuda,bco.pf.m]");ok('plazo fijo y préstamo',r[0]==766&&r[1]==220&&r[2]==300,r);await e("for(let i=0;i<10;i++)amanece();cuentas();0");await btn('Cobrar');r=await e("[bco.saldo,bco.deuda]");ok('intereses y cuotas',r[0]==876&&r[1]==0,r);
await e("cerrar();tm=23.99;for(let i=0;i<900;i++)step();0");ok('a medianoche pasa el día',await e("dia")==12,await e("dia"));
await e("style='dreads';tinte='arco';barbaE='vikinga';beard=50;save();reset(load());0");r=await e("[bco.saldo,dni,reg,moch[2],style,tinte,barbaE,dia]");ok('se guarda todo',''+r=='876,true,true,1,dreads,arco,vikinga,12',r);
});
