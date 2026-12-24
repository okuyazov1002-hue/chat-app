/* Существующая кислородная станция и подстанция: перестроены по ортофото. Координаты q(x,y) — пиксели мозаики 1370×1572. */
'use strict';
(function(){
/* масштаб тот же, что у общего снимка: 0,784 по x и 0,929 по z на пиксель миниатюры */
const KX=6.812,KZ=5.749,K=6.26,X=p=>-333.64+(p-895)/KX,Z=p=>62.1+(p-610)/KZ,PW=1370,PH=1572;
window.siteOldPx=x=>(x+333.64)*KX+895;window.siteOldPz=z=>(z-62.1)*KZ+610;
window.siteOld=function(c){
  const {S,R,THREE,B,C,fans}=c,V3=THREE.Vector3,bx=new THREE.Box3(),ct=new V3(),M=window.siteMat;
  /* 1. убираем прежнюю условную застройку участка; эстакада и старая ректификационная башня остаются */
  S.children.forEach(o=>{o.userData.was=1;});
  S.updateMatrixWorld(true);const spr=[];let brv=null;
  S.children.slice().forEach(o=>{if(o.isLight||o.isCamera)return;if(o.isSprite){const u=o.userData;if(u.cx<-370&&u.cz>125)spr.push(o);return;}
    if(o.type==='Group'&&Math.abs(o.position.x+406.1)<.2&&Math.abs(o.position.z-76.8)<.2){brv=o;return;}
    let x,z,flat=false;if(o.isInstancedMesh){const m=new THREE.Matrix4();o.getMatrixAt(0,m);ct.setFromMatrixPosition(m).applyMatrix4(o.matrixWorld);if(o.count>200)return;}else{bx.setFromObject(o);if(bx.isEmpty())return;bx.getCenter(ct);flat=bx.max.y<.4;}
    x=ct.x;z=ct.z;if(!flat&&(x>-300&&x<-273.5&&z>177&&z<202||x>-280&&x<-255.5&&z>167&&z<170)||(x>-280&&x<-255.5&&z>167.4&&z<170)){S.remove(o);return;}if(x<-432||x>(flat&&bx.max.x-bx.min.x<1&&z>90?-277:-279)||z<17||z>203)return;if(x>-291&&z>55&&z<73&&!flat)return;S.remove(o);});
  if(brv)brv.position.set(X(250),0,Z(663));

  /* 2. снимок */
  const t=new THREE.Texture(),im=new Image();t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());im.onload=()=>{t.image=im;t.needsUpdate=true;};im.src=window.OLD_PHOTO;
  const roof=window.sitePatch(new THREE.MeshStandardMaterial({map:t,color:0xb0aca6,roughness:.95,side:THREE.DoubleSide}),7),land=window.sitePatch(new THREE.MeshStandardMaterial({map:t,color:0x9c968e,roughness:1,transparent:true,depthWrite:false}),7);
  const uv=o=>{o.updateMatrixWorld(true);const p=o.geometry.attributes.position,u=new Float32Array(p.count*2),v=new V3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);u[i*2]=((v.x+333.64)*KX+895)/PW;u[i*2+1]=1-((v.z-62.1)*KZ+610)/PH;}o.geometry.setAttribute('uv',new THREE.BufferAttribute(u,2));return o;};
  const add=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=o.receiveShadow=true;S.add(o);return o;};
  const flat=(x1,y1,x2,y2,h,m)=>{const g=new THREE.PlaneGeometry((x2-x1)/KX,(y2-y1)/KZ);g.rotateX(-Math.PI/2);return uv(add(g,m||roof,X((x1+x2)/2),h,Z((y1+y2)/2)));};
  const gr=flat(0,0,PW,PH,.12,land);gr.castShadow=false;

  /* подъезд от моста через реку до двора */
  {const g=new THREE.PlaneGeometry(26,7);g.rotateX(-Math.PI/2);const o=add(g,M(5,0x77746f,.95,0,.3),-436,.07,113.5);o.castShadow=false;}

  /* материалы: существующие объекты, износ заметный */
  const W=.75,con=M(5,0xb9b4a7,.95,0,W),con2=M(5,0x9c978b,.95,0,W),dkc=M(5,0x6f6d69,.95,0,W),lt=M(5,0xcfcabd,.95,0,.5),brn=M(1,0x82705e,.75,.1,W),wsh=M(1,0xc4c1b8,.75,.15,W),st=M(3,0x8d9294,.6,.4,W),dk=M(3,0x3d4144,.6,.4,W),wht=M(3,0xd9dad6,.6,.1,W),duct=M(4,0xb9bdbf,.45,.55,.6),pw=M(4,0xc9c3b6,.6,.2,.6),pb=M(4,0x6fa3b5,.55,.2,.6),rs=M(3,0x9a5a3c,.8,.2,W),ins=M(6,0x6b3e2c,.35,0,.2),
    gl=new THREE.MeshStandardMaterial({color:0x26333c,roughness:.18,metalness:.5});
  /* корпус: стены + кровля из снимка + парапет */
  const box=(x1,y1,x2,y2,h,m,y0,par)=>{const w=(x2-x1)/KX,d=(y2-y1)/KZ,cx=X((x1+x2)/2),cz=Z((y1+y2)/2);y0=y0||0;B(w,h-y0,d,cx,y0,cz,m);
    if(par){[[0,-1],[0,1],[-1,0],[1,0]].forEach(s=>B(s[0]?.3:w,.4,s[0]?d:.3,cx+s[0]*(w/2-.15),h,cz+s[1]*(d/2-.15),lt));}
    flat(x1,y1,x2,y2,h+.03);};
  const rib=(x1,x2,y,s,y0,h)=>{const L=(x2-x1)/KX,z=Z(y)+s*.06,n=Math.round(L/1.5);B(L,h,.1,X((x1+x2)/2),y0,z,gl);for(let i=0;i<=n;i++)B(i%4?.07:.16,h,.16,X(x1)+L*i/n,y0,z,lt);[0,h/2,h].forEach(q=>B(L,.09,.16,X((x1+x2)/2),y0+q-.04,z,lt));};
  const pil=(x1,x2,y,s,h)=>{const L=(x2-x1)/KX,n=Math.round(L/6);for(let i=0;i<=n;i++)B(.45,h,.3,X(x1)+L*i/n,0,Z(y)+s*.15,con2);};
  const door=(x,y,s,w,h)=>B(w,h,.14,X(x),0,Z(y)+s*.08,dk);

  /* главный корпус */
  box(520,648,1125,822,13.3,con,0,1);box(316,650,520,785,9.5,con,0,1);box(316,611,1125,650,6.2,con,0,1);box(1125,611,1193,822,7.4,con,0,1);box(485,602,518,650,7.4,con2);
  rib(535,1110,822,1,8.6,2.6);rib(535,1110,822,1,2.2,2.2);rib(535,1110,648,-1,9.2,2.4);rib(330,480,611,-1,2.4,1.5);rib(640,750,611,-1,2.4,1.5);rib(800,920,611,-1,2.4,1.5);rib(970,1110,611,-1,2.4,1.5);rib(1132,1186,822,1,2,1.8);rib(1132,1186,822,1,5,1.4);pil(520,1125,822,1,13.2);pil(316,1125,611,-1,6.1);door(700,822,1,3.6,4.2);door(1000,822,1,3.6,4.2);door(565,611,-1,3.4,3.8);
  [[354,703],[381,717],[414,717],[444,704],[455,720],[487,700]].forEach(p=>{C(.5,.6,1.1,X(p[0]),9.5,Z(p[1]),st,12);C(.75,.75,.15,X(p[0]),10.8,Z(p[1]),st,12);});
  [[1142,700],[1152,748],[1150,785],[1160,705]].forEach(p=>C(.35,.35,1,X(p[0]),7.4,Z(p[1]),st,10));
  /* вентиляционные короба с севера */
  [601,772,942].forEach(x=>{[-8,8].forEach(o=>{B(1.1,8.6,1.1,X(x+o),0,Z(591),duct);B(1.1,1.1,(650-585)/KZ,X(x+o),8.2,Z(618),duct);});B(3.4,2.2,1.6,X(x),7.7,Z(641),wht);B(3.2,1.6,1.4,X(x),0,Z(591),st);});
  box(788,583,848,611,3.2,wsh);
  /* западная группа: склад, ректификация, ёмкость, склад у реки */
  box(150,617,212,734,8.3,brn);box(150,734,180,762,8.3,brn);box(120,787,178,857,4.2,con2,0,1);box(228,611,285,637,4.4,wsh);
  const cap=(x,y,r,h,m,rise)=>{C(r,r,h,X(x),0,Z(y),m,48);const g=new THREE.ConeGeometry(r+.15,rise,48,1,true);uv(add(g,roof,X(x),h+rise/2,Z(y)));C(r+.15,r+.15,.25,X(x),h-.2,Z(y),lt,48);};
  cap(247,816,7.5,13,wht,1.5);cap(262,755,4.1,9,wht,.9);[[249,735],[289,738]].forEach(p=>C(.9,1.1,6,X(p[0]),0,Z(p[1]),con2,16));
  for(let i=0;i<8;i++){const a=i/8*6.283;B(.12,12.6,.12,X(247)+Math.cos(a)*7.55,0,Z(816)+Math.sin(a)*7.55,st);}
  for(let i=0;i<5;i++)B((315-287)/KX,.22,.22,X(301),4+i*.7,Z(668+i*10),pb);
  /* второй блок разделения */
  box(386,797,488,833,4.5,st);box(380,832,488,888,5.8,wsh,0,1);box(414,793,464,841,16.3,wht);rib(388,480,888,1,2.4,1.5);
  [[414,793],[464,793],[414,841],[464,841]].forEach(p=>B(.25,16.5,.25,X(p[0]),0,Z(p[1]),st));
  const tank=(x,y,r,h,m)=>{C(r,r,h,X(x),.5,Z(y),m,20);C(r*.35,r,r*.4,X(x),h+.5,Z(y),m,20);C(r*1.05,r*1.05,.5,X(x),0,Z(y),con2,20);};
  tank(635,845,1.5,4.5,wht);tank(502,877,1.7,5,con);tank(533,835,1.1,3.2,wht);tank(555,834,1.1,3.2,wht);tank(727,838,.9,2.8,st);tank(738,838,.9,2.8,st);tank(600,848,1,2.4,st);
  box(888,826,922,853,2.6,wsh);box(1080,828,1100,852,2.4,con2);box(843,858,862,874,1,dkc);box(1000,828,1012,846,2.4,st);

  /* градирни: два сплошных блока с вентиляторами */
  const cool=window.siteCool=(x1,y1,x2,y2,F,xc,top)=>{const w=(x2-x1)/KX,d=(y2-y1)/KZ,cx=X((x1+x2)/2),cz=Z((y1+y2)/2),h=7,n=Math.round(d/2.4);B(w+1,.7,d+1,cx,0,cz,con2);B(w-.8,2.6,d-.8,cx,.6,cz,M(6,0x1d2022,1,0,.2));B(w,h-3.1,d,cx,3.1,cz,dkc);
    for(let i=0;i<=n;i++)[-1,1].forEach(s=>B(.4,2.7,.35,cx+s*(w/2-.2),.5,cz-d/2+.2+(d-.4)*i/n,con2));for(let i=0;i<4;i++)[-1,1].forEach(s=>{const q=B(.6,.07,d-.4,cx+s*(w/2-.2),1+i*.6,cz,con2);q.rotation.z=s*.6;});
    (top||flat)(x1,y1,x2,y2,h+.03);
    [[-1,0],[1,0],[0,-1],[0,1]].forEach(s=>{B(s[0]?.07:w,.07,s[0]?d:.07,cx+s[0]*w/2,h+1.05,cz+s[1]*d/2,st);B(s[0]?.05:w,.05,s[0]?d:.05,cx+s[0]*w/2,h+.55,cz+s[1]*d/2,st);});
    for(let i=0;i<=n;i++)[-1,1].forEach(s=>B(.07,1.05,.07,cx+s*w/2,h,cz-d/2+d*i/n,st));
    F.forEach((y,i)=>{const fz=Z(y),fx=X(xc),g=new THREE.CylinderGeometry(3,3.15,1.7,40,1,true),mm=lt.clone();window.sitePatch(mm,5,'.0',.6);mm.side=THREE.DoubleSide;add(g,mm,fx,h+.85,fz);const rg=new THREE.TorusGeometry(3.05,.13,8,40);rg.rotateX(Math.PI/2);add(rg,lt,fx,h+1.7,fz);
      const ds=new THREE.CircleGeometry(2.95,32);ds.rotateX(-Math.PI/2);add(ds,M(6,0x101214,1,0,.1),fx,h+.12,fz);
      const f=new THREE.Group();f.position.set(fx,h+1.1,fz);f.rotation.y=i*.7;const hub=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.45,16),st);f.add(hub);
      for(let k=0;k<4;k++){const p=new THREE.Group();p.rotation.y=k*Math.PI/2;const b=new THREE.Mesh(new THREE.BoxGeometry(2.35,.07,.55),wht);b.position.x=1.55;b.rotation.x=.3;b.castShadow=true;p.add(b);f.add(p);}S.add(f);if(!top)fans.push(f);B(5.9,.14,.14,fx,h+.6,fz,st);B(.14,.14,5.9,fx,h+.6,fz,st);});};
  const F1=[1065,1152,1242],F2=[1060,1150,1235,1340,1427];cool(243,1019,321,1289,F1,280);cool(434,1013,508,1284,F2.slice(0,3),471);cool(434,1291,508,1475,F2.slice(3),471);
  spr.forEach(s=>{const u=s.userData,w=u.cx<-398,o=w?[135.8,147.8,159.7]:[135.2,149.7,164.2,178.7,193.3];let j=0;o.forEach((v,i)=>{if(Math.abs(v-u.cz)<Math.abs(o[j]-u.cz))j=i;});u.cx=X(w?280:471);u.cz=Z((w?F1:F2)[j]);});

  /* насосная / низкий корпус */
  box(716,1095,1190,1202,8.6,con,0,1);box(625,1095,716,1201,7.8,con,0,1);rib(735,1060,1202,1,4.6,2);rib(735,1060,1095,-1,4.6,2);rib(1085,1180,1202,1,4.6,2);rib(640,700,1201,1,3.6,1.8);pil(716,1190,1202,1,8.5);door(900,1202,1,3.2,3.6);door(1130,1202,1,3,3.4);
  [[800,1138],[803,1157],[832,1138],[893,1138],[896,1162],[996,1137],[997,1162],[1130,1140],[1131,1158]].forEach(p=>{C(.4,.5,1,X(p[0]),8.6,Z(p[1]),st,12);C(.62,.62,.12,X(p[0]),9.8,Z(p[1]),st,12);});
  [[655,1157],[690,1160]].forEach(p=>C(.4,.5,1,X(p[0]),7.8,Z(p[1]),st,12));
  cap(941,1014,3.6,4.6,con2,.7);box(1142,981,1197,1066,4,con,0,1);door(1150,1066,1,1.1,2.2);box(763,1003,830,1030,1.4,con2);box(738,1261,800,1286,1.3,con2);
  /* газгольдеры */
  [[895,1392],[1208,1390]].forEach(p=>{const x=X(p[0]),z=Z(p[1]),r=10.4;C(12.3,12.3,.4,x,0,z,con2,48);C(r,r,11,x,.3,z,con,64);const g=new THREE.SphereGeometry(r*2.4,48,8,0,6.2832,0,Math.asin(1/2.4));g.translate(0,-r*2.4*Math.cos(Math.asin(1/2.4)),0);uv(add(g,roof,x,11.3,z));
    const ring=(rr,y,t,m)=>{const q=new THREE.TorusGeometry(rr,t,8,64);q.rotateX(Math.PI/2);add(q,m,x,y,z);};ring(r+.05,11.2,.16,lt);ring(12,10.2,.1,st);ring(12,11.2,.05,st);ring(12,5.4,.1,st);
    const wk=new THREE.RingGeometry(r+.1,12,64);wk.rotateX(-Math.PI/2);const o=add(wk,M(3,0x6c7072,.7,.4,W),x,125,z);o.material.side=THREE.DoubleSide;
    for(let i=0;i<12;i++){const a=i/12*6.2832+.26,cx=Math.cos(a),cz=Math.sin(a);C(.17,.17,11.4,x+cx*12,0,z+cz*12,st,8);[5.4,12].forEach(y=>{const b=B(1.5,.16,.16,x+cx*11.2,y,z+cz*9.4,st);b.rotation.y=-a;});}
    for(let y=.4;y<11;y+=.45)B(.5,.05,.05,x+.0,y,z+r+.12,st);[-.27,.27].forEach(q=>B(.05,11,.05,x+q,.3,z+r+.12,st));});
  box(983,1374,1020,1410,3.2,con2,0,1);box(1083,1379,1120,1414,3.2,con2,0,1);

  /* трубопроводы: точки мозаики, высота, радиус */
  const over=(x,y)=>(x>620&&x<1195&&y>1090&&y<1207)||(x>310&&x<1198&&y>605&&y<826);
  const pipe=(P,h,r,m,sup)=>{for(let i=0;i<P.length;i++){const a=P[i],y1=a[2]==null?h:a[2],A=new V3(X(a[0]),y1,Z(a[1]));if(i)add(new THREE.SphereGeometry(r*1.02,14,10),m,A.x,A.y,A.z);if(i===P.length-1)break;const b=P[i+1],Q=new V3(X(b[0]),b[2]==null?h:b[2],Z(b[1])),d=Q.clone().sub(A),L=d.length();if(L<.05)continue;
      const o=add(new THREE.CylinderGeometry(r,r,L,16),m);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new V3(0,1,0),d.clone().normalize());
      if(sup&&Math.abs(d.y)<.1){const n=Math.max(1,Math.round(L/7));for(let k=0;k<=n;k++){const t=k/n,u=a[0]+(b[0]-a[0])*t,v=a[1]+(b[1]-a[1])*t;if(over(u,v))continue;const w=sup,al=Math.abs(d.x)>Math.abs(d.z);[-1,1].forEach(s=>B(.16,y1-r,.16,X(u)+(al?0:s*w),0,Z(v)+(al?s*w:0),st));B(al?.18:w*2+.3,.18,al?w*2+.3:.18,X(u),y1-r-.18,Z(v),st);}}}};
  pipe([[313,650,6],[313,790,6],[520,790,6]],6,.22,pb);pipe([[318,650,6],[318,784,6],[520,784,6]],6,.18,pb);pipe([[216,622],[216,718],[300,718],[313,730]],5,.24,pb,.4);
  pipe([[372,792],[372,978],[715,971],[715,1093,5.75],[716,1093,9.4],[716,1203,9.4],[716,1203,1]],5.75,.14,pb,.3);
  pipe([[425,1470],[425,988],[725,983]],5,.42,pw,.7);F2.forEach(y=>pipe([[425,y],[436,y]],5,.24,pw));pipe([[425,1020],[375,1015]],5,.2,pw);
  pipe([[726,983],[726,891],[973,891],[973,824]],5,.34,pw,.75);pipe([[721,983],[721,883],[965,883],[965,891]],5,.2,pw);pipe([[717,877,1],[717,877],[957,877],[957,824]],5,.2,pb);[805,840].forEach(x=>pipe([[x,824],[x,891]],5,.26,pw));pipe([[640,828],[717,834],[717,883],[721,883]],5,.2,pw);
  pipe([[848,891,5],[848,891],[848,1072],[848,1092,4.8]],6.4,.26,pw,.6);
  [[1067,pw,.24],[1074,pb,.26]].forEach(q=>pipe([[q[0],822],[q[0],1297-(q[0]-1067)],[1444,1297-(q[0]-1067)]],9.7,q[2],q[1],q[0]===1067?0:.9));
  pipe([[1070,1297,9],[1070,1392,4.4],[1070,1520,4.4]],4.4,.2,pw,.35);pipe([[1003,1393],[1100,1395]],4.4,.34,pw,.5);pipe([[975,1420,2.2],[983,1405,2.2]],2.2,.25,pw);
  pipe([[624,1100],[765,1018]],2.6,.13,pb,.25);pipe([[624,1100],[590,1400],[555,1515]],2.6,.13,pw,.25);
  pipe([[540,838,3],[543,870,3],[505,895,3]],3,.18,pb);

  /* ===== подстанция ===== */
  box(455,471,724,524,5.6,con,0,1);rib(470,710,471,-1,2.6,1.6);rib(470,710,524,1,2.6,1.6);[520,600,680].forEach(x=>door(x,471,-1,1.8,2.6));
  const fence=(a,b)=>{const x1=X(a[0]),z1=Z(a[1]),x2=X(b[0]),z2=Z(b[1]),L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/3)),r=-Math.atan2(z2-z1,x2-x1);const o=B(L,2,.14,(x1+x2)/2,.1,(z1+z2)/2,con2);o.rotation.y=r;for(let i=0;i<=n;i++)B(.24,2.3,.24,x1+(x2-x1)*i/n,0,z1+(z2-z1)*i/n,con);};
  [[[421,198],[1084,198]],[[421,198],[421,470]],[[1084,198],[1084,520]],[[728,522],[1240,522]],[[1084,212],[1254,212]],[[1254,212],[1254,440]]].forEach(f=>fence(f[0],f[1]));
  const iso=(x,z,y,h)=>{C(.09,.09,h,x,y,z,ins,8);for(let i=0;i<4;i++)C(.17,.17,.06,x,y+h*(i+.5)/4,z,ins,10);};
  const wire=(a,b)=>{const p=new THREE.CatmullRomCurve3([new V3(...a),new V3((a[0]+b[0])/2,(a[1]+b[1])/2-.5,(a[2]+b[2])/2),new V3(...b)]),o=add(new THREE.TubeGeometry(p,8,.035,4),dk);o.castShadow=false;};
  const port=(x,y,w,H)=>{const a=X(x)-w/2,b=X(x)+w/2,z=Z(y);[a,b].forEach(q=>{[-.35,.35].forEach(s=>{const l=B(.16,H,.16,q,0,z+s,con);l.rotation.x=-s*.07;});B(.9,.4,1.5,q,0,z,con2);});[-.25,.25].forEach(s=>{B(w,.1,.1,(a+b)/2,H,z+s,st);B(w,.1,.1,(a+b)/2,H+.5,z+s,st);});for(let i=0;i<=8;i++)B(.07,.6,.6,a+w*i/8,H,z,st);[-1,0,1].forEach(s=>iso(X(x)+s*w*.3,z,H-1.3,1.25));};
  const eq=(x,y,h)=>[-1,0,1].forEach(s=>{const q=X(x)+s*1.5,z=Z(y);B(.22,h,.22,q,0,z,con2);B(.5,.3,.5,q,h,z,st);iso(q,z,h+.3,1.1);});
  const bay=[530,625,710,805,873,940];bay.forEach((x,i)=>{port(x,239,9,8);eq(x,220,2.4);eq(x,262,2.2);eq(x,294,2.2);});
  [[530,331],[628,331],[530,437],[632,437]].forEach(p=>port(p[0],p[1],9,8));port(870,357,30,8);[805,873,940].forEach(x=>eq(x,340,2.2));
  [[530,239,331],[628,239,331],[530,331,437],[630,331,437],[805,239,357],[873,239,357],[940,239,357]].forEach(q=>[-1,0,1].forEach(s=>wire([X(q[0])+s*2.7,6.7,Z(q[1])],[X(q[0])+s*2.7,6.7,Z(q[2])])));
  [530,630].forEach(x=>eq(x,452,2.2));
  const trf=(x,y,k)=>{const x0=X(x),z0=Z(y);B(4.4*k,.5,3.4*k,x0,.1,z0,con2);B(2.9*k,2.5*k,1.9*k,x0,.6,z0,st);B(3.1*k,.15,2.1*k,x0,.6+2.5*k,z0,dk);[-1,1].forEach(s=>{for(let i=0;i<9;i++)B(.07,2*k,.6*k,x0-1.3*k+i*.32*k,.8,z0+s*1.35*k,st);});const cy=new THREE.CylinderGeometry(.42*k,.42*k,2.3*k,16);cy.rotateX(Math.PI/2);add(cy,wht,x0+2*k,.6+3.1*k,z0);B(.12,3*k,.12,x0+2*k,.6,z0-.7*k,st);B(.12,3*k,.12,x0+2*k,.6,z0+.7*k,st);[-.8,0,.8].forEach(q=>{iso(x0+q*k,z0-.4*k,.7+2.5*k,1.3*k);iso(x0+q*k,z0+.5*k,.7+2.5*k,.8*k);});};
  [[532,400],[631,402]].forEach(p=>{trf(p[0],p[1],1);[[-26,0,.2,40/KZ],[26,0,.2,40/KZ],[0,-20,52/KX,.2],[0,20,52/KX,.2]].forEach(q=>B(q[2],.5,q[3],X(p[0]+q[0]),.1,Z(p[1]+q[1]),lt));});
  [[811,464],[879,464],[944,464]].forEach(p=>{trf(p[0],p[1],1.35);box(p[0]-9,p[1]+18,p[0]+11,p[1]+42,3,wsh);port(p[0],p[1]+26,7.5,6.5);});
  box(998,484,1027,502,2.6,rs);pipe([[815,516],[994,516],[994,482],[1030,482],[1030,612]],4.2,.3,rs,.45);
  trf(1000,322,.8);B(1.6,1.6,1.4,X(1008),0,Z(346),wht);
  /* разное: контейнеры, бочки, грузовики, штабеля */
  box(285,421,352,450,2.6,wsh);box(318,450,352,464,2.6,wsh);box(1247,518,1278,582,3.4,wsh);
  let s=19;const rn=()=>(s=(s*16807)%2147483647)/2147483647;
  [[402,430,26],[415,480,14],[388,400,8]].forEach(q=>{for(let i=0;i<q[2];i++)C(.29,.29,.88,X(q[0]+(rn()-.5)*34),.1,Z(q[1]+(rn()-.5)*34),M(3,[0xc8441f,0xd9992a,0xa52a1c,0xc9b88a][i%4],.6,.1,.3),12);});
  [[1097,460],[1108,470],[1092,350],[1090,330],[1090,365],[1185,490],[1195,500],[1178,505],[1115,495],[1128,470],[1148,470]].forEach((p,i)=>B(1.8+rn(),1.3+rn(),1.6+rn(),X(p[0]),.1,Z(p[1]),[dk,st,dkc][i%3]));
  const truck=(x,y,L,w,m,rot)=>{const g=[B(L*.3,2,w,X(x)-L*.33,.6,Z(y),m),B(L*.62,1.5,w,X(x)+L*.17,.9,Z(y),m),B(L*.12,.7,w*.9,X(x)-L*.43,1.7,Z(y),gl)];for(let i=0;i<3;i++)[-1,1].forEach(q=>{const t=new THREE.CylinderGeometry(.48,.48,.3,14);t.rotateX(Math.PI/2);g.push(add(t,dk,X(x)-L*.33+i*L*.32,.5,Z(y)+q*w*.45));});if(rot)g.forEach(o=>{const dx=o.position.x-X(x),dz=o.position.z-Z(y);o.position.x=X(x)+dz;o.position.z=Z(y)-dx;o.rotation.y=Math.PI/2;});};
  truck(652,594,6,2.4,M(3,0xc4471c,.5,.1,.4));truck(330,830,5.6,2.1,M(3,0x2c3f6b,.5,.1,.3),1);
  for(let i=0;i<9;i++){const q=B(.3,.3,8,X(384+i*1.6),.12+((i%3)*.28),Z(1242),rs);q.rotation.y=.04*(i%3-1);}

  /* деревья по кронам на снимке: x, y, радиус, 1 = светлая листва */
  window.siteTrees(c,[[485,546,20],[512,552,14],[637,545,24],[684,545,14],[742,545,28],[772,552,26],[797,540,24],[838,545,27],[905,546,30,1],[958,543,24],[988,550,26],[1012,540,26],[1052,545,22],[1092,547,24],[1127,545,22,1],[1165,550,25],[1212,625,18],[1214,655,16],[1218,700,10],[1218,730,10],[1218,760,10],[1212,800,26],[1185,845,28],[1215,850,26],[1165,885,30],[1200,885,24],[676,990,25],[702,948,15],[738,980,12],[792,838,16],[895,983,20],[765,1062,24],[800,1048,22],[835,1008,12],[868,1040,26],[895,1068,26],[922,1070,18],[955,962,24],[990,955,24],[1030,960,26],[1010,1000,28],[1045,1010,22],[985,1045,26],[1030,1050,26],[1055,1040,14],[1205,1105,14,1],[1205,1190,22],[1212,1212,16],[362,1036,12],[1105,998,9],[1266,598,15,1]].map(q=>[X(q[0]),Z(q[1]),q[2]/K,q[3]]),29);
};
})();
