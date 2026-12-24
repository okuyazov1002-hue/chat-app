/* Слой поверх исходной модели: двор МПЗ по ортофото и подача «макет на синем фоне».
   siteYard(c) вызывается до склейки мешей, siteLook(c) после неё. c = {S,R,cam,THREE,sun,g0,B,C} */
'use strict';
(function(){
/* привязка ортофото: пиксели снимка 980×445 -> метры модели (по осям трёх дорог) */
const K=5.43,X=p=>-90.5+(p-63)/K,Z=p=>82+(p-81)/K,PW=980,PH=445;
const px=x=>(x+90.5)*K+63,pz=z=>(z-82)*K+81;
let photo=null;
function photoMat(THREE,R){
  if(photo)return photo;
  const t=new THREE.Texture(),im=new Image();
  t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());
  im.onload=()=>{t.image=im;t.needsUpdate=true;};im.src=window.YARD_PHOTO;
  return photo=new THREE.MeshStandardMaterial({map:t,color:0xbab5ae,roughness:.95,side:THREE.DoubleSide});
}
/* накладываем фото сверху по мировым координатам; f = [x1,z1,x2,z2, пиксели снимка] для точной подгонки кровли */
function planar(o,f){
  o.updateMatrixWorld(true);const p=o.geometry.attributes.position,u=new Float32Array(p.count*2),v=o.position.clone();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);u[i*2]=(f?f[4]+(v.x-f[0])/(f[2]-f[0])*(f[6]-f[4]):px(v.x))/PW;u[i*2+1]=1-(f?f[5]+(v.z-f[1])/(f[3]-f[1])*(f[7]-f[5]):pz(v.z))/PH;}
  o.geometry.setAttribute('uv',new o.geometry.attributes.position.constructor(u,2));
}

/* кроны: [x, z, радиус, светлая] в метрах */
window.siteTrees=function(c,T,seed){
  const {S,THREE,C}=c,M=(h,r)=>new THREE.MeshStandardMaterial({color:new THREE.Color(h).convertSRGBToLinear(),roughness:r==null?.85:r});
  let s=seed;const rn=()=>(s=(s*16807)%2147483647)/2147483647,tr=M(0x4b3d30),A=[[],[],[],[]],NN=[[],[],[],[]],Q=new THREE.Vector3();
  const blob=(x,y,z,r,k)=>{let g=new THREE.IcosahedronGeometry(1,3);const p=g.attributes.position,a=rn()*9;for(let i=0;i<p.count;i++){Q.fromBufferAttribute(p,i);const e=Math.sin(Q.x*13+a*5)*Math.sin(Q.y*15+a)*Math.sin(Q.z*14+a*2),n=1+.13*Math.sin(Q.x*5+a)*Math.sin(Q.y*6+a*2)+.09*Math.sin(Q.z*9+a*3)+.16*e;NN[k].push(Q.x+Math.sin(Q.y*17+a*3)*.4,Q.y+.25+Math.sin(Q.z*19+a)*.4,Q.z+Math.sin(Q.x*18+a*2)*.4);A[k].push(x+Q.x*r*n,y+Q.y*r*.85*n,z+Q.z*r*n);}};
  T.forEach(t=>{const x=t[0],z=t[1],r=t[2],h=1.6+r*1.5;C(.1+r*.05,.16+r*.07,h,x,0,z,tr,7);const k=t[3]?2:0;blob(x,h+r*.45,z,r*.72,k);for(let i=0;i<6;i++){const a=i/6*6.28+rn();blob(x+Math.cos(a)*r*.5,h+r*(.1+rn()*.5),z+Math.sin(a)*r*.5,r*(.42+rn()*.14),k+(i%2));}});
  [0x3d5530,0x4a6338,0x5f8433,0x6d933c].forEach((col,k)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A[k],3));g.setAttribute('normal',new THREE.Float32BufferAttribute(NN[k],3));g.normalizeNormals();const m=M(col,1);const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;S.add(o);});
};

window.siteYard=function(c){
  const {S,R,THREE,B,C}=c,pm=photoMat(THREE,R),bx=new THREE.Box3();
  const M=(h,r,m)=>new THREE.MeshStandardMaterial({color:new THREE.Color(h).convertSRGBToLinear(),roughness:r==null?.85:r,metalness:m||0});
  S.updateMatrixWorld(true);
  const inside=(b,x1,x2,z1,z2)=>b.min.x>x1&&b.max.x<x2&&b.min.z>z1&&b.max.z<z2;
  let longRoof=null;
  S.children.slice().forEach(o=>{
    if(!o.isMesh||!o.material.color)return;bx.setFromObject(o);if(bx.isEmpty())return;
    const h=o.material.color.getHexString();
    /* старые условные газоны, бордюры и рощу заменяет снимок */
    if(inside(bx,-86.05,64.95,86.7,143)&&(h==='5f8f3f'||h==='bdbab0'||h==='8d8a82')&&bx.max.y<.4){S.remove(o);return;}
    if((h==='3f6b34'||h==='5a4632')&&inside(bx,-90,70,85,146)){S.remove(o);return;}
    /* длинный корпус: на снимке он на 11,4 м западнее */
    if(inside(bx,-49,9,105,123)){o.position.x-=11.4;if(h==='4a4d52'&&bx.max.y>10)longRoof=o;return;}
    /* конторское здание: на снимке кровля плоская серая */
    if(h==='8a3f30'&&inside(bx,25,51,115,132))S.remove(o);
  });
  if(longRoof){longRoof.material=pm;planar(longRoof,[-59.3,105.8,-3.1,122.6,223,208,540,289]);}
  const flat=(x1,z1,x2,z2,y,m)=>{const g=new THREE.Mesh(new THREE.PlaneGeometry(x2-x1,z2-z1),m);g.rotation.x=-Math.PI/2;g.position.set((x1+x2)/2,y,(z1+z2)/2);g.receiveShadow=true;S.add(g);return g;};
  planar(flat(-85.6,86.6,64.4,148.8,.1,pm));
  /* объём с верхом из снимка */
  const V=(x1,y1,x2,y2,h,m,y0)=>{const w=(x2-x1)/K,d=(y2-y1)/K,cx=X((x1+x2)/2),cz=Z((y1+y2)/2),o=B(w,h,d,cx,y0||.1,cz,m);planar(flat(cx-w/2,cz-d/2,cx+w/2,cz+d/2,(y0||.1)+h+.02,pm));return o;};
  /* плоская кровля конторы с парапетом */
  const par=M(0xb9b6b0),ex=25.9,ew=49.7,ez=115.8,es=131.2;
  B(ew-ex,.35,es-ez,(ex+ew)/2,4.5,(ez+es)/2,par);planar(flat(ex+.2,ez+.2,ew-.2,es-.2,4.88,pm),[ex,ez,ew,es,704,263,836,336]);
  [[ex,ez,ew,ez],[ex,es,ew,es],[ex,ez,ex,es],[ew,ez,ew,es]].forEach(q=>B(Math.abs(q[2]-q[0])+.3,.35,Math.abs(q[3]-q[1])+.3,(q[0]+q[2])/2,4.85,(q[1]+q[3])/2,par));
  V(834,285,854,312,3.4,M(0xd7d5cf));
  /* пристройки и сараи */
  V(261,188,284,206,3.2,M(0x6d7f7c));V(397,126,422,151,2.6,M(0x8d5240));V(167,342,184,367,2.5,M(0x9a9c98));
  V(393,194,407,207,3.4,M(0xa9a7a1));V(430,202,486,208,3.2,M(0xa08d80));V(216,231,223,254,3,M(0xa9a7a1));
  /* бирюзовые кожухи, рамы, вагон */
  const tq=M(0x35c9a0,.55),dk=M(0x33383a),gy=M(0x9a9da0),or=M(0xd08a1e,.6),wh=M(0xc3ccd3,.5,.1);
  [[350,417,357,433,2.6],[451,419,461,431,1.8],[462,416,486,433,2.2],[489,416,513,433,2.2],[520,415,544,432,2.2],[462,404,492,415,2],[495,404,511,415,2],[515,404,545,415,2],[427,405,443,417,2],[460,395,475,403,1.7],[485,392,503,403,2.4]].forEach(q=>V(q[0],q[1],q[2],q[3],q[4],tq));
  V(446,405,460,418,2,gy);V(475,392,485,403,2,gy);V(410,406,425,417,1.2,dk);V(358,419,394,433,1,dk);V(400,420,442,433,1.3,or);
  V(509,372,594,392,2.6,wh,.9);for(let i=0;i<6;i++)B(1.1,.9,3,X(518+i*13.5),.05,Z(382),dk);
  /* ограда вдоль южной и западной стороны двора */
  const wl=M(0xcfcbc2);B((590-187)/K,2.2,.25,X(388),.1,Z(434),wl);B(.2,1.1,(433-240)/K,X(167.5),.1,Z(336),wl);
  /* трубы на кровле */
  [[250,232],[383,223],[294,245],[479,239],[522,230],[410,231],[380,269]].forEach(q=>C(.28,.28,1.5,X(q[0]),9.2,Z(q[1]),dk,10));
  /* деревья там же, где кроны на снимке: центр, радиус, 1 = светлая листва */
  const T=[[125,110,22],[150,108,18,1],[110,135,20],[140,142,22],[118,165,22],[146,167,16,1],[125,186,14],[98,232,12],[160,266,23],[159,222,9,1],[172,132,13],[186,116,12,1],[211,110,12,1],[257,107,16,1],[239,106,8,1],[285,121,12],[309,99,17],[310,122,14],[363,109,13,1],[391,104,17],[393,124,14],[485,100,18],[516,104,17],[515,130,14],[457,176,20,1],[501,180,24,1],[612,108,19],[619,231,14],[655,106,7,1],[673,161,11],[751,108,14,1],[748,152,9,1],[769,240,20],[737,248,11],[854,246,23,1],[903,247,13],[889,175,14],[872,325,10],[893,353,9],[786,118,10,1],[800,112,9,1]];
  window.siteTrees(c,T.map(t=>[X(t[0]),Z(t[1]),t[2]/K,t[3]]),7);
};

window.siteLook=function(c){
  const {S,R,THREE,sun,g0,cam}=c,x0=-826,x1=480,z0=-222,z1=1124,W=x1-x0,D=z1-z0;
  const cv=(w,h,f)=>{const e=document.createElement('canvas');e.width=w;e.height=h;f(e.getContext('2d'),w,h);const t=new THREE.CanvasTexture(e);t.encoding=THREE.sRGBEncoding;return t;};
  S.background=cv(4,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#355488');l.addColorStop(1,'#4f73a8');g.fillStyle=l;g.fillRect(0,0,w,h);});
  /* отражения */
  const eq=cv(256,128,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#7fa3cf');l.addColorStop(.48,'#dfe6ec');l.addColorStop(.52,'#8f8168');l.addColorStop(1,'#5e5344');g.fillStyle=l;g.fillRect(0,0,w,h);});
  eq.mapping=THREE.EquirectangularReflectionMapping;const pg=new THREE.PMREMGenerator(R);S.environment=pg.fromEquirectangular(eq).texture;pg.dispose();
  S.children.forEach(o=>{if(o.isHemisphereLight){o.intensity=.16;o.color.set(0xc4d8f5);}});
  sun.intensity=2.5;sun.color.set(0xfff1dc);R.toneMappingExposure=.72;

  /* зелень исходной модели приводим к естественному тону */
  const seen=new Set();S.traverse(o=>{const m=o.material;if(!o.isMesh||!m.color||m.map||seen.has(m))return;seen.add(m);const q=m.color.getHexString();if(q==='3f6b34'||q==='5f8f3f'||q==='46622f'||q==='5a4632')m.color.convertSRGBToLinear().multiplyScalar(1.15);});

  /* рельеф-снимок: сухая земля, пятна зелени, вытоптанные пояса вокруг застройки */
  S.remove(g0);let s=11;const rn=()=>(s=(s*16807)%2147483647)/2147483647,N=1536;
  const oc=n=>{const a=new Float32Array((n+1)*(n+1));for(let i=0;i<a.length;i++)a[i]=rn();return(u,v)=>{u*=n;v*=n;const i=u|0,j=v|0;let f=u-i,g=v-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const k=j*(n+1)+i;return(a[k]*(1-f)+a[k+1]*f)*(1-g)+(a[k+n+1]*(1-f)+a[k+n+2]*f)*g;};};
  const o1=oc(6),o2=oc(15),o3=oc(38),o4=oc(110),o5=oc(420),b=new THREE.Box3(),F=192,fc=document.createElement('canvas');fc.width=fc.height=F;
  const fg=fc.getContext('2d',{willReadFrequently:true});fg.fillStyle='#000';fg.fillRect(0,0,F,F);fg.fillStyle='rgba(255,255,255,.5)';
  S.updateMatrixWorld(true);S.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;b.setFromObject(o);const w=b.max.x-b.min.x,d=b.max.z-b.min.z;if(w*d<30||w>170||d>170)return;fg.fillRect((b.min.x-x0-7)/W*F,(b.min.z-z0-7)/D*F,(w+14)/W*F,(d+14)/D*F);});
  const fd=fg.getImageData(0,0,F,F).data,fp=(u,v)=>{u=u*F-.5;v=v*F-.5;const i=Math.max(0,Math.min(F-2,u|0)),j=Math.max(0,Math.min(F-2,v|0)),f=Math.min(1,Math.max(0,u-i)),g=Math.min(1,Math.max(0,v-j)),k=(j*F+i)*4;return((fd[k]*(1-f)+fd[k+4]*f)*(1-g)+(fd[k+F*4]*(1-f)+fd[k+F*4+4]*f)*g)/255;};
  const tex=cv(N,N,g=>{const im=g.createImageData(N,N),a=im.data,mx=(p,q,t)=>p+(q-p)*t,st=(e,f,x)=>{x=Math.min(1,Math.max(0,(x-e)/(f-e)));return x*x*(3-2*x);};
    for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++,k+=4){const u=i/N,v=j/N,n2=o2(u,v),n3=o3(u,v),n4=o4(u,v),n5=o5(u,v),n=o1(u,v)*.45+n2*.3+n3*.17+n4*.08,x=x0+u*W;
      const riv=Math.exp(-Math.pow((x+445)/60,2))*.12*(v>.1?1:0);
      let gr=st(.48,.56,n*.8+n4*.13+n5*.07+riv)*(.45+.55*st(.35,.6,n4*.5+n5*.5)),f=fp(u,v);gr*=1-.85*Math.min(1,f);
      const l=.6+.3*n4+.36*n5,w=st(.35,.7,n3*.6+n2*.4);
      let r=mx(122,166,w),gg=mx(100,140,w),bb=mx(80,110,w);
      r=mx(r,150,f*.7);gg=mx(gg,137,f*.7);bb=mx(bb,118,f*.7);
      const dg=st(.4,.75,n2*.5+n4*.5);r=mx(r,mx(52,84,dg),gr);gg=mx(gg,mx(66,92,dg),gr);bb=mx(bb,mx(38,56,dg),gr);
      a[k]=r*l;a[k+1]=gg*l;a[k+2]=bb*l;a[k+3]=255;}
    g.putImageData(im,0,0);
    /* накатанные грунтовые колеи */
    g.lineCap='round';for(let q=0;q<16;q++){let x=rn()*N,y=rn()*N,t=rn()*6.3;const P=[[x,y]];for(let e=0;e<26;e++){t+=(rn()-.5)*.5;x+=Math.cos(t)*16;y+=Math.sin(t)*16;P.push([x,y]);}
      [-1.6,1.6].forEach(o=>{g.strokeStyle='rgba(196,168,130,.33)';g.lineWidth=1.3;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0]+o,p[1]+o):g.moveTo(p[0]+o,p[1]+o));g.stroke();});}});
  tex.anisotropy=8;
  const det=cv(256,256,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const q=(80+rn()*110)|0;g.fillStyle=`rgba(${q},${q},${q},.35)`;const z=1+rn()*3;g.fillRect(rn()*w,rn()*h,z,z);}});det.wrapS=det.wrapT=THREE.RepeatWrapping;det.encoding=THREE.LinearEncoding;det.anisotropy=8;
  const ph=window.sitePhoto?window.sitePhoto(c):null;
  const gm=new THREE.MeshStandardMaterial({map:tex,roughness:1,envMapIntensity:.5});
  gm.onBeforeCompile=h=>{h.uniforms.dt={value:window.siteNoise?window.siteNoise(THREE):det};h.uniforms.ph={value:ph};h.fragmentShader='uniform sampler2D dt,ph;\n'+h.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n vec2 q=vUv*vec2(1306.,1346.);vec4 a=texture2D(dt,q*.012),b=texture2D(dt,q*.061+.3),e=texture2D(dt,q*.33);float k=a.r*.5+b.g*.3+e.b*.2;diffuseColor.rgb*=.55+.9*k;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.235,.165)*(.6+.8*e.r),.55*smoothstep(.5,.66,b.r*.6+a.g*.4));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.095,.035)*(.5+e.g),.4*smoothstep(.6,.72,b.b*.5+e.g*.3+a.b*.2));'+(ph?'vec4 sp=texture2D(ph,vUv);sp.rgb=pow(sp.rgb,vec3(2.2))*vec3(.45,.43,.395)*(.86+.28*texture2D(dt,q*.33).r);diffuseColor.rgb=mix(diffuseColor.rgb,sp.rgb,sp.a);':''));};
  const top=new THREE.Mesh(new THREE.PlaneGeometry(W,D),gm);top.rotation.x=-Math.PI/2;top.position.set((x0+x1)/2,-.05,(z0+z1)/2);top.receiveShadow=true;S.add(top);
  /* торец «макета» */
  const side=new THREE.MeshStandardMaterial({roughness:1,map:cv(512,64,(g,w,h)=>{['#6b5540','#7d644a','#5b4836','#46382c'].forEach((q,i)=>{g.fillStyle=q;g.fillRect(0,i*16,w,16);});for(let i=0;i<1600;i++){g.fillStyle=rn()<.5?'rgba(0,0,0,.12)':'rgba(255,235,205,.08)';g.fillRect(rn()*w,rn()*h,2+rn()*14,1+rn()*2);}})});
  side.map.wrapS=THREE.RepeatWrapping;side.map.repeat.x=8;
  const none=new THREE.MeshBasicMaterial({visible:false}),slab=new THREE.Mesh(new THREE.BoxGeometry(W,16,D),[side,side,none,side,side,side]);slab.position.set((x0+x1)/2,-8.06,(z0+z1)/2);S.add(slab);

  /* река: тёмно-бирюзовая вода с рябью, продолжена до края плиты */
  const nt=cv(256,256,(g,w,h)=>{const im=g.createImageData(w,h),Q=[];for(let n=0;n<26;n++){const a=rn()*6.28,f=3+rn()*24;Q.push([Math.round(Math.cos(a)*f),Math.round(Math.sin(a)*f),rn()*6.28,1/Math.sqrt(f)]);}
    for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++,k+=4){const a=i/w*6.2832,b=j/h*6.2832;let x=0,y=0;for(const q of Q){const c=Math.cos(q[0]*a+q[1]*b+q[2])*q[3];x+=c*q[0];y+=c*q[1];}im.data[k]=128+x*2.2;im.data[k+1]=128+y*2.2;im.data[k+2]=240;im.data[k+3]=255;}g.putImageData(im,0,0);});
  nt.encoding=THREE.LinearEncoding;nt.wrapS=nt.wrapT=THREE.RepeatWrapping;
  const wm=new THREE.MeshStandardMaterial({color:new THREE.Color(0x2b5757).convertSRGBToLinear(),roughness:.18,metalness:.1,envMapIntensity:.9,normalMap:nt,normalScale:new THREE.Vector2(.7,.7),side:THREE.DoubleSide});
  const strips=[];
  S.traverse(o=>{if(!o.isMesh||!o.material.color)return;b.setFromObject(o);if(b.max.y<.2&&b.max.z-b.min.z>700&&b.min.x<-370)strips.push(o);});
  strips.forEach(o=>{const p=o.geometry.attributes.position;let a=1e9,z=-1e9,v=new THREE.Vector3();for(let i=0;i<p.count;i++)z=Math.max(z,v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld).z);let q=-1e9,y=0;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);if(v.z>z-2){a=Math.min(a,v.x);q=Math.max(q,v.x);y=v.y;}}
    const water=o.material.color.getHexString()==='2a4a52';if(water){const u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);u[i*2]=v.x/23;u[i*2+1]=v.z/23;}o.geometry.setAttribute('uv',new THREE.BufferAttribute(u,2));const M0=o.material;if(M0!==wm){wm.polygonOffset=M0.polygonOffset;wm.polygonOffsetFactor=M0.polygonOffsetFactor;wm.polygonOffsetUnits=M0.polygonOffsetUnits;}o.material=wm;}
    if(o.layers.mask===2||q-a>60||z>900)return;
    const SD=window.SITE_DATA&&window.SITE_DATA.r,ze=SD?913:z1,L=ze-z+1,e=new THREE.Mesh(new THREE.PlaneGeometry(q-a,L),o.material);if(water){const u=e.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*(q-a)/23,u.getY(i)*L/23);}e.rotation.x=-Math.PI/2;e.position.set((a+q)/2,y,ze-L/2);e.receiveShadow=true;S.add(e);
    /* дальше русло поворачивает на запад, как на снимке */
    (SD||[]).forEach(P=>{const V=[],U=[],I=[],n=P.length;P.forEach((p,i)=>{const A=P[Math.max(0,i-1)],E=P[Math.min(n-1,i+1)],l=Math.hypot(E[0]-A[0],E[1]-A[1]),nx=-(E[1]-A[1])/l,nz=(E[0]-A[0])/l;[a+463.5,q+463.5].forEach(k=>{const X=p[0]-nx*-k,Z=p[1]+nz*k;V.push(X,y,Z);U.push(X/23,Z/23);});if(i)I.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i);});
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){g.setIndex(I.slice().reverse());g.computeVertexNormals();}
      const w=new THREE.Mesh(g,o.material);w.receiveShadow=true;S.add(w);w.userData.riv=1;});});

  /* тени: карта считается только при заметном сдвиге камеры */
  const max=R.capabilities.maxTextureSize,sz=Math.min(4096,max);
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
  sun.castShadow=true;sun.shadow.mapSize.set(sz,sz);
  const flat=/^(PlaneGeometry|ShapeGeometry)$/;
  S.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.receiveShadow=true;if(!flat.test(o.geometry.type))o.castShadow=true;}});top.castShadow=slab.castShadow=false;strips.forEach(o=>{o.castShadow=false;});
  /* после правки объектов тени пересчитываются */
  const upd=()=>{const e=document.getElementById('edP');if(e&&e.style.display==='block')setTimeout(()=>{R.shadowMap.needsUpdate=true;},60);};addEventListener('pointerup',upd);addEventListener('keyup',upd);
  let L=null;const dir=new THREE.Vector3(-.62,.68,.42).normalize();
  window.__sun=function(t,dist){if(window.__smoke)window.__smoke();
    cam.near=Math.max(.5,Math.min(400,cam.position.y*.3));cam.far=Math.max(3500,dist*4);cam.updateProjectionMatrix();
    const h=Math.min(820,Math.max(70,dist*.85));
    if(L&&Math.hypot(t.x-L.x,t.z-L.z)<L.h*.18&&h/L.h<1.2&&h/L.h>.75)return;
    L={x:t.x,z:t.z,h:h};const q=sun.shadow.camera;q.left=q.bottom=-h*1.25;q.right=q.top=h*1.25;q.near=10;q.far=h*3.2+500;q.updateProjectionMatrix();
    sun.target.position.set(t.x,0,t.z);sun.position.copy(sun.target.position).addScaledVector(dir,h*1.6+200);sun.target.updateMatrixWorld();
    sun.shadow.bias=-.0003;sun.shadow.normalBias=h*.0012;R.shadowMap.needsUpdate=true;
  };
};
})();
