/* ===== GRÁFICOS: relieve, vidrios que reflejan el cielo, calles mojadas, hojas al viento, brillo y resplandor =====
   Nivel 0: liviano (como antes). 1: materiales nuevos. 2: además, resplandor y color de cine sobre la imagen final. */
let gfx = -1; const GW = { t: skyU.t, gTop: skyU.top, gBot: skyU.bot, gSun: skyU.sun, gSunC: skyU.sunC, gNoc: skyU.night, gLlu: skyU.rain };
/* Hoja nueva en el rincón libre de la lámina de texturas */
{ const X = 896, Y = 1408; qa.save(); qa.translate(X, Y); qa.fillStyle = '#c4c4c4'; qa.fillRect(0, 0, 128, 128); for (let k = 0; k < 420; k++) { const a = rnd(k, 1, 3) * 128, b = rnd(k, 2, 3) * 128, v = 120 + (rnd(k, 3, 3) * 135 | 0); qa.save(); qa.translate(a, b); qa.rotate(rnd(k, 4, 3) * 6.28); qa.fillStyle = `rgb(${v},${v},${v * .92 | 0})`; qa.beginPath(); qa.ellipse(0, 0, 8, 3.4, 0, 0, 7); qa.fill(); qa.fillStyle = 'rgba(0,0,0,.2)'; qa.fillRect(-7, -.4, 14, .9); qa.restore(); } qa.restore(); TILE.hoja = [(X + 3) / 1024, 1 - (Y + 125) / AH, (X + 125) / 1024, 1 - (Y + 3) / AH]; }
const COMUN = `varying vec3 gW;uniform float t,gNoc,gLlu;uniform vec3 gTop,gBot,gSun,gSunC;
float gh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}
vec3 gCielo(vec3 r){float y=max(r.y,0.);vec3 c=mix(gBot,gTop,pow(clamp(y*1.7,0.,1.),.6));vec2 q=r.xz/(y+.25)*1.4;float n=gn(q+t*.012)*.6+gn(q*2.3)*.4;c=mix(c,mix(vec3(1.),gBot,.3)*(1.-gNoc*.85),smoothstep(.5,.8,n)*.7*smoothstep(.02,.2,y));return c;}
vec3 gRel(vec3 N,float h,float hx,float hy,float k){vec3 P1=dFdx(-vViewPosition),P2=dFdy(-vViewPosition),r1=cross(P2,N),r2=cross(N,P1);float d=dot(P1,r1);vec3 g=sign(d)*((hx-h)*r1+(hy-h)*r2)*k;return normalize(abs(d)*N-g);}`;
function mejora(m, nom, normal, luz) {
  const ant = m.onBeforeCompile, k0 = m.customProgramCacheKey?.bind(m), base0 = k0 ? k0() : ''; m.onBeforeCompile = (s, r) => { ant?.call(m, s, r); if (gfx < 1) return; Object.assign(s.uniforms, GW);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gW;' + (nom == 'city' ? 'uniform float t;' : '')).replace('#include <project_vertex>', `${nom == 'city' ? `if(uv.x>${TILE.hoja[0].toFixed(5)}&&uv.y<${TILE.hoja[3].toFixed(5)}){float a=t*1.6+position.x*.8+position.z*.6;transformed.x+=sin(a)*.035*position.y;transformed.z+=cos(a*.8)*.025*position.y;}` : ''}
vec4 gP=vec4(transformed,1.);
#ifdef USE_INSTANCING
gP=instanceMatrix*gP;
#endif
gW=(modelMatrix*gP).xyz;
#include <project_vertex>`);
    s.fragmentShader = s.fragmentShader.replace('#include <lights_lambert_pars_fragment>', '#include <lights_lambert_pars_fragment>\n' + COMUN).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nvec3 gN0=inverseTransformDirection(normal,viewMatrix),gV=normalize(gW-cameraPosition);float gD=length(gW-cameraPosition);\n' + normal).replace('#include <opaque_fragment>', luz + '\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => nom + (gfx > 0) + base0; return m;
}
mejora(matCity, 'city', `
#ifdef USE_MAP
{float k=1.-smoothstep(8.,26.,gD);if(k>0.){vec3 L=vec3(.3,.6,.1);vec2 a=dFdx(vMapUv),b=dFdy(vMapUv);float h=dot(sampledDiffuseColor.rgb,L);normal=gRel(normal,h,dot(texture2D(map,vMapUv+a).rgb,L),dot(texture2D(map,vMapUv+b).rgb,L),.03*k);}}
#endif`, `{
float pared=1.-smoothstep(.3,.6,abs(gN0.y));outgoingLight*=mix(1.,mix(.74,1.,smoothstep(0.,.7,gW.y)),pared);
vec3 tx=sampledDiffuseColor.rgb;float vid=pared*smoothstep(.1,.2,tx.b-tx.r)*step(tx.r,tx.g)*step(.6667,vMapUv.y);
if(vid>.01){vec3 N=normalize(gN0+vec3(gn(gW.xz*3.+gW.y)-.5,0.,gn(gW.zx*3.-gW.y)-.5)*.05),R=reflect(gV,N);float c=max(dot(-gV,N),0.),f=.32+.6*pow(1.-c,3.);vec3 q=gCielo(R);
float az=atan(R.z,R.x)*9.,ed=.05+.22*gh(vec2(floor(az),3.));q=mix(q,mix(gBot,vec3(.16,.2,.28),.6)*(1.-gNoc*.8),(1.-step(ed,R.y))*.75);
q+=gSunC*pow(max(dot(R,normalize(gSun)),0.),180.)*3.*(1.-gLlu);outgoingLight=mix(outgoingLight,q,vid*f*(1.-gNoc*.65));}
if(gLlu>.02){float mo=(1.-pared)*gLlu*.35*step(gN0.y,2.);vec3 R=reflect(gV,vec3(0.,1.,0.));outgoingLight=mix(outgoingLight*(1.-gLlu*.12),gCielo(R),mo*pow(1.-max(-gV.y,0.),3.));}
}`);
mejora(matRoad, 'road', `
{float k=1.-smoothstep(6.,18.,gD);if(k>0.){vec2 a=dFdx(vMapUv),b=dFdy(vMapUv);float h=sampledDiffuseColor.g;normal=gRel(normal,h,texture2D(map,vMapUv+a).g,texture2D(map,vMapUv+b).g,.022*k);}}`, `{
vec2 c=abs(mod(gW.xz,6.)-4.5)-1.5;float d=length(max(c,0.));outgoingLight*=mix(.76,1.,smoothstep(0.,.55,d));
outgoingLight*=1.02+.14*gn(gW.xz*.35);
vec3 Nw=inverseTransformDirection(normal,viewMatrix),R=reflect(gV,normalize(mix(Nw,vec3(0.,1.,0.),.6)));outgoingLight+=gSunC*pow(max(dot(R,normalize(gSun)),0.),24.)*.22*(1.-gLlu)*(1.-gNoc*.6);
if(gLlu>.02){float ch=smoothstep(.5,.62,gn(gW.xz*.55)*.7+gn(gW.xz*1.7)*.3);vec2 g=fract(gW.xz*2.5)-.5;float o=length(g),on=sin(o*40.-t*14.+gh(floor(gW.xz*2.5))*9.)*smoothstep(.45,.0,o)*.08;vec3 M=normalize(mix(Nw+vec3(0.,.6,0.),vec3(on,1.,on),ch)),Q=reflect(gV,M);
float f=.06+.9*pow(1.-max(dot(-gV,M),0.),4.);outgoingLight*=1.-gLlu*.38;outgoingLight=mix(outgoingLight,gCielo(vec3(Q.x,abs(Q.y),Q.z)),gLlu*clamp(f*(.35+ch*.9)+ch*.12,0.,.85));}
}`);
/* Personas, autos y animales: borde de luz del cielo y brillo del sol */
for (const k of ['box', 'ball', 'cyl']) mejora(INST[k].m.material, 'pieza', '', `{vec3 H=normalize(normalize(gSun)-gV);float b=pow(1.-max(dot(-gV,gN0),0.),3.);outgoingLight+=gCielo(vec3(gN0.x,abs(gN0.y),gN0.z))*b*.3+gSunC*pow(max(dot(gN0,H),0.),48.)*.3*(1.-gLlu*.8)*(1.-gNoc*.5);outgoingLight*=mix(.8,1.,smoothstep(0.,.25,gW.y));}`);

/* --- Copas más tupidas: hojas dibujadas y contorno irregular --- */
const copaG = (G, x, y, z, a, b, c, col) => { const i0 = G.p.length; G.mesh(ico, x, y, z, a, b, c, col, TILE.hoja); for (let i = i0; i < G.p.length; i += 3) { const f = 1 + (rnd(Math.round(G.p[i] * 97), Math.round(G.p[i + 2] * 89), Math.round(G.p[i + 1] * 83)) - .5) * .3; G.p[i] = x + (G.p[i] - x) * f; G.p[i + 1] = y + (G.p[i + 1] - y) * f; G.p[i + 2] = z + (G.p[i + 2] - z) * f; } };
const arbol0 = tree; tree = function (G, x, z, seed) {
  const k = rnd(x, z, 7), s = .8 + rnd(x, z, seed) * .5; if (enBarrio(x, z) && estac == 'invierno' && k < .75) return arbol0(G, x, z, seed); const tupida = !(enP(x, z) && t5(x, z) == 9), L = [];
  G.mesh = (b, ...a) => L.push(a); arbol0(G, x, z, seed); delete G.mesh; /* se anotan las copas del árbol original y se redibujan con hojas */
  L.forEach(([X, Y, Z, a, h, c, col], n) => { copaG(G, X, Y, Z, a, h, c, col); if (tupida && n < 2) { const q = k * 40 + n * 2.6; copaG(G, X + Math.cos(q) * .3 * s, Y + (.02 - n * .1) * s, Z + Math.sin(q) * .3 * s, a * .62, h * .62, c * .62, col); } });
};

/* --- Imagen final: resplandor, contraste y viñeta. Se dibuja primero en una lámina aparte --- */
let rtA = null, rtB = null, rtC = null;
const camQ = new THREE.PerspectiveCamera(), escQ = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; escQ.add(quad);
const pasoQ = (f, u) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, fog: false, toneMapped: false, uniforms: u, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;' + f });
const mBri = pasoQ('uniform sampler2D a;uniform vec2 d;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.)*d;c+=texture2D(a,v+o).rgb;}c*=.25;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.,m),1.);}', { a: { value: null }, d: { value: [0, 0] } });
const mDes = pasoQ('uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,v).rgb*.227;c+=(texture2D(a,v+d*1.385).rgb+texture2D(a,v-d*1.385).rgb)*.316;c+=(texture2D(a,v+d*3.231).rgb+texture2D(a,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { a: { value: null }, d: { value: [0, 0] } });
const mFin = pasoQ('uniform sampler2D a,b;uniform float k;void main(){vec3 c=texture2D(a,v).rgb,g=texture2D(b,v).rgb;c=1.-(1.-c)*(1.-g*k);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.09);c=mix(c,c*c*(3.-2.*c),.12);c=pow(c,vec3(.93));vec2 q=v-.5;c*=1.-dot(q,q)*.22;gl_FragColor=vec4(c,1.);}', { a: { value: null }, b: { value: null }, k: { value: .5 } });
const lam = (w, h, n) => { const r = new THREE.WebGLRenderTarget(w, h, { samples: n, depthBuffer: n > 0, colorSpace: THREE.SRGBColorSpace }); r.isXRRenderTarget = n > 0; r.texture.internalFormat = 'RGBA8'; r.texture.generateMipmaps = false; return r; };
function pinta3(m, d) { quad.material = m; renderer.setRenderTarget(d); renderer.render(escQ, camQ); }
let revisa = 3, sinPost = false; /* los primeros cuadros se revisan: si la placa protesta, se vuelve al dibujo directo */
function dibuja3() {
  if (gfx < 2) return renderer.render(scene, camera); const w = canvasEl.width, h = canvasEl.height, W = w >> 2, H = h >> 2;
  if (!rtA || rtA.width != w || rtA.height != h) { for (const r of [rtA, rtB, rtC]) r?.dispose(); rtA = lam(w, h, 4); rtB = lam(W, H, 0); rtC = lam(W, H, 0); }
  renderer.setRenderTarget(rtA); renderer.render(scene, camera); const sm = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
  mBri.uniforms.a.value = rtA.texture; mBri.uniforms.d.value = [1 / w, 1 / h]; pinta3(mBri, rtB); for (let i = 1; i < 3; i++) { mDes.uniforms.a.value = rtB.texture; mDes.uniforms.d.value = [i / W, 0]; pinta3(mDes, rtC); mDes.uniforms.a.value = rtC.texture; mDes.uniforms.d.value = [0, i / H]; pinta3(mDes, rtB); }
  Object.assign(mFin.uniforms.a, { value: rtA.texture }); mFin.uniforms.b.value = rtB.texture; mFin.uniforms.k.value = .38 + night * .5; pinta3(mFin, null); renderer.shadowMap.autoUpdate = sm;
  if (revisa) { revisa--; const gl = renderer.getContext(); let e = gl.getError(), q = 0; while (e && q++ < 9) { if (e == gl.INVALID_OPERATION || e == gl.INVALID_FRAMEBUFFER_OPERATION || e == gl.OUT_OF_MEMORY) sinPost = true; e = gl.getError(); } if (!sinPost && !revisa) { const w = canvasEl.width, h = canvasEl.height, q8 = new Uint8Array(4); let luz = 0; for (let k = 1; k < 10; k++) { gl.readPixels(w * k / 10 | 0, h * (k * 3 % 10) / 10 | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, q8); luz += q8[0] + q8[1] + q8[2]; } if (luz < 12) sinPost = true; } if (sinPost) { ponGfx(1); renderer.render(scene, camera); } }
}
function ponGfx(n) { if (sinPost) n = Math.min(n, 1); if (n == gfx) return; const otro = n > 0 != gfx > 0; gfx = n; if (otro) for (const m of [matCity, matRoad, ...['box', 'ball', 'cyl'].map(k => INST[k].m.material)]) m.needsUpdate = true; if (n < 2 && rtA) { for (const r of [rtA, rtB, rtC]) r.dispose(); rtA = rtB = rtC = null; } }
/* En Automáticos el resplandor empieza apagado: solo se prende si el celular sostiene 57 cuadros por segundo, y si después baja de 50 no se vuelve a probar */
let subeG = 0; const grafica1 = grafica; grafica = function (q = calidad) { ponGfx(q == 'baja' ? 0 : q == 'alta' ? 2 : 1); subeG = 0; grafica1(q); };

/* Si un celular no puede compilar los materiales nuevos, se vuelve a los de siempre */
let malSh = false; renderer.debug.onShaderError = () => { if (malSh) return; malSh = sinPost = true; setTimeout(() => ponGfx(0), 0); }; const ponGfx1 = ponGfx; ponGfx = function (n) { ponGfx1(malSh ? 0 : n); };
