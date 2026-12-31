// Cuenta de jugadas posibles (perft) contra valores publicados, y el rival encuentra mates simples
const AJ=new Function(require('fs').readFileSync(__dirname+'/../src/ajedrez.js','utf8')+';return AJ')();const ok=(n,c,x='')=>{console.log(c?'OK ':'FALLA',n,x);if(!c)process.exitCode=1};
const fen=f=>{const [B,t,c,e]=f.split(' '),b=[];for(const r of B.split('/'))for(const h of r)if(+h)for(let i=0;i<+h;i++)b.push(0);else{const k='pnbrqk'.indexOf(h.toLowerCase())+1;b.push(h<'a'?k:-k)}return{b:Int8Array.from(b),t:t=='w'?1:-1,c:['K','Q','k','q'].reduce((s,k,i)=>s|(c.includes(k)?1<<i:0),0),ep:e=='-'?-1:(8-+e[1])*8+'abcdefgh'.indexOf(e[0]),h:0}};
const perft=(s,d)=>d?AJ.legales(s).reduce((n,m)=>n+perft(AJ.mover(s,m),d-1),0):1;
for(const [n,f,d,r] of [['inicial','rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',4,197281],['Kiwipete (enroques, al paso)','r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq -',3,97862],['finales','8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - -',4,43238],['coronaciones','r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq -',3,9467]]){const v=perft(fen(f),d);ok('perft '+n,v==r,v)}
for(const n of [1,2]){const s=fen('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - -'),m=AJ.elegir(s,n);ok('mate en 1, nivel '+n,AJ.fin(AJ.mover(s,m))=='mate')}
ok('ahogado',AJ.fin(fen('7k/5Q2/6K1/8/8/8/8/8 b - -'))=='ahogado');
let s=AJ.inicio(),t=0,mx=0,k=0;for(;k<60&&!AJ.fin(s);k++){const t0=Date.now();const m=AJ.elegir(s,k%2?2:0);if(k%2)mx=Math.max(mx,Date.now()-t0);s=AJ.mover(s,m)}ok('el nivel difícil piensa menos de 3 s',mx<3000,mx+' ms, '+k+' jugadas');
