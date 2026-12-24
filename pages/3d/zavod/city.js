/* Существующая застройка вокруг новых объектов по ортофото (site-photo.js, site-data.js).
   Новые объекты не меняются: всё, что попадает в прямоугольники NEW, пропускается. */
'use strict';
(function(){
const x0=-826,z0=-222,W=1306,D=1346;let tex=null;
window.sitePhoto=c=>{if(tex)return tex;const T=c.THREE,im=new Image();tex=new T.Texture();tex.anisotropy=Math.min(8,c.R.capabilities.getMaxAnisotropy());im.onload=()=>{tex.image=im;tex.needsUpdate=true;};im.src=window.SITE_PHOTO;return tex;};
const NEW=[[-222,-105,-98,72],[-272,-100,-182,-40],[-50,-32,27,78],[-262,425,-97,545],[-460,280,-326,442],[-396,538,-278,640],[-262,536,-97,935],[-300,425,-250,652],[-90,423,-28,557],[-480,370,-440,445],[-645,-200,-210,-158],[-470,-200,-365,104],[-245,-60,-215,73]];
const MINE=[[-447,-16,-279,216],[-90,84,66,151]];
/* существующие здания модели ставятся по снимку: [что взять], [было], [стало] (x1,z1,x2,z2) */
const FIT=[
[[-268.5,100,-242,118],[-267.3,101.8,-243.3,116.3],[-267,112.7,-236.4,130.3]],
[[-229,94,-197,131],[-226.6,98.8,-199.6,129.8],[-216,103.4,-196.4,133.1]],
[[-190,91.5,-124,141],[-188,98.8,-147.5,129.8],[-180.8,102.4,-146.3,133.1]],
[[-218,157,-116.5,300],[-198,158.4,-117.4,293],[-185.1,161.9,-123.5,314.2]],
[[-69,154,51,217],[-66,158.4,30,213.4],[-67.1,160,20.7,222.3]],
[[-90,84,66,151],[-61,105.4,51.8,120.3],[-60.8,111.7,49,129.4]],
[[112,3,168,77],[113,4,148,73],[117.2,16,141.5,75.5]],
[[78,-23,112,-2],[80,-20,98,-4],[85,-27.6,100.7,-4.4]],
[[48,46,62,70],[49,47,61,69],[32.5,52.3,43.4,76.4]],
[[-274,-22,-231,34],[-273,-16.5,-232,31.3],[-273.3,-29.5,-224,30.9]],
[[81,184,130,230.5],[83,191,128,228],[81.1,226,131.3,269.7]],
[[64,87,148,184],[75.7,91.4,135.7,182.4],[72.5,92.2,139.1,198.1]],
[[-290,56,-249.5,196],[-274.4,57,-251.3,140],[-273.6,59,-249,150]]];
const ANY=(L,x,z)=>L.some(q=>x>q[0]&&x<q[2]&&z>q[1]&&z<q[3]);
window.siteCity=function(c){
  const {S,R,THREE,B,C}=c,V3=THREE.Vector3,M=window.siteMat,d=window.SITE_DATA,bx=new THREE.Box3(),ct=new V3(),sz=new V3();
  const roof=window.sitePatch(new THREE.MeshStandardMaterial({color:0xb0aca6,roughness:.95,side:THREE.DoubleSide}),7),base=roof.onBeforeCompile;
  /* текстура снимка общая с землёй, цвет переводится в линейный здесь же */
  roof.map=window.sitePhoto(c);roof.onBeforeCompile=function(h,r){base.call(this,h,r);h.fragmentShader=h.fragmentShader.replace('#include <map_fragment>','vec4 sp=texture2D(map,vUv);diffuseColor.rgb*=pow(sp.rgb,vec3(2.2));');};roof.customProgramCacheKey=()=>'site-roof';
  const uv=o=>{o.updateMatrixWorld(true);const p=o.geometry.attributes.position,u=new Float32Array(p.count*2),v=new V3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);u[i*2]=(v.x-x0)/W;u[i*2+1]=1-(v.z-z0)/D;}o.geometry.setAttribute('uv',new THREE.BufferAttribute(u,2));return o;};
  const add=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=o.receiveShadow=true;S.add(o);return o;};

  /* 1. прежние условные дороги, газоны и серые заглушки существующей застройки */
  const STUB=[[233,298,271,361],[208,467,231,565],[247,518,330,581],[377,552,434,615],[-600,590,-488,666],[-691,420,-671,642],[-531,28,-478,79],[-510,408,-473,481]];
  const EXIST=[[-274,-60,-231,34],[-228,86,-114,142],[-217,157,-116,300],[-68,157,50,216],[48,46,62,70],[78,-22,112,-3],[81,184,130,230],[115,49,149,63],[-269,100,-242,118]];
  S.updateMatrixWorld(true);const wear=new Map(),tops=[],GR=FIT.map(f=>{const a=f[1],b=f[2],g=new THREE.Group();g.scale.set((b[2]-b[0])/(a[2]-a[0]),1,(b[3]-b[1])/(a[3]-a[1]));g.position.set(b[0]-a[0]*g.scale.x,0,b[1]-a[1]*g.scale.z);return g;}),m4=new THREE.Matrix4();
  S.children.slice().forEach(o=>{if(o.isLight||o.isCamera||o.isSprite)return;
    if(o.isInstancedMesh){bx.makeEmpty();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m4);ct.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld);bx.expandByPoint(ct);}}else bx.setFromObject(o);
    if(bx.isEmpty())return;bx.getCenter(ct);bx.getSize(sz);const x=ct.x,z=ct.z;
    if(ANY(STUB,x,z)){S.remove(o);return;}
    const fi=sz.x>155||ANY([MINE[0]],x,z)?-1:FIT.findIndex(f=>x>f[0][0]&&x<f[0][2]&&z>f[0][1]&&z<f[0][3]);
    if(z>158&&z<214&&x>-66&&x<9&&bx.min.y>16.2&&bx.max.y<20&&sz.x<12&&sz.z<12){S.remove(o);return;}
    if(o.userData.was&&bx.max.y<.45&&x>-430&&sz.z<300&&ANY([MINE[0]],x,z)||o.geometry&&o.geometry.type==='PlaneGeometry'&&Math.abs(sz.x-150)<1&&Math.abs(sz.z-72)<1){S.remove(o);return;}
    const put=()=>{if(fi>=0)GR[fi].add(o);};
    if(ANY(MINE,x,z)&&!(sz.x>200&&z<87)){put();return;}
    if(ANY(NEW,x,z)&&!(fi===9&&bx.max.y>.45))return;
    if(bx.max.y<.45&&z>-60&&(z<300||x>-97&&x<-84)&&!(x<-375&&sz.z>300)&&!ANY([[-466,104,-440,122],[-466,209,-446,228]],x,z)){S.remove(o);return;}
    put();
    if(!o.isMesh||o.isInstancedMesh||!ANY(EXIST,x,z)||Array.isArray(o.material)||o.material.transparent||!o.material.color)return;
    /* кровли - из снимка, стены - с умеренным износом */
    if(Math.min(sz.x,sz.z)>6&&sz.x*sz.z>60&&bx.min.y>3&&sz.y<8.5){o.material=roof;o.geometry=o.geometry.clone();tops.push(o);return;}
    if(sz.y>3&&Math.max(sz.x,sz.z)>5&&!(o.geometry.type==='PlaneGeometry'&&o.material.map)&&o.material.color.getHexString()!=='0d5fc2'){let m=wear.get(o.material);if(!m){m=o.material.clone();window.sitePatch(m,1,'.0',.5);wear.set(o.material,m);}o.material=m;}});
  GR.forEach(g=>S.add(g));S.updateMatrixWorld(true);tops.forEach(uv);

  /* 2. материалы */
  const con=M(5,0xb3aea2,.95,0,.75),con2=M(5,0x9c978b,.95,0,.75),met=M(1,0x9ea3a3,.7,.2,.7),brn=M(1,0x7d6250,.75,.1,.7),lt=M(1,0xd6cfbd,.75,.1,.5),st=M(3,0x7d8385,.6,.4,.7),wht=M(3,0xcfcabd,.6,.1,.7),
    PM={w:M(4,0xb5b3ab,.5,.4,.6),t:M(4,0x4fae93,.55,.2,.4),g:M(4,0x85827b,.6,.3,.7)};
  const cv=document.createElement('canvas');cv.width=128;cv.height=64;{const g=cv.getContext('2d');g.fillStyle='#8d8b84';g.fillRect(0,0,128,64);for(let i=0;i<4;i++)for(let j=0;j<2;j++){const v=26+((i*7+j*13)%5)*7;g.fillStyle=`rgb(${v},${v+9},${v+15})`;g.fillRect(i*32+2,j*32+2,28,28);}}
  const gt=new THREE.CanvasTexture(cv);gt.encoding=THREE.sRGBEncoding;gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.anisotropy=4;const glass=new THREE.MeshStandardMaterial({map:gt,roughness:.35,metalness:.2,side:THREE.DoubleSide});
  const quad=(P,I,U)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g;};

  /* 3. корпуса: контур по снимку, стены, парапет, ленточные окна */
  d.b.forEach(b=>{const q=[[b[0],b[1]],[b[2],b[3]],[b[4],b[5]],[b[6],b[7]]],h=b[8],t=b[9],y=b[10],m=t==='c'?con:t==='p'?lt:t==='r'?brn:h<9&&(b[0]|0)%2?brn:met,P=[],I=[],U=[],GP=[],GI=[],GU=[],par=h-y>3.5?.45:.1,cx=(q[0][0]+q[2][0])/2,cz=(q[0][1]+q[2][1])/2;
    for(let i=0;i<4;i++){const a=q[i],e=q[(i+1)%4],L=Math.hypot(e[0]-a[0],e[1]-a[1]),n=P.length/3;P.push(a[0],y,a[1],e[0],y,e[1],e[0],h+par,e[1],a[0],h+par,a[1]);U.push(0,0,1,0,1,1,0,1);I.push(n,n+2,n+1,n,n+3,n+2);
      let nx=e[1]-a[1],nz=-(e[0]-a[0]);nx/=L;nz/=L;
      if(y<1&&h>5.5&&L>12&&t!=='p')(h>13?[[h*.22,1.8],[h*.68,2.2]]:[[h*.55,1.5]]).forEach(r=>{const k=1.2/L,A=[a[0]+(e[0]-a[0])*k+nx*.08,a[1]+(e[1]-a[1])*k+nz*.08],E=[e[0]-(e[0]-a[0])*k+nx*.08,e[1]-(e[1]-a[1])*k+nz*.08],s=GP.length/3,u=(L-2.4)/6;GP.push(A[0],r[0],A[1],E[0],r[0],E[1],E[0],r[0]+r[1],E[1],A[0],r[0]+r[1],A[1]);GU.push(0,0,u,0,u,1,0,1);GI.push(s,s+2,s+1,s,s+3,s+2);});}
    add(quad(P,I,U),m);if(GP.length)add(quad(GP,GI,GU),glass).castShadow=false;
    const R4=[];q.forEach(p=>R4.push(p[0],h,p[1]));uv(add(quad(R4,[0,2,1,0,3,2],[0,0,0,0,0,0,0,0]),roof));
    /* поднятые галереи и мосты - на стойках */
    if(y>2&&y<9){const lx=Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),lz=Math.hypot(q[3][0]-q[0][0],q[3][1]-q[0][1]),al=lx>lz,n=Math.max(1,Math.round(Math.max(lx,lz)/14));add(quad([].concat(...q.map(p=>[p[0],y,p[1]])),[0,1,2,0,2,3],[0,0,0,0,0,0,0,0]),m);
      for(let i=0;i<=n;i++){const f=.03+.94*i/n;[0.1,.9].forEach(s=>{const u=al?f:s,v=al?s:f,X=(q[0][0]*(1-u)+q[1][0]*u)*(1-v)+(q[3][0]*(1-u)+q[2][0]*u)*v,Z=(q[0][1]*(1-u)+q[1][1]*u)*(1-v)+(q[3][1]*(1-u)+q[2][1]*u)*v;B(.35,y,.35,X,0,Z,st);});}}});

  /* 4. сгустители, резервуары, труба */
  d.c.forEach(a=>{const [x,z,r,h,k]=a,ring=(y,t,m)=>{const g=new THREE.TorusGeometry(r+.05,t,6,48);g.rotateX(Math.PI/2);add(g,m,x,y,z);};
    if(k==='pool'){C(r+.25,r+.25,h,x,0,z,con2,48);const g=new THREE.CircleGeometry(r+.1,48);g.rotateX(-Math.PI/2);uv(add(g,roof,x,h+.03,z));ring(h+.08,.2,con);ring(h+1,.05,st);C(.5,.7,1.6,x,h,z,st,12);}
    else if(k==='tank'){C(r,r,h,x,0,z,wht,40);const g=new THREE.ConeGeometry(r+.12,r*.2,40,1,true);uv(add(g,roof,x,h+r*.1,z));ring(h,.12,st);if(r>4){ring(h+.95,.04,st);for(let i=0;i<16;i++){const e=i/16*6.283;B(.06,.95,.06,x+Math.cos(e)*r,h,z+Math.sin(e)*r,st);}}}
    else{C(r*.55,r*.95,h,x,0,z,con,40);[.35,.6,.8,.97].forEach(f=>{const g=new THREE.TorusGeometry(r*(.95-.4*f)+.35,.2,6,40);g.rotateX(Math.PI/2);add(g,st,x,h*f,z);});const g=new THREE.CircleGeometry(r*.5,32);g.rotateX(-Math.PI/2);add(g,M(6,0x101214,1,0,.1),x,h+.05,z);}});

  /* 5. градирни западнее реки и на юге */
  const px=window.siteOldPx,pz=window.siteOldPz,top=(a,b,e,f,h)=>{const g=new THREE.PlaneGeometry((e-a)/6.812,(f-b)/5.749);g.rotateX(-Math.PI/2);return uv(add(g,roof,((a+e)/2-895)/6.812-333.64,h,((b+f)/2-610)/5.749+62.1));};
  d.k.forEach(k=>window.siteCool(px(k[0]),pz(k[1]),px(k[2]),pz(k[3]),k[4].map(f=>pz(f[1])),k[4].length?px(k[4][0][0]):0,top));

  /* 6. трубопроводы */
  d.p.forEach(p=>{const [r,h,k,L]=p,m=PM[k];for(let i=0;i<L.length;i++){const A=new V3(L[i][0],h,L[i][1]);add(new THREE.SphereGeometry(r*1.02,12,8),m,A.x,A.y,A.z);if(i===L.length-1)break;const E=new V3(L[i+1][0],h,L[i+1][1]),v=E.clone().sub(A),n=v.length(),o=add(new THREE.CylinderGeometry(r,r,n,14),m);o.position.copy(A).addScaledVector(v,.5);o.quaternion.setFromUnitVectors(new V3(0,1,0),v.clone().normalize());
      const q=Math.max(1,Math.round(n/11));if(h>1.5)for(let j=0;j<=q;j++){const t=j/q,X=A.x+v.x*t,Z=A.z+v.z*t,al=Math.abs(v.x)>Math.abs(v.z),w=r+.3;[-1,1].forEach(s=>B(.2,h-r,.2,X+(al?0:s*w),0,Z+(al?s*w:0),st));B(al?.2:w*2,.2,al?w*2:.2,X,h-r-.2,Z,st);}}});

  /* 7. деревья по тёмно-зелёным кронам снимка */
  const N=d.t.length,g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position,Q=new V3(),nn=[];for(let i=0;i<p.count;i++){Q.fromBufferAttribute(p,i);const e=1+.2*Math.sin(Q.x*4+1)*Math.sin(Q.y*5+2)+.16*Math.sin(Q.z*7+Q.x*5)+.12*Math.sin(Q.x*11)*Math.sin(Q.z*12+1)*Math.sin(Q.y*10);p.setXYZ(i,Q.x*e,Q.y*e,Q.z*e);nn.push(Q.x+.4*Math.sin(Q.y*13),Q.y+.25,Q.z+.4*Math.sin(Q.x*12));}
  g.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));g.normalizeNormals();
  const col=h=>new THREE.Color(h).convertSRGBToLinear(),cr=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}),N*3),tk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.6,1,1,6),new THREE.MeshStandardMaterial({color:col(0x4b3d30),roughness:.95}),N),
    PL=[0x2f4526,0x3a5030,0x435a34,0x364c29].map(col),q4=new THREE.Quaternion(),E=new THREE.Euler();
  d.t.forEach((t,i)=>{const [x,z,r]=t,h=1.2+r*1.1;m4.compose(ct.set(x,h/2,z),q4.identity(),sz.set(.1+r*.06,h,.1+r*.06));tk.setMatrixAt(i,m4);
    for(let j=0;j<3;j++){const a=i*2.4+j*2.1;q4.setFromEuler(E.set(0,a,0));m4.compose(ct.set(x+Math.cos(a)*r*.32,h+r*(.35+.22*j),z+Math.sin(a)*r*.32),q4,sz.set(r*.75,r*.62,r*.75));cr.setMatrixAt(i*3+j,m4);cr.setColorAt(i*3+j,PL[(i+j)%4]);}});
  [cr,tk].forEach(o=>{o.castShadow=o.receiveShadow=true;o.frustumCulled=false;S.add(o);});
};
})();
