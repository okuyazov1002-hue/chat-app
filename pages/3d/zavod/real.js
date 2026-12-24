/* Реалистичные материалы металлургии (ПВП и соседние цеха): профлист, изоляция труб, ржавчина, бетон, затенение.
   Геометрия и размеры модели не меняются. siteReal(c) до склейки, siteAO(c) после неё. */
'use strict';
(function(){
const A={x0:-478,x1:-88,z0:222,z1:702},H={x0:-478,x1:-88,z0:-12,z1:702},U={nt:{value:null},hm:{value:null},ar:{value:null},on:{value:0}};
let ticks=[];
/* 1 профлист стен, 2 кровля, 3 краска по металлу, 4 изоляция труб, 5 бетон/асфальт, 6 прочее */
const VS='varying vec3 vW;varying vec3 vNw;\n',FS=`
varying vec3 vW;varying vec3 vNw;uniform sampler2D nt,hm;uniform vec4 ar;uniform float on;
#ifndef WEAR
#define WEAR 0.
#endif
vec3 gN,gT;vec2 gU;float gRust,gAO,gDirt;
float seam(float x,float p,float w){float f=abs(fract(x/p-.5)-.5)*p,a=fwidth(x);return (1.-smoothstep(w,w+a*1.2,f))*clamp(w*3./max(a,1e-4),0.,1.);}
float occl(){
  if(on<.5||vW.x<ar.x||vW.x>ar.z||vW.z<ar.y||vW.z>ar.w)return 1.;
  vec2 s=1./(ar.zw-ar.xy);float o=0.,w=0.;vec3 p=vW+gN*.35;
  for(int i=0;i<6;i++){float a=float(i)*1.0472+.3;vec2 d=vec2(cos(a),sin(a));float k=clamp(dot(d,gN.xz)+(gN.y>.6?1.:.25),0.,1.);
    for(int j=0;j<2;j++){float r=j==0?1.6:7.;float h=texture2D(hm,(p.xz+d*r-ar.xy)*s).r;o+=k*clamp((h-p.y)/r*.75,0.,1.);w+=k;}}
  float under=gN.y<-.5?.45:0.;
  return clamp(1.-.8*o/max(w,.001)-under,.16,1.);}
`;
const COL=`
gN=normalize(vNw)*(gl_FrontFacing?1.:-1.);
gT=abs(gN.y)>.6?vec3(1.,0.,0.):normalize(vec3(-gN.z,0.,gN.x));
gU=abs(gN.y)>.6?vW.xz:vec2(dot(vW,gT),vW.y);
{vec4 n1=texture2D(nt,gU*.021),n2=texture2D(nt,gU*.13),st=texture2D(nt,vec2(gU.x*.19,gU.y*.011)),s2=texture2D(nt,vec2(gU.x*.047,gU.y*.006)+.4);
float base=exp(-max(vW.y,0.)*.45);gAO=occl();gRust=0.;gDirt=0.;
vec3 dust=vec3(.235,.180,.125),rust=vec3(.17,.058,.022);float wall=1.-smoothstep(.4,.7,abs(gN.y));
#if KIND==1
  float pan=fract(sin(dot(floor(vec2(gU.x/6.,gU.y/7.2)),vec2(12.99,78.2)))*43758.5);
  diffuseColor.rgb*=.975+.04*pan;
  diffuseColor.rgb*=1.-.4*seam(gU.y,7.2,.03)*wall-.22*seam(gU.x,6.,.025)*wall;
  gDirt=wall*(.42*smoothstep(.5,.78,st.r)+.3*smoothstep(.5,.8,s2.g))+base*.6*(.5+n2.r);
  gRust=wall*smoothstep(.66,.8,st.g*.6+n1.b*.42)*.45;
#elif KIND==2
  diffuseColor.rgb*=.97+.05*n1.r;
  gDirt=.12+.5*smoothstep(.45,.75,n1.g*.6+n2.g*.4);
  gRust=smoothstep(.68,.82,n2.b*.5+n1.b*.5)*.4;
  diffuseColor.rgb*=1.-.35*seam(dot(vW.xz,vec2(1.,0.)),6.,.04);
#elif KIND==3
  gRust=smoothstep(.62,.78,n2.r*.55+n1.g*.45)*.62+base*.25*n2.b;gDirt=.14+.22*n2.g+base*.35;
#elif KIND==4
  diffuseColor.rgb*=.97+.05*n1.r;
  float b=0.;vec3 an=abs(gN);
  if(an.x<.12)b=max(b,seam(vW.x,1.25,.022));if(an.z<.12)b=max(b,seam(vW.z,1.25,.022));if(an.y<.12&&an.x>.02&&an.z>.02)b=max(b,seam(vW.y,1.25,.022));
  diffuseColor.rgb*=1.-.5*b;gDirt=.1+.25*smoothstep(.45,.75,n2.g)+.22*clamp(gN.y,0.,1.)*n1.g;gRust=smoothstep(.72,.84,n2.b*.5+n1.b*.5)*.5;
#elif KIND==5
  float jt=gN.y>.6?max(seam(vW.x,4.5,.025),seam(vW.z,4.5,.025)):0.;
  diffuseColor.rgb*=(.9+.14*n1.r)*(.94+.1*n2.r);diffuseColor.rgb*=1.-JOINT*jt;
  float oil=smoothstep(.6,.76,n1.b*.62+n2.b*.38);diffuseColor.rgb*=1.-.55*oil*WEAR;
  gDirt=.2+.55*smoothstep(.45,.72,n1.g)+(1.-abs(gN.y))*base*.4;
#elif KIND==7
  gDirt=0.;
#else
  gDirt=.1+.3*n2.g+base*.3;gRust=smoothstep(.62,.8,n2.r*.5+n1.b*.5)*.3;
#endif
/* объекты новые: WEAR=0 без ржавчины и грязи, 1 = сильный износ */

#if KIND==7
gDirt=0.;
#else
gRust*=WEAR;gDirt=clamp(gDirt+.25*(1.-gAO),0.,.85)*(KIND==5?max(WEAR,.22):WEAR);
#endif

diffuseColor.rgb=mix(diffuseColor.rgb,dust*(KIND==1?1.25:1.),gDirt*(KIND==5?.6:.55));
diffuseColor.rgb=mix(diffuseColor.rgb,rust*(.7+.9*n2.g),clamp(gRust*.55,0.,.6));
}`;
const NRM=`
{vec3 t=vec3(0.);
#if KIND==1
  if(abs(gN.y)<.5){float P=.3,f=fwidth(gU.x)/P,s=sin(gU.x/P*6.2832);t=gT*clamp(s*2.2,-1.,1.)*.42*(1.-smoothstep(.22,.55,f));}
#elif KIND==2
  if(gN.y>.5){float P=.6,f=fwidth(vW.x)/P,s=sin(vW.x/P*6.2832);t=vec3(1.,0.,0.)*s*abs(s)*.5*(1.-smoothstep(.22,.55,f));}
#elif KIND==4
  t=(texture2D(nt,gU*.4).rgb-.5)*.14;
#elif KIND==5
  t=(texture2D(nt,gU*.9).rgb-.5)*.22;
#endif
normal=normalize(normal-(viewMatrix*vec4(t,0.)).xyz);}`;
function patch(m,kind,joint,wear){
  m.defines=Object.assign({},m.defines,{KIND:kind,JOINT:joint==null?'.45':joint,WEAR:(wear||0).toFixed(2)});
  m.extensions={derivatives:true};
  m.onBeforeCompile=h=>{Object.assign(h.uniforms,U);
    h.vertexShader=VS+h.vertexShader.replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
 {vec4 q=vec4(transformed,1.);vec3 nn=objectNormal;
 #ifdef USE_INSTANCING
 q=instanceMatrix*q;nn=mat3(instanceMatrix)*nn;
 #endif
 vW=(modelMatrix*q).xyz;vNw=mat3(modelMatrix)*nn;}`);
    h.fragmentShader=FS+h.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+COL)
     .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(mix(roughnessFactor,.95,max(gDirt*.8,gRust)),.05,1.);')
     .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-clamp(gRust*1.3+gDirt*.5,0.,1.);')
     .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+NRM)
     .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=gAO;reflectedLight.indirectSpecular*=gAO*gAO;reflectedLight.directDiffuse*=mix(1.,gAO,.35);');
  };
  return m;
}
/* бесшовный шум, четыре независимых канала */
function noise(THREE){
  const N=256,d=new Uint8Array(N*N*4);let s=97;const rn=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let c=0;c<4;c++){const f=new Float32Array(N*N);let amp=1,tot=0;
    for(let n=4;n<=128;n*=2){const g=new Float32Array(n*n).map(rn);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=i/N*n,v=j/N*n,a=u|0,b=v|0;let x=u-a,y=v-b;x=x*x*(3-2*x);y=y*y*(3-2*y);const a1=(a+1)%n,b1=(b+1)%n;f[j*N+i]+=amp*((g[b*n+a]*(1-x)+g[b*n+a1]*x)*(1-y)+(g[b1*n+a]*(1-x)+g[b1*n+a1]*x)*y);}tot+=amp;amp*=.62;}
    let lo=9,hi=-9;f.forEach(v=>{lo=Math.min(lo,v);hi=Math.max(hi,v);});for(let i=0;i<f.length;i++)d[i*4+c]=255*(f[i]-lo)/(hi-lo);}
  const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;
}
window.sitePatch=patch;const MM={};
/* материал с заданным износом: вид, цвет, шероховатость, металл, износ 0..1 */
window.siteMat=(kind,h,r,m,w)=>{const k=[kind,h,r,m,w].join();return MM[k]||(MM[k]=patch(new window.THREE.MeshStandardMaterial({color:new window.THREE.Color(h).convertSRGBToLinear(),roughness:r,metalness:m}),kind,'.25',w));};
window.siteNoise=T=>U.nt.value||(U.nt.value=noise(T));

window.siteReal=function(c){
  const {S,THREE,B,C}=c;window.siteNoise(THREE);U.ar.value=new THREE.Vector4(H.x0,H.z0,H.x1,H.z1);
  const M={},lin=(h,k)=>new THREE.Color(h).convertSRGBToLinear().multiplyScalar(k||1);
  const mk=(kind,h,r,m,j)=>{const k=kind+'_'+h+'_'+r+'_'+(j||'');return M[k]||(M[k]=patch(new THREE.MeshStandardMaterial({color:lin(h),roughness:r,metalness:m||0,side:THREE.DoubleSide}),kind,j));};
  const b=new THREE.Box3(),v=new THREE.Vector3(),hs={},walls=[],kept=new Map(),stacks=[];
  S.updateMatrixWorld(true);const list=[];S.traverse(o=>{if(o.isMesh)list.push(o);});
  list.forEach(o=>{
    const m=o.material;if(Array.isArray(m)||m.transparent||!m.isMeshStandardMaterial)return;
    b.setFromObject(o);if(b.isEmpty())return;b.getSize(v);const x=(b.min.x+b.max.x)/2,z=(b.min.z+b.max.z)/2;
    if(x<A.x0||x>A.x1||z<A.z0||z>A.z1||v.z>400||v.x>330)return;
    const h=m.color.getHexString(),t=o.geometry.type,round=/Cylinder|Tube|Sphere|Torus/.test(t),flat=v.y<.35&&v.x*v.z>25;
    if(h==='e8e0a0')return;
    if(m.map){let q=kept.get(m);if(!q){q=patch(m.clone(),flat?5:6,'0.');q.color.multiplyScalar(flat?1.25:.95);kept.set(m,q);}o.material=q;return;}
    if(t==='BoxGeometry'&&h==='aab0b6'&&!o.rotation.x&&!o.rotation.z)walls.push(b.clone());
    if(/Cylinder/.test(t)&&v.y>4&&b.max.y>28&&v.x>.9&&v.x<6&&Math.abs(v.x-v.z)<.3)stacks.push({x:x,y:b.max.y,z:z,r:v.x/2});
    if(h==='4a0709'){o.material=mk(3,0x8a1f1c,.6,.1);return;}
    m.color.getHSL(hs);
    if(flat)o.material=mk(5,/^(3a3d40|3c3e40)$/.test(h)?0x6a6a68:0xa9a8a3,.93);
    else if(h==='aab0b6')o.material=round?mk(4,0xb4b8ba,.45,.6):mk(1,0xc6cacc,.5,.25);
    else if(h==='04185e'||h==='0a1688'||h==='0d55b8'||h==='1668c8'||h==='0f56ac')o.material=v.y>5&&v.x<1?mk(3,0x2b4d80,.6,.2):mk(2,0x2a62b0,.42,.3);
    else if(h==='f4f6f7')o.material=round&&(t==='TubeGeometry'||[v.x,v.y,v.z].sort((p,q)=>p-q)[1]>.55)?mk(4,0xd6d9da,.36,.62):mk(3,0xe2e5e6,.48,.12);
    else if(h==='f5c400')o.material=mk(3,0xf0b810,.45,.1);
    else if(/^(d2d2d2|aeb0b1|a6a8aa|d9d9d4|8a8a86|bdbab0|8f908c|6b645a|7d7f81|bfc1c2)$/.test(h))o.material=mk(5,'#'+h,.92,0,'.12');
    else if(/^(6e7378|6a6d70|565a5e|45494e|7d8287|6d7176|55595e|7a7a7a|9aa0a6|a9aeb2|c3c7cb|d9dcde|c3c6c8|a9afb4|9a9ea2|85888b)$/.test(h)){const q=mk(round?4:3,parseInt(h,16),.5,.45);o.material=q;}
    else if(hs.s>.08||hs.l>.03){const k=mk(6,parseInt(h,16),.6,.1);if(!k._k){k._k=1;if(hs.s>.45){const y=k.color.r*.3+k.color.g*.6+k.color.b*.1;k.color.lerp(new THREE.Color(y,y,y),.45).multiplyScalar(.8);}else k.color.multiplyScalar(1.3);}o.material=k;}
  });
  /* берега реки: бетон */
  list.forEach(o=>{const m=o.material,h=m.color&&!Array.isArray(m)&&m.color.getHexString();if(h!=='b2ab98'&&h!=='6a6f6a')return;const q=patch(m.clone(),5,'.3');q.color.copy(lin(h==='b2ab98'?0x9c968a:0x77746c));o.material=q;});
  /* цоколь, угловые накладки, водостоки, прожекторы: только на наружных гранях */
  const inb=(x,y,z)=>walls.some(w=>x>w.min.x+.02&&x<w.max.x-.02&&y>w.min.y&&y<w.max.y&&z>w.min.z+.02&&z<w.max.z-.02);
  const cn=mk(5,0x8d8a82,.95,0,'.0'),tr=mk(3,0x6f777d,.55,.4),dn=mk(4,0xaeb3b6,.4,.6),lt=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff0cc,emissiveIntensity:.5});
  walls.forEach(w=>{const sx=w.max.x-w.min.x,sz=w.max.z-w.min.z,H=w.max.y-w.min.y;if(w.min.y>.5||H<6||sx<5||sz<4)return;const cx=(w.min.x+w.max.x)/2,cz=(w.min.z+w.max.z)/2;
    [[w.min.x,-1,0],[w.max.x,1,0],[w.min.z,-1,1],[w.max.z,1,1]].forEach(f=>{const L=f[2]?sx:sz,c0=f[2]?cx:cz,N=Math.max(1,Math.round(L/3));
      for(let i=0;i<N;i++){const p=c0-L/2+(i+.5)*L/N,x=f[2]?p:f[0]+f[1]*.3,z=f[2]?f[0]+f[1]*.3:p;if(inb(x,1,z))continue;f[2]?B(L/N,.9,.1,p,0,f[0]+f[1]*.05,cn):B(.1,.9,L/N,f[0]+f[1]*.05,0,p,cn);}
      if(L>9)[-1,1].forEach(s=>{const p=c0+s*(L/2-1.1),x=f[2]?p:f[0]+f[1]*.2,z=f[2]?f[0]+f[1]*.2:p;if(!inb(x,H-1,z)&&!inb(x,2,z)){C(.085,.085,H-.3,x,.2,z,dn,8);}
        const xl=f[2]?p-s*2:f[0]+f[1]*.35,zl=f[2]?f[0]+f[1]*.35:p-s*2,y=Math.min(H-1.5,7.5);if(!inb(xl,y,zl)){B(.45,.28,.45,xl,y,zl,tr);B(.36,.05,.36,xl,y-.05,zl,lt);}});});
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(q=>{const x=q[0]<0?w.min.x:w.max.x,z=q[1]<0?w.min.z:w.max.z,y=H*.5;if(inb(x+q[0]*.4,y,z+q[1]*.4)||inb(x-q[0]*.4,y,z+q[1]*.4)||inb(x+q[0]*.4,y,z-q[1]*.4))return;B(.32,H-1,.32,x-q[0]*.1,.9,z-q[1]*.1,tr);});
  });
  /* следы техники и пыль вокруг площадок */
  c.stacks=stacks;
};

window.siteAO=function(c){
  const {S,R,THREE}=c,W=H.x1-H.x0,D=H.z1-H.z0,mx=Math.min(3072,R.capabilities.maxTextureSize);
  const rt=new THREE.WebGLRenderTarget(Math.round(mx*W/D),mx,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false});
  const cam=new THREE.OrthographicCamera(-W/2,W/2,D/2,-D/2,1,400);cam.position.set((H.x0+H.x1)/2,200,(H.z0+H.z1)/2);cam.up.set(0,0,-1);cam.lookAt(cam.position.x,0,cam.position.z);cam.layers.enable(2);cam.updateMatrixWorld();
  const hm=new THREE.ShaderMaterial({side:THREE.DoubleSide,vertexShader:`varying float y;void main(){vec4 q=vec4(position,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
q=modelMatrix*q;y=q.y;gl_Position=projectionMatrix*viewMatrix*q;}`,fragmentShader:'varying float y;void main(){gl_FragColor=vec4(y,0.,0.,1.);}'});
  /* снимок высот сверху: север вверху текстуры, поэтому ось z разворачиваем матрицей камеры */
  cam.projectionMatrix.elements[5]*=-1;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const bg=S.background,vis=[],en=R.shadowMap.enabled;S.traverse(o=>{if(o.isSprite&&o.visible){vis.push(o);o.visible=false;}});
  S.background=null;S.overrideMaterial=hm;R.shadowMap.enabled=false;R.setRenderTarget(rt);R.clear();R.render(S,cam);R.setRenderTarget(null);
  S.overrideMaterial=null;S.background=bg;R.shadowMap.enabled=en;vis.forEach(o=>{o.visible=true;});
  U.hm.value=rt.texture;U.on.value=1;
  /* лёгкий дым и пар над трубами */
  const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');let s=5;const rn=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<46;i++){const a=rn()*6.28,q=rn()*34,r=10+rn()*20,x=64+Math.cos(a)*q,y=64+Math.sin(a)*q,l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'rgba(255,255,255,.16)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(0,0,128,128);}
  const tx=new THREE.CanvasTexture(cv),L=[],seen=[];
  (c.stacks||[]).sort((a,b)=>b.y-a.y).forEach(k=>{if(seen.length>5||seen.some(q=>Math.hypot(q.x-k.x,q.z-k.z)<8))return;seen.push(k);for(let i=0;i<14;i++){const p=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,color:0xe9ebee,rotation:rn()*6}));p.userData={k:k,o:i/14,w:rn()};S.add(p);L.push(p);}});
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  window.__smoke=()=>{const t=still?0:performance.now()*.00005;L.forEach(p=>{const u=p.userData,q=(t+u.o)%1,k=u.k;p.position.set(k.x+q*q*34+q*8,k.y+.6+Math.pow(q,.85)*24,k.z-q*13+Math.sin(u.w*6+q*5)*1.6*q);const z=k.r*3.4+Math.pow(q,.8)*17;p.scale.set(z,z,1);p.material.opacity=.62*Math.min(1,q*30)*Math.pow(1-q,1.6);});};
};
})();
