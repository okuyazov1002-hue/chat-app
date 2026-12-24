(function(){window.buildShop=function(THREE){var S=new THREE.Group();
var MC={};function mat(c,r,m){var k=c+'_'+r+'_'+m;return MC[k]||(MC[k]=new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m||0}));}
var bl=mat(0x1f7fa6,.5,.3),gn=mat(0x1fa02a,.5,.2),gy=mat(0x5d6165,.8,.2),yel=mat(0xd6b21d,.5,.2),slab=mat(0x4b4f52,.95,0);
/* G: вся модель цеха в одной группе, начало координат - центр плиты. При переносе в основную модель группу ставят на нужное место */
var G=new THREE.Group();S.add(G);
function B(w,h,d,x,y,z,m){var g=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);g.position.set(x,y+h/2,z);G.add(g);return g;}
function cyl(x,y,z,rt,rb,h,m,n){var c=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n||28),m);c.position.set(x,y+h/2,z);G.add(c);return c;}
function pipe(a,b,r,m){var d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),p=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,12),m||yel);p.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);p.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());G.add(p);return p;}
/* плита цеха */
/* ===== ДЕТАЛИ ЦЕХА ДОБАВЛЯЮТСЯ НИЖЕ ===== */
/* дороги: контур снят со скриншота (синее = асфальт, зелёное = кварталы между дорогами); 0.25 м на пиксель, центр картинки = начало координат */
var K=.25;function P(px,py){return [(px-528)*K,(py-365)*K];}
function nzc(x,w,h,n,a){for(var i=0;i<n;i++){var v=(Math.random()*255)|0;x.fillStyle='rgba('+v+','+v+','+v+','+a+')';x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2);}}
var cvA=document.createElement('canvas');cvA.width=cvA.height=256;(function(x,w,h){x.fillStyle='#35383b';x.fillRect(0,0,w,h);nzc(x,w,h,5000,.18);x.strokeStyle='rgba(15,15,15,.35)';for(var i=0;i<6;i++){x.beginPath();var px=Math.random()*w,py=Math.random()*h;x.moveTo(px,py);for(var k=0;k<5;k++){px+=Math.random()*40-20;py+=Math.random()*40-20;x.lineTo(px,py);}x.stroke();}})(cvA.getContext('2d'),256,256);
var tA=new THREE.CanvasTexture(cvA);tA.wrapS=tA.wrapT=THREE.RepeatWrapping;tA.encoding=THREE.sRGBEncoding;tA.repeat.set(1/12,1/12);
var padM=new THREE.MeshStandardMaterial({map:tA,roughness:.95});
var cvG=document.createElement('canvas');cvG.width=cvG.height=256;(function(x,w,hh){x.fillStyle='#c4c7c8';x.fillRect(0,0,w,hh);nzc(x,w,hh,3500,.10);x.strokeStyle='rgba(90,94,98,.55)';x.lineWidth=2;x.strokeRect(0,0,w,hh);})(cvG.getContext('2d'),256,256);
var tG=new THREE.CanvasTexture(cvG);tG.wrapS=tG.wrapT=THREE.RepeatWrapping;tG.encoding=THREE.sRGBEncoding;tG.repeat.set(1/6,1/6);
var gnd=new THREE.Mesh(new THREE.PlaneGeometry(1500,1500),mat(0xc7a143,1,0));gnd.rotation.x=-Math.PI/2;gnd.position.y=-.05;gnd.userData.name='Земля';G.add(gnd);
(function(){
function pts(a){var o=[],i,p;for(i=0;i<a.length;i+=2){p=P(a[i],a[i+1]);o.push(new THREE.Vector2(p[0],-p[1]));}return o;}
var OUT=[627.3,111.0,623.1,110.8,619.0,110.2,572.0,110.0,569.6,109.8,567.2,109.2,565.0,108.1,563.0,106.7,561.3,105.0,559.9,103.0,558.8,100.8,558.2,98.4,558.0,96.0,557.7,94.1,556.7,92.3,555.1,90.4,552.9,88.7,550.1,87.0,546.7,85.4,542.8,84.0,538.5,82.6,533.7,81.4,528.5,80.4,523.0,79.6,517.2,78.9,511.3,78.4,505.2,78.1,499.0,78.0,502.9,78.2,498.7,78.0,177.0,78.0,170.3,77.5,163.8,76.0,157.5,73.6,85.4,38.9,79.1,36.5,72.6,35.0,65.9,34.5,0.0,34.5,0.0,68.5,39.8,68.5,45.4,68.9,50.9,70.1,56.3,72.1,61.2,74.8,65.8,78.2,69.8,82.2,73.2,86.8,75.9,91.7,77.9,97.1,79.1,102.6,79.5,108.2,79.5,632.5,80.0,638.9,81.3,645.2,83.6,651.2,86.6,656.8,90.5,662.0,95.0,666.5,100.2,670.4,105.8,673.4,111.8,675.7,118.1,677.0,124.5,677.5,839.0,677.5,845.4,677.0,851.7,675.7,857.7,673.4,863.3,670.4,868.5,666.5,873.0,662.0,876.9,656.8,879.9,651.2,882.2,645.2,883.5,638.9,884.0,632.5,884.0,398.0,884.0,378.0,883.3,369.7,881.1,361.6,877.6,354.0,872.8,347.1,866.9,341.2,860.0,336.4,852.4,332.9,844.3,330.7,836.0,330.0,807.0,330.0,802.3,329.4,798.0,327.6,794.3,324.7,791.4,321.0,789.6,316.7,789.0,312.0,789.0,267.0,789.0,189.0,789.0,118.0,786.9,113.1,782.0,111.0],HOLES=[[579.5,628.5,579.3,630.6,578.9,632.7,578.1,634.7,577.1,636.6,575.8,638.3,574.3,639.8,572.6,641.1,570.7,642.1,568.7,642.9,566.6,643.3,564.5,643.5,417.0,643.5,414.9,643.3,412.8,642.9,410.8,642.1,408.9,641.1,407.2,639.8,405.7,638.3,404.4,636.6,403.4,634.7,402.6,632.7,402.2,630.6,402.0,628.5,402.0,403.0,402.2,400.9,402.6,398.8,403.4,396.8,404.4,394.9,405.7,393.2,407.2,391.7,408.9,390.4,410.8,389.4,412.8,388.6,414.9,388.2,417.0,388.0,564.5,388.0,566.6,388.2,568.7,388.6,570.7,389.4,572.6,390.4,574.3,391.7,575.8,393.2,577.1,394.9,578.1,396.8,578.9,398.8,579.3,400.9,579.5,403.0],[836.0,363.0,838.1,363.2,840.2,363.6,842.2,364.4,844.1,365.4,845.8,366.7,847.3,368.2,848.6,369.9,849.6,371.8,850.4,373.8,850.8,375.9,851.0,378.0,851.0,630.5,850.8,632.6,850.4,634.7,849.6,636.7,848.6,638.6,847.3,640.3,845.8,641.8,844.1,643.1,842.2,644.1,840.2,644.9,838.1,645.3,836.0,645.5,627.0,645.5,624.9,645.3,622.8,644.9,620.8,644.1,618.9,643.1,617.2,641.8,615.7,640.3,614.4,638.6,613.4,636.7,612.6,634.7,612.2,632.6,612.0,630.5,612.0,378.0,612.2,375.9,612.6,373.8,613.4,371.8,614.4,369.9,615.7,368.2,617.2,366.7,618.9,365.4,620.8,364.4,622.8,363.6,624.9,363.2,627.0,363.0],[750.0,141.5,752.1,141.7,754.2,142.1,756.2,142.9,758.1,143.9,759.8,145.2,761.3,146.7,762.6,148.4,763.6,150.3,764.4,152.3,764.8,154.4,765.0,156.5,765.0,315.5,764.8,317.6,764.4,319.7,763.6,321.7,762.6,323.6,761.3,325.3,759.8,326.8,758.1,328.1,756.2,329.1,754.2,329.9,752.1,330.3,750.0,330.5,576.0,330.5,573.9,330.3,571.8,329.9,569.8,329.1,567.9,328.1,566.2,326.8,564.7,325.3,563.4,323.6,562.4,321.7,561.6,319.7,561.2,317.6,561.0,315.5,561.0,156.5,561.2,154.4,561.6,152.3,562.4,150.3,563.4,148.4,564.7,146.7,566.2,145.2,567.9,143.9,569.8,142.9,571.8,142.1,573.9,141.7,576.0,141.5],[513.0,113.0,515.1,113.2,517.2,113.6,519.2,114.4,521.1,115.4,522.8,116.7,524.3,118.2,525.6,119.9,526.6,121.8,527.4,123.8,527.8,125.9,528.0,128.0,528.0,344.0,527.8,346.1,527.4,348.2,526.6,350.2,525.6,352.1,524.3,353.8,522.8,355.3,521.1,356.6,519.2,357.6,517.2,358.4,515.1,358.8,513.0,359.0,384.5,359.0,382.4,359.2,380.3,359.6,378.3,360.4,376.4,361.4,374.7,362.7,373.2,364.2,371.9,365.9,370.9,367.8,370.1,369.8,369.7,371.9,369.5,374.0,369.5,626.0,369.3,628.1,368.9,630.2,368.1,632.2,367.1,634.1,365.8,635.8,364.3,637.3,362.6,638.6,360.7,639.6,358.7,640.4,356.6,640.8,354.5,641.0,127.0,641.0,124.9,640.8,122.8,640.4,120.8,639.6,118.9,638.6,117.2,637.3,115.7,635.8,114.4,634.1,113.4,632.2,112.6,630.2,112.2,628.1,112.0,626.0,112.0,128.0,112.2,125.9,112.6,123.8,113.4,121.8,114.4,119.9,115.7,118.2,117.2,116.7,118.9,115.4,120.8,114.4,122.8,113.6,124.9,113.2,127.0,113.0]];
/* ширина дорог 6 м: внешний контур расширен, кварталы сужены на 1.32 ед. с каждой стороны */function grow(p,d){var q=[],i,n;p.forEach(function(v){if(!q.length||v.distanceTo(q[q.length-1])>.05)q.push(v);});for(i=q.length-1;i>=0&&q.length>3;i--){n=q.length;var u=q[i%n].clone().sub(q[(i+n-1)%n]).normalize(),w=q[(i+1)%n].clone().sub(q[i%n]).normalize();if(u.dot(w)<-.8)q.splice(i,1);}n=q.length;var A=0;for(i=0;i<n;i++)A+=q[i].x*q[(i+1)%n].y-q[(i+1)%n].x*q[i].y;var s=A>0?1:-1;return q.map(function(v,i){var u=v.clone().sub(q[(i+n-1)%n]).normalize(),w=q[(i+1)%n].clone().sub(v).normalize(),n1=new THREE.Vector2(u.y*s,-u.x*s),n2=new THREE.Vector2(w.y*s,-w.x*s),m=n1.clone().add(n2),k=Math.max(1+n1.dot(n2),.5);return v.clone().addScaledVector(m,d/k);});}var sh=new THREE.Shape(grow(pts(OUT),.41));HOLES.forEach(function(h){sh.holes.push(new THREE.Path(grow(pts(h),-.41)));});
var g=new THREE.ExtrudeGeometry(sh,{depth:.24,bevelEnabled:false});g.rotateX(-Math.PI/2);var rm=new THREE.Mesh(g,padM);rm.userData.name='Дорога (асфальт)';G.add(rm);
/* бетонное покрытие только внутри площадки цеха (самый западный контур-вырез в дороге) */
var hp=HOLES.slice().sort(function(a,b){var ma=1e9,mb=1e9,i;for(i=0;i<a.length;i+=2)ma=Math.min(ma,a[i]);for(i=0;i<b.length;i+=2)mb=Math.min(mb,b[i]);return ma-mb;})[0];
var sg=new THREE.ExtrudeGeometry(new THREE.Shape(pts(hp)),{depth:.1,bevelEnabled:false});sg.rotateX(-Math.PI/2);
var sm=new THREE.Mesh(sg,new THREE.MeshStandardMaterial({map:tG,roughness:.95,metalness:0}));sm.userData.name='Бетонное покрытие площадки цеха';G.add(sm);
/* бордюры по краям дорог (светлые линии 0.3 x 0.3 м, как в основной модели) */
var wc=mat(0xd9d9d4,.9,0),dl=mat(0xf0f0ea,.9,0);
function curbs(a){var i,j,n=a.length/2,x1,y1,x2,y2,p,q,L,m;for(i=0;i<n;i++){j=(i+1)%n;x1=a[2*i];y1=a[2*i+1];x2=a[2*j];y2=a[2*j+1];
if((x1<=1&&x2<=1)||(y1<=1&&y2<=1)||(y1>=729&&y2>=729))continue;p=P(x1,y1);q=P(x2,y2);L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.05)continue;
m=B(L+.08,.3,.3,(p[0]+q[0])/2,0,(p[1]+q[1])/2,wc);m.rotation.y=-Math.atan2(q[1]-p[1],q[0]-p[0]);m.userData.name='Бордюр';}}
curbs(OUT);HOLES.forEach(curbs);
/* осевая разметка: пунктир 3.2 м через 7 м по оси дорог */
var DASH=[334.0,660.0,0.0,306.0,660.0,0.0,278.0,660.0,0.0,250.0,660.0,0.0,222.0,660.0,0.0,194.0,660.0,0.0,166.0,660.0,0.0,138.0,660.0,0.0,110.5,652.1,0.571,96.4,629.0,1.379,95.0,601.0,1.571,95.0,573.0,1.571,95.0,545.0,1.571,95.0,517.0,1.571,95.0,489.0,1.571,95.0,461.0,1.571,95.0,433.0,1.571,95.0,405.0,1.571,95.0,377.0,1.571,95.0,349.0,1.571,95.0,321.0,1.571,95.0,293.0,1.571,95.0,265.0,1.571,95.0,237.0,1.571,95.0,209.0,1.571,95.0,181.0,1.571,95.0,153.0,1.571,988.0,162.0,1.571,988.0,190.0,1.571,988.0,218.0,1.571,988.0,246.0,1.571,988.0,274.0,1.571,988.0,302.0,1.571,988.0,330.0,1.571,988.0,358.0,1.571,988.0,386.0,1.571,988.0,414.0,1.571,988.0,442.0,1.571,988.0,470.0,1.571,988.0,498.0,1.571,988.0,526.0,1.571,988.0,554.0,1.571,988.0,582.0,1.571,988.0,610.0,1.571,988.0,638.0,1.571,988.0,666.0,1.571,988.0,694.0,1.571,596.0,608.0,1.571,596.0,580.0,1.571,596.0,552.0,1.571,596.0,524.0,1.571,596.0,496.0,1.571,596.0,468.0,1.571,596.0,440.0,1.571,596.0,412.0,1.571,544.0,310.0,1.571,544.0,282.0,1.571,544.0,254.0,1.571,544.0,226.0,1.571,544.0,198.0,1.571,512.0,95.0,0.0,484.0,95.0,0.0,456.0,95.0,0.0,428.0,95.0,0.0,400.0,95.0,0.0,372.0,95.0,0.0,344.0,95.0,0.0,316.0,95.0,0.0,288.0,95.0,0.0,260.0,95.0,0.0,232.0,95.0,0.0,204.0,95.0,0.0,176.0,95.0,0.0,544.0,661.0,0.0,516.0,661.0,0.0,488.0,661.0,0.0,460.0,661.0,0.0,920.0,127.0,0.0,892.0,127.0,0.0,864.0,127.0,0.0,836.0,127.0,0.0,777.0,293.0,1.571,777.0,265.0,1.571,777.0,237.0,1.571,777.0,209.0,1.571,777.0,181.0,1.571,20.0,51.1,0.0,48.0,51.1,0.0,829.0,346.7,0.0,855.6,356.0,0.743,866.4,381.0,1.425,868.0,409.0,1.571,868.0,437.0,1.571,868.0,465.0,1.571,868.0,493.0,1.571,868.0,521.0,1.571,868.0,549.0,1.571,868.0,577.0,1.571,868.0,605.0,1.571,865.8,633.0,1.788,851.3,655.8,2.606,825.0,662.0,0.0,797.0,662.0,0.0,769.0,662.0,0.0,741.0,662.0,0.0,713.0,662.0,0.0,685.0,662.0,0.0,657.0,662.0,0.0,386.0,607.0,1.571,386.0,579.0,1.571,386.0,551.0,1.571,386.0,523.0,1.571,386.0,495.0,1.571,386.0,467.0,1.571,386.0,439.0,1.571,386.0,411.0,1.571,390.0,383.2,2.149,415.0,373.0,0.0,443.0,373.0,0.0,471.0,373.0,0.0,499.0,373.0,0.0,630.0,346.0,0.0,658.0,346.0,0.0,686.0,346.0,0.0,714.0,346.0,0.0,729.0,126.0,0.0,701.0,126.0,0.0,673.0,126.0,0.0,645.0,126.0,0.0,617.0,126.0,0.0],k,c;for(k=0;k<DASH.length;k+=3){c=P(DASH[k],DASH[k+1]);var d=B(3.2,.02,.2,c[0],.26,c[1],dl);d.rotation.y=-DASH[k+2];d.userData.name='Осевая разметка';}
/* ===== ОБЪЕКТ: серое здание на бетонной плите (квартал слева-вверху от правого кольца) ===== */
(function(){
var hh=null;HOLES.forEach(function(h){var mx=1e9,my=1e9,i;for(i=0;i<h.length;i+=2){mx=Math.min(mx,h[i]);my=Math.min(my,h[i+1]);}if(Math.abs(mx-561)<8&&Math.abs(my-141)<8)hh=h;});
if(!hh)return;
var cC=document.createElement('canvas');cC.width=cC.height=256;(function(x){x.fillStyle='#a9a9a6';x.fillRect(0,0,256,256);nzc(x,256,256,3500,.1);x.fillStyle='rgba(60,60,55,.18)';x.fillRect(0,0,256,2);x.fillRect(0,0,2,256);})(cC.getContext('2d'));
var tC=new THREE.CanvasTexture(cC);tC.wrapS=tC.wrapT=THREE.RepeatWrapping;tC.encoding=THREE.sRGBEncoding;tC.repeat.set(1/6,1/6);
var conc=new THREE.MeshStandardMaterial({map:tC,roughness:.95});
var sp=new THREE.Shape(pts(hh)),pg=new THREE.ExtrudeGeometry(sp,{depth:.28,bevelEnabled:false});pg.rotateX(-Math.PI/2);var pm=new THREE.Mesh(pg,conc);pm.userData.name='Бетонная плита квартала';G.add(pm);
var c=P(669,224),bx=c[0],bz=c[1]+2.5;
/* Серое здание серно-кислотного цеха: корпус, кровля, стальная лестничная башня, двери с площадками, контейнер.
   Локальные оси: x на восток, z на юг (фасад с башней), y вверх; начало - центр здания на уровне плиты. */
function addGrayBuilding(THREE, parent, mkCanvas){
var BG=new THREE.Group();parent.add(BG);var cur=BG;function part(n){cur=new THREE.Group();cur.name=n;BG.add(cur);return cur;}
var W=44,D=34,H=34;
var LVt=H/9,LB=LVt,LM=5*LVt,LT=7*LVt,DW=4.3,DH=4.05,DCX=18.7,DX0=DCX-DW/2,DX1=DCX+DW/2;   /* уровни дверей = площадки башни; проём 4.3x3.1 по оригиналу */
var MC={};function mat(c,r,m){var k=c+'_'+r+'_'+m;return MC[k]||(MC[k]=new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m||0}));}
var teal=mat(0xc9ccce,.6,.3),grn=mat(0xf2c200,.5,.2),red=mat(0xb01a1a,.6,.1),frame=mat(0x2c2f31,.7,.2),plinth=mat(0x3d4042,.9,0),
    grate=mat(0x797e81,.6,.4),conc=mat(0x8f8f8b,.95,0),dark=mat(0x1f2224,.8,.1),steelG=mat(0x8a9094,.5,.5),cont=mat(0x1b7a25,.55,.2),contD=mat(0x14611d,.6,.2);
function tex(w,h,fn,rx,ry){var c=mkCanvas();c.width=w;c.height=h;fn(c.getContext('2d'),w,h);var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.repeat.set(rx,ry);return t;}
function noise(x,w,h,n,a){for(var i=0;i<n;i++){var v=(Math.random()*255)|0;x.fillStyle='rgba('+v+','+v+','+v+','+a+')';x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2);}}
var WMC={};function wallMat(rx,ry){var key=rx.toFixed(2)+'_'+ry.toFixed(2);if(WMC[key])return WMC[key];return WMC[key]=new THREE.MeshStandardMaterial({roughness:.85,metalness:.05,map:tex(128,128,function(x,w,h){x.fillStyle='#ecedea';x.fillRect(0,0,w,h);noise(x,w,h,900,.03);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,0,1.5,h);x.fillRect(0,0,w,1.5);x.fillStyle='rgba(0,0,0,.05)';x.fillRect(2,0,1,h);x.fillRect(w/2,0,1,h);x.fillStyle='rgba(0,0,0,.08)';x.fillRect(0,h/2,w,1);},rx,ry)});}
function roofMat(rx,ry){return new THREE.MeshStandardMaterial({roughness:.9,metalness:.05,map:tex(128,128,function(x,w,h){x.fillStyle='#6a6e70';x.fillRect(0,0,w,h);noise(x,w,h,1800,.1);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,0,w,1.5);x.fillRect(0,0,1.5,h);},rx,ry)});}
function louvMat(col){return new THREE.MeshStandardMaterial({roughness:.6,metalness:.3,map:tex(32,32,function(x,w,h){x.fillStyle=col[0];x.fillRect(0,0,w,h);x.fillStyle=col[1];for(var i=0;i<h;i+=4)x.fillRect(0,i,w,2);},1,1)});}
function gratMat(rx,ry){return new THREE.MeshStandardMaterial({roughness:.6,metalness:.5,map:tex(32,32,function(x,w,h){x.fillStyle='#4c5154';x.fillRect(0,0,w,h);x.fillStyle='#8d9498';for(var i=0;i<w;i+=4){x.fillRect(i,0,2,h);}x.fillRect(0,0,w,2);},rx,ry)});}
function bb(w,h,d,x,y,z,m){var g=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);g.position.set(x,y+h/2,z);cur.add(g);return g;}
function cy(x,y,z,r,h,m,n,rotZ,rotX){var g=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,n||16),m);g.position.set(x,y+h/2,z);if(rotZ)g.rotation.z=rotZ;if(rotX)g.rotation.x=rotX;cur.add(g);return g;}
function strut(a,b,t,m,t2){var d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),g=new THREE.Mesh(new THREE.BoxGeometry(t,L,t2||t),m);g.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());cur.add(g);return g;}
function pipe(a,b,r,m,n){var d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),g=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,n||8),m);g.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);g.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());cur.add(g);return g;}
/* трубчатые перила: стойки, верхний и средний поручни, бортовая планка; линии только вдоль осей */
function railing(x1,z1,x2,z2,yb){var L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/1.25)),i,t;
for(i=0;i<=n;i++){t=i/n;cy(x1+(x2-x1)*t,yb,z1+(z2-z1)*t,.03,1.1,grn,6);}
pipe([x1,yb+1.1,z1],[x2,yb+1.1,z2],.03,grn);pipe([x1,yb+.55,z1],[x2,yb+.55,z2],.02,grn);
if(x1===x2)bb(.02,.12,Math.abs(z2-z1),x1,yb,(z1+z2)/2,grn);else bb(Math.abs(x2-x1),.12,.02,(x1+x2)/2,yb,z1,grn);}
/* двутавры: колонна, балки по x и по z */
function icol(x,z,h){bb(.06,h,.4,x,0,z,teal);bb(.4,h,.05,x,0,z-.175,teal);bb(.4,h,.05,x,0,z+.175,teal);}
function ibx(x0,x1,y,z,h){var L=x1-x0,cx=(x0+x1)/2;bb(L,h-.06,.05,cx,y+.03,z,teal);bb(L,.03,.26,cx,y,z,teal);bb(L,.03,.26,cx,y+h-.03,z,teal);}
function ibz(z0,z1,y,x,h){var L=z1-z0,cz=(z0+z1)/2;bb(.05,h-.06,L,x,y+.03,cz,teal);bb(.26,.03,L,x,y,cz,teal);bb(.26,.03,L,x,y+h-.03,cz,teal);}
part('Здание: корпус');/* ===== корпус ===== */
var wE=wallMat(D/6,H/6),wW=wallMat(D/6,H/6),wS=wallMat(W/6,H/6),wN=wallMat(W/6,H/6),rf=roofMat(W/6,D/6);
/* --- пустотелый корпус: стены 0.5 м, вход на южном фасаде, 4 этажа внутри --- */
var T=.5,IX=W/2-T,IZ=D/2-T,EN0=-2,EN1=2,ENH=4.5;
function wallBox(w,h,d,x,y,z,m){var g=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);g.position.set(x,y+h/2,z);cur.add(g);return g;}
var NDC=[-12.4,-6.2,.17,6.29,12.38,18.47],NDW=4.16,NDH=5.9;   /* шесть ворот на северной стене, по оригиналу */
(function(){var pv=-W/2;NDC.forEach(function(c){var x0=c-NDW/2;wallBox(x0-pv,H,T,(pv+x0)/2,0,-D/2+T/2,wN);pv=c+NDW/2;});wallBox(W/2-pv,H,T,(pv+W/2)/2,0,-D/2+T/2,wN);wallBox(W,H-NDH,T,0,NDH,-D/2+T/2,wN);})();
wallBox(T,H,9.3+IZ,W/2-T/2,0,(-IZ+9.3)/2,wE);wallBox(T,LT,IZ-9.3,W/2-T/2,0,(9.3+IZ)/2,wE);   /* восточная: ниже отметки балкона сплошная */
/* западная стена с проёмами по оригиналу: z от севера (-) к югу (+), y от земли */
var WO=[[4.7,8,25.2,27.5],[-.9,.4,11,13.2],[2.45,5.15,10.9,13],[-4.7,-2.7,6.35,8.15],[-.55,1.2,6.2,8],[3.6,5.3,6.1,7.9],[6.45,8.45,6.85,8.6],[-6.2,-5,0,1.8],[-2.45,-1.25,0,1.8]];
(function(){var zs=[-IZ,IZ];WO.forEach(function(o){zs.push(o[0],o[1]);});zs.sort(function(a,b){return a-b;});
 for(var i=0;i<zs.length-1;i++){var za=zs[i],zb=zs[i+1];if(zb-za<.001)continue;var mid=(za+zb)/2,y=0;
  WO.filter(function(o){return o[0]<=mid&&o[1]>=mid;}).sort(function(a,b){return a[2]-b[2];}).forEach(function(o){if(o[2]>y+.001)wallBox(T,o[2]-y,zb-za,-W/2+T/2,y,mid,wW);y=o[3];});
  if(y<H-.001)wallBox(T,H-y,zb-za,-W/2+T/2,y,mid,wW);}})();
wallBox(36,H,T,-4,0,D/2-T/2,wS);                        /* южная стена x -22..14 */
/* южная стена x 14..22: три двери на отметках LB и LM, выше LT открытый балкон */
function dwall(y0,y1){if(y1-y0>.01)wallBox(8,y1-y0,T,18,y0,D/2-T/2,wS);}
function dsides(L){wallBox(DX0-14,DH,T,(14+DX0)/2,L,D/2-T/2,wS);wallBox(22-DX1,DH,T,(DX1+22)/2,L,D/2-T/2,wS);}
dwall(0,LB);dsides(LB);dwall(LB+DH,LM);dsides(LM);dwall(LM+DH,LT);
part('Здание: перекрытия и пол');
var fl=mat(0x6b6f71,.95,0),ceil=mat(0x7a7e80,.95,0),LV4=[.3,3*LVt,5*LVt,7*LVt];
var SX0=-19,SX1=-13,SZ0=7,SZ1=16;
function slab(x0,x1,z0,z1,y,t){if(x1-x0<.01||z1-z0<.01)return;wallBox(x1-x0,t,z1-z0,(x0+x1)/2,y-t,(z0+z1)/2,fl);}
slab(-IX,IX,-IZ,IZ,.3,.3);   /* плита первого этажа */
LV4.slice(1).forEach(function(L){slab(-IX,SX0,-IZ,IZ,L,.4);slab(SX1,IX,-IZ,IZ,L,.4);slab(SX0,SX1,-IZ,SZ0,L,.4);slab(SX0,SX1,SZ1,IZ,L,.4);
 railing(SX0,SZ0,SX1,SZ0,L);railing(SX0,SZ0,SX0,SZ1,L);railing(SX1,SZ0,SX1,12,L);});
/* плита кровли с траншеей вентиляции у северной кромки */
var TX0=1.5,TX1=20,TZ1=-13.5,RM=[ceil,ceil,rf,ceil,ceil,ceil];
wallBox(14+IX,.5,IZ-TZ1,(-IX+14)/2,H-.5,(TZ1+IZ)/2,RM);wallBox(IX-14,.5,9.3-TZ1,(IX+14)/2,H-.5,(TZ1+9.3)/2,RM);   /* без юго-восточного угла */
wallBox(TX0+IX,.5,TZ1+IZ,(-IX+TX0)/2,H-.5,(-IZ+TZ1)/2,RM);wallBox(IX-TX1,.5,TZ1+IZ,(IX+TX1)/2,H-.5,(-IZ+TZ1)/2,RM);
wallBox(TX1-TX0,.3,TZ1+IZ,(TX0+TX1)/2,H-1.5,(-IZ+TZ1)/2,ceil);                 /* дно траншеи */
wallBox(TX1-TX0,1.2,.3,(TX0+TX1)/2,H-1.5,TZ1-.15,ceil);                          /* южная стенка траншеи */
wallBox(.3,1.2,TZ1+IZ,TX0+.15,H-1.5,(-IZ+TZ1)/2,ceil);wallBox(.3,1.2,TZ1+IZ,TX1-.15,H-1.5,(-IZ+TZ1)/2,ceil);
part('Угловой балкон (юго-восток, отм. '+LT.toFixed(1)+' м)');
wallBox(8,.4,T,18,LT-.4,D/2-T/2,fl);wallBox(T,.4,IZ-9.3,W/2-T/2,LT-.4,(9.3+IZ)/2,fl);   /* пол балкона на месте стен */
wallBox(T,H-LT,IZ-9.3,14-T/2,LT,(9.3+IZ)/2,wE);                                           /* стена, замыкающая здание, x=14 */
wallBox(DX0-14,H-LT,T,(14+DX0)/2,LT,9.3-T/2,wE);wallBox(21.5-DX1,H-LT,T,(DX1+21.5)/2,LT,9.3-T/2,wE);wallBox(7.5,H-LT-DH,T,17.75,LT+DH,9.3-T/2,wE);   /* стена z=9.3 с проёмом двери */
bb(.12,DH+.1,.2,DX0-.05,LT,9.3-.1,frame);bb(.12,DH+.1,.2,DX1+.05,LT,9.3-.1,frame);bb(DW+.3,.2,.2,DCX,LT+DH,9.3-.1,frame);bb(DW,.45,.35,DCX,LT+DH+.2,9.3+.2,red);   /* рама и короб рулонных ворот, полотна нет */
railing(15.5,D/2-.15,22,D/2-.15,LT);railing(W/2-.15,9.3,W/2-.15,D/2,LT);
part('Здание: колонны и перегородки');
var cm=mat(0x8a8d8e,.9,0),pw=mat(0x73777a,.9,0);
[-7,4,15].forEach(function(cx){[-10,0,10].forEach(function(cz){wallBox(.7,(cx===15&&cz===10)?LT-.5:H-.5,.7,cx,.3,cz,cm);});});
LV4.forEach(function(L,ix){var top=ix<3?LV4[ix+1]-.4:H-.5;
 wallBox(11,top-L,.25,15.5,L,-6,pw);wallBox(.25,top-L,8,10,L,-10,pw);   /* перегородка и стена помещения */
 for(var q=0;q<5;q++)wallBox(1,2.1,.6,-8+q*1.15,L,-IZ+.4,pw);              /* шкафы вдоль северной стены */
 for(var q2=0;q2<6;q2++)wallBox(.2,.08,2.6,-14+q2*6.5-(q2>2?4:0)+3,top-.1,0,mat(0xf2f4ee,.5,0));   /* светильники */
});
part('Здание: внутренняя лестница');
var stm=gratMat(1,1),stt=mat(0x2c3a3d,.6,.4);
for(var f=0;f<3;f++){var L0=LV4[f],L1=LV4[f+1],hh=(L1-L0)/2,n=Math.round(hh/.18),rs=hh/n,zs=15,xa=SX0+1.25,xb=SX1-1.25;
 for(var j=0;j<n;j++){wallBox(2.3,.06,.26,xa,L0+(j+1)*rs-.06,zs-(j+.5)*.26,stm);}
 var zl=zs-n*.26;wallBox(SX1-SX0,.12,zl-SZ0,(SX0+SX1)/2,L0+hh-.12,(SZ0+zl)/2,stm);
 for(var j2=0;j2<n;j2++){wallBox(2.3,.06,.26,xb,L0+hh+(j2+1)*rs-.06,zl+(j2+.5)*.26,stm);}
 strut([xa-1.1,L0,zs],[xa-1.1,L0+hh,zl],.06,stt,.3);strut([xa+1.1,L0,zs],[xa+1.1,L0+hh,zl],.06,stt,.3);
 strut([xb-1.1,L0+hh,zl],[xb-1.1,L1,zs],.06,stt,.3);strut([xb+1.1,L0+hh,zl],[xb+1.1,L1,zs],.06,stt,.3);
 wallBox(SX1-SX0,.12,SZ1-zs,(SX0+SX1)/2,L1-.12,(zs+SZ1)/2,stm);
}
/* вход: рамка проёма */
WO.forEach(function(o){var zc=(o[0]+o[1])/2,w=o[1]-o[0],h=o[3]-o[2],xx=-W/2-.08;   /* рамы западных проёмов */
 bb(.2,.12,w+.24,xx,o[3],zc,frame);if(o[2]>0)bb(.2,.12,w+.24,xx,o[2]-.12,zc,frame);bb(.2,h,.12,xx,o[2],o[0]-.06,frame);bb(.2,h,.12,xx,o[2],o[1]+.06,frame);});
[[-3.4,-1.4,11.95,13.5],[-5.5,-3.2,4.45,6.35],[.4,2.8,4.3,6.2]].forEach(function(r){bb(.1,r[3]-r[2],r[1]-r[0],-W/2-.05,r[2],(r[0]+r[1])/2,lg);});   /* три жалюзи на западной стене */
var cn=mat(0xbdbdb9,.85,.05);bb(.4,1.1,D+.2,-W/2-.1,H-1.1,0,cn);bb(.3,.9,D+.1,-W/2-.1,0,0,cn);   /* серый карниз и цоколь */
bb(.7,.06,1.2,-W/2-.7,0,.1,mat(0xffffff,.8,0));                                  /* белая плитка у стены */
NDC.forEach(function(c){   /* рама, средняя стойка, импост и жалюзи двух створок; полотна сплошного нет, видно внутрь */
 bb(.2,NDH,.25,c-NDW/2-.1,0,-D/2-.1,frame);bb(.2,NDH,.25,c+NDW/2+.1,0,-D/2-.1,frame);bb(.14,NDH,.2,c,0,-D/2-.1,frame);bb(NDW+.4,.2,.25,c,NDH,-D/2-.1,frame);bb(NDW,.14,.2,c,4.3,-D/2-.1,frame);
 for(var s=0;s<2;s++){var lx=c+(s?.07:-.07)+(s?1:-1)*(NDW/4-.04),lw2=NDW/2-.14;for(var yy=.4;yy<4.2;yy+=.3)bb(lw2,.05,.08,lx,yy,-D/2-.06,lg);for(yy=4.5;yy<NDH-.1;yy+=.3)bb(lw2,.05,.08,lx,yy,-D/2-.06,lg);}
 [-.95,.95].forEach(function(dx){bb(.32,.16,3.6,c+dx,0,-D/2-1.9,teal);});   /* два бирюзовых швеллера-направляющих перед воротами */
});
/* цоколь по периметру */
bb(W+.3,.6,.15,0,0,D/2+.07,plinth);bb(W+.3,.6,.15,0,0,-D/2-.07,plinth);bb(.15,.6,D,W/2+.07,0,0,plinth);bb(.15,.6,D,-W/2-.07,0,0,plinth);
part('Здание: кровля');/* ===== кровля ===== */
var rp=mat(0x4c4f51,.85,.05),rp2=mat(0x6a6e70,.85,.05);
/* парапет по периметру: 1.2 м, северный и часть остальных сегментов повышены ступенями */
var PH=1.2;
bb(36,PH,.5,-4,H,D/2-.25,rp2);bb(.5,PH,D-1,-W/2+.25,H,0,rp2);bb(W+.2,PH,.5,0,H,-D/2+.25,rp2);
bb(.5,PH,26.3,W/2-.25,H,-3.85,rp2);                      /* восточный парапет до выреза */
bb(8,PH,.5,18,H,9.05,rp2);bb(.5,PH,IZ-9.3,13.75,H,(9.3+IZ)/2,rp2);   /* парапет по границе выреза */
/* вентиляционные решётки в траншее: четыре белые панели на северной стенке */
var lw=louvMat(['#e6eaec','#8f969a']);for(var li=0;li<4;li++)bb(3.2,1.1,.08,4.5+li*4.5,H-1.3,-IZ+.05,lw);
bb(13,.05,.9,12,H+.01,-11.8,red);bb(13.6,.07,.18,12,H+.01,-12.35,frame);bb(13.6,.07,.18,12,H+.01,-11.25,frame);   /* длинный красный лоток */
bb(.35,.12,7.4,19.3,H,-5.3,rp2);bb(.35,.12,5.5,18.4,H,-5.2,rp2);                                           /* две длинные низкие планки */
bb(2.4,.25,1.0,11.9,H,-8.8,rp2);bb(2.9,.25,1.0,11,H,-6.6,rp2);                                              /* два небольших люка */
cy(-9.5,H,-8.4,.55,.08,dark,24);cy(-9.5,H+.08,-8.4,.42,.02,mat(0x777b7d,.8,.2),24);                         /* круглый люк */
part('Здание: стены, жалюзи, вентиляторы');/* ===== стены: детали ===== */
var lg=louvMat(['#9aa0a3','#e2e6e8']),lg2=louvMat(['#6c7174','#aab1b5']);
/* южный фасад слева от башни: координаты сняты с оригинала по долям ширины и высоты фасада */
var fx=function(px){return -22+44*(px-110)/775;},fy=function(py){return H*(640-py)/602;};
var gl=mat(0x2d4f63,.25,.5),fr=mat(0xcfd3d4,.6,.2),hole=mat(0x0e0f10,.9,0),grl=louvMat(['#2c2f31','#8d9498']),pw2=mat(0xd8d8d4,.5,.1);
function winL(px,py,w,h){bb(w+.2,h+.2,.1,fx(px)+w/2,fy(py)-h-.1,D/2+.05,fr);bb(w,h,.12,fx(px)+w/2,fy(py)-h,D/2+.07,gl);}
function grille(px,py,w,h,m){bb(w+.12,h+.12,.1,fx(px),fy(py)-(h+.12)/2,D/2+.05,frame);bb(w,h,.14,fx(px),fy(py)-h/2,D/2+.1,m);}
winL(148,125,2.8,1.6);winL(475,125,2.8,1.6);                                  /* два окна у верха */
[190,295,390,541,622].forEach(function(py){cy(fx(408),fy(py)-.04,D/2+.03,.3,.08,hole,16,0,Math.PI/2);});   /* пять круглых отверстий */
grille(470,361,1.4,1.6,grl);grille(502,361,1.4,1.6,grl);grille(467,485,1.5,1.6,grl);grille(517,485,1.5,1.6,grl);   /* решётки радиаторов */
grille(363,318,1.9,1.5,lg);grille(398,318,1.9,1.5,lg);grille(475,591,2.1,1.6,lg);grille(521,591,2.1,1.6,lg);       /* жалюзи */
cy(fx(125),0,D/2+.1,.08,H-1.4,pw2,10);cy(fx(335),0,D/2+.1,.08,H-1.4,pw2,10);   /* две тонкие вертикальные трубы */
bb(.1,2,2.4,-W/2-.03,5,2,lg2);bb(.1,2,2.4,-W/2-.03,5,-4,lg2);bb(.1,1.6,2,-W/2-.03,13,-2,lg2);  /* западная стена */
bb(1.4,.9,.1,-W/2+3,17,D/2+.05,frame);   /* лючок */

/* водосточные трубы: северный и южный фасады */
[21.2,3.3,-9.1,-21.2].forEach(function(x){cy(x,0,-D/2-.1,.08,H-.4,steelG,10);bb(.25,.12,.2,x,H-1.5,-D/2-.1,steelG);});   /* четыре тонкие трубы, по оригиналу */

[6.29,.17,-6,-12.16].forEach(function(x){bb(3.7,2.3,.1,x,28.45*H/34,-D/2-.05,lg);});   /* четыре жалюзи под кровлей */
[12.79,-12.5].forEach(function(x){bb(2.3,2.2,.1,x,15.3*H/34,-D/2-.05,lg);});                  /* две средние жалюзи */
(function(){var dk=mat(0x151617,.9,0),rd=mat(0xe03030,.35,.1);[19.53,17.45,13.44,11.36,7.35,5.22,1.2,-.88,-5.09,-7.27,-11.23,-13.31].forEach(function(x,i){cy(x,8.9*H/34-.04,-D/2-.03,.43,.08,i<6?dk:rd,20,0,Math.PI/2);});})();   /* круглые отверстия над воротами: первые шесть тёмные, дальше красные */

/* ===== стальная лестничная башня ===== */
var tx=9.1,tz=19.8,hx=4.2,hz=2.5,TH=H,LV=LVt,ET=tx+hx,gus=function(x,y,z,onX){if(onX)bb(.04,.5,.5,x,y-.25,z,teal);else bb(.5,.5,.04,x,y-.25,z,teal);};
part('Башня: колонны с базовыми плитами');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(c){var x=tx+c[0]*hx,z=tz+c[1]*hz;icol(x,z,TH+.6);bb(1.0,.14,1.0,x,0,z,steelG);
 [[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]].forEach(function(o){cy(x+o[0],.14,z+o[1],.035,.22,steelG,8);bb(.1,.05,.1,x+o[0]-.05,.36,z+o[1]-.05,steelG);});
 bb(.04,.5,.4,x-.24,.14,z,steelG);bb(.04,.5,.4,x+.24,.14,z,steelG);});
var k,y,i;
for(k=1;k<=9;k++){y=k*LV;var y0=y-LV;part('Башня: ярус '+k+' (ригели и раскосы)');
 ibx(tx-hx-.25,tx+hx+.25,y-.32,tz+hz,.32);ibx(tx-hx-.25,tx+hx+.25,y-.32,tz-hz,.32);ibz(tz-hz,tz+hz,y-.32,tx+hx,.32);ibz(tz-hz,tz+hz,y-.32,tx-hx,.32);ibx(tx-hx,tx+hx,y-.28,tz,.22);
 /* раскосы из труб с косынками */
 pipe([tx-hx,y0+.2,tz+hz+.05],[tx+hx,y-.35,tz+hz+.05],.07,teal);pipe([tx+hx,y0+.2,tz+hz+.05],[tx-hx,y-.35,tz+hz+.05],.07,teal);
 pipe([tx-hx,y0+.2,tz-hz-.05],[tx+hx,y-.35,tz-hz-.05],.065,teal);
 pipe([tx+hx+.05,y0+.2,tz-hz],[tx+hx+.05,y-.35,tz+hz],.065,teal);pipe([tx-hx-.05,y0+.2,tz+hz],[tx-hx-.05,y-.35,tz-hz],.065,teal);
 gus(tx-hx,y0+.55,tz+hz+.05,false);gus(tx+hx,y0+.55,tz+hz+.05,false);gus(tx-hx,y-.1,tz+hz+.05,false);gus(tx+hx,y-.1,tz+hz+.05,false);
 gus(tx+hx+.05,y0+.55,tz-hz,true);gus(tx+hx+.05,y-.1,tz+hz,true);gus(tx-hx-.05,y0+.55,tz+hz,true);gus(tx-hx-.05,y-.1,tz-hz,true);
}
/* марши: k-й марш от отметки k*LV к (k+1)*LV; чётные на восток, нечётные на запад */
var N=17,rise=LV/N,run=(2*hx-2.8)/N,gst=gratMat(1,1);
for(k=0;k<9;k++){part('Башня: марш '+(k+1)+' с площадкой, отм. '+(k*LV).toFixed(1)+'-'+((k+1)*LV).toFixed(1)+' м');var east=(k%2===0),x0=east?tx-hx+1.4:tx+hx-1.4,dir=east?1:-1,zl=tz+(east?-.8:.8),yb=k*LV,x1=x0+dir*N*run;
 for(i=0;i<N;i++){var xs=x0+dir*(i+.5)*run;bb(run+.03,.05,1.1,xs,yb+(i+1)*rise-.05,zl,gst);bb(.02,rise,1.1,x0+dir*i*run,yb+i*rise,zl,steelG);}
 [-.62,.62].forEach(function(o){strut([x0,yb,zl+o],[x1,yb+LV,zl+o],.07,teal,.3);pipe([x0,yb+1.05,zl+o],[x1,yb+LV+1.05,zl+o],.028,grn);pipe([x0,yb+.55,zl+o],[x1,yb+LV+.55,zl+o],.018,grn);for(var p=0;p<=4;p++){var t=p/4;cy(x0+(x1-x0)*t,yb+LV*t,zl+o,.028,1.05,grn,6);}});
 var ly=(k+1)*LV,lx=east?tx+hx-.7:tx-hx+.7;
 bb(1.4,.08,2*hz-.2,lx,ly-.08,tz,gratMat(1,3));
 var ox=east?tx+hx:tx-hx,ix=east?tx+hx-1.4:tx-hx+1.4;
 if(k===6)railing(ox,18.7,ox,tz+hz-.15,ly);else if(k===4||k===0)railing(ox,20.4,ox,tz+hz-.15,ly);else railing(ox,tz-hz+.15,ox,tz+hz-.15,ly);   /* на отм. 21 в восточном ограждении проход к балкону */railing(ix,tz+hz-.15,ox,tz+hz-.15,ly);railing(ix,tz-hz+.15,ox,tz-hz+.15,ly);
}
part('Башня: верхняя площадка, отм. '+TH+' м');bb(2*hx,.1,2*hz,tx,TH-.1,tz,gratMat(4,2));
railing(tx-hx,tz+hz,tx+hx,tz+hz,TH);railing(tx-hx,tz-hz,tx+hx,tz-hz,TH);railing(tx-hx,tz-hz,tx-hx,tz+hz,TH);railing(tx+hx,tz-hz,tx+hx,tz+hz,TH);
part('Мостик от башни к балкону, отм. '+LT.toFixed(1)+' м');
bb(15.5-ET,.1,1.6,(ET+15.5)/2,LT-.1,17.8,gratMat(3,1));ibx(ET,15.5,LT-.5,17.15,.4);ibx(ET,15.5,LT-.5,18.45,.4);ibz(17.15,18.45,LT-.45,15.4,.3);
railing(ET,18.6,15.5,18.6,LT);railing(15.5,17.0,15.5,18.6,LT);   /* северная сторона открыта на балкон */
var PX1=21.6;
function dplat(L,low){part('Дверь с площадкой, отм. '+L.toFixed(1)+' м');
 bb(PX1-ET,.12,3.2,(ET+PX1)/2,L-.12,18.6,gratMat(6,2));ibx(ET,PX1,L-.5,17.15,.38);ibx(ET,PX1,L-.5,20.05,.38);ibz(17.15,20.05,L-.5,PX1-.1,.3);
 if(low)[[ET+4,20.0],[PX1-.3,20.0],[PX1-.3,17.3]].forEach(function(p){cy(p[0],0,p[1],.07,L-.5,teal,8);});
 else [DCX-2,DCX+2].forEach(function(x){pipe([x,L-.5,19.9],[x,L-2.4,17.1],.07,teal);});
 railing(ET,20.2,PX1,20.2,L);railing(PX1,17.0,PX1,20.2,L);
 bb(.12,DH+.1,.2,DX0-.05,L,D/2+.1,frame);bb(.12,DH+.1,.2,DX1+.05,L,D/2+.1,frame);bb(DW+.3,.2,.2,DCX,L+DH,D/2+.1,frame);bb(DW,.45,.35,DCX,L+DH+.2,D/2+.2,red);}   /* рама и короб рулонных ворот, полотна нет */
dplat(LM,false);dplat(LB,true);
part('Контейнер');cur.position.x=3.6;/* ===== контейнер на плите ===== */
bb(10.6,.25,3.6,-16,0,21.5,conc);
bb(9.6,2.5,2.8,-16,.25,21.5,cont);bb(9.2,.5,2.2,-16,2.75,21.5,cont);
for(i=0;i<20;i++)bb(.05,2.4,.05,-20.6+i*.5,.3,20.07,contD);
bb(.06,2.3,2.7,-11.18,.3,21.5,contD);bb(.06,2.3,2.7,-20.82,.3,21.5,contD);
/* ===== сборка: в каждой части одинаковый материал -> один объект; имя части сохраняется ===== */
BG.children.slice().forEach(function(P){if(!P.isGroup)return;var by={};
 P.children.slice().forEach(function(m){if(!m.isMesh)return;if(Array.isArray(m.material)){m.userData.name=P.name;return;}(by[m.material.uuid]=by[m.material.uuid]||[]).push(m);});
 Object.keys(by).forEach(function(id){var L=by[id],n=0,gs=[];L.forEach(function(m){m.updateMatrix();var g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrix);gs.push(g);n+=g.attributes.position.count;});
  var p=new Float32Array(n*3),q=new Float32Array(n*3),u=new Float32Array(n*2),o=0;
  gs.forEach(function(g){p.set(g.attributes.position.array,o*3);q.set(g.attributes.normal.array,o*3);u.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count;g.dispose();});
  var G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.BufferAttribute(p,3));G2.setAttribute('normal',new THREE.BufferAttribute(q,3));G2.setAttribute('uv',new THREE.BufferAttribute(u,2));
  var M2=new THREE.Mesh(G2,L[0].material);M2.userData.name=P.name;L.forEach(function(m){P.remove(m);m.geometry.dispose();});P.add(M2);});});
return BG;}
/* Блок серно-кислотного цеха (из старой модели WAC01, утверждён): каркас, 6 резервуаров, 2 скруббера, трубы, лестницы, эстакада.
   Код старой модели с минимальными заменами; локальные координаты старые (около x -297, z 622), группа потом масштабируется и ставится на площадку. */
function addTankComplex(THREE, parent){
var S=new THREE.Group();parent.add(S);var MC={};var yl;
function mat(c,r,m){var k=c+'_'+r+'_'+m;if(MC[k])return MC[k];return MC[k]=new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m||0});}
function sh(g,p){(p||S).add(g);return g;}
yl=mat(0xf2c200,.5,.2);
function B(w,h,d,x,y,z,m){var g=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);g.position.set(x,y+h/2,z);return sh(g);}
function C(rt,rb,h,x,y,z,m,seg){var g=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||24),m);g.position.set(x,y+h/2,z);return sh(g);}
function SP(r,x,y,z,m,sy){var g=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),m);g.position.set(x,y,z);g.scale.y=sy||1;return sh(g);}
var document={getElementById:function(){return {};}};
/* объект на площадке 5: каркас, 6 резервуаров, 2 скруббера, эстакада к зданию */
try{(function(){
var cy=mat(0xc9ccce,.6,.3),bl=mat(0xeceff1,.14,.45),sb=mat(0xeceff1,.14,.45),gn=mat(0x16a02a,.6,.2),gk=mat(0x7d8284,.8,.2),gp=mat(0x8f9395,.85,0),cn=mat(0xbdbdb8,.95,0),bk=mat(0x1a1a1a,.9,0),pu=mat(0x6b2a8a,.8,0),V=THREE.Vector3,m,i,j,k,q;
function tube(a,b,r,mt){var dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.sqrt(dx*dx+dy*dy+dz*dz);if(L<1e-6)return null;var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,6),mt);c.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);c.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx/L,dy/L,dz/L));S.add(c);return c;}
function vc(x,y,z,r,h,mt,sg){var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,sg||16),mt);c.position.set(x,y+h/2,z);S.add(c);return c;}
function cone(x,y,z,rb,rt,h,mt){var c=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,20),mt);c.position.set(x,y+h/2,z);S.add(c);return c;}
function dome(x,y,z,r,hh,mt){var c=new THREE.Mesh(new THREE.SphereGeometry(r,20,8,0,Math.PI*2,0,Math.PI/2),mt);c.position.set(x,y,z);c.scale.y=hh/r;S.add(c);return c;}
function rail(x1,z1,x2,z2,y,st){var dx=x2-x1,dz=z2-z1,L=Math.sqrt(dx*dx+dz*dz),n=Math.max(1,Math.ceil(L/(st||2))),p;tube([x1,y+1,z1],[x2,y+1,z2],.035,yl);tube([x1,y+.5,z1],[x2,y+.5,z2],.03,yl);for(p=0;p<=n;p++)tube([x1+dx*p/n,y,z1+dz*p/n],[x1+dx*p/n,y+1,z1+dz*p/n],.03,yl);}
/* бетонная плита площадки 5 */
var xa=-313.1,xb=-277.75,za=595.55,zb=634.55,rr=4,sp=new THREE.Shape();sp.moveTo(xa+rr,-za);sp.lineTo(xb-rr,-za);sp.quadraticCurveTo(xb,-za,xb,-(za+rr));sp.lineTo(xb,-(zb-rr));sp.quadraticCurveTo(xb,-zb,xb-rr,-zb);sp.lineTo(xa+rr,-zb);sp.quadraticCurveTo(xa,-zb,xa,-(zb-rr));sp.lineTo(xa,-(za+rr));sp.quadraticCurveTo(xa,-za,xa+rr,-za);var pg=new THREE.ShapeGeometry(sp,12);pg.rotateX(-Math.PI/2);var pm=new THREE.Mesh(pg,cn);pm.position.y=.03;
/* каркас резервуаров */
var XS=[-286.4,-293.2,-299.8,-307.3],ZS=[613.8,620.3,624.8,631.5],LV=[3,8.5,13.5,17.5];
XS.forEach(function(x){ZS.forEach(function(z){tube([x,0,z],[x,18.2,z],.27,cy);B(.9,.1,.9,x-.45,0,z-.45,gk);});});
LV.forEach(function(y,li){
ZS.forEach(function(z){tube([XS[0],y,z],[XS[3],y,z],.2,cy);});XS.forEach(function(x){tube([x,y,ZS[0]],[x,y,ZS[3]],.2,cy);});
B(20.9,.1,4.5,-296.85,y-.05,622.55,gp);B(1,.1,17.7,XS[0]-.5,y-.05,622.65,gp);B(1,.1,17.7,XS[3]+.5,y-.05,622.65,gp);B(20.9,.1,.8,-296.85,y-.05,ZS[0]+.4,gp);B(20.9,.1,.8,-296.85,y-.05,ZS[3]-.4,gp);
rail(XS[0],ZS[0],XS[3],ZS[0],y+.05,2.6);rail(XS[0],ZS[3],XS[3],ZS[3],y+.05,2.6);rail(XS[0],ZS[0],XS[0],ZS[3],y+.05,2.6);rail(XS[3],ZS[0],XS[3],ZS[3],y+.05,2.6);
if(li<3){var y2=LV[li+1];
ZS.forEach(function(z){for(i=0;i<3;i++){if((i+li)%2)tube([XS[i],y,z],[XS[i+1],y2,z],.14,cy);else tube([XS[i+1],y,z],[XS[i],y2,z],.14,cy);}});
XS.forEach(function(x){for(i=0;i<3;i++){if((i+li)%2)tube([x,y,ZS[i]],[x,y2,ZS[i+1]],.14,cy);else tube([x,y,ZS[i+1]],[x,y2,ZS[i]],.14,cy);}});}
});
[[XS[0],ZS[0]],[XS[0],ZS[3]],[XS[3],ZS[0]],[XS[3],ZS[3]]].forEach(function(p){tube([p[0],18.2,p[1]],[p[0],21.8,p[1]],.2,cy);});
tube([XS[0],21.8,ZS[0]],[XS[3],21.8,ZS[0]],.14,cy);tube([XS[0],21.8,ZS[3]],[XS[3],21.8,ZS[3]],.14,cy);
[XS[0],XS[1],XS[2],XS[3]].forEach(function(x){tube([x,21.8,ZS[0]],[x,21.8,ZS[3]],.12,cy);});
tube([XS[0],17.5,ZS[0]],[XS[3],21.8,ZS[0]],.08,cy);tube([XS[0],17.5,ZS[3]],[XS[3],21.8,ZS[3]],.08,cy);tube([XS[3],17.5,ZS[0]],[XS[3],21.8,ZS[3]],.08,cy);tube([XS[0],21.8,ZS[0]],[XS[0],17.5,ZS[3]],.08,cy);
/* резервуары */
var TX=[-289.8,-296.5,-303.2],TZ=[617.05,628.15];
TZ.forEach(function(zt,zi){TX.forEach(function(xt,xi){var an;vc(xt,4.4,zt,2.75,.2,sb,24);vc(xt,4.6,zt,2.7,12.2,bl,24);vc(xt,8,zt,2.78,.18,sb,24);vc(xt,11.5,zt,2.78,.18,sb,24);vc(xt,14.2,zt,2.78,.18,sb,24);dome(xt,16.8,zt,2.7,1.1,bl);vc(xt,17.7,zt,1,.35,bk,16);
for(q=0;q<4;q++){an=q*Math.PI/2+.6;vc(xt+Math.cos(an)*1.7,17.2,zt+Math.sin(an)*1.7,.35,1.5,bl,10);}
B(1.3,1.6,1.3,xt-2.1,17,zt,bl);if((xi===0&&zi===0)||(xi===2&&zi===1))vc(xt,16.4,zt,2.82,.4,gn,24);});});
/* колонны-скрубберы */
var SX=[-290,-302.1],SZ=607.4;
SX.forEach(function(xs,si){var a1,a2,y1,y2,N=0,an;vc(xs,0,SZ,2.2,1.2,gk,20);vc(xs,1.2,SZ,2.5,16,sb,28);vc(xs,6,SZ,2.58,.3,cy,28);vc(xs,10.5,SZ,2.58,.3,cy,28);vc(xs,14.5,SZ,2.58,.3,cy,28);dome(xs,17.2,SZ,2.5,1.4,sb);

for(q=0;q<N;q++){a1=q/N*Math.PI*3.4+si;a2=(q+1)/N*Math.PI*3.4+si;y1=2.4+q*13.5/N;y2=2.4+(q+1)*13.5/N;
tube([xs+Math.cos(a1)*3.7,y1+1,SZ+Math.sin(a1)*3.7],[xs+Math.cos(a2)*3.7,y2+1,SZ+Math.sin(a2)*3.7],.05,cy);tube([xs+Math.cos(a1)*3,y1,SZ+Math.sin(a1)*3],[xs+Math.cos(a2)*3,y2,SZ+Math.sin(a2)*3],.09,cy);
tube([xs+Math.cos(a1)*2.5,y1,SZ+Math.sin(a1)*2.5],[xs+Math.cos(a1)*3.7,y1,SZ+Math.sin(a1)*3.7],.1,gp);}});
/* переход скрубберы-каркас и платформа между ними */
[-293.4,-298.9].forEach(function(x){[601.4,610.2].forEach(function(z){tube([x,0,z],[x,9,z],.16,cy);});tube([x,8.5,601.4],[x,8.5,610.2],.12,cy);tube([x,13.5,609.9],[x,13.5,613.8],.12,cy);});
[601.4,610.2].forEach(function(z){tube([-293.4,8.5,z],[-298.9,8.5,z],.12,cy);});
B(4.2,.1,3.9,-296.15,13.45,611.85,gp);rail(-293.4,610.2,-298.9,610.2,8.5,2.5);rail(-293.4,601.4,-298.9,601.4,8.5,2.5);rail(-293.4,601.4,-293.4,610.2,8.5,2.5);
tube([-293.4,8.5,601.4],[-298.9,0,601.4],.07,cy);tube([-293.4,0,610.2],[-298.9,8.5,610.2],.07,cy);
/* малые ёмкости, насосы, блок */
var rl2=mat(0xf2c200,.5,.2),cft=mat(0xc4c7c8,.4,.5);
function rad(x,y,z,ang,len,r,mt){var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,10),mt),d=new THREE.Mesh(new THREE.CylinderGeometry(r*1.75,r*1.75,.07,12),cft),dv=new V(Math.cos(ang),0,Math.sin(ang)),q=new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),dv);
 c.quaternion.copy(q);d.quaternion.copy(q);c.position.set(x+dv.x*len/2,y,z+dv.z*len/2);d.position.set(x+dv.x*(len-.03),y,z+dv.z*(len-.03));sh(c);sh(d);}
[610,614,628].forEach(function(z){var x=(z>620?-315.6:-312.6),i,a,pa,px,pz,tr;
 C(1.5,1.5,3.1,x,0,z,bl,32);C(1.5,1.5,.12,x,0,z,gk,32);
 tr=new THREE.Mesh(new THREE.TorusGeometry(1.42,.13,8,32),bl);tr.rotation.x=Math.PI/2;tr.position.set(x,3.14,z);sh(tr);
 C(1.42,1.42,.1,x,3.14,z,bl,32);
 C(.2,.2,.55,x,3.2,z,bl,14);C(.33,.33,.08,x,3.7,z,cft,16);C(.12,.12,.4,x+.6,3.2,z-.55,bl,10);C(.2,.2,.06,x+.6,3.58,z-.55,cft,12);
 [.4,1.4,2.4,3.5,4.6,5.5].forEach(function(an,k){rad(x+Math.cos(an)*1.5,.35+.25*(k%2),z+Math.sin(an)*1.5,an,.38,.13,bl);});
 /* ограждение площадки с проёмом */
 var rg=new THREE.Mesh(new THREE.TorusGeometry(1.62,.03,6,40,Math.PI*1.7),rl2);rg.rotation.x=Math.PI/2;rg.position.set(x,4.2,z);rg.rotation.z=0;sh(rg);
 var rg2=new THREE.Mesh(new THREE.TorusGeometry(1.62,.03,6,40,Math.PI*1.7),rl2);rg2.rotation.x=Math.PI/2;rg2.position.set(x,3.7,z);sh(rg2);
 for(i=0;i<=10;i++){a=-i*Math.PI*1.7/10;px=x+Math.cos(-a)*1.62;pz=z+Math.sin(-a)*1.62;C(.03,.03,1.05,px,3.15,pz,rl2,6);}
});
var pt=mat(0xf2f4f5,.5,.3);
[600,603,606].forEach(function(z){var x0=-312.5;
 B(2.7,.14,1.0,x0,0,z,pt);B(.7,.4,.7,x0-.9,.14,z,pt);B(.6,.35,.6,x0+.2,.14,z,pt);
 m=C(.42,.42,1.2,x0-.85,.45,z,gn,20);m.rotation.z=Math.PI/2;m.position.set(x0-.85,.87,z);
 B(.4,.25,.45,x0-.9,1.28,z,pt);
 m=C(.28,.28,.55,x0-.05,.6,z,pt,14);m.rotation.z=Math.PI/2;m.position.set(x0-.05,.87,z);
 B(.8,.45,.55,x0+.15,.14,z,pt);
 m=C(.52,.52,.22,x0+.8,.4,z,cft,24);m.rotation.z=Math.PI/2;m.position.set(x0+.85,.87,z);
});

/* старая наклонная эстакада отключена
var _o=0;
[[-308.8,597.6],[-306.2,597.6],[-308.8,601.4],[-306.2,601.4]].forEach(function(p){tube([p[0],0,p[1]],[p[0],4.6,p[1]],.14,cy);});
[597.6,601.4].forEach(function(z){tube([-308.8,3.4,z],[-306.2,3.4,z],.1,cy);});[-308.8,-306.2].forEach(function(x){tube([x,3.4,597.6],[x,3.4,601.4],.1,cy);});
B(2.8,.1,4.2,-307.5,3.4,599.5,gp);rail(-308.8,601.4,-308.8,597.6,3.45,1.9);rail(-306.2,601.4,-306.2,597.6,3.45,1.9);rail(-308.8,601.4,-306.2,601.4,3.45,1.9);
var G0=[-307.5,3.5,599.5],G1=[-307.5,10.2,581.2],n=12,L,th,a,b,mid,P=function(t,dy){return [G0[0],G0[1]+(G1[1]-G0[1])*t+dy,G0[2]+(G1[2]-G0[2])*t];};
[-1.3,1.3].forEach(function(o){
tube([P(0,-.5)[0]+o,P(0,-.5)[1],P(0,-.5)[2]],[P(1,-.5)[0]+o,P(1,-.5)[1],P(1,-.5)[2]],.12,cy);tube([P(0,1.1)[0]+o,P(0,1.1)[1],P(0,1.1)[2]],[P(1,1.1)[0]+o,P(1,1.1)[1],P(1,1.1)[2]],.12,cy);tube([P(0,.4)[0]+o,P(0,.4)[1],P(0,.4)[2]],[P(1,.4)[0]+o,P(1,.4)[1],P(1,.4)[2]],.05,cy);
for(i=0;i<=n;i++){a=P(i/n,-.5);b=P(i/n,1.1);tube([a[0]+o,a[1],a[2]],[b[0]+o,b[1],b[2]],.07,cy);if(i<n){a=P(i/n,(i%2?1.1:-.5));b=P((i+1)/n,(i%2?-.5:1.1));tube([a[0]+o,a[1],a[2]],[b[0]+o,b[1],b[2]],.06,cy);}}});
for(i=0;i<=n;i++){a=P(i/n,-.5);tube([a[0]-1.3,a[1],a[2]],[a[0]+1.3,a[1],a[2]],.07,cy);}
L=Math.sqrt(Math.pow(G1[1]-G0[1],2)+Math.pow(G1[2]-G0[2],2));th=Math.atan2(G1[1]-G0[1],Math.abs(G1[2]-G0[2]));mid=P(.5,0);
m=B(2.6,.1,L,mid[0],mid[1]-.05,mid[2],gp);m.rotation.x=th;
[-.65,.65].forEach(function(o){m=B(.8,.18,L,mid[0]+o,mid[1]+.02,mid[2],bl);m.rotation.x=th;m=B(.06,.2,L,mid[0]+o+.43,mid[1]+.02,mid[2],gn);m.rotation.x=th;});
[596.5,587.5].forEach(function(zv){var t=(G0[2]-zv)/(G0[2]-G1[2]),yb=P(t,-.5)[1];[-1.3,1.3].forEach(function(o){tube([G0[0]+o,0,zv],[G0[0]+o,yb,zv],.17,cy);B(.7,.1,.7,G0[0]+o-.35,0,zv-.35,gk);});tube([G0[0]-1.3,yb-.1,zv],[G0[0]+1.3,yb-.1,zv],.1,cy);tube([G0[0]-1.3,yb*.25,zv],[G0[0]+1.3,yb*.75,zv],.07,cy);tube([G0[0]+1.3,yb*.25,zv],[G0[0]-1.3,yb*.75,zv],.07,cy);});
*/B(1,2.2,1,-305.2,0,582.5,pu);
})();}catch(b9E){document.getElementById('err').textContent='Объект резервуары: '+b9E.message;}
/* жёлтые трубы и коллекторы объекта на площадке 5 */
try{(function(){
var ye=mat(0xeceff1,.14,.45),or=mat(0xe07b1a,.5,.2),V=THREE.Vector3;
function pipe(pts,r,mt,R){var path=new THREE.CurvePath(),i,a,b,c,u,w,la,lb,rr,p0,p1,cur=new V(pts[0][0],pts[0][1],pts[0][2]),e=pts[pts.length-1];
for(i=1;i<pts.length-1;i++){a=new V(pts[i-1][0],pts[i-1][1],pts[i-1][2]);b=new V(pts[i][0],pts[i][1],pts[i][2]);c=new V(pts[i+1][0],pts[i+1][1],pts[i+1][2]);
u=b.clone().sub(a);la=u.length();u.normalize();w=c.clone().sub(b);lb=w.length();w.normalize();rr=Math.min(R,la*.45,lb*.45);
p0=b.clone().sub(u.clone().multiplyScalar(rr));p1=b.clone().add(w.clone().multiplyScalar(rr));
path.add(new THREE.LineCurve3(cur.clone(),p0));path.add(new THREE.QuadraticBezierCurve3(p0,b.clone(),p1));cur=p1;}
path.add(new THREE.LineCurve3(cur.clone(),new V(e[0],e[1],e[2])));
var m=new THREE.Mesh(new THREE.TubeGeometry(path,Math.max(pts.length*16,Math.ceil(path.getLength()/.4)),r,14,false),mt);S.add(m);return m;}
function ring(x,y,z,r,h,mt){var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,16),mt);c.position.set(x,y,z);S.add(c);}
var TX=[-289.8,-296.5,-303.2],TZ=[617.05,628.15];
TZ.forEach(function(z){var zc=z<620?612.3:633.0;TX.forEach(function(x){ring(x,17.9,z,1.05,.2,ye);pipe([[x,17.8,z],[x,21.5,z],[x,21.5,622.6]],.8,ye,2);ring(x,20,z,.95,.18,ye);pipe([[x,4.4,z],[x,1.7,z],[x,1.7,zc]],.7,ye,1.4);});});
[633].forEach(function(z){pipe([[-287,1.7,z],[-305.6,1.7,z]],1.2,ye,1);SP(1.2,-287,1.7,z,ye);SP(1.2,-305.6,1.7,z,ye);[-291.5,-296.5,-301.5].forEach(function(x){C(1.27,1.27,.32,x,1.54,z,mat(0x1b8fb5,.5,.3),20);});});/* ближний коллектор строится сразу в итоговых координатах (после подъёма комплекса: y=5.015, z=612.82) */(function(){var y=5.015,z=612.82,bm=mat(0x1b8fb5,.5,.3);pipe([[-287.49,y,z],[-305.16,y,z]],1.14,ye,1);SP(1.14,-287.49,y,z,ye);SP(1.14,-305.16,y,z,ye);[-291.77,-296.52,-301.27].forEach(function(x){C(1.21,1.21,.32,x,y-.16,z,bm,20);});})();
[612.3,633].forEach(function(zz){var sp=new THREE.Mesh(new THREE.SphereGeometry(1.2,16,12),ye);sp.position.set(-289.8,1.7,zz);S.add(sp);});


pipe([[-289.8,21.5,622.6],[-304.6,21.5,622.6]],1.4,ye,1);
(function(){[-304.6,-289.8].forEach(function(xx){var sp=new THREE.Mesh(new THREE.SphereGeometry(1.4,24,16),ye);sp.position.set(xx,21.5,622.6);S.add(sp);});})();




ring(-289.8,19,607.4,.85,.2,ye);ring(-303.2,19,607.4,.85,.2,ye);

pipe([[-289.6,2.18,599.65],[-286.5,2.18,599.65],[-286.5,7.5,599.65],[-276.6,7.5,599.65],[-276.6,7.5,472],[-286.5,7.5,472],[-286.5,7.5,436]],.76,ye,1.2);(function(){var cp=new THREE.Mesh(new THREE.CylinderGeometry(.76,.76,.12,20),ye);cp.rotation.x=Math.PI/2;cp.position.set(-286.5,7.5,436);S.add(cp);})();(function(){return;[[-277.6,600.5],[-275.6,602.2]].forEach(function(q){pipe([[-286.5,10.2,q[1]],[q[0],10.2,q[1]],[q[0],10.2,466.5]],.45,ye,1);var c=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.1,16),ye);c.rotation.x=Math.PI/2;c.position.set(q[0],10.2,466.5);S.add(c);var d=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.1,16),ye);d.rotation.z=Math.PI/2;d.position.set(-286.5,10.2,q[1]);S.add(d);});})();[[-273.6,6,.8]].forEach(function(f){var cl=new THREE.Mesh(new THREE.CylinderGeometry(f[2],f[2],.5,28),mat(0xdcdcd8,.8,0));cl.rotation.x=Math.PI/2;cl.position.set(f[0],f[1],460.85);S.add(cl);});
(function(){var mq=mat(0xc9ccce,.6,.3);B(.3,6.7,.3,-277.2,0,598.2,mq);B(.3,6.7,.3,-277.2,0,603.6,mq);B(.3,.3,3.1,-277.2,6.4,599.65,mq);B(.3,.3,5.6,-277.2,5.2,600.9,mq);pipe([[-280.6,2,602.4],[-280.6,6,602.4],[-273.6,6,602.4],[-273.6,6,459.4]],.62,mat(0xeceff1,.14,.45),1.2);})();
(function(){var cy=mat(0xc9ccce,.6,.3),gk=mat(0x7d8284,.8,.2),V=THREE.Vector3;function tb(a,b,r){var dx=b[0]-a[0],dyy=b[1]-a[1],dz=b[2]-a[2],l=Math.sqrt(dx*dx+dyy*dyy+dz*dz),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,6),cy);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx/l,dyy/l,dz/l));S.add(m);}
[586,574,562,550,538,526,514,502,490,478,466].forEach(function(z){[[-277.8,-275.4,9.4]].forEach(function(r){var a=r[0],b=r[1],h=r[2],m=h/2;tb([a,0,z],[a,h,z],.16);tb([b,0,z],[b,h,z],.16);tb([a,h,z],[b,h,z],.14);tb([a,m,z],[b,m,z],.12);tb([a,.2,z],[b,m-.1,z],.09);tb([b,.2,z],[a,m-.1,z],.09);B(.5,.1,.5,a,0,z,gk);B(.5,.1,.5,b,0,z,gk);});
var cbk=mat(0x16181a,.9,0),cft=mat(0x8b8e90,.9,0);[-275,-272.2].forEach(function(xx){B(.9,5.4,.9,xx,0,z,cbk);B(1.5,.4,1.5,xx,0,z,cft);});B(3.7,.8,.9,-273.6,4.6,z,cbk);});})();
(function(){return;var bk=mat(0x15171a,.9,0),yl=mat(0xeceff1,.14,.45),x0=-265.3,dh=4.4,q;[544,508,472].forEach(function(z){
[[-1.4,-1.35],[1.4,-1.35],[-1.4,1.35],[1.4,1.35]].forEach(function(p){B(.25,dh,.25,x0+p[0],0,z+p[1],bk);});B(3.2,.15,3,x0,dh,z,bk);B(3.2,.2,.2,x0,dh-.5,z-1.35,bk);B(3.2,.2,.2,x0,dh-.5,z+1.35,bk);
B(3.2,.05,.05,x0,dh+1.15,z-1.5,yl);B(3.2,.05,.05,x0,dh+.6,z-1.5,yl);B(.05,.05,3,x0+1.6,dh+1.15,z,yl);B(.05,.05,3,x0+1.6,dh+.6,z,yl);B(.05,.05,3,x0-1.6,dh+1.15,z,yl);B(.05,.05,3,x0-1.6,dh+.6,z,yl);
[-1,1].forEach(function(s){B(1.2,.05,.05,x0+s*1.0,dh+1.15,z+1.5,yl);B(1.2,.05,.05,x0+s*1.0,dh+.6,z+1.5,yl);});
[[-1.6,-1.5],[1.6,-1.5],[-1.6,1.5],[1.6,1.5],[-.4,1.5],[.4,1.5],[1.6,0],[-1.6,0]].forEach(function(p){B(.05,1.15,.05,x0+p[0],dh+.15,z+p[1],yl);});
B(.05,dh+1.15,.05,x0-.3,0,z+1.7,yl);B(.05,dh+1.15,.05,x0+.3,0,z+1.7,yl);for(q=0;q<14;q++)B(.6,.04,.04,x0,.3+q*.3,z+1.7,yl);
[2.4,3.2,4.0].forEach(function(y){B(.9,.03,.03,x0,y,z+2.15,yl);B(.03,.03,.5,x0-.45,y,z+1.95,yl);B(.03,.03,.5,x0+.45,y,z+1.95,yl);});});})();
ring(-290,1.8,603,.88,.2,ye);ring(-302.1,1.8,603,.88,.2,ye);
})();}catch(b10E){document.getElementById('err').textContent='Трубы: '+b10E.message;}
/* соединения труб по оригиналу: арки от вершин скрубберов вниз к нижним коллекторам, бандажи, шаровые колена */
try{(function(){
var ye=mat(0xeceff1,.14,.45),bt=mat(0x1b8fb5,.5,.3),or=mat(0xe07b1a,.5,.2),V=THREE.Vector3;
function pipe(pts,r,mt,R){var path=new THREE.CurvePath(),i,a,b,c,u,w,la,lb,rr,p0,p1,cur=new V(pts[0][0],pts[0][1],pts[0][2]),e=pts[pts.length-1];
for(i=1;i<pts.length-1;i++){a=new V(pts[i-1][0],pts[i-1][1],pts[i-1][2]);b=new V(pts[i][0],pts[i][1],pts[i][2]);c=new V(pts[i+1][0],pts[i+1][1],pts[i+1][2]);
u=b.clone().sub(a);la=u.length();u.normalize();w=c.clone().sub(b);lb=w.length();w.normalize();rr=Math.min(R,la*.45,lb*.45);
p0=b.clone().sub(u.clone().multiplyScalar(rr));p1=b.clone().add(w.clone().multiplyScalar(rr));
path.add(new THREE.LineCurve3(cur.clone(),p0));path.add(new THREE.QuadraticBezierCurve3(p0,b.clone(),p1));cur=p1;}
path.add(new THREE.LineCurve3(cur.clone(),new V(e[0],e[1],e[2])));
var m=new THREE.Mesh(new THREE.TubeGeometry(path,Math.max(pts.length*16,Math.ceil(path.getLength()/.4)),r,16,false),mt);S.add(m);return m;}
function bandV(x,y,z,r,m){C(r,r,.32,x,y-.16,z,m||bt,20);}
function bandZ(x,y,z,r,m){var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.32,20),m||bt);c.rotation.x=Math.PI/2;c.position.set(x,y,z);S.add(c);}
function bandX(x,y,z,r,m){var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.32,20),m||bt);c.rotation.z=Math.PI/2;c.position.set(x,y,z);S.add(c);}
[-290,-302.1].forEach(function(xs){var dr=xs>-296?-1:1,zz=607.4,zh=612.82,yh=5.015,yc=19.9,
 sx=xs-dr*.9,lx=xs+dr*2.3,dx=lx-sx,dz=zh-zz,d=Math.sqrt(dx*dx+dz*dz),R=d/2,ux=dx/d,uz=dz/d,mx=(sx+lx)/2,mz=(zz+zh)/2;
 var path=new THREE.CurvePath(),arc=new THREE.Curve();
 arc.getPoint=function(t){var a=Math.PI*t,c=-Math.cos(a)*R;return new V(mx+ux*c,yc+R*Math.sin(a),mz+uz*c);};
 path.add(new THREE.LineCurve3(new V(sx,18.0,zz),new V(sx,yc,zz)));path.add(arc);path.add(new THREE.LineCurve3(new V(lx,yc,zh),new V(lx,yh,zh)));
 S.add(new THREE.Mesh(new THREE.TubeGeometry(path,200,1.2,18,false),ye));
 SP(1.25,lx,yh,zh,ye);
 bandV(sx,19.2,zz,1.27);bandV(lx,16.5,zh,1.27);bandV(lx,12,zh,1.27,or);bandV(lx,8.3,zh,1.27);});
/* шаровая головка на верхнем коллекторе над резервуарами */

/* оранжевые бандажи на стояках резервуаров и синие на верхнем коллекторе */
[-289.8,-296.5,-303.2].forEach(function(x){[617.05,628.15].forEach(function(z){bandV(x,19.2,z,.87,or);});bandX(x,21.5,622.6,1.47);});
})();}catch(b10aE){document.getElementById('err').textContent='Трубы 2: '+b10aE.message;}
/* перемычки между колоннами и круглые площадки колонн */
try{(function(){
var ye=mat(0xeceff1,.14,.45),gg=mat(0x8f9395,.85,0).clone(),gn=mat(0x16a02a,.6,.2),V=THREE.Vector3;gg.side=THREE.DoubleSide;
function pipe(pts,r,mt,R){var path=new THREE.CurvePath(),i,a,b,c,u,w,la,lb,rr,p0,p1,cur=new V(pts[0][0],pts[0][1],pts[0][2]),e=pts[pts.length-1];
for(i=1;i<pts.length-1;i++){a=new V(pts[i-1][0],pts[i-1][1],pts[i-1][2]);b=new V(pts[i][0],pts[i][1],pts[i][2]);c=new V(pts[i+1][0],pts[i+1][1],pts[i+1][2]);
u=b.clone().sub(a);la=u.length();u.normalize();w=c.clone().sub(b);lb=w.length();w.normalize();rr=Math.min(R,la*.45,lb*.45);
p0=b.clone().sub(u.clone().multiplyScalar(rr));p1=b.clone().add(w.clone().multiplyScalar(rr));
path.add(new THREE.LineCurve3(cur.clone(),p0));path.add(new THREE.QuadraticBezierCurve3(p0,b.clone(),p1));cur=p1;}
path.add(new THREE.LineCurve3(cur.clone(),new V(e[0],e[1],e[2])));
var m=new THREE.Mesh(new THREE.TubeGeometry(path,Math.max(pts.length*16,Math.ceil(path.getLength()/.4)),r,14,false),mt);S.add(m);return m;}
function hr(x,y,z,r,h){var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,16),ye);c.rotation.z=Math.PI/2;c.position.set(x,y,z);S.add(c);}

pipe([[-290,2.29,607.4],[-302.1,2.29,607.4]],.9,ye,1);hr(-293.5,2.29,607.4,1.05,.25);hr(-298.6,2.29,607.4,1.05,.25);
pipe([[-296.05,2.29,607.4],[-296.05,2.29,599.8],[-285.97,2.29,599.8]],.9,ye,1.6);

[-290,-302.1].forEach(function(x){var g=new THREE.RingGeometry(2.5,3.7,36);g.rotateX(-Math.PI/2);var m=new THREE.Mesh(g,gg);m.position.set(x,15.2,607.4);S.add(m);
[16.2,15.7].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(3.7,.04,6,36),mat(0xf2c200,.5,.2));t.rotation.x=Math.PI/2;t.position.set(x,y,607.4);S.add(t);});});
})();}catch(b11E){document.getElementById('err').textContent='Перемычки: '+b11E.message;}
/* теплообменники, зелёные трубы, люки колонн */
try{(function(){
var pl=mat(0xaab3bb,.4,.3),gk=mat(0x7d8284,.8,.2),gp=mat(0xc9ccce,.6,.3),gnp=mat(0x1fa02a,.5,.2),gpl=mat(0x9ec49a,.5,.2),or=mat(0xe07b1a,.5,.2),V=THREE.Vector3,i;
function pipe(pts,r,mt,R){var path=new THREE.CurvePath(),i,a,b,c,u,w,la,lb,rr,p0,p1,cur=new V(pts[0][0],pts[0][1],pts[0][2]),e=pts[pts.length-1];
for(i=1;i<pts.length-1;i++){a=new V(pts[i-1][0],pts[i-1][1],pts[i-1][2]);b=new V(pts[i][0],pts[i][1],pts[i][2]);c=new V(pts[i+1][0],pts[i+1][1],pts[i+1][2]);
u=b.clone().sub(a);la=u.length();u.normalize();w=c.clone().sub(b);lb=w.length();w.normalize();rr=Math.min(R,la*.45,lb*.45);
p0=b.clone().sub(u.clone().multiplyScalar(rr));p1=b.clone().add(w.clone().multiplyScalar(rr));
path.add(new THREE.LineCurve3(cur.clone(),p0));path.add(new THREE.QuadraticBezierCurve3(p0,b.clone(),p1));cur=p1;}
path.add(new THREE.LineCurve3(cur.clone(),new V(e[0],e[1],e[2])));
var m=new THREE.Mesh(new THREE.TubeGeometry(path,Math.max(pts.length*16,Math.ceil(path.getLength()/.4)),r,14,false),mt);S.add(m);return m;}
function tb(a,b,r,mt){var dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.sqrt(dx*dx+dy*dy+dz*dz),c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,6),mt);c.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);c.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx/L,dy/L,dz/L));S.add(c);}
B(3.2,.3,9,-282,0,606.5,gk);
[603.5,606.5,609.5].forEach(function(z){B(.6,2.7,1.8,-282,.3,z,pl);B(.9,.2,2.1,-282,3,z,gk);
tb([-283,.3,z-1.2],[-283,3.1,z-1.2],.07,gp);tb([-281,.3,z-1.2],[-281,3.1,z-1.2],.07,gp);tb([-283,.3,z+1.2],[-283,3.1,z+1.2],.07,gp);tb([-281,.3,z+1.2],[-281,3.1,z+1.2],.07,gp);
tb([-283,3.1,z-1.2],[-281,3.1,z-1.2],.07,gp);tb([-283,3.1,z+1.2],[-281,3.1,z+1.2],.07,gp);});
tb([-283,3.1,602.3],[-283,3.1,610.7],.08,gp);tb([-281,3.1,602.3],[-281,3.1,610.7],.08,gp);
pipe([[-281.4,3.4,603.5],[-281.4,3.4,609.5]],.13,mat(0xeceff1,.14,.45),.5);pipe([[-282.6,3.7,603.5],[-282.6,3.7,609.5]],.13,mat(0xeceff1,.14,.45),.5);
[603.5,606.5,609.5].forEach(function(z){pipe([[-281.4,2.9,z],[-281.4,3.4,z]],.11,mat(0xeceff1,.14,.45),.3);pipe([[-282.6,2.9,z],[-282.6,3.7,z]],.11,mat(0xeceff1,.14,.45),.3);});
pipe([[-281.8,3.2,609.5],[-281.8,4.6,609.5],[-281.8,4.6,603.5],[-285.6,4.6,603.5],[-285.6,4.6,606],[-287.9,4.6,606]],.4,mat(0xeceff1,.14,.45),1);
pipe([[-282.2,3.2,606.5],[-282.2,3.9,606.5],[-285.2,3.9,606.5],[-285.2,3.9,609],[-287.9,3.9,609]],.3,mat(0xeceff1,.14,.45),.8);
pipe([[-286,.9,611],[-286,.9,603],[-283.6,.9,603]],.28,mat(0xeceff1,.14,.45),.8);


})();}catch(b12E){document.getElementById('err').textContent='Теплообменники: '+b12E.message;}
/* эстакада: ферменная галерея от стены здания, у блока обходит лестничную башню и малые ёмкости с запада */
try{(function(){
var cy=mat(0xc9ccce,.6,.3),bl=mat(0xeceff1,.14,.45),gp=mat(0x8f9395,.85,0),gk=mat(0x7d8284,.8,.2),gn=mat(0x16a02a,.6,.2),tray=mat(0x1c1cc8,.5,.3),orm=mat(0xeceff1,.14,.45),bnd=mat(0x1b8fb5,.5,.3),V=THREE.Vector3,i;
function tb(a,b,r,mt){var dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.sqrt(dx*dx+dy*dy+dz*dz),c;if(L<1e-6)return;c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,6),mt);c.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);c.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx/L,dy/L,dz/L));S.add(c);}
var W=1.4,Y0=8,Y1=10;
/* прямой участок вдоль локальной оси z длиной L, затем перенос в точку (x0,z0) и поворот к точке (x1,z1) */
function seg(x0,z0,x1,z1,sup,rings,endPlate,p0){p0=p0||0;var L=Math.sqrt((x1-x0)*(x1-x0)+(z1-z0)*(z1-z0)),n=Math.max(2,Math.round(L/1.53)),dz=L/n,z,o,i0=S.children.length,T,ths=Math.atan2(x1-x0,z1-z0);
 [-W,W].forEach(function(o){tb([o,Y0,0],[o,Y0,L],.13,cy);tb([o,Y1,0],[o,Y1,L],.13,cy);tb([o,(Y0+Y1)/2,0],[o,(Y0+Y1)/2,L],.05,cy);
  for(i=0;i<=n;i++){z=i*dz;tb([o,Y0,z],[o,Y1,z],.07,cy);if(i<n){if(i%2)tb([o,Y0,z],[o,Y1,z+dz],.06,cy);else tb([o,Y1,z],[o,Y0,z+dz],.06,cy);}}});
 for(i=0;i<=n;i++){z=i*dz;tb([-W,Y0,z],[W,Y0,z],.08,cy);if(i%2===0)tb([-W,Y1,z],[W,Y1,z],.07,cy);}
 B(2.8,.1,L,0,Y0+.02,L/2,gp);
 [-.65,.65].forEach(function(o){B(.8,.35,L-.4,o,Y0+.12,L/2,o<0?tray:bl);B(.06,.37,L-.4,o+.43,Y0+.12,L/2,bl);});
 var c=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,L-p0,14),bl);c.rotation.x=Math.PI/2;c.position.set(.1,Y0+.8,(L+p0)/2);S.add(c);
 var c2=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,L-p0,10),orm);c2.rotation.x=Math.PI/2;c2.position.set(.85,Y0+.55,(L+p0)/2);S.add(c2);
 rings.forEach(function(z){if(z<p0)return;var r=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.2,14),bnd);r.rotation.x=Math.PI/2;r.position.set(.1,Y0+.8,z);S.add(r);});
 sup.forEach(function(zv){[-W,W].forEach(function(o){tb([o,0,zv],[o,Y0,zv],.17,cy);B(.7,.1,.7,o,0,zv,gk);});
  tb([-W,4,zv],[W,4,zv],.1,cy);tb([-W,Y0-.1,zv],[W,Y0-.1,zv],.1,cy);tb([-W,.2,zv],[W,4,zv],.07,cy);tb([W,.2,zv],[-W,4,zv],.07,cy);tb([-W,4,zv],[W,Y0,zv],.07,cy);tb([W,4,zv],[-W,Y0,zv],.07,cy);});
 if(endPlate)B(3.2,2.6,.15,0,7.4,-.1,gk);
 T=new THREE.Matrix4().makeTranslation(x0,0,z0).multiply(new THREE.Matrix4().makeRotationY(ths));
 S.children.slice(i0).forEach(function(m){m.applyMatrix4(T);});
 return T;}
var Xa=-309.0,Xb=-312.0;
seg(Xa,580.1,Xa,616.5,[4.5,11.7,19.4,26.1,32.5,36.4],[1.3,11,21,31],true,21.95);
seg(Xa,616.5,Xb,620.3,[4.84],[2.4],false);
seg(Xb,620.3,Xb,633.5,[6.5,13.2],[4,10],false);
/* шарниры труб в изломах */
[[Xa,616.5],[Xb,620.3]].forEach(function(p){SP(.42,p[0]+.1,Y0+.8,p[1],bl);SP(.16,p[0]+.85,Y0+.55,p[1],orm);});
})();}catch(b13E){document.getElementById('err').textContent='Эстакада: '+b13E.message;}
/* винтовые лестницы колонн: ступени, перила, площадки; большие люки */
try{(function(){
var tr=mat(0x5d6165,.85,.1),rl=mat(0xf2c200,.5,.2),cy=mat(0xc9ccce,.6,.3),gn=mat(0x16a02a,.6,.2),gg=mat(0x5d6165,.85,.1).clone(),V=THREE.Vector3,f,t,i;gg.side=THREE.DoubleSide;
function tb(a,b,r,mt){var dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.sqrt(dx*dx+dy*dy+dz*dz),c;if(L<1e-6)return;c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,5),mt);c.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);c.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx/L,dy/L,dz/L));S.add(c);}
var CZ=607.4,LV=[.3,4.2,8.1,11.9,15.2],NT=16,SW=3.3;
[-290,-302.1].forEach(function(cx,si){var a=si*1.1+.6,pr,pm;
function P(r,ang,y){return [cx+Math.cos(ang)*r,y,CZ+Math.sin(ang)*r];}
for(f=0;f<4;f++){var y0=LV[f],y1=LV[f+1],pa=null,pb=null;
for(t=0;t<=NT;t++){var ang=a+SW*t/NT,y=y0+(y1-y0)*t/NT,m=new THREE.Mesh(new THREE.BoxGeometry(1.05,.07,.44),tr);m.position.set(cx+Math.cos(ang)*3.02,y,CZ+Math.sin(ang)*3.02);m.rotation.y=-ang;S.add(m);
var o=P(3.58,ang,y+1.0),q=P(3.58,ang,y+.5);
if(pa){tb(pa,o,.03,rl);tb(pb,q,.025,rl);}
if(t%2===0)tb(P(3.58,ang,y),o,.035,rl);
pa=o;pb=q;}
var ae=a+SW,g=new THREE.RingGeometry(2.5,3.65,12,1,-(ae+.5),1.0);g.rotateX(-Math.PI/2);var lm=new THREE.Mesh(g,gg);lm.position.set(cx,y1-.04,CZ);S.add(lm);
var ra=null,rb=null;for(i=0;i<=5;i++){var an2=ae-.5+i*.2,u=P(3.62,an2,y1+1.0),w=P(3.62,an2,y1+.5);if(ra){tb(ra,u,.03,rl);tb(rb,w,.025,rl);}tb(P(3.62,an2,y1),u,.035,rl);ra=u;rb=w;}
a=ae+.5;}

});
})();}catch(b14E){document.getElementById('err').textContent='Лестницы: '+b14E.message;}
/* сплошная верхняя площадка каркаса и ограждения крышек резервуаров */
try{(function(){
var gd=mat(0x8f9395,.85,0),gn=mat(0x16a02a,.6,.2);
B(20.9,.3,17.7,-296.85,17.3,622.65,gd);
[617.05,628.15].forEach(function(z){[-289.8,-296.5,-303.2].forEach(function(x){[18.0,18.5].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(2.95,.03,6,32),mat(0xf2c200,.5,.2));t.rotation.x=Math.PI/2;t.position.set(x,y,z);S.add(t);});});});
})();}catch(b15E){document.getElementById('err').textContent='Площадка: '+b15E.message;}
/* комплекс резервуаров: уменьшить на 5% и поднять на 3.4 м, снизу добавить металлоконструкцию */
try{(function(){
var s=.95,px=-296.85,pz=622.65,dy=3.4,bx=new THREE.Box3(),c=new THREE.Vector3(),sz=new THREE.Vector3(),L=[],i,o,V=THREE.Vector3;
S.updateMatrixWorld(true);
for(i=0;i<S.children.length;i++){o=S.children[i];if(!o.isMesh||!o.geometry)continue;bx.setFromObject(o);if(bx.isEmpty())continue;bx.getCenter(c);bx.getSize(sz);
if(c.x<-307.45||c.x>-285.4||c.z<613.4||c.z>635.2)continue;if(sz.x>30||sz.z>30)continue;
if(Math.abs(c.x+306.1)<.05&&Math.abs(c.z-613.8)<.05&&sz.y<2.5)continue;L.push(o);}
L.forEach(function(o){o.position.set(px+s*(o.position.x-px),s*o.position.y+dy,pz+s*(o.position.z-pz));o.scale.multiplyScalar(s);});
var cy=mat(0xc9ccce,.6,.3),gk=mat(0x7d8284,.8,.2);
function tx(x){return px+s*(x-px);}function tz(z){return pz+s*(z-pz);}
function tb(a,b,r,mt){var dx=b[0]-a[0],dyy=b[1]-a[1],dz=b[2]-a[2],l=Math.sqrt(dx*dx+dyy*dyy+dz*dz),m;if(l<1e-6)return;m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,6),mt);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx/l,dyy/l,dz/l));S.add(m);}
var XS=[-286.4,-293.2,-299.8,-307.3].map(tx),ZS=[613.8,620.3,624.8,631.5].map(tz),yb=dy-.1,j;
XS.forEach(function(x){ZS.forEach(function(z){tb([x,0,z],[x,dy,z],.26,cy);B(.9,.1,.9,x-.45,0,z-.45,gk);});});
ZS.forEach(function(z){tb([XS[0],yb,z],[XS[3],yb,z],.19,cy);});XS.forEach(function(x){tb([x,yb,ZS[0]],[x,yb,ZS[3]],.19,cy);});
for(i=0;i<3;i++){[ZS[0],ZS[3]].forEach(function(z){tb([XS[i],0.2,z],[XS[i+1],yb,z],.13,cy);tb([XS[i+1],0.2,z],[XS[i],yb,z],.13,cy);});
[XS[0],XS[3]].forEach(function(x){tb([x,0.2,ZS[i]],[x,yb,ZS[i+1]],.13,cy);tb([x,0.2,ZS[i+1]],[x,yb,ZS[i]],.13,cy);});}
[tz(612.3),tz(633)].forEach(function(zc){[-291,-297,-303].forEach(function(x0){var x=tx(x0),a=zc-1.1,b=zc+1.1;
tb([x,0,a],[x,3.55,a],.17,cy);tb([x,0,b],[x,3.55,b],.17,cy);tb([x,3.55,a],[x,3.55,b],.17,cy);tb([x,.2,a],[x,3.4,b],.1,cy);tb([x,.2,b],[x,3.4,a],.1,cy);B(.6,.1,.6,x-.3,0,a-.3,gk);B(.6,.1,.6,x-.3,0,b-.3,gk);});});
})();}catch(b16E){document.getElementById('err').textContent='Подъём комплекса: '+b16E.message;}

/* стальная башня с лестницей зигзагом между малыми ёмкостями: от земли до верхней площадки каркаса */
try{(function(){
var cy=mat(0xc9ccce,.6,.3),gp=mat(0x8f9395,.85,0),gk=mat(0x7d8284,.8,.2),rl=mat(0xf2c200,.5,.2),tr=mat(0x5d6165,.85,.1),V=THREE.Vector3;
function tb(a,b,r,mt){var dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.sqrt(dx*dx+dy*dy+dz*dz),c;if(L<1e-6)return;c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,6),mt);c.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);c.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx/L,dy/L,dz/L));S.add(c);}
var XA=-310.3,XB=-307.3,ZA=620.2,ZB=625.3,XC=(XA+XB)/2,H=20.1,NF=8,FH=H/NF,NS=12,i,k,f,t;
[XA,XB].forEach(function(x){[ZA,ZB].forEach(function(z){tb([x,0,z],[x,H+1.05,z],.14,cy);B(.7,.1,.7,x,0,z,gk);});});
for(k=1;k<=NF;k++){var y=k*FH;tb([XA,y,ZA],[XB,y,ZA],.08,cy);tb([XA,y,ZB],[XB,y,ZB],.08,cy);tb([XA,y,ZA],[XA,y,ZB],.08,cy);tb([XB,y,ZA],[XB,y,ZB],.08,cy);}
for(k=0;k<NF;k+=2){var y0=k*FH,y1=(k+2)*FH;
 tb([XA,y0,ZA],[XA,y1,ZB],.06,cy);tb([XA,y0,ZB],[XA,y1,ZA],.06,cy);tb([XB,y0,ZA],[XB,y1,ZB],.06,cy);tb([XB,y0,ZB],[XB,y1,ZA],.06,cy);
 tb([XA,y0,ZA],[XB,y1,ZA],.06,cy);tb([XB,y0,ZA],[XA,y1,ZA],.06,cy);tb([XA,y0,ZB],[XB,y1,ZB],.06,cy);tb([XB,y0,ZB],[XA,y1,ZB],.06,cy);}
for(f=0;f<NF;f++){var dir=f%2===0?1:-1,zs=dir>0?ZA+.7:ZB-.7,ze=dir>0?ZB-.7:ZA+.7,ya=f*FH,yb=(f+1)*FH;
 for(t=0;t<NS;t++){var zz=zs+(ze-zs)*(t+.5)/NS,yy=ya+FH*(t+1)/NS;B(1.1,.07,.36,XC,yy-.07,zz,tr);}
 [-.55,.55].forEach(function(o){tb([XC+o,ya,zs],[XC+o,yb,ze],.05,cy);tb([XC+o,ya+1,zs],[XC+o,yb+1,ze],.03,rl);for(t=0;t<=NS;t+=4){var pz=zs+(ze-zs)*t/NS,py=ya+FH*t/NS;tb([XC+o,py,pz],[XC+o,py+1,pz],.03,rl);}});
 B(2.4,.08,.75,XC,yb-.08,ze+dir*.375,gp);}
/* мост на верхнюю площадку каркаса и ограждение верхней площадки */
B(1.0,.08,1.1,-307.05,H-.08,ZA+.7,gp);tb([-307.3,H+1,ZA+.15],[-306.8,H+1,ZA+.15],.03,rl);tb([-307.3,H+1,ZA+1.25],[-306.8,H+1,ZA+1.25],.03,rl);
tb([XA,H+1,ZA],[XA,H+1,ZB],.03,rl);tb([XA,H+1,ZB],[XB,H+1,ZB],.03,rl);tb([XA,H+1,ZA],[XB,H+1,ZA],.03,rl);tb([XB,H+1,ZB],[XB,H+1,ZA+1.3],.03,rl);
})();}catch(b17E){document.getElementById('err').textContent='Башня лестницы: '+b17E.message;}

/* ёмкость-сборник на восточной стороне каркаса: шесть труб сверху, лестница; рядом рама с тремя насосами */
try{(function(){
var CH=mat(0xeceff1,.14,.45),GR=mat(0xc9ccce,.6,.3),YL=mat(0xf2c200,.5,.2),GK=mat(0x7d8284,.8,.2),PT=mat(0xf2f4f5,.5,.3),GN=mat(0x16a02a,.6,.2),CF=mat(0xc4c7c8,.4,.5),V=THREE.Vector3,i,k;
function pipe(pts,r,mt,R){var path=new THREE.CurvePath(),a,b,c,u,w,la,lb,rr,p0,p1,cur=new V(pts[0][0],pts[0][1],pts[0][2]),e=pts[pts.length-1];
for(var q=1;q<pts.length-1;q++){a=new V(pts[q-1][0],pts[q-1][1],pts[q-1][2]);b=new V(pts[q][0],pts[q][1],pts[q][2]);c=new V(pts[q+1][0],pts[q+1][1],pts[q+1][2]);
u=b.clone().sub(a);la=u.length();u.normalize();w=c.clone().sub(b);lb=w.length();w.normalize();rr=Math.min(R,la*.45,lb*.45);
p0=b.clone().sub(u.clone().multiplyScalar(rr));p1=b.clone().add(w.clone().multiplyScalar(rr));
path.add(new THREE.LineCurve3(cur.clone(),p0));path.add(new THREE.QuadraticBezierCurve3(p0,b.clone(),p1));cur=p1;}
path.add(new THREE.LineCurve3(cur.clone(),new V(e[0],e[1],e[2])));
S.add(new THREE.Mesh(new THREE.TubeGeometry(path,Math.max(pts.length*14,Math.ceil(path.getLength()/.35)),r,12,false),mt));}
function tb(a,b,r,mt){var dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.sqrt(dx*dx+dy*dy+dz*dz),c;if(L<1e-6)return;c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,6),mt);c.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);c.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx/L,dy/L,dz/L));S.add(c);}
var xc=-282.0,zc=622.5,R=1.9,H=4.2;
C(R+.25,R+.25,.15,xc,0,zc,GK,32);C(R,R,H,xc,.15,zc,CH,36);
var tr=new THREE.Mesh(new THREE.TorusGeometry(R-.05,.12,8,36),CH);tr.rotation.x=Math.PI/2;tr.position.set(xc,H+.15,zc);S.add(tr);C(R-.05,R-.05,.08,xc,H+.1,zc,CH,36);
/* шесть труб: по три с запада и с востока; вертикальный стояк сверху, ступенчатая горизонталь, колено вниз в патрубок */
var YT=9.6,NY=H+1.25;
function fl(x,y,z,ax,r){var d=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.1,18),CF);if(ax==='x')d.rotation.z=Math.PI/2;if(ax==='z')d.rotation.x=Math.PI/2;d.position.set(x,y,z);S.add(d);}
/* патрубки по оригиналу: по три слева и справа, люк в центре, два зелёных клапана у края */
[[-.68,1.05],[.11,1.4],[1.0,1.0],[-.97,-.93],[-.04,-1.33],[.76,-1.14]].forEach(function(p){var nx=xc+p[0],nz=zc+p[1];C(.2,.2,.5,nx,H+.15,nz,CH,12);fl(nx,H+.68,nz,'y',.32);});
C(.5,.5,.12,xc,H+.15,zc,CH,24);fl(xc,H+.3,zc,'y',.55);
/* шесть труб: от патрубка вверх, колено на запад, горизонталь под нижней площадкой каркаса */
(function(){var OR=CH,y0=H+.7,yh=5.75,XE=-296.5;
[[1,[[1.0,1.0,628.4],[.11,1.4,627.3],[-.68,1.05,626.2]]],[-1,[[.76,-1.14,616.8],[-.04,-1.33,617.9],[-.97,-.93,619.0]]]].forEach(function(g){g[1].forEach(function(p){var nx=xc+p[0],nz=zc+p[1],zo=p[2];
 pipe([[nx,y0,nz],[nx,yh,nz],[nx,yh,zo],[XE,yh,zo]],.22,OR,.6);
 fl(nx,y0+.02,nz,'y',.34);tb([nx-1.2,yh,zo],[nx-1.1,yh,zo],.34,CF);tb([nx-1.5,yh,zo],[nx-1.8,yh,zo],.27,GN);tb([nx-3.6,yh,zo],[nx-3.5,yh,zo],.34,CF);tb([nx-3.9,yh,zo],[nx-4.2,yh,zo],.27,GN);tb([XE,yh,zo],[XE+.1,yh,zo],.34,CF);});});})();
[[1.5,.6],[1.35,-.45]].forEach(function(p){C(.17,.17,.28,xc+p[0],H+.15,zc+p[1],GN,12);SP(.2,xc+p[0],H+.45,zc+p[1],GN);});
/* ограждение площадки на крышке ёмкости: проём на востоке у лестницы */
(function(){var yy=H+.15,al=.61,arc=Math.PI*2-2*al,g1=new THREE.Mesh(new THREE.TorusGeometry(R-.12,.03,6,40,arc),YL),g2=new THREE.Mesh(new THREE.TorusGeometry(R-.12,.03,6,40,arc),YL),t,an,px,pz;
 g1.rotation.x=g2.rotation.x=Math.PI/2;g1.rotation.z=g2.rotation.z=al;g1.position.set(xc,yy+.55,zc);g2.position.set(xc,yy+1.05,zc);S.add(g1);S.add(g2);
 for(t=0;t<=14;t++){an=al+t*arc/14;px=xc+Math.cos(an)*(R-.12);pz=zc+Math.sin(an)*(R-.12);tb([px,yy,pz],[px,yy+1.05,pz],.03,YL);}})();
/* боковой люк и штуцеры по низу */
[[.6,1.2],[2.2,.9],[3.9,1.4],[5.2,.8]].forEach(function(p){var dv=new V(Math.cos(p[0]),0,Math.sin(p[0])),c=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.45,10),CH),d=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.07,12),CF),q=new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),dv);
 c.quaternion.copy(q);d.quaternion.copy(q);c.position.set(xc+dv.x*(R+.2),p[1],zc+dv.z*(R+.2));d.position.set(xc+dv.x*(R+.43),p[1],zc+dv.z*(R+.43));S.add(c);S.add(d);});
/* лестница на восточной стороне, с ограждением-клеткой */
var lx=xc+R+.12;[-.3,.3].forEach(function(o){tb([lx,.2,zc+o],[lx,H+.9,zc+o],.03,YL);});for(i=0;i<14;i++)tb([lx,.5+i*.27,zc-.3],[lx,.5+i*.27,zc+.3],.025,YL);
[2.4,3.1,3.8].forEach(function(y){var pp=null,th,p;for(th=-1.9;th<=1.91;th+=.38){p=[lx+.15+.42*Math.cos(th),y,zc+.42*Math.sin(th)];if(pp)tb(pp,p,.02,YL);pp=p;}});
/* рама с тремя насосами между ёмкостью и скруббером */
var fx0=-283.7,fx1=-280.3,fz0=611.7,fz1=615.3,fh=3.0;
[fx0,fx1].forEach(function(x){[fz0,fz1].forEach(function(z){tb([x,0,z],[x,fh,z],.12,GR);B(.5,.1,.5,x,0,z,GK);});});
[fx0,fx1].forEach(function(x){tb([x,fh,fz0],[x,fh,fz1],.1,GR);});[fz0,fz1].forEach(function(z){tb([fx0,fh,z],[fx1,fh,z],.1,GR);});
[fz0,fz1].forEach(function(z){tb([fx0,.2,z],[fx1,fh,z],.06,GR);tb([fx1,.2,z],[fx0,fh,z],.06,GR);});
[612.3,613.5,614.7].forEach(function(z){var m;B(2.4,.1,.8,-282,0,z,PT);
 m=C(.3,.3,.9,-282.7,.3,z,GN,16);m.rotation.z=Math.PI/2;m.position.set(-282.7,.62,z);
 m=C(.2,.2,.45,-281.9,.3,z,PT,12);m.rotation.z=Math.PI/2;m.position.set(-281.9,.62,z);
 m=C(.36,.36,.16,-281.3,.3,z,CF,20);m.rotation.z=Math.PI/2;m.position.set(-281.25,.62,z);
 pipe([[-281.2,.62,z],[-280.7,.62,z],[-280.7,1.4,z]],.12,CH,.3);});
pipe([[-280.7,1.4,612.3],[-280.7,1.4,621.2]],.16,CH,.3);
})();}catch(b18E){document.getElementById('err').textContent='Сборник: '+b18E.message;}

/* ===== оставляем только то, что относится к блоку: дальние трубы и фонари вдоль дорог убираем ===== */
(function(){var bx=new THREE.Box3(),c=new THREE.Vector3();S.updateMatrixWorld(true);S.children.slice().forEach(function(o){if(!o.isMesh)return;bx.setFromObject(o);bx.getCenter(c);if(c.x<-318.5||c.x>-277.5||c.z<579.5||c.z>637||(bx.max.z<597&&!(bx.min.x>-309.7&&bx.max.x<-305.2&&bx.min.z>579.4&&bx.max.y<10.7))){S.remove(o);o.geometry.dispose();}});})();
/* ===== сборка: один объект на материал ===== */
var by={};S.children.slice().forEach(function(m){if(!m.isMesh)return;m.updateMatrix();(by[m.material.uuid]=by[m.material.uuid]||[]).push(m);});
Object.keys(by).forEach(function(id){var L=by[id],n=0,gs=[];L.forEach(function(m){var g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrix);gs.push(g);n+=g.attributes.position.count;});
 var p=new Float32Array(n*3),q=new Float32Array(n*3),o=0;
 gs.forEach(function(g){p.set(g.attributes.position.array,o*3);q.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;g.dispose();});
 var G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.BufferAttribute(p,3));G2.setAttribute('normal',new THREE.BufferAttribute(q,3));
 var M2=new THREE.Mesh(G2,L[0].material);M2.userData.name='Блок серно-кислотного цеха (каркас, резервуары, скрубберы, трубы)';L.forEach(function(m){S.remove(m);m.geometry.dispose();});S.add(M2);});
return S;}
globalThis.addTankComplex=addTankComplex;


var BLD=addGrayBuilding(THREE,G,function(){return document.createElement('canvas');});BLD.scale.setScalar(.9);BLD.position.set(33.570+.9*(bx-33.570),.28,-15.736+.9*(bz+15.736));
})();
/* ===== ОБЪЕКТ: блок с шестью синими ёмкостями (пустой квартал справа-внизу, красный контур на плане) ===== */
(function(){
var hh=null;HOLES.forEach(function(h){var mx=1e9,my=1e9,i;for(i=0;i<h.length;i+=2){mx=Math.min(mx,h[i]);my=Math.min(my,h[i+1]);}if(Math.abs(mx-612)<8&&Math.abs(my-363)<8)hh=h;});
if(!hh)return;
var cC2=document.createElement('canvas');cC2.width=cC2.height=256;(function(x){x.fillStyle='#a9a9a6';x.fillRect(0,0,256,256);nzc(x,256,256,3500,.1);x.fillStyle='rgba(60,60,55,.18)';x.fillRect(0,0,256,2);x.fillRect(0,0,2,256);})(cC2.getContext('2d'));
var tC2=new THREE.CanvasTexture(cC2);tC2.wrapS=tC2.wrapT=THREE.RepeatWrapping;tC2.encoding=THREE.sRGBEncoding;tC2.repeat.set(1/6,1/6);
var conc2=new THREE.MeshStandardMaterial({map:tC2,roughness:.95});
var sp2=new THREE.Shape(pts(hh)),pg2=new THREE.ExtrudeGeometry(sp2,{depth:.28,bevelEnabled:false});pg2.rotateX(-Math.PI/2);var pm2=new THREE.Mesh(pg2,conc2);pm2.userData.name='Бетонная плита квартала (блок ёмкостей)';G.add(pm2);
var TK=addTankComplex(THREE,G);TK.scale.setScalar(1.4);TK.position.set(51-1.4*(-296.55),.28,35-1.4*616.34);
})();

/* ===== два зелёных агрегата на сером фундаменте (квартал слева от блока ёмкостей); трубы позже ===== */
(function(){
var hh=null;HOLES.forEach(function(h){var mx=1e9,my=1e9,i;for(i=0;i<h.length;i+=2){mx=Math.min(mx,h[i]);my=Math.min(my,h[i+1]);}if(Math.abs(mx-402)<8&&Math.abs(my-388)<8)hh=h;});
if(hh){var cC3=document.createElement('canvas');cC3.width=cC3.height=256;(function(x){x.fillStyle='#a9a9a6';x.fillRect(0,0,256,256);nzc(x,256,256,3500,.1);x.fillStyle='rgba(60,60,55,.18)';x.fillRect(0,0,256,2);x.fillRect(0,0,2,256);})(cC3.getContext('2d'));
var tC3=new THREE.CanvasTexture(cC3);tC3.wrapS=tC3.wrapT=THREE.RepeatWrapping;tC3.encoding=THREE.sRGBEncoding;tC3.repeat.set(1/6,1/6);
var sp3=new THREE.Shape(pts(hh)),pg3=new THREE.ExtrudeGeometry(sp3,{depth:.28,bevelEnabled:false});pg3.rotateX(-Math.PI/2);var pm3=new THREE.Mesh(pg3,new THREE.MeshStandardMaterial({map:tC3,roughness:.95}));pm3.userData.name='Бетонная плита квартала (агрегаты)';G.add(pm3);}
var gnM=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.14,metalness:.45}),gdM=new THREE.MeshStandardMaterial({color:0xcfd5da,roughness:.18,metalness:.45}),gyM=new THREE.MeshStandardMaterial({color:0x8f9395,roughness:.85}),dkM=new THREE.MeshStandardMaterial({color:0x2b2224,roughness:.8}),blM=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.35,metalness:.3}),ltM=new THREE.MeshStandardMaterial({color:0xe3e7ea,roughness:.15,metalness:.45});
function B(w,hgt,d,x,y,z,m,P){var g=new THREE.Mesh(new THREE.BoxGeometry(w,hgt,d),m);g.position.set(x,y+hgt/2,z);P.add(g);return g;}
function Cy(r1,r2,hgt,x,y,z,m,P,sg){var g=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,hgt,sg||24),m);g.position.set(x,y+hgt/2,z);P.add(g);return g;}
function unit(cx,cz,n,ndx,ndz){var P=new THREE.Group(),y0=.28;P.userData.name='Агрегат '+n+' (зелёный блок на сером фундаменте)';
 /* большой блок: фундамент, тёмный пояс, зелёный корпус */
 B(9.4,4,9.8,cx,y0,cz,gyM,P);B(9,.7,9.4,cx,y0+4,cz,dkM,P);B(8.6,4.4,9,cx,y0+4.7,cz,gnM,P);B(8.8,.15,9.2,cx,y0+9.1,cz,gdM,P);
 /* цилиндрический короб на боковой стенке у угла */
 Cy(1.15,1.15,4.3,cx+4.45,y0+4.7,cz-3,gdM,P,28);
 /* синий патрубок сверху: конус и фланец */
 Cy(1.6,1.25,1.5,cx+ndx,y0+9.25,cz+ndz,blM,P,24);Cy(1.45,1.45,.15,cx+ndx,y0+10.7,cz+ndz,gdM,P,24);
 Cy(.07,.07,3.2,cx-3.4,y0+9.25,cz+3.2,blM,P,8);
 /* малый агрегат на своём фундаменте */
 var sx=cx+7.1;B(4.2,3.2,4.2,sx,y0,cz,gyM,P);B(3.8,.4,3.8,sx,y0+3.2,cz,dkM,P);B(3.4,3.2,3.4,sx,y0+3.6,cz,gnM,P);B(3.5,.12,3.5,sx,y0+6.8,cz,gdM,P);
 B(.1,2.2,1.2,sx+1.75,y0+4,cz-.8,ltM,P);B(.1,2.2,1.2,sx+1.75,y0+4,cz+.8,ltM,P);B(.2,.3,3.3,sx+1.8,y0+6.5,cz,gdM,P);
 B(.9,.9,.9,sx-.6,y0+6.9,cz+.5,gdM,P);
 /* ступенька-связь фундаментов */
 B(.4,2.4,3,cx+4.85,y0,cz,gyM,P);
 G.add(P);return P;}
unit(2.1,19.5,1,-2.0,-3.2);unit(2.1,36.8,2,-2.2,-1.2);
/* трубопроводы агрегатов: по скрину оригинала. Коллектор y=15,5; продольная труба с серым переходником на север; труба к воздухоохладителю; диагональные отводы к патрубкам; прямые нижние подводы к западным стенкам */
(function(){
var CH=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.14,metalness:.45}),BD=new THREE.MeshStandardMaterial({color:0x1b8fb5,roughness:.5,metalness:.3}),OR=new THREE.MeshStandardMaterial({color:0xe07b1a,roughness:.5,metalness:.2}),CF=new THREE.MeshStandardMaterial({color:0xc4c7c8,roughness:.4,metalness:.5}),GS=new THREE.MeshStandardMaterial({color:0xc9ccce,roughness:.6,metalness:.3}),GR=new THREE.MeshStandardMaterial({color:0xaebcc6,roughness:.4,metalness:.5}),HB=new THREE.MeshStandardMaterial({color:0x6fb7d6,roughness:.5}),HG=new THREE.MeshStandardMaterial({color:0x1fa02a,roughness:.55}),HD=new THREE.MeshStandardMaterial({color:0x1f7fa6,roughness:.5,metalness:.3}),V=THREE.Vector3,YH=15.5,PG=new THREE.Group(),XS=-10,XP=-16.5,XL=-29.8,ZH=50.6;PG.userData.name='Трубопроводы агрегатов';
function pipe(pts,r,mt,R){var path=new THREE.CurvePath(),cur=new V(pts[0][0],pts[0][1],pts[0][2]),e=pts[pts.length-1],q,a,b,c,u,w,la,lb,rr,p0,p1;
for(q=1;q<pts.length-1;q++){a=new V(pts[q-1][0],pts[q-1][1],pts[q-1][2]);b=new V(pts[q][0],pts[q][1],pts[q][2]);c=new V(pts[q+1][0],pts[q+1][1],pts[q+1][2]);
u=b.clone().sub(a);la=u.length();u.normalize();w=c.clone().sub(b);lb=w.length();w.normalize();rr=Math.min(R,la*.45,lb*.45);
p0=b.clone().sub(u.clone().multiplyScalar(rr));p1=b.clone().add(w.clone().multiplyScalar(rr));
path.add(new THREE.LineCurve3(cur.clone(),p0));path.add(new THREE.QuadraticBezierCurve3(p0,b.clone(),p1));cur=p1;}
path.add(new THREE.LineCurve3(cur.clone(),new V(e[0],e[1],e[2])));
PG.add(new THREE.Mesh(new THREE.TubeGeometry(path,Math.max(pts.length*14,Math.ceil(path.getLength()/.6)),r,16,false),mt));}
function ringZ(x,y,z,r,m){var t=new THREE.Mesh(new THREE.TorusGeometry(r+.04,.13,8,28),m||BD);t.position.set(x,y,z);PG.add(t);}
function ringX(x,y,z,r,m){var t=new THREE.Mesh(new THREE.TorusGeometry(r+.04,.13,8,28),m||BD);t.rotation.y=Math.PI/2;t.position.set(x,y,z);PG.add(t);}
function disc(x,y,z,r,hgt){var d=new THREE.Mesh(new THREE.CylinderGeometry(r,r,hgt,28),CF);d.position.set(x,y,z);PG.add(d);}
function col(x,z,top,r){var c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,top-.28,12),GS);c.position.set(x,.28+(top-.28)/2,z);PG.add(c);var f=new THREE.Mesh(new THREE.BoxGeometry(1.4,.2,1.4),GS);f.position.set(x,.38,z);PG.add(f);}
/* коллектор */
pipe([[-1.1,YH,ZH],[23.8,YH,ZH],[34.4,YH,57.6],[34.4,7.3,57.6],[38.9,7.3,57.6]],1.7,CH,3.5);
pipe([[-1.1,YH,ZH],[XL,YH,ZH],[XL,YH,28.2],[-43.2,YH,29],[-43.2,8.5,29],[-46.8,8.5,29]],1.7,CH,2.4);
[18,8,-6,-15,-24].forEach(function(x){ringX(x,YH,ZH,1.7);});ringZ(XL,YH,45,1.7);ringZ(XL,YH,34,1.7);
(function(){var t=new THREE.Mesh(new THREE.TorusGeometry(1.74,.13,8,28),BD);t.rotation.x=Math.PI/2;t.position.set(34.4,11.5,57.6);PG.add(t);})();
[3,-10,-22].forEach(function(x){col(x,ZH,YH-1.7,.4);});
/* продольная труба: серый переходник на севере, толстая часть, конус, тонкая часть к коллектору */
var gc=new THREE.Mesh(new THREE.CylinderGeometry(1.95,1.25,7.4,28),GR);gc.rotation.x=Math.PI/2;gc.position.set(XS,YH,-5.7);PG.add(gc);
var fc=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.35,.25,28),CF);fc.rotation.x=Math.PI/2;fc.position.set(XS,YH,-9.5);PG.add(fc);
pipe([[XS,YH,-2],[XS,YH,34.1]],1.95,CH,1);
var cn=new THREE.Mesh(new THREE.CylinderGeometry(.9,1.95,7.6,28),CH);cn.rotation.x=Math.PI/2;cn.position.set(XS,YH,37.9);PG.add(cn);
pipe([[XS,YH,41.7],[XS,YH,ZH]],.9,CH,1);
ringZ(XS,YH,3,1.95);ringZ(XS,YH,10,1.95);ringZ(XS,YH,18,1.95);ringZ(XS,YH,28,1.95);ringZ(XS,YH,46,.9);ringZ(XS,YH,-1,1.95,OR);
[12,30].forEach(function(z){col(XS,z,YH-1.95,.45);});
/* труба к воздухоохладителю */
pipe([[XP,YH,ZH],[XP,YH,17.3]],1.4,CH,1);
ringZ(XP,YH,46,1.4);ringZ(XP,YH,38,1.4);ringZ(XP,YH,29,1.4);ringZ(XP,YH,24,1.4,OR);col(XP,42,YH-1.4,.35);
/* воздухоохладитель: стоит в конце трубы, на её высоте; труба входит в переходник-конфузор, дальше три секции */
(function(){var G=new THREE.Group(),cx=XP,zE=17.3,
mB=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.35,metalness:.3}),mD=new THREE.MeshStandardMaterial({color:0xdde2e6,roughness:.35,metalness:.3}),mF=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.14,metalness:.45}),mK=new THREE.MeshStandardMaterial({color:0x1b2328,roughness:.9});
function bx(w,hh,d,x,y,z,m){var o=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),m);o.position.set(x,y,z);G.add(o);return o;}
G.userData.name='Воздухоохладитель (синий корпус, зелёные секции)';
var H=4.2,W=8.0,L=.1,HL=3.6,zb0=zE-HL,zc=zb0-L/2;
/* переходник: от квадрата под трубу (3x3) к сечению корпуса, как на скрине */
var gy=new THREE.CylinderGeometry(.7071,.7071,HL,4,1);gy.rotateY(Math.PI/4);gy=gy.toNonIndexed();var pa=gy.attributes.position,vi;
for(vi=0;vi<pa.count;vi++){var top=pa.getY(vi)>0;pa.setX(vi,pa.getX(vi)*(top?3.0:W));pa.setZ(vi,pa.getZ(vi)*(top?3.0:H));}
gy.computeVertexNormals();var hd=new THREE.Mesh(gy,mD);hd.rotation.x=Math.PI/2;hd.position.set(cx,YH,zE-HL/2);G.add(hd);
var fl=new THREE.Mesh(new THREE.CylinderGeometry(1.75,1.75,.3,28),CF);fl.rotation.x=Math.PI/2;fl.position.set(cx,YH,zE);G.add(fl);
/* корпус */
bx(W,H,L,cx,YH,zc,mB);bx(W+.1,.18,L+.1,cx,YH+H/2+.09,zc,mD);
/* дальний торец: жалюзийная решётка как у вентиляции — наклонные пластины в синей раме */
var ze=zb0-L,mV=new THREE.MeshStandardMaterial({color:0xaeb4b8,roughness:.3,metalness:.45}),mL=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.14,metalness:.45});
bx(W,H,.2,cx,YH,ze-.1,mV);
[-2.67,0,2.67].forEach(function(sx){for(var i=0;i<6;i++){var bl=new THREE.Mesh(new THREE.BoxGeometry(2.5,.06,.7),mL);bl.rotation.x=-.6;bl.position.set(cx+sx,YH+H/2-.4-i*.68,ze-.4);G.add(bl);}});
[-W/2+.1,-1.33,1.33,W/2-.1].forEach(function(sx){bx(.2,H,.8,cx+sx,YH,ze-.4,mD);});
[1,-1].forEach(function(s){bx(W,.2,.8,cx,YH+s*(H/2-.1),ze-.4,mD);});
PG.add(G);})();
/* стояк: от земли вверх, колено на запад к трубе воздухоохладителя; от него две ветки (с переходами) к нижним подводам агрегатов */
(function(){var XT=-20.3,ZT=32.2;
var YT=27;pipe([[XT,.7,ZT],[XT,YT,ZT],[XT-6.5,YT,ZT]],1.7,CH,3);var sf=new THREE.Mesh(new THREE.CylinderGeometry(2.0,2.0,.3,28),CF);sf.rotation.z=Math.PI/2;sf.position.set(XT-6.5,YT,ZT);PG.add(sf);
disc(XT,.38,ZT,2.6,.22);[0,1,2,3,4,5,6,7].forEach(function(k){var an=k*Math.PI/4,bb=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.35,6),CF);bb.position.set(XT+Math.cos(an)*2.2,.6,ZT+Math.sin(an)*2.2);PG.add(bb);});
[4.5,9.5].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(1.74,.13,8,28),BD);t.rotation.x=Math.PI/2;t.position.set(XT,y,ZT);PG.add(t);});
ringX(XT-3,YT,ZT,1.7);[14.5].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(1.74,.13,8,28),BD);t.rotation.x=Math.PI/2;t.position.set(XT,y,ZT);PG.add(t);});})();
/* к агрегатам: диагональ 45° сверху с коленом вниз в патрубок; прямой нижний подвод в западную стенку */
[[1,19.5,.1,16.3],[2,36.8,-.1,35.6]].forEach(function(p){var zc=p[1],xn=p[2],zn=p[3];
 pipe([[XS,YH,zn-(xn-XS)],[xn,YH,zn],[xn,11.5,zn]],1.2,CH,2);
 ringZ(xn,13.4,zn,1.2);var t=new THREE.Mesh(new THREE.TorusGeometry(1.24,.13,8,28),OR);t.position.set((XS+xn)/2-.7,YH,(zn-(xn-XS)+zn)/2);t.rotation.y=Math.PI/4;PG.add(t);
 var cd=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.5,1.3,24),CH);cd.position.set(xn,12.5,zn);PG.add(cd);
 pipe([[-20.3,10.2,32.2],[-14.5,6.5,zc],[-4.2,6.5,zc]],1.1,CH,2.6);
 var rc=new THREE.Mesh(new THREE.CylinderGeometry(1.1,.9,1.3,24),CH);rc.rotation.z=Math.PI/2;rc.position.set(-3.55,6.5,zc);PG.add(rc);
 pipe([[-2.9,6.5,zc],[-1.8,6.5,zc]],.9,CH,1);
 var fp=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,.25,28),CF);fp.rotation.z=Math.PI/2;fp.position.set(-2.1,6.5,zc);PG.add(fp);
 var bs=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.25,.9,24),HG);bs.rotation.z=Math.PI/2;bs.position.set(-1.8,6.5,zc);PG.add(bs);
 ringX(-4.6,6.5,zc,1.1);});
G.add(PG);})();
/* ===== Металлоконструкции каркаса агрегатов и эстакада (одним объектом на материал) ===== */
(function(){
var BK={};function bk(n){return BK[n]||(BK[n]={p:[],n:[]});}
function cr(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function nm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];}
function mem(n,x1,y1,z1,x2,y2,z2,s,t){t=t||s;var b=bk(n),d=nm([x2-x1,y2-y1,z2-z1]),ref=Math.abs(d[1])>.99?[1,0,0]:[0,1,0],u=nm(cr(d,ref)),v=cr(d,u),sg=[[-1,-1],[1,-1],[1,1],[-1,1]],A=[],Bq=[],i,c=[(x1+x2)/2,(y1+y2)/2,(z1+z2)/2];
for(i=0;i<4;i++){var o=[u[0]*sg[i][0]*s/2+v[0]*sg[i][1]*t/2,u[1]*sg[i][0]*s/2+v[1]*sg[i][1]*t/2,u[2]*sg[i][0]*s/2+v[2]*sg[i][1]*t/2];A.push([x1+o[0],y1+o[1],z1+o[2]]);Bq.push([x2+o[0],y2+o[1],z2+o[2]]);}
function quad(q0,q1,q2,q3){var m=[(q0[0]+q1[0]+q2[0]+q3[0])/4,(q0[1]+q1[1]+q2[1]+q3[1])/4,(q0[2]+q1[2]+q2[2]+q3[2])/4],n=nm(cr([q1[0]-q0[0],q1[1]-q0[1],q1[2]-q0[2]],[q2[0]-q0[0],q2[1]-q0[1],q2[2]-q0[2]])),out=[m[0]-c[0],m[1]-c[1],m[2]-c[2]],tmp;
if(n[0]*out[0]+n[1]*out[1]+n[2]*out[2]<0){tmp=q1;q1=q3;q3=tmp;n=[-n[0],-n[1],-n[2]];}
[q0,q1,q2,q0,q2,q3].forEach(function(p){b.p.push(p[0],p[1],p[2]);b.n.push(n[0],n[1],n[2]);});}
for(i=0;i<4;i++){var j=(i+1)%4;quad(A[i],A[j],Bq[j],Bq[i]);}
quad(A[0],A[1],A[2],A[3]);quad(Bq[0],Bq[1],Bq[2],Bq[3]);}
function bx(n,x1,x2,y1,y2,z1,z2){mem(n,x1,(y1+y2)/2,(z1+z2)/2,x2,(y1+y2)/2,(z1+z2)/2,z2-z1,y2-y1);}
var Y0=.28,XW=-4.8,XE=11.8,ZN=12.2,ZM=28.2,ZS=44.2,L1=4.6,L2=9.2,LT=12.6;
/* стойки с фундаментами и опорными плитами */
[XW,XE].forEach(function(x){(x===XE?[ZN,25.8,30.6,ZS]:[ZN,ZM,ZS]).forEach(function(z){mem('T',x,Y0,z,x,LT,z,.46);bx('C',x-.9,x+.9,0,.55,z-.9,z+.9);bx('P',x-.45,x+.45,.55,.62,z-.45,z+.45);});});
/* ригели по уровням */
[L1,L2,LT].forEach(function(y){[ZN,ZS].forEach(function(z){mem('T',XW,y,z,XE,y,z,.3,.34);});mem('T',XW,y,ZM,2.9,y,ZM,.3,.34);[25.8,30.6].forEach(function(z){mem('T',5.5,y,z,XE,y,z,.3,.34);});[XW,XE].forEach(function(x){mem('T',x,y,ZN,x,y,ZS,.3,.34);});});
/* вертикальные связи: восточная плоскость и торцы */
[[ZN,25.8],[30.6,ZS]].forEach(function(p){[[L1,L2],[L2,LT]].forEach(function(l){mem('T',XE,l[0],p[0],XE,l[1],p[1],.16);mem('T',XE,l[0],p[1],XE,l[1],p[0],.16);});});
[ZN,ZS].forEach(function(z){[[L1,L2],[L2,LT]].forEach(function(l){mem('T',XW,l[0],z,XE,l[1],z,.16);mem('T',XW,l[1],z,XE,l[0],z,.16);});});
/* центральная башня между агрегатами: четыре стойки, пояса, раскосы */
var tx1=2.9,tx2=5.5,tz1=26.9,tz2=29.5;
[[tx1,tz1],[tx2,tz1],[tx1,tz2],[tx2,tz2]].forEach(function(p){mem('T',p[0],Y0,p[1],p[0],LT,p[1],.3);bx('C',p[0]-.6,p[0]+.6,0,.45,p[1]-.6,p[1]+.6);});
[2.1,4.6,L2,11.0,LT].forEach(function(y){mem('T',tx1,y,tz1,tx2,y,tz1,.18);mem('T',tx1,y,tz2,tx2,y,tz2,.18);mem('T',tx1,y,tz1,tx1,y,tz2,.18);mem('T',tx2,y,tz1,tx2,y,tz2,.18);});
[[.28,4.6],[4.6,L2],[L2,LT]].forEach(function(l){mem('T',tx1,l[0],tz1,tx2,l[1],tz1,.12);mem('T',tx2,l[0],tz1,tx1,l[1],tz1,.12);mem('T',tx1,l[0],tz2,tx2,l[1],tz2,.12);mem('T',tx2,l[0],tz2,tx1,l[1],tz2,.12);mem('T',tx1,l[0],tz1,tx1,l[1],tz2,.12);mem('T',tx1,l[1],tz1,tx1,l[0],tz2,.12);mem('T',tx2,l[0],tz1,tx2,l[1],tz2,.12);mem('T',tx2,l[1],tz1,tx2,l[0],tz2,.12);});
/* связи башни с боковыми рамами */
[L2,LT].forEach(function(y){mem('T',XW,y,ZM,tx1,y,ZM,.24,.28);[25.8,30.6].forEach(function(z){mem('T',tx2,y,z,tx2,y,z<ZM?tz1:tz2,.2);});});
/* лестница-стремянка на башне */
mem('R',tx1+.3,.28,tz1-.1,tx1+.3,L2+1,tz1-.1,.05);mem('R',tx1+1.0,.28,tz1-.1,tx1+1.0,L2+1,tz1-.1,.05);var ri;for(ri=0;ri<18;ri++){mem('R',tx1+.3,.6+ri*.5,tz1-.1,tx1+1.0,.6+ri*.5,tz1-.1,.04);}
/* настилы на отм. 4,6 и 9,2: торцевые, средняя и боковые полосы */
[[L1,'D'],[L2,'D']].forEach(function(l){var y=l[0];
 bx('D',XW,XE,y-.05,y+.05,ZN,ZN+2.4);bx('D',XW,XE,y-.05,y+.05,ZS-2.4,ZS);if(y===L1){bx('D',XW,5.5,y-.05,y+.05,24.6,31.8);bx('D',5.5,XE,y-.05,y+.05,24.6,27.3);bx('D',5.5,XE,y-.05,y+.05,29.1,31.8);}else bx('D',XW,XE,y-.05,y+.05,24.6,31.8);
 bx('D',XW,XW+2.3,y-.05,y+.05,ZN,ZS);bx('D',XE-.8,XE,y-.05,y+.05,ZN,ZS);});
/* ограждения по периметру и вокруг агрегатов на отм. 9,2 */
function rail(x1,x2,z1,z2,y){var xs=x2-x1,zs=z2-z1,n,i;
 [[x1,z1,x2,z1],[x1,z2,x2,z2],[x1,z1,x1,z2],[x2,z1,x2,z2]].forEach(function(e){var L=Math.hypot(e[2]-e[0],e[3]-e[1]),k=Math.max(1,Math.round(L/2));
  for(i=0;i<=k;i++){var px=e[0]+(e[2]-e[0])*i/k,pz=e[1]+(e[3]-e[1])*i/k;mem('R',px,y,pz,px,y+1.1,pz,.06);}
  mem('R',e[0],y+1.1,e[1],e[2],y+1.1,e[3],.05);mem('R',e[0],y+.55,e[1],e[2],y+.55,e[3],.05);mem('R',e[0],y+.1,e[1],e[2],y+.1,e[3],.04,.2);});}
rail(XW,XE,ZN,ZS,L2);rail(XW,XE,ZN,ZS,L1);
/* верхняя площадка на отм. 12,6: полосы по периметру и в промежутке, проём под лестницу подъёма с севера */
(function(){var y=LT;bx('D',XW,-1.0,y-.05,y+.05,ZN,ZN+2.4);bx('D',XW,XE,y-.05,y+.05,ZS-2.4,ZS);bx('D',XW,XE,y-.05,y+.05,24.6,31.8);bx('D',XW,XW+2.3,y-.05,y+.05,ZN,ZS);bx('D',XE-.8,XE,y-.05,y+.05,ZN,ZS);})();
rail(XW,XE,ZN,ZS,LT);stairX(L2,LT,5.0,-1.0,ZN+1.2,1.1);

[19.5,36.8].forEach(function(z){rail(-2.5,11.0,z-4.9,z+4.9,L2);});
/* балки настила: рёбра по краям каждой полосы и поперечные под настилом, как на оригинале */
[L1,L2,LT].forEach(function(y){var yy=y-.28,zl=(y===LT?[ZS-2.4,ZS,24.6,31.8]:[ZN,ZN+2.4,24.6,31.8,ZS-2.4,ZS]),i;
 zl.forEach(function(z){mem('T',XW,yy,z,XE,yy,z,.22,.34);});
 if(y===LT)mem('T',XW,yy,ZN,-1.0,yy,ZN,.22,.34);
 [XW,XW+2.3].forEach(function(x){mem('T',x,yy,ZN,x,yy,ZS,.22,.34);});
 for(i=0;i<3;i++){var cz=[ZN+1.2,ZS-1.2,28.2][i];}
 for(i=XW+3.0;i<XE-1;i+=3.0){if(y===L1&&i>5.3)continue;mem('T',i,yy+.05,24.6,i,yy+.05,31.8,.18,.28);}
 [[ZN,ZN+2.4],[ZS-2.4,ZS]].forEach(function(p){if(y===LT&&p[0]===ZN)return;for(i=XW+3.0;i<XE-1;i+=3.0){if(i>-2.5&&i<11&&false)continue;mem('T',i,yy+.05,p[0],i,yy+.05,p[1],.18,.28);}});
 for(i=ZN+3;i<ZS-2;i+=3.6){if(i>24&&i<32)continue;mem('T',XW,yy+.05,i,XW+2.3,yy+.05,i,.18,.28);}
});

/* лестницы: подъём на отм. 4,6 и на 9,2 с западной стороны */
function stairX(y0,y1,x0,x1,z,w){var n=Math.round(Math.abs(y1-y0)/.2),i,dx=(x1-x0)/n,dy=(y1-y0)/n;for(i=0;i<n;i++){bx('D',x0+dx*i-.05+Math.min(0,dx*1),x0+dx*i+Math.abs(dx)+.05+Math.min(0,dx),y0+dy*(i+1)-.05,y0+dy*(i+1)+.01,z-w/2,z+w/2);}
 mem('T',x0,y0,z-w/2,x1,y1,z-w/2,.08,.26);mem('T',x0,y0,z+w/2,x1,y1,z+w/2,.08,.26);mem('R',x0,y0+1,z-w/2,x1,y1+1,z-w/2,.05);mem('R',x0,y0+1,z+w/2,x1,y1+1,z+w/2,.05);}
function stairZ(y0,y1,z0,z1,x,w){var n=Math.round(Math.abs(y1-y0)/.2),i,dz=(z1-z0)/n,dy=(y1-y0)/n;for(i=0;i<n;i++){bx('D',x-w/2,x+w/2,y0+dy*(i+1)-.05,y0+dy*(i+1)+.01,Math.min(z0+dz*i,z0+dz*i+dz)-.05,Math.max(z0+dz*i,z0+dz*i+dz)+.05);}
 mem('T',x-w/2,y0,z0,x-w/2,y1,z1,.08,.26);mem('T',x+w/2,y0,z0,x+w/2,y1,z1,.08,.26);mem('R',x-w/2,y0+1,z0,x-w/2,y1+1,z1,.05);mem('R',x+w/2,y0+1,z0,x+w/2,y1+1,z1,.05);}
stairX(Y0,L1,10.9,5.5,ZM,1.6);stairZ(Y0,L1,22.5,ZN-.4,XW-1.7,1.1);bx('D',XW-2.3,XW,L1-.05,L1+.05,ZN-3.2,ZN);bx('D',XW-2.3,XW,L1-.05,L1+.05,ZN-.4,ZN+.001);
stairX(L1,L2,XW-2.2,XW+1.0,ZN-2.0,1.1);bx('D',XW+1.0,XW+3.2,L2-.05,L2+.05,ZN-3.1,ZN);
mem('T',XW-2.3,Y0,ZN-3.2,XW-2.3,L1,ZN-3.2,.2);mem('T',XW-2.3,Y0,ZN,XW-2.3,L1,ZN,.2);
/* эстакада: портальные рамы с шагом 7,2 м, продольные балки, связи и две зелёные трубы */
var XR=[-28.0,-20.8,-13.6,-6.4,.8,8.0],ZA=63.9,ZB=67.1,YR=9.0;
XR.forEach(function(x){[ZA,ZB].forEach(function(z){mem('T',x,Y0,z,x,YR,z,.4);bx('C',x-.8,x+.8,0,.5,z-.8,z+.8);});mem('T',x,YR,ZA,x,YR,ZB,.3,.34);mem('T',x,4.5,ZA,x,4.5,ZB,.22);});
[ZA,ZB].forEach(function(z){mem('T',XR[0],YR,z,XR[XR.length-1],YR,z,.3,.34);mem('T',XR[0],4.5,z,XR[XR.length-1],4.5,z,.22);
 [[0,1],[XR.length-2,XR.length-1]].forEach(function(p){var xa=XR[p[0]],xb=XR[p[1]];mem('T',xa,Y0,z,xb,YR,z,.14);mem('T',xb,Y0,z,xa,YR,z,.14);});});
/* площадка обслуживания вдоль коллектора (труба на отм. 15,5, z=50,6): настил со стороны юга, консоли, стойки, перила, вертикальная лестница */
var PX=[-26,-19.5,-13,-6.5,0,6.5,12,22.4],YP=13.4,ZP1=52.4,ZP2=54.0,XP1=-28.5,XP2=23.0;
bx('D',XP1,XP2,YP-.05,YP+.05,ZP1,ZP2);
mem('T',XP1,YP-.15,52.6,XP2,YP-.15,52.6,.22,.26);mem('T',XP1,YP-.15,53.9,XP2,YP-.15,53.9,.22,.26);
PX.forEach(function(x){mem('T',x,Y0,53.5,x,YP,53.5,.3);bx('C',x-.7,x+.7,0,.45,52.8,54.2);mem('T',x,YP-.3,50.6,x,YP-.3,53.5,.22,.26);mem('T',x,YP-2.4,53.5,x,YP-.3,52.0,.14);});
(function(){var xs=[],k=Math.round((XP2-XP1)/2),i;for(i=0;i<=k;i++){var px=XP1+(XP2-XP1)*i/k;mem('R',px,YP,ZP2,px,YP+1.1,ZP2,.06);}
mem('R',XP1,YP+1.1,ZP2,XP2,YP+1.1,ZP2,.05);mem('R',XP1,YP+.55,ZP2,XP2,YP+.55,ZP2,.05);
mem('R',XP1,YP,ZP1,XP1,YP+1.1,ZP1,.06);mem('R',XP1,YP+1.1,ZP1,XP1,YP+1.1,ZP2,.05);mem('R',XP2,YP,ZP1,XP2,YP+1.1,ZP1,.06);mem('R',XP2,YP+1.1,ZP1,XP2,YP+1.1,ZP2,.05);
mem('R',-27.6,Y0,54.4,-27.6,YP+1.1,54.4,.05);mem('R',-27.1,Y0,54.4,-27.1,YP+1.1,54.4,.05);for(i=0;i<44;i++){mem('R',-27.6,.6+i*.3,54.4,-27.1,.6+i*.3,54.4,.04);}})();
/* площадки обслуживания вдоль продольной трубы и трубы воздухоохладителя (между ними) и вдоль западной ноги коллектора */
function walk(xa,xb,za,zb,y,zs,b0,b1,cxs,ladX,nl){
 bx('D',xa,xb,y-.05,y+.05,za,zb);
 mem('T',xa+.2,y-.15,za,xa+.2,y-.15,zb,.2,.26);mem('T',xb-.2,y-.15,za,xb-.2,y-.15,zb,.2,.26);
 zs.forEach(function(z){mem('T',b0,y-.5,z,b1,y-.5,z,.3,.36);
  cxs.forEach(function(x){mem('T',x,Y0,z,x,y-.5,z,.3);bx('C',x-.7,x+.7,0,.45,z-.7,z+.7);bx('P',x-.4,x+.4,.45,.52,z-.4,z+.4);var sg=((b0+b1)/2>x)?1:-1;mem('T',x,y-2.6,z,x+sg*1.6,y-.5,z,.14);});});
 var i,k=Math.max(1,Math.round((zb-za)/2));
 [xa,xb].forEach(function(x){for(i=0;i<=k;i++){var pz=za+(zb-za)*i/k;mem('R',x,y,pz,x,y+1.1,pz,.06);}mem('R',x,y+1.1,za,x,y+1.1,zb,.05);mem('R',x,y+.55,za,x,y+.55,zb,.05);});
 mem('R',xa,y+1.1,zb,xb,y+1.1,zb,.05);mem('R',xa,y+.55,zb,xb,y+.55,zb,.05);
 if(!nl){mem('L',ladX-.25,Y0,za-.35,ladX-.25,y+1.1,za-.35,.05);mem('L',ladX+.25,Y0,za-.35,ladX+.25,y+1.1,za-.35,.05);for(i=0;i<Math.floor((y-.4)/.3);i++){mem('L',ladX-.25,.6+i*.3,za-.35,ladX+.25,.6+i*.3,za-.35,.04);}}}
walk(-14.7,-12.4,18.5,48.5,13.4,[23,28.2,33,43.5,48],-18.4,-8.0,[-18.4,-8.0],-13.55,true);
walk(-27.9,-25.9,29.5,48.5,13.4,[33,40.5,47.5],-29.4,-24.6,[-24.6],-26.9);
/* площадка обслуживания под воздухоохладителем + двухъярусная металлоконструкция снизу */
(function(){var cy=13.2,ym=6.8,xa=-23.4,xb=-12.3,za=10.4,zb=18.5,xs=[-22.8,-17.6,-12.9],zs=[11.2,14.8,17.6],i,j;
 bx('D',xa,xb,cy-.05,cy+.05,za,zb);
 [xa+.2,xb-.2].forEach(function(x){mem('T',x,cy-.15,za,x,cy-.15,zb,.2,.26);});
 [za+.2,(za+zb)/2,zb-.2].forEach(function(z){mem('T',xa,cy-.15,z,xb,cy-.15,z,.2,.26);});
 [cy-.5,ym].forEach(function(y){zs.forEach(function(z){mem('T',xs[0],y,z,xs[2],y,z,.3,.36);});xs.forEach(function(x){mem('T',x,y,zs[0],x,y,zs[2],.3,.36);});});
 zs.forEach(function(z){xs.forEach(function(x){mem('T',x,Y0,z,x,cy-.5,z,.34);bx('C',x-.8,x+.8,0,.45,z-.8,z+.8);bx('P',x-.45,x+.45,.45,.52,z-.45,z+.45);});});
 function xb2(xa1,za1,xa2,za2,y1,y2){mem('T',xa1,y1,za1,xa2,y2,za2,.14);mem('T',xa1,y2,za1,xa2,y1,za2,.14);}
 [[Y0+.3,ym],[ym,cy-.6]].forEach(function(lv){
  for(i=0;i<2;i++){[zs[0],zs[2]].forEach(function(z){xb2(xs[i],z,xs[i+1],z,lv[0],lv[1]);});}
  for(j=0;j<2;j++){[xs[0],xs[2]].forEach(function(x){xb2(x,zs[j],x,zs[j+1],lv[0],lv[1]);});}});
 [[xs[0],zs[0],xs[2],zs[2]],[xs[0],zs[2],xs[2],zs[0]]].forEach(function(d){mem('T',d[0],ym,d[1],d[2],ym,d[3],.12);});
 function post(x,z){mem('R',x,cy,z,x,cy+1.1,z,.06);}
 function side(x1,z1,x2,z2){var n=Math.max(1,Math.round(Math.hypot(x2-x1,z2-z1)/1.8));for(i=0;i<=n;i++)post(x1+(x2-x1)*i/n,z1+(z2-z1)*i/n);mem('R',x1,cy+1.1,z1,x2,cy+1.1,z2,.05);mem('R',x1,cy+.55,z1,x2,cy+.55,z2,.05);mem('R',x1,cy,z1,x2,cy,z2,.04);}
 side(xa,za,xa,zb);side(xa,za,xb,za);side(xb,za,xb,zb);side(xa,zb,-20.8,zb);side(-19.8,zb,-15.0,zb);side(-15.0,zb,xb,zb);
 var lx=-20.3,lz=zb+.35;mem('L',lx-.25,Y0,lz,lx-.25,cy+1.1,lz,.05);mem('L',lx+.25,Y0,lz,lx+.25,cy+1.1,lz,.05);for(i=0;i<Math.floor((cy-.4)/.3);i++)mem('L',lx-.25,.6+i*.3,lz,lx+.25,.6+i*.3,lz,.04);
})();
/* ===== сборка мешей ===== */
var MT={T:new THREE.MeshStandardMaterial({color:0xf2f4f5,roughness:.5,metalness:.35}),R:new THREE.MeshStandardMaterial({color:0xf2c300,roughness:.5,metalness:.2}),L:new THREE.MeshStandardMaterial({color:0x5fe0dc,roughness:.5,metalness:.2}),D:new THREE.MeshStandardMaterial({color:0x363a3e,roughness:1,metalness:0}),C:new THREE.MeshStandardMaterial({color:0x7a7c7e,roughness:.9}),P:new THREE.MeshStandardMaterial({color:0x3d4144,roughness:.7,metalness:.3})},
NM={T:'Металлоконструкции: стойки, балки, связи',R:'Ограждения и лестничные перила',L:'Вертикальные лестницы',D:'Площадки и ступени',C:'Фундаменты стоек',P:'Опорные плиты стоек'},SG=new THREE.Group();SG.userData.name='Металлоконструкции и эстакада';
Object.keys(BK).forEach(function(k){var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(BK[k].p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(BK[k].n,3));var m=new THREE.Mesh(g,MT[k]);m.userData.name=NM[k];SG.add(m);});
/* две зелёные трубы эстакады */
var gm=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.35,metalness:.3});
[64.4,66.6].forEach(function(z){var c=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,XR[XR.length-1]-XR[0]+4,20),gm);c.rotation.z=Math.PI/2;c.position.set((XR[0]+XR[XR.length-1])/2,YR+.15+.6+.05,z);c.userData.name='Трубы эстакады';SG.add(c);});
G.add(SG);})();

})();
})();
/* ===== Площадка ёмкостей и теплообменников (юго-запад, красная зона на плане) ===== */
(function(){
var Q=new THREE.Group();Q.userData.name='Площадка ёмкостей и теплообменников';
function M(c,r,mt){return new THREE.MeshStandardMaterial({color:c,roughness:r==null?.5:r,metalness:mt==null?.25:mt});}
var mBl=M(0xeceff1,.14,.45),mBd=M(0xdde2e6,.16,.45),mGr=M(0xeceff1,.35,.3),mGd=M(0xeceff1,.35,.3),mCo=M(0xb9b9b4,.95,0),mDk=M(0xcfd5da,.2,.45),mPl=M(0xe3e7ea,.15,.45),mYl=M(0xf2c300,.5,.2);
function add(p,g,m,x,y,z,nm){var o=new THREE.Mesh(g,m);o.position.set(x,y,z);if(nm)o.userData.name=nm;p.add(o);return o;}
function B(p,w,hh,d,m,x,y,z,nm){return add(p,new THREE.BoxGeometry(w,hh,d),m,x,y,z,nm);}
/* плита */
var pad=B(Q,52,.28,23.5,M(0xd9d9d6,.95,0),-68,.14,56.25,'Бетонная плита площадки ёмкостей');
var pad2=B(Q,62,.28,29.5,M(0xd9d9d6,.95,0),-72,.14,29.75,'Бетонная плита высоких ёмкостей');
var O=new THREE.Group();O.position.set(-70,.28,50);Q.add(O);
/* вертикальная ёмкость: фундамент, обечайка, днище-фланец, крыша, помост с перилами, штуцеры, лестница */
function vessel(x,z,D,H,nz,name,mh){var g=new THREE.Group(),r=D/2;g.userData.name=name;g.position.set(x,0,z);O.add(g);
 add(g,new THREE.CylinderGeometry(r+.5,r+.5,.45,48),mCo,0,.22,0);
 add(g,new THREE.CylinderGeometry(r,r,H,56),mBl,0,.45+H/2,0);
 add(g,new THREE.CylinderGeometry(r+.22,r+.22,.4,56),mBd,0,.65,0);
 var ty=.45+H;add(g,new THREE.CylinderGeometry(r*.97,r,.3,56),mBl,0,ty+.15,0);ty+=.3;
 [0,1,2].forEach(function(k){var s=B(g,.07,.03,D*.96,mDk,0,ty+.01,0);s.rotation.y=k*Math.PI/3;});
 B(g,D*.98,.12,1.5,mGr,0,ty+.5,0);[-1,1].forEach(function(s){B(g,D*.98,.05,.05,mGr,0,ty+1.6,s*.75);B(g,D*.98,.05,.05,mGr,0,ty+1.05,s*.75);for(var i=-4;i<=4;i++)B(g,.05,1.1,.05,mGr,i*D*.11,ty+1.05,s*.75);});
 for(var i=-3;i<=3;i+=2)B(g,.2,.5,.2,mGr,i*D*.13,ty+.2,0);
 for(var k=0;k<nz;k++){var px=(k-(nz-1)/2)*D*.34-(mh?0:0);add(g,new THREE.CylinderGeometry(.55,.55,3.4,24),mGr,px,ty+1.9,0);var fr=add(g,new THREE.TorusGeometry(.62,.09,8,24),mGd,px,ty+.8,0);fr.rotation.x=Math.PI/2;fr=add(g,new THREE.TorusGeometry(.62,.09,8,24),mGd,px,ty+3.4,0);fr.rotation.x=Math.PI/2;add(g,new THREE.CylinderGeometry(.08,.08,2.2,8),M(0x6b4a45,.7,.2),px+D*.16,ty+1.1,.9);}
 if(mh)B(g,1.8,.14,1.8,mGd,D*.1,ty+.2,0);
 [[.6,-.75],[-.7,.8]].forEach(function(p){var t=add(g,new THREE.TorusGeometry(.3,.07,8,20),mGd,p[0]*D*.3,ty+.05,p[1]*r*.5);t.rotation.x=Math.PI/2;});
 var a=.9;for(var s=-1;s<=1;s+=2)B(g,.08,H,.08,mGr,Math.cos(a)*(r+.12)+s*.25*Math.sin(a),.45+H/2,Math.sin(a)*(r+.12)-s*.25*Math.cos(a));
 for(var j=0;j<Math.floor(H/.4);j++)B(g,.5,.04,.04,mGr,Math.cos(a)*(r+.12),.8+j*.4,Math.sin(a)*(r+.12));
 return g;}
vessel(-13.65,-4.1,12,4.5,2,'Ёмкость 1 (Ø12 м)',true);
vessel(-1.95,-4.1,7.7,4.6,1,'Ёмкость 2 (Ø7,7 м)',false);
vessel(6.5,-4.35,6.4,3.6,1,'Ёмкость 3 (Ø6,4 м)',false);
vessel(15,-4.5,8,4.6,1,'Ёмкость 4 (Ø8 м)',false);
/* горизонтальный кожухотрубный теплообменник на двух сёдлах */
function hx(x,z,L,d,name){var g=new THREE.Group();g.userData.name=name;g.position.set(x,0,z);O.add(g);var yc=.9+d/2;
 var c=add(g,new THREE.CylinderGeometry(d/2,d/2,L,32),mBd,0,yc,0);c.rotation.z=Math.PI/2;
 [-1,1].forEach(function(s){var e=add(g,new THREE.SphereGeometry(d/2,24,16),mDk,s*L/2,yc,0);e.scale.set(.4,1,1);var f=add(g,new THREE.CylinderGeometry(d/2+.12,d/2+.12,.18,32),mBd,s*(L/2-.5),yc,0);f.rotation.z=Math.PI/2;
  B(g,.45,.9+d*.1,d*.9,mGr,s*L*.3,.45,0);});
 [-.34,-.2,.22,.36].forEach(function(f){add(g,new THREE.CylinderGeometry(.42,.42,.55,20),mGd,f*L,yc+d/2+.2,0);add(g,new THREE.TorusGeometry(.4,.07,8,20),mGd,f*L,yc+d/2+.48,0).rotation.x=Math.PI/2;});
 return g;}
hx(11.2,.6,12,1.7,'Теплообменник горизонтальный 1');hx(11.8,4.2,11.5,1.7,'Теплообменник горизонтальный 4');
hx(-15.1,5.2,12,1.7,'Теплообменник горизонтальный 2');
hx(-15.1,8.2,12.5,1.7,'Теплообменник горизонтальный 3');
/* пластинчатый теплообменник: две торцевые плиты, пакет пластин, стяжные шпильки, опорная рама */
function phe(x,z,name){var g=new THREE.Group();g.userData.name=name;g.position.set(x,0,z);g.scale.set(1.5,1.5,1.5);O.add(g);
 B(g,.14,2.6,1.7,mBd,-1.1,1.7,0);B(g,.14,2.6,1.7,mBd,1.1,1.7,0);
 for(var i=0;i<22;i++)B(g,.04,2.3,1.5,mPl,-.95+i*.086,1.7,0);
 [-.7,.7].forEach(function(dz){B(g,2.3,.05,.05,mGr,0,2.75,dz);B(g,2.3,.05,.05,mGr,0,.75,dz);});
 B(g,2.5,.2,1.8,mBd,0,.4,0);[-1.1,1.1].forEach(function(px){B(g,.12,.6,.12,mBd,px,.1,.7);B(g,.12,.6,.12,mBd,px,.1,-.7);});
 [[.6,.9],[-.6,-.9]].forEach(function(p){add(g,new THREE.CylinderGeometry(.18,.18,.6,14),mGd,p[0],3.15,p[1]*.5);});
 return g;}
phe(4.2,9.5,'Пластинчатый теплообменник 1');phe(20.5,9.5,'Пластинчатый теплообменник 2');

var O2=new THREE.Group();O2.position.set(-70,.28,40);Q.add(O2);
/* ===== второй ряд: высокие ёмкости с коническими крышами, труба-стояк, белые аппараты (вид сбоку/сверху с оригинала) ===== */
var mWh=M(0xd6e4ea,.45,.25),mBr=M(0x6b4a45,.7,.2),mGy=M(0x9a9ea2,.45,.5);
function fr(g,r1,r2,hh,m,y){return add(g,new THREE.CylinderGeometry(r2,r1,hh,48),m,0,y+hh/2,0);}
function elbow(g,y,r,ang,len){var p=new THREE.Group();p.position.set(0,y,0);p.rotation.y=ang;g.add(p);
 add(p,new THREE.CylinderGeometry(r,r,len*.7,28),mGd,0,len*.35,0);add(p,new THREE.SphereGeometry(r,28,18),mGd,0,len*.7,0);
 var c=add(p,new THREE.CylinderGeometry(r,r,len,28),mGd,Math.sin(1.05)*len*.5,len*.7+Math.cos(1.05)*len*.5,0);c.rotation.z=-1.05;return p;}
var mYl=M(0xf2c300,.5,.2),mDc=M(0x363a3e,1,0),mTl=M(0xf2f4f5,.5,.35);
function sg(g,a,b,r,mat){var d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,6),mat);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());g.add(m);}
function platRing(g,ri,ro,y,rs,ys,gap,top){
 var sh=new THREE.Shape();sh.absarc(0,0,ro,0,Math.PI*2,false);var ho=new THREE.Path();ho.absarc(0,0,ri-.02,0,Math.PI*2,true);sh.holes.push(ho);
 var m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false,curveSegments:48}),mDc);m.rotation.x=-Math.PI/2;m.position.y=y-.06;m.userData.name='Площадка обслуживания';g.add(m);
 var tr=new THREE.Mesh(new THREE.TorusGeometry(ro-.05,.05,6,64),mYl);tr.rotation.x=Math.PI/2;tr.position.y=y+1.1;g.add(tr);
 var t2=new THREE.Mesh(new THREE.TorusGeometry(ro-.05,.04,6,64),mYl);t2.rotation.x=Math.PI/2;t2.position.y=y+.55;g.add(t2);
 var t3=new THREE.Mesh(new THREE.TorusGeometry(ro-.05,.05,6,64),mTl);t3.rotation.x=Math.PI/2;t3.position.y=y-.1;g.add(t3);
 var n=Math.round(ro*2.2),q;for(q=0;q<n;q++){var a=q/n*Math.PI*2;if(Math.abs(Math.atan2(Math.sin(a-gap),Math.cos(a-gap)))<.18)continue;var px=Math.cos(a)*(ro-.05),pz=Math.sin(a)*(ro-.05);sg(g,[px,y,pz],[px,y+1.1,pz],.04,mYl);
  if(!top&&rs>0&&q%2===0){sg(g,[Math.cos(a)*rs,ys,Math.sin(a)*rs],[px,y-.1,pz],.07,mTl);}}}
function ladderV(g,a,r,y0,y1,w){var px=Math.cos(a)*r,pz=Math.sin(a)*r,tx=-Math.sin(a)*w/2,tz2=Math.cos(a)*w/2,q,n=Math.floor((y1-y0-.4)/.32);
 sg(g,[px+tx,y0,pz+tz2],[px+tx,y1+.9,pz+tz2],.035,mTl);sg(g,[px-tx,y0,pz-tz2],[px-tx,y1+.9,pz-tz2],.035,mTl);
 for(q=0;q<=n;q++){var yy=y0+.35+q*.32;sg(g,[px+tx,yy,pz+tz2],[px-tx,yy,pz-tz2],.02,mTl);}
 for(q=0;q<Math.floor((y1-y0-2)/1.4);q++){var yc=y0+2.2+q*1.4,rr=w*.6,k;var c=new THREE.Mesh(new THREE.TorusGeometry(rr,.015,5,16,Math.PI),mYl);c.position.set(px+Math.cos(a)*.35,yc,pz+Math.sin(a)*.35);c.rotation.y=-a;c.rotation.x=0;g.add(c);}}
function zigStair(g,a,rad,y0,y1){
 var hr=2.7,nf=Math.max(1,Math.ceil((y1-y0)/hr)),h=(y1-y0)/nf,run=h/.62,L=run,G2=new THREE.Group(),k,s,n,zend=0,dd=1,xk=0;
 G2.position.set(Math.cos(a)*rad,0,Math.sin(a)*rad);G2.rotation.y=-a;G2.userData.name='Лестница зигзагом';g.add(G2);
 for(k=0;k<nf;k++){var d=(k%2===0)?1:-1,z0=-d*L/2,z1=d*L/2,yk=y0+k*h;xk=(k%2===0)?0:-1.15;n=Math.max(3,Math.round(h/.2));
  for(s=0;s<n;s++){var zc=z0+(z1-z0)*(s+.5)/n,yc=yk+h*(s+1)/n;B(G2,1.0,.05,run/n*1.02,mDc,xk,yc,zc);}
  [-.5,.5].forEach(function(o){sg(G2,[xk+o,yk,z0],[xk+o,yk+h,z1],.05,mTl);sg(G2,[xk+o,yk+1,z0],[xk+o,yk+h+1,z1],.035,mYl);sg(G2,[xk+o,yk+.5,z0],[xk+o,yk+h+.5,z1],.03,mYl);});
  zend=z1;dd=d;
  if(k<nf-1){B(G2,2.15,.08,1.2,mDc,-.575,yk+h,z1+d*.6);sg(G2,[.5,yk+h+1,z1+d*1.2],[.5,yk+h+1,z1-d*.2],.035,mYl);sg(G2,[-1.65,yk+h+1,z1+d*1.2],[-1.65,yk+h+1,z1-d*.2],.035,mYl);sg(G2,[-1.65,yk+h+1,z1+d*1.2],[.5,yk+h+1,z1+d*1.2],.035,mYl);}}
 B(G2,2.6,.08,1.2,mDc,xk-1.3+.5,y1,zend+dd*.6);
 sg(G2,[xk+.5,y1+1,zend+dd*1.2],[xk-1.8,y1+1,zend+dd*1.2],.035,mYl);sg(G2,[xk+.5,y1+1,zend+dd*1.2],[xk+.5,y1+1,zend],.035,mYl);}
function tall(x,z,Dl,Hl,Du,Hu,name,eang,er,elen){var g=new THREE.Group();g.userData.name=name;g.position.set(x,0,z);O2.add(g);
 add(g,new THREE.CylinderGeometry(Dl/2+1.8,Dl/2+1.8,.45,56),mCo,0,-.4,0);add(g,new THREE.CylinderGeometry(Dl/2+.7,Dl/2+.8,1.7,56),M(0x9a9a95,.95,0),0,.45,0);g.scale.set(1.3,1.3,1.3);g.position.y=.8;
 var y=.45;fr(g,Dl/2,Dl/2,Hl,mBl,y);y+=Hl;
 add(g,new THREE.TorusGeometry(Dl/2+.02,.05,6,48),mDk,0,.45+Hl*.45,0).rotation.x=Math.PI/2;
 var th=Math.abs(Du-Dl)/2*1.1+.5;fr(g,Dl/2,Du/2,th,mBl,y);y+=th;var ya=y;fr(g,Du/2,Du/2,Hu,mBl,y);y+=Hu;var yt=y;
 add(g,new THREE.TorusGeometry(Du/2+.02,.05,6,48),mDk,0,y-Hu*.5,0).rotation.x=Math.PI/2;
 var rf=Du*.12;fr(g,Du/2,.9,rf,mBl,y);for(var k=0;k<8;k++){var s=B(g,.05,.03,Du/2*.98,mDk,Math.cos(k*Math.PI/4)*Du*.25,y+rf*.52,Math.sin(k*Math.PI/4)*Du*.25);s.rotation.y=-k*Math.PI/4;s.rotation.z=Math.atan2(rf,Du/2)*.0;}
 y+=rf;
 [[.32,.28,1],[.14,.4,-1]].forEach(function(p){add(g,new THREE.CylinderGeometry(.3,.3,1.0,16),mGy,Du*p[0]*(p[2]),y-rf*.4+.5,Du*p[1]*.4);});
 for(var j=0;j<2;j++){var t=add(g,new THREE.TorusGeometry(.32,.08,8,20),mGd,Dl*.2*(j?1:-1),1.1,Dl/2-.02);}
 add(g,new THREE.CylinderGeometry(.22,.22,3,12),mBr,Dl/2+.9,.45+Hl*.55,0).rotation.z=Math.PI/2;
 B(g,.35,2.2,.8,mBl,Dl/2+.2,1.6,Dl*.22);B(g,.35,2.2,.8,mBl,-Dl/2-.2,.45+Hl*.6,-Dl*.2);
 platRing(g,Du/2,Math.max(Du,Dl)/2+1.3,ya,Dl/2,.45+Hl-1.2,Math.PI/2);
 platRing(g,Du/2*.0+Du/2,Du/2+1.0,yt+.0,0,0,Math.PI/2-.6,true);
 zigStair(g,Math.PI/2,Math.max(Du,Dl)/2+2.0,-.17,ya);
 ladderV(g,Math.PI/2-.35,Du/2+.12,ya,yt,.5);
 return g;}
var tz=-11;
(function(){var g=new THREE.Group();g.userData.name='Колонна 1 (узкая, с вытяжкой)';g.position.set(-24.2,.8,tz);g.scale.set(1.3,1.3,1.3);O2.add(g);
 add(g,new THREE.CylinderGeometry(4.2,4.2,.45,40),mCo,0,-.4,0);add(g,new THREE.CylinderGeometry(2.8,2.9,1.7,40),M(0x9a9a95,.95,0),0,.45,0);fr(g,2.1,2.1,8.0,mBl,.45);fr(g,2.1,2.7,1.4,mBl,8.45);fr(g,2.7,2.7,1.5,mBl,9.85);fr(g,2.7,1.7,1.6,mBl,11.35);
 var c=add(g,new THREE.CylinderGeometry(.9,.9,3.4,20),mGd,2.6,2.2,0);c.rotation.z=Math.PI/2;add(g,new THREE.TorusGeometry(1.1,.12,8,20),mGd,3.5,2.2,0).rotation.y=Math.PI/2;
 /* площадка обслуживания у головы колонны с лестницей */
 platRing(g,2.1,4.6,8.35,2.1,6.6,Math.PI/2+.3);
 ladderV(g,Math.PI/2+.3,4.75,-.17,8.35,.5);
 /* оранжевые штуцеры вокруг головы: горизонтальный патрубок с заглушкой и отвод вниз */
 var mOr2=M(0xe8701a,.4,.3),mBg=M(0xd9c9b0,.6,.1);
 [.25,1.45,2.65,3.85,5.05].forEach(function(a){var ca=Math.cos(a),sa=Math.sin(a),b=[ca*2.7,10.6,sa*2.7],e=[ca*4.1,10.6,sa*4.1],p1=[ca*3.8,10.6,sa*3.8];
  sg(g,b,e,.22,mOr2);var fl=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.1,20),mBg);fl.position.set(e[0],e[1],e[2]);fl.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(ca,0,sa));g.add(fl);
  var fb=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.14,20),mOr2);fb.position.set(ca*2.75,10.6,sa*2.75);fb.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(ca,0,sa));g.add(fb);
  var el=new THREE.Mesh(new THREE.SphereGeometry(.26,12,10),mOr2);el.position.set(p1[0],p1[1],p1[2]);g.add(el);
  sg(g,p1,[p1[0],9.2,p1[2]],.22,mOr2);var fd=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.1,18),mBg);fd.position.set(p1[0],9.15,p1[2]);g.add(fd);});
 /* тёмно-зелёная выводная труба: вверх и вбок на запад */
 var mDg=M(0xeceff1,.35,.3),cpD=new THREE.CurvePath();cpD.add(new THREE.LineCurve3(new THREE.Vector3(0,12.9,0),new THREE.Vector3(0,17.0,0)));cpD.add(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,17.0,0),new THREE.Vector3(0,21.0,0),new THREE.Vector3(0,21.0,-4)));cpD.add(new THREE.LineCurve3(new THREE.Vector3(0,21.0,-4),new THREE.Vector3(0,21.0,-4.3)));
 var dp=new THREE.Mesh(new THREE.TubeGeometry(cpD,60,1.35,18,false),mDg);dp.userData.name='Выводная труба колонны 1';g.add(dp);
 var df=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,.2,24),mDg);df.rotation.x=Math.PI/2;df.position.set(0,21.0,-4.3);g.add(df);
 var dr=new THREE.Mesh(new THREE.CylinderGeometry(1.9,1.9,.3,24),mDg);dr.position.set(0,12.95,0);g.add(dr);})();
tall(-12.5,tz,7.9,12,10.5,5,'Ёмкость высокая 2',-.3,1.5,4.4);
tall(2.5,tz,9.2,11,10.5,5.5,'Ёмкость высокая 3',-.5,1.5,4.4);
tall(17.5,tz,10.6,9.5,8.4,4.5,'Ёмкость высокая 4',.6,1.5,4.4);
/* труба-стояк 50 м */
(function(){var g=new THREE.Group();g.userData.name='Вытяжная труба-стояк (Ø3,4 м, 50 м)';g.position.set(-5,0,tz-10.5);O2.add(g);
 add(g,new THREE.CylinderGeometry(2.8,2.8,.4,32),mCo,0,.2,0);var mRd2=M(0x8a1414,.45,.3);add(g,new THREE.CylinderGeometry(1.7,1.7,62,36),mRd2,0,31.4,0);
 for(var i=1;i<=7;i++)add(g,new THREE.TorusGeometry(1.75,.09,8,36),mRd2,0,i*8,0).rotation.x=Math.PI/2;
 add(g,new THREE.CylinderGeometry(1.95,1.95,.5,36),mRd2,0,62.6,0);
 for(var k=0;k<3;k++)B(g,.12,62,.12,mGr,Math.cos(k*2.1)*1.9,31.4,Math.sin(k*2.1)*1.9);
 var ga=Math.PI/2;
 [12,22,34,44,54].forEach(function(y){platRing(g,1.72,3.4,y,1.75,y-1.8,ga,false);});
 platRing(g,1.72,2.9,61.2,0,0,ga,true);
 ladderV(g,ga,1.95,.4,61.2,.55);})();
/* белые аппараты */
function wv(x,z,D,Hh,name){var g=new THREE.Group();g.userData.name=name;g.position.set(x,0,z);O2.add(g);
 add(g,new THREE.CylinderGeometry(D/2+.4,D/2+.4,.4,36),mCo,0,.2,0);add(g,new THREE.CylinderGeometry(D/2,D/2,Hh,40),mWh,0,.4+Hh/2,0);
 var d=add(g,new THREE.SphereGeometry(D/2,32,12,0,Math.PI*2,0,Math.PI/2),mWh,0,.4+Hh,0);d.scale.set(1,.35,1);
 var s=add(g,new THREE.SphereGeometry(.9,20,14),mBr,D/2+.1,.4+Hh*.62,0);s.scale.set(1.3,1,1);
 add(g,new THREE.CylinderGeometry(.5,.5,1.2,18),mGy,0,.4+Hh+D*.17+.4,0);
 for(var i=0;i<Math.floor(Hh/.5);i++)B(g,.6,.04,.04,mGr,-D/2-.1,1+i*.5,D*.15);
 return g;}

/* труба от стояка (отм. ~29,5 м) по прямой к центру крыши третьей высокой ёмкости, затем вниз */
(function(){var mC=M(0xeceff1,.3,.5),V=function(x,y,z){return new THREE.Vector3(x,y,z);},R=2.2,rp=1.25,yp=29.2,xs=-5,zs=tz-10.5,x1=2.5,z1=tz,yr=26.35,
 dx=x1-xs,dz=z1-zs,dl=Math.hypot(dx,dz),ux=dx/dl,uz=dz/dl,P0=V(xs+ux*1.7,yp,zs+uz*1.7),A=V(x1-ux*R,yp,z1-uz*R),C2=V(x1,yp,z1),D=V(x1,yp-R,z1),E=V(x1,yr,z1),cp=new THREE.CurvePath();
 cp.add(new THREE.LineCurve3(P0,A));cp.add(new THREE.QuadraticBezierCurve3(A,C2,D));cp.add(new THREE.LineCurve3(D,E));
 var tb=new THREE.Mesh(new THREE.TubeGeometry(cp,90,rp,18,false),mC);tb.userData.name='Труба от стояка к ёмкости 3';O2.add(tb);
 add(O2,new THREE.CylinderGeometry(1.75,1.75,.22,28),M(0x5b6166,.5,.4),x1,yr+.02,z1);
 var th=Math.atan2(ux,uz);
 [0,2.6,3.9].forEach(function(s,i){var t=add(O2,new THREE.TorusGeometry(rp+(i?.08:.1),i?.09:.13,8,28),mGd,P0.x+ux*s,yp,P0.z+uz*s);t.rotation.y=th;});})();
/* труба от колена стояка (запад, отм. 27 м): прямо к центру крыши четвёртой высокой ёмкости, затем вниз */
(function(){var mC=M(0xeceff1,.3,.5),V=function(x,y,z){return new THREE.Vector3(x,y,z);},R=2.4,rp=1.4,yl=27,
 S=V(-26.8,yl,32.2),xt=-52.5,zt=29,yr=23.45,dx=xt-S.x,dz=zt-S.z,dl=Math.hypot(dx,dz),ux=dx/dl,uz=dz/dl,
 C0=V(xt-ux*R,yl,zt-uz*R),C1=V(xt,yl,zt),C2=V(xt,yl-R,zt),E=V(xt,yr,zt),cp=new THREE.CurvePath();
 cp.add(new THREE.LineCurve3(S,C0));cp.add(new THREE.QuadraticBezierCurve3(C0,C1,C2));cp.add(new THREE.LineCurve3(C2,E));
 var tb=new THREE.Mesh(new THREE.TubeGeometry(cp,120,rp,18,false),mC);tb.userData.name='Труба от стояка к ёмкости 4';Q.add(tb);
 add(Q,new THREE.CylinderGeometry(1.8,1.8,.25,28),M(0x5b6166,.5,.4),xt,yr+.03,zt);
 var th=Math.atan2(ux,uz);[3,4.3,dl*.5].forEach(function(s){var t=add(Q,new THREE.TorusGeometry(rp+.06,.1,8,28),mGd,S.x+ux*s,yl,S.z+uz*s);t.rotation.y=th;});
 var t2=add(Q,new THREE.TorusGeometry(rp+.06,.1,8,28),mGd,xt,yr+1.6,zt);t2.rotation.x=Math.PI/2;})();
/* кольца на горизонтальном участке трубы к ёмкости 4 */
(function(){var mG2=M(0xeceff1,.35,.3);[-33,-36.5].forEach(function(x){var z=28.2+(x+29.8)/(-43.2+29.8)*.8;var t=add(Q,new THREE.TorusGeometry(1.76,.1,8,28),mG2,x,15.5,z);t.rotation.y=Math.PI/2;});})();
/* мелкие блоки */
B(O,2,2,1.6,mBl,-1.4,1,3.75).userData.name='Блок (насос/щит)';B(O,2.6,2,2.2,mBl,20.8,1,-1.5).userData.name='Блок (насос/щит)';
G.add(Q);})();
/* ===== Металлоконструкция и площадка обслуживания над низким рядом ёмкостей ===== */
(function(){
var BK={};function bk(n){return BK[n]||(BK[n]={p:[],n:[]});}
function cr(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function nm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];}
function mem(n,x1,y1,z1,x2,y2,z2,s,t){t=t||s;var b=bk(n),d=nm([x2-x1,y2-y1,z2-z1]),ref=Math.abs(d[1])>.99?[1,0,0]:[0,1,0],u=nm(cr(d,ref)),v=cr(d,u),sg=[[-1,-1],[1,-1],[1,1],[-1,1]],A=[],Bq=[],i,c=[(x1+x2)/2,(y1+y2)/2,(z1+z2)/2];
for(i=0;i<4;i++){var o=[u[0]*sg[i][0]*s/2+v[0]*sg[i][1]*t/2,u[1]*sg[i][0]*s/2+v[1]*sg[i][1]*t/2,u[2]*sg[i][0]*s/2+v[2]*sg[i][1]*t/2];A.push([x1+o[0],y1+o[1],z1+o[2]]);Bq.push([x2+o[0],y2+o[1],z2+o[2]]);}
function quad(q0,q1,q2,q3){var m=[(q0[0]+q1[0]+q2[0]+q3[0])/4,(q0[1]+q1[1]+q2[1]+q3[1])/4,(q0[2]+q1[2]+q2[2]+q3[2])/4],n=nm(cr([q1[0]-q0[0],q1[1]-q0[1],q1[2]-q0[2]],[q2[0]-q0[0],q2[1]-q0[1],q2[2]-q0[2]])),out=[m[0]-c[0],m[1]-c[1],m[2]-c[2]],tmp;
if(n[0]*out[0]+n[1]*out[1]+n[2]*out[2]<0){tmp=q1;q1=q3;q3=tmp;n=[-n[0],-n[1],-n[2]];}
[q0,q1,q2,q0,q2,q3].forEach(function(p){b.p.push(p[0],p[1],p[2]);b.n.push(n[0],n[1],n[2]);});}
for(i=0;i<4;i++){var j=(i+1)%4;quad(A[i],A[j],Bq[j],Bq[i]);}
quad(A[0],A[1],A[2],A[3]);quad(Bq[0],Bq[1],Bq[2],Bq[3]);}
function bx(n,x1,x2,y1,y2,z1,z2){mem(n,x1,(y1+y2)/2,(z1+z2)/2,x2,(y1+y2)/2,(z1+z2)/2,z2-z1,y2-y1);}
var i,j,Y0=0;
var XC=[-21,-6.7,2.6,10.3,21],ZN=-11.2,ZS=3.5,YT=5.6,YM=2.8;
XC.forEach(function(x){[ZN,ZS].forEach(function(z){mem('T',x,Y0,z,x,YT,z,.42);bx('C',x-.9,x+.9,-.28,.28,z-.9,z+.9);bx('P',x-.45,x+.45,.28,.36,z-.45,z+.45);});});
[YM,YT].forEach(function(y){[ZN,ZS].forEach(function(z){mem('T',XC[0],y,z,XC[4],y,z,.3,.38);});[XC[0],XC[4]].forEach(function(x){mem('T',x,y,ZN,x,y,ZS,.3,.38);});});
XC.slice(1,4).forEach(function(x){mem('T',x,YT,ZN,x,YT,ZS,.28,.36);});
for(i=0;i<4;i++){[ZN,ZS].forEach(function(z){[[0,YM],[YM,YT]].forEach(function(l){if(i%2===0){mem('T',XC[i],l[0],z,XC[i+1],l[1],z,.15);mem('T',XC[i],l[1],z,XC[i+1],l[0],z,.15);}});});}
[XC[0],XC[4]].forEach(function(x){[[0,YM],[YM,YT]].forEach(function(l){mem('T',x,l[0],ZN,x,l[1],ZS,.15);mem('T',x,l[1],ZN,x,l[0],ZS,.15);});});
/* продольные промежуточные балки под настилом */
[(ZN+ZS)/2-2.4,(ZN+ZS)/2,(ZN+ZS)/2+2.4].forEach(function(z){mem('T',XC[0],YT-.02,z,XC[4],YT-.02,z,.2,.28);});
/* настил (с проёмом у лестницы) и жёлтые ограждения */
bx('D',XC[0],XC[4],YT-.05,YT+.07,ZN,ZS);
function rail(x1,z1,x2,z2,y){var n=Math.max(1,Math.round(Math.hypot(x2-x1,z2-z1)/2)),q;for(q=0;q<=n;q++){var px=x1+(x2-x1)*q/n,pz=z1+(z2-z1)*q/n;mem('R',px,y,pz,px,y+1.1,pz,.06);}mem('R',x1,y+1.1,z1,x2,y+1.1,z2,.05);mem('R',x1,y+.55,z1,x2,y+.55,z2,.05);mem('R',x1,y+.1,z1,x2,y+.1,z2,.04,.2);}
rail(XC[0],ZN,XC[4],ZN,YT);rail(XC[0],ZS,XC[4],ZS,YT);rail(XC[4],ZN,XC[4],ZS,YT);rail(XC[0],-4.0,XC[0],ZS,YT);rail(XC[0],ZN,XC[0],-8.0,YT);
/* верхняя металлоконструкция над площадкой: стойки, обвязка, связи по кровле и по бокам */
var YR=YT+5.6,i2;
XC.forEach(function(x){[ZN,ZS].forEach(function(z){mem('T',x,YT,z,x,YR,z,.36);});});
[ZN,ZS].forEach(function(z){mem('T',XC[0],YR,z,XC[4],YR,z,.3,.38);});
XC.forEach(function(x){mem('T',x,YR,ZN,x,YR,ZS,.28,.34);});
mem('T',XC[0],YR-.02,(ZN+ZS)/2,XC[4],YR-.02,(ZN+ZS)/2,.2,.26);
for(i2=0;i2<4;i2++){mem('T',XC[i2],YR,ZN,XC[i2+1],YR,ZS,.15);mem('T',XC[i2],YR,ZS,XC[i2+1],YR,ZN,.15);
 [ZN,ZS].forEach(function(z){mem('T',XC[i2],YT,z,XC[i2+1],YR,z,.14);mem('T',XC[i2],YR,z,XC[i2+1],YT,z,.14);});}
[XC[0],XC[4]].forEach(function(x){mem('T',x,YT,ZN,x,YR,ZS,.14);mem('T',x,YR,ZN,x,YT,ZS,.14);});
/* двухмаршевая лестница с запада */
function stairZ(y0,y1,x,z0,z1,w){var n=Math.round(Math.abs(y1-y0)/.22),q,dz=(z1-z0)/n,dy=(y1-y0)/n;for(q=0;q<n;q++)bx('D',x-w/2,x+w/2,y0+dy*(q+1)-.05,y0+dy*(q+1)+.02,Math.min(z0+dz*q,z0+dz*(q+1)),Math.max(z0+dz*q,z0+dz*(q+1)));
 mem('T',x-w/2,y0,z0,x-w/2,y1,z1,.08,.26);mem('T',x+w/2,y0,z0,x+w/2,y1,z1,.08,.26);mem('R',x-w/2,y0+1,z0,x-w/2,y1+1,z1,.05);mem('R',x+w/2,y0+1,z0,x+w/2,y1+1,z1,.05);}
stairZ(0,YM,-27,-10.5,-1.0,1.1);bx('D',-28,-21.5,YM-.05,YM+.05,-1.0,1.4);
mem('T',-27.8,0,1.2,-27.8,YM,1.2,.2);mem('T',-21.8,0,1.2,-21.8,YM,1.2,.2);
stairZ(YM,YT,-23,1.0,-8.5,1.1);bx('D',-23.6,-20.5,YT-.05,YT+.05,-10.6,-8.0);
bx('C',-28.5,-26,-.28,.2,-11,-9.5);
/* сборка */
var MT={T:new THREE.MeshStandardMaterial({color:0xf2f4f5,roughness:.5,metalness:.35}),R:new THREE.MeshStandardMaterial({color:0xf2c300,roughness:.5,metalness:.2}),D:new THREE.MeshStandardMaterial({color:0x363a3e,roughness:1,metalness:0}),C:new THREE.MeshStandardMaterial({color:0x7a7c7e,roughness:.9}),P:new THREE.MeshStandardMaterial({color:0x3d4144,roughness:.7,metalness:.3})},
NM={T:'Металлоконструкции над ёмкостями',R:'Ограждения площадки',D:'Площадка и ступени',C:'Фундаменты',P:'Опорные плиты'},SG=new THREE.Group();SG.userData.name='Металлоконструкция и площадка обслуживания над ёмкостями';
Object.keys(BK).forEach(function(kk){var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(BK[kk].p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(BK[kk].n,3));var m=new THREE.Mesh(g,MT[kk]);m.userData.name=NM[kk];SG.add(m);});
SG.position.set(-70,.28,50);G.add(SG);
})();
/* ===== Эстакада: продолжение двух зелёных труб прямо на запад (к раме над низким рядом) и на восток (к соседнему блоку) ===== */
(function(){
var BK={};function bk(n){return BK[n]||(BK[n]={p:[],n:[]});}
function cr(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function nm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];}
function mem(n,x1,y1,z1,x2,y2,z2,s,t){t=t||s;var b=bk(n),d=nm([x2-x1,y2-y1,z2-z1]),ref=Math.abs(d[1])>.99?[1,0,0]:[0,1,0],u=nm(cr(d,ref)),v=cr(d,u),sg=[[-1,-1],[1,-1],[1,1],[-1,1]],A=[],Bq=[],i,c=[(x1+x2)/2,(y1+y2)/2,(z1+z2)/2];
for(i=0;i<4;i++){var o=[u[0]*sg[i][0]*s/2+v[0]*sg[i][1]*t/2,u[1]*sg[i][0]*s/2+v[1]*sg[i][1]*t/2,u[2]*sg[i][0]*s/2+v[2]*sg[i][1]*t/2];A.push([x1+o[0],y1+o[1],z1+o[2]]);Bq.push([x2+o[0],y2+o[1],z2+o[2]]);}
function quad(q0,q1,q2,q3){var m=[(q0[0]+q1[0]+q2[0]+q3[0])/4,(q0[1]+q1[1]+q2[1]+q3[1])/4,(q0[2]+q1[2]+q2[2]+q3[2])/4],n=nm(cr([q1[0]-q0[0],q1[1]-q0[1],q1[2]-q0[2]],[q2[0]-q0[0],q2[1]-q0[1],q2[2]-q0[2]])),out=[m[0]-c[0],m[1]-c[1],m[2]-c[2]],tmp;
if(n[0]*out[0]+n[1]*out[1]+n[2]*out[2]<0){tmp=q1;q1=q3;q3=tmp;n=[-n[0],-n[1],-n[2]];}
[q0,q1,q2,q0,q2,q3].forEach(function(p){b.p.push(p[0],p[1],p[2]);b.n.push(n[0],n[1],n[2]);});}
for(i=0;i<4;i++){var j=(i+1)%4;quad(A[i],A[j],Bq[j],Bq[i]);}
quad(A[0],A[1],A[2],A[3]);quad(Bq[0],Bq[1],Bq[2],Bq[3]);}
function bx(n,x1,x2,y1,y2,z1,z2){mem(n,x1,(y1+y2)/2,(z1+z2)/2,x2,(y1+y2)/2,(z1+z2)/2,z2-z1,y2-y1);}
var Y0=.28,YR=9.0,ZA=63.9,ZB=67.1,i;
function colp(x,z){mem('T',x,Y0,z,x,YR,z,.4);bx('C',x-.7,x+.7,0,.5,z-.7,z+.7);bx('P',x-.45,x+.45,.5,.58,z-.45,z+.45);}
function run(xs,ZA,ZB){xs.forEach(function(x){[ZA,ZB].forEach(function(z){colp(x,z);});mem('T',x,YR,ZA,x,YR,ZB,.3,.34);mem('T',x,4.5,ZA,x,4.5,ZB,.22);});
 var xa=xs[0],xb=xs[xs.length-1];[ZA,ZB].forEach(function(z){mem('T',xa,YR,z,xb,YR,z,.3,.34);mem('T',xa,4.5,z,xb,4.5,z,.22);});
 for(i=0;i<xs.length-1;i++){var sp=xs[i+1]-xs[i];
  if(sp>12||sp<-12){var n=Math.round(Math.abs(sp)/2.6),dx=sp/n,q;[ZA,ZB].forEach(function(z){mem('T',xs[i],11.4,z,xs[i+1],11.4,z,.24,.3);for(q=0;q<=n;q++){mem('T',xs[i]+dx*q,YR,z,xs[i]+dx*q,11.4,z,.14);if(q<n){if(q%2)mem('T',xs[i]+dx*q,11.4,z,xs[i]+dx*(q+1),YR,z,.13);else mem('T',xs[i]+dx*q,YR,z,xs[i]+dx*(q+1),11.4,z,.13);}}});
   for(q=0;q<=n;q+=2)mem('T',xs[i]+dx*q,11.4,ZA,xs[i]+dx*q,11.4,ZB,.14);}
  else if(i%2===0){[ZA,ZB].forEach(function(z){mem('T',xs[i],Y0,z,xs[i+1],YR,z,.14);mem('T',xs[i+1],Y0,z,xs[i],YR,z,.14);});}}}
/* запад: от стойки -28 до -92 (стойки между аппаратами) */
run([-28,-43,-54.5,-61.5,-69.5,-77,-85,-92],ZA,ZB);
/* восток: от стойки 8 до 23,5 */
run([8,23.5],ZA,ZB);
/* стойка перед галереей блока: трубы поднимаются на отметку галереи */
[ZA,ZB].forEach(function(z){mem('T',23.5,YR,z,25,YR,z,.3,.34);colp(25,z);mem('T',25,YR,z,25,11.8,z,.4);});
mem('T',25,YR,ZA,25,YR,ZB,.3,.34);mem('T',25,11.8,ZA,25,11.8,ZB,.3,.34);
[26.5,32.2].forEach(function(x){mem('T',x,Y0,62,x,11.8,62,.4);bx('C',x-.7,x+.7,0,.5,61.3,62.7);});mem('T',26.5,11.8,62,32.2,11.8,62,.3,.34);
/* сборка */
var MT={T:new THREE.MeshStandardMaterial({color:0xf2f4f5,roughness:.5,metalness:.35}),C:new THREE.MeshStandardMaterial({color:0x7a7c7e,roughness:.9}),P:new THREE.MeshStandardMaterial({color:0x3d4144,roughness:.7,metalness:.3})},
NM={T:'Металлоконструкции эстакады',C:'Фундаменты стоек эстакады',P:'Опорные плиты стоек эстакады'},SG=new THREE.Group();SG.userData.name='Эстакада (продолжение на запад и восток)';
Object.keys(BK).forEach(function(kk){var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(BK[kk].p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(BK[kk].n,3));var m=new THREE.Mesh(g,MT[kk]);m.userData.name=NM[kk];SG.add(m);});
var gm=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.35,metalness:.3}),yg=YR+.8;

function P3(a){return new THREE.Vector3(a[0],a[1],a[2]);}
function pipeP(pts,r,R,mat,name){var cp=new THREE.CurvePath(),prev=P3(pts[0]),q;
 for(q=1;q<pts.length-1;q++){var p=P3(pts[q]),a=P3(pts[q-1]),b=P3(pts[q+1]),d1=p.clone().sub(a),d2=b.clone().sub(p),r1=Math.min(R,d1.length()*.5),r2=Math.min(R,d2.length()*.5);
  var s=p.clone().sub(d1.normalize().multiplyScalar(r1)),e=p.clone().add(d2.normalize().multiplyScalar(r2));cp.add(new THREE.LineCurve3(prev,s));cp.add(new THREE.QuadraticBezierCurve3(s,p,e));prev=e;}
 cp.add(new THREE.LineCurve3(prev,P3(pts[pts.length-1])));
 var m=new THREE.Mesh(new THREE.TubeGeometry(cp,Math.max(80,pts.length*60),r,12,false),mat);m.userData.name=name;SG.add(m);
 var l=pts[pts.length-1],pl=pts[pts.length-2],dx=l[0]-pl[0],dy=l[1]-pl[1],dz=l[2]-pl[2],L=Math.hypot(dx,dy,dz),f=new THREE.Mesh(new THREE.CylinderGeometry(r*1.5,r*1.5,.12,24),mat);f.position.set(l[0],l[1],l[2]);f.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/L,dy/L,dz/L));f.userData.name=name+' (фланец)';SG.add(f);}
pipeP([[-30,yg,64.4],[-92,yg,64.4]],.6,1.6,gm,'Труба эстакады 1 (запад)');
pipeP([[-30,yg,66.6],[-92,yg,66.6]],.6,1.6,gm,'Труба эстакады 2 (запад)');
/* к галерее блока: подъём на её отметку и далее вдоль галереи на север */
var yh=12.6;
pipeP([[10,yg,64.4],[24.6,yg,64.4],[24.6,yh,64.4],[27.77,yh,64.4],[27.77,yh,40.6],[31.97,yh,35.25],[31.97,yh,15]],.6,1.1,gm,'Труба эстакады 1 (к галерее блока)');
pipeP([[10,yg,66.6],[24.6,yg,66.6],[24.6,yh,66.6],[30.97,yh,66.6],[30.97,yh,40.6],[35.17,yh,35.25],[35.17,yh,15]],.6,1.1,gm,'Труба эстакады 2 (к галерее блока)');
G.add(SG);
})();
/* ===== Оранжевые и зелёные трубопроводы между теплообменниками и аппаратами (южная зона площадки ёмкостей) ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Трубопроводы южной зоны площадки ёмкостей';
var mOr=new THREE.MeshStandardMaterial({color:0xe8701a,roughness:.4,metalness:.3}),mGr=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.3,metalness:.3}),mSt=new THREE.MeshStandardMaterial({color:0xf2f4f5,roughness:.5,metalness:.35}),mCn=new THREE.MeshStandardMaterial({color:0x7a7c7e,roughness:.9});
function P3(a){return new THREE.Vector3(a[0],a[1],a[2]);}
function pipeP(pts,r,R,mat,name){var cp=new THREE.CurvePath(),prev=P3(pts[0]),q;
 for(q=1;q<pts.length-1;q++){var p=P3(pts[q]),a=P3(pts[q-1]),b=P3(pts[q+1]),d1=p.clone().sub(a),d2=b.clone().sub(p),r1=Math.min(R,d1.length()*.5),r2=Math.min(R,d2.length()*.5);
  var s=p.clone().sub(d1.normalize().multiplyScalar(r1)),e=p.clone().add(d2.normalize().multiplyScalar(r2));cp.add(new THREE.LineCurve3(prev,s));cp.add(new THREE.QuadraticBezierCurve3(s,p,e));prev=e;}
 cp.add(new THREE.LineCurve3(prev,P3(pts[pts.length-1])));
 var m=new THREE.Mesh(new THREE.TubeGeometry(cp,Math.max(40,pts.length*40),r,10,false),mat);m.userData.name=name;SG.add(m);
 var l=pts[pts.length-1],pl=pts[pts.length-2],dx=l[0]-pl[0],dy=l[1]-pl[1],dz=l[2]-pl[2],L=Math.hypot(dx,dy,dz),f=new THREE.Mesh(new THREE.CylinderGeometry(r*1.45,r*1.45,.1,18),mat);f.position.set(l[0],l[1],l[2]);f.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/L,dy/L,dz/L));SG.add(f);
 /* опора-лежень под нижними участками */
 }
function sleeper(x,z,y,w){var m=new THREE.Mesh(new THREE.BoxGeometry(.5,y,w),mCn);m.position.set(x,y/2+.1,z);m.userData.name='Опора трубы';SG.add(m);}
/* оранжевые */
var OR=[
 [[-90,6.8,62.0],[-76,6.8,62.0],[-76,6.8,56.9],[-70,6.8,56.9],[-70,2.4,56.9],[-66.8,2.4,56.9]],
 [[-90,1.0,60.3],[-72,1.0,60.3],[-72,4.6,60.3],[-60,4.6,60.3],[-60,4.6,56.2],[-56,4.6,56.2]],
 [[-66.3,5.9,59.5],[-66.3,8.2,59.5],[-66.3,8.2,61.4],[-49.9,8.2,61.4],[-49.9,5.9,61.4],[-49.9,5.9,60.2]],
 [[-52.5,2.1,50.6],[-50.5,2.1,50.6],[-50.5,2.1,54.2],[-52.5,2.1,54.2]],
 [[-79.0,2.3,55.2],[-77.5,2.3,55.2],[-77.5,2.3,58.2],[-79.0,2.3,58.2]],
 [[-84,5.0,52.4],[-84,5.0,55.2],[-84,3.7,55.2]],
 [[-62,3.8,52.6],[-62,3.8,54.2],[-60.4,3.8,54.2],[-60.4,2.9,54.2]],
 [[-75,3.0,52.4],[-75,3.0,56.0],[-70.5,3.0,56.0],[-70.5,3.0,54.3]],
 [[-88,9.4,62.6],[-60,9.4,62.6],[-60,9.4,61.2]]];
OR.forEach(function(p,i){pipeP(p,.28,.9,mOr,'Оранжевый трубопровод '+(i+1));});
/* зелёные */
var GR=[
 [[-58,9.8,64.4],[-58,9.8,62.7],[-58,1.5,62.7],[-72,1.5,62.7],[-72,1.5,61.2]],
 [[-90,1.5,53.4],[-62,1.5,53.4],[-62,1.5,52.9]],
 [[-48,9.8,64.4],[-48,9.8,62.9],[-48,3.6,62.9],[-56,3.6,62.9],[-56,3.6,59.2]]];
GR.forEach(function(p,i){pipeP(p,.5,1.5,mGr,'Зелёный трубопровод '+(i+1));});
/* оранжевые трубы от больших ёмкостей: мостики над рамой и вдоль восточной стороны */
var BR=[
 [[-77.4,4.0,29.6],[-77.2,4.0,31.2],[-77.2,4.0,56.9],[-77.2,6.8,56.9],[-76,6.8,56.9]],
 [[-73.6,4.0,30.4],[-77.2,4.0,30.4]],
 [[-46.2,5.9,31.9],[-44.4,5.9,31.9],[-44.4,5.9,61.4],[-49.9,5.9,61.4]]];
BR.forEach(function(p,i){pipeP(p,i<2?.22:.34,i<2?.9:1.3,mOr,'Оранжевый трубопровод от ёмкости '+(i+1));});

[36.4,44,51.6,59].forEach(function(z){var po=new THREE.Mesh(new THREE.BoxGeometry(.3,5.7,.3),mSt);po.position.set(-44.4,3.0,z);po.userData.name='Стойка трубы';SG.add(po);var bm=new THREE.Mesh(new THREE.BoxGeometry(1.4,.2,.3),mSt);bm.position.set(-44.4,5.5,z);bm.userData.name='Опора трубы';SG.add(bm);var fn=new THREE.Mesh(new THREE.BoxGeometry(1.0,.5,1.0),mCn);fn.position.set(-44.4,.25,z);SG.add(fn);});
/* опоры-лежни под низкими трубами */
[-86,-78,-70,-62].forEach(function(x){sleeper(x,53.4,1.0,1.6);});
[-86,-78,-70,-62,-54].forEach(function(x){sleeper(x,62.7,1.0,1.6);});
G.add(SG);
})();

/* ===== Вертикальная колонна с конической крышей и горизонтальная ёмкость (красная рамка, северо-восток) ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Колонна и горизонтальная ёмкость (северо-запад)';SG.position.set(-95,0,0);SG.scale.set(1.5,1.5,1.5);
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mBl=M2(0xb4ccd6,.35,.3),mGn=M2(0x1f8f3a,.5,.3),mDg=M2(0x0f4d24,.5,.2),mCb=M2(0x2a86b8,.45,.3),mCn=M2(0x7a7c7e,.9,.05),mTop=M2(0x6fa3bb,.4,.3);
function add(m,x,y,z,name){m.position.set(x,y,z);if(name)m.userData.name=name;SG.add(m);return m;}
var CX=0,CZ=-4,R=2.5,H=16.5,y0=.5;
add(new THREE.Mesh(new THREE.CylinderGeometry(R+.7,R+.7,.5,48),mCn),CX,.25,CZ,'Фундамент колонны');
add(new THREE.Mesh(new THREE.CylinderGeometry(R,R,H,48),mBl),CX,y0+H/2,CZ,'Колонна вертикальная (Ø7,5 м, 25 м)');
add(new THREE.Mesh(new THREE.CylinderGeometry(1.4,R+.02,1.9,48),mBl),CX,y0+H+.95,CZ,'Коническая крыша колонны');
add(new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,.93,32),mCb),CX,y0+H+2.09,CZ,'Верхний штуцер');
add(new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.7,.2,32),M2(0xd9cdb0,.6,.1)),CX,y0+H+2.0,CZ,'Фланец штуцера');
/* люки на восточной стороне (+x) */
function hatch(r,y,col,name,ang){var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.18,28),col);m.rotation.z=Math.PI/2;var a=ang||0;m.position.set(CX+Math.cos(a)*(R+.04),y,CZ+Math.sin(a)*(R+.04));m.rotation.set(0,0,0);m.rotation.y=-a;m.rotation.z=Math.PI/2;m.userData.name=name;SG.add(m);}
hatch(1.15,13.5,mDg,'Люк колонны',0);
hatch(.38,12.6,mCb,'Люк малый',.45);
hatch(.38,3.6,mCb,'Люк малый',.15);
hatch(.63,4.4,mCb,'Люк малый (запад)',-1.541);hatch(.4,3.4,mCb,'Люк малый (запад)',Math.PI-.55);
/* анкерные болты по кругу */
for(var k=0;k<20;k++){var a=k/20*Math.PI*2;var b=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,1.1,6),mGn);b.position.set(CX+Math.cos(a)*(R+.4),1.05,CZ+Math.sin(a)*(R+.4));SG.add(b);}
/* горизонтальная ёмкость к югу, ось вдоль Z */
var HD=3.9,HL=5.5,HY=3.35,HZ=CZ+R+.35+HL/2;
var hv=new THREE.Mesh(new THREE.CylinderGeometry(HD/2,HD/2,HL,40),mBl);hv.rotation.x=Math.PI/2;add(hv,CX,HY,HZ,'Ёмкость горизонтальная (Ø3,9 м, 5,5 м)');
[-1,1].forEach(function(s){var e=new THREE.Mesh(new THREE.SphereGeometry(HD/2,28,10,0,Math.PI*2,0,Math.PI/2),mBl);e.scale.set(1,.32,1);e.rotation.x=s*Math.PI/2;add(e,CX,HY,HZ+s*HL/2,'Днище');
 var nz=new THREE.Mesh(new THREE.CylinderGeometry(1.17,1.17,.5,28),mGn);nz.rotation.x=Math.PI/2;add(nz,CX+(s<0?-.0:.533),HY-.1,HZ+s*(HL/2+.55),'Штуцер ёмкости');});
add(new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,.18,28),mDg),CX,HY+HD/2+.02,HZ-.2,'Люк ёмкости');
[-1.7,1.7].forEach(function(dz){[-1.2,1.2].forEach(function(dx){add(new THREE.Mesh(new THREE.BoxGeometry(.3,HY-HD/2+.1,.3),mGn),CX+dx,(HY-HD/2+.1)/2+.3,HZ+dz,'Опора ёмкости');
 add(new THREE.Mesh(new THREE.BoxGeometry(.8,.3,.8),mCn),CX+dx,.15+.1,HZ+dz,'Фундамент опоры');});});
G.add(SG);})();
/* ===== Жёлтая труба от торца горизонтальной ёмкости к выводной трубе колонны 1 (по красной линии) ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба ёмкость → колонна 1';
var mYe=new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.3,metalness:.4}),mSt=new THREE.MeshStandardMaterial({color:0xf2f4f5,roughness:.5,metalness:.35}),mCn=new THREE.MeshStandardMaterial({color:0x7a7c7e,roughness:.9,metalness:.05}),mRg=new THREE.MeshStandardMaterial({color:0xc8cdd0,roughness:.5,metalness:.3});
function P3(p){return new THREE.Vector3(p[0],p[1],p[2]);}
function pipeP(pts,r,R,mat,name){var cp=new THREE.CurvePath(),prev=P3(pts[0]),q;
 for(q=1;q<pts.length-1;q++){var p=P3(pts[q]),a=P3(pts[q-1]),b=P3(pts[q+1]),d1=p.clone().sub(a),d2=b.clone().sub(p),r1=Math.min(R,d1.length()*.5),r2=Math.min(R,d2.length()*.5);
  var s=p.clone().sub(d1.normalize().multiplyScalar(r1)),e=p.clone().add(d2.normalize().multiplyScalar(r2));cp.add(new THREE.LineCurve3(prev,s));cp.add(new THREE.QuadraticBezierCurve3(s,p,e));prev=e;}
 cp.add(new THREE.LineCurve3(prev,P3(pts[pts.length-1])));
 var m=new THREE.Mesh(new THREE.TubeGeometry(cp,Math.max(60,pts.length*50),r,20,false),mat);m.userData.name=name;SG.add(m);
 var l=pts[pts.length-1],pl=pts[pts.length-2],dx=l[0]-pl[0],dy=l[1]-pl[1],dz=l[2]-pl[2],L=Math.hypot(dx,dy,dz),f=new THREE.Mesh(new THREE.CylinderGeometry(r*1.2,r*1.2,.25,28),mRg);f.position.set(l[0],l[1],l[2]);f.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx/L,dy/L,dz/L));SG.add(f);}
var X0=-93.65;
pipeP([[-94.2,28.4,23.4],[-94.2,28.4,22.4],[-94.2,21.4,13.4],[-94.2,-1.2,13.4]],1.75,5.0,mYe,'Труба от выводной трубы колонны 1 к колонне');
var p2=new THREE.Mesh(new THREE.BoxGeometry(.5,7.5,.5),mSt);p2.position.set(-94.2,3.75,12.6);p2.userData.name='Стойка трубы';SG.add(p2);var f2=new THREE.Mesh(new THREE.BoxGeometry(1.4,.4,1.4),mCn);f2.position.set(-94.2,.2,12.6);SG.add(f2);
pipeP([[-94.2,4.875,7.6],[-94.2,4.875,13.4]],1.75,1.0,mYe,'Труба от торца ёмкости к белой трубе');SG.remove(SG.children[SG.children.length-1]);
pipeP([[-82.5,26.9,29],[-82.5,31.5,29],[-87.28,25.50,2.73],[-87.28,-1.2,2.73]],1.75,2.4,mYe,'Труба на крыше ёмкости: выход на север');
var pp=new THREE.Mesh(new THREE.BoxGeometry(.8,26.75,.8),mSt);pp.position.set(-84.65,13.38,17.19);pp.userData.name='Стойка трубы';SG.add(pp);var pf=new THREE.Mesh(new THREE.BoxGeometry(2.2,.5,2.2),mCn);pf.position.set(-84.65,.25,17.19);SG.add(pf);var pb=new THREE.Mesh(new THREE.BoxGeometry(2.6,.3,.9),mSt);pb.position.set(-84.65,26.90,17.19);pb.rotation.y=-1.391;SG.add(pb);
var pp=new THREE.Mesh(new THREE.BoxGeometry(.8,24.73,.8),mSt);pp.position.set(-86.26,12.37,8.34);pp.userData.name='Стойка трубы';SG.add(pp);var pf=new THREE.Mesh(new THREE.BoxGeometry(2.2,.5,2.2),mCn);pf.position.set(-86.26,.25,8.34);SG.add(pf);var pb=new THREE.Mesh(new THREE.BoxGeometry(2.6,.3,.9),mSt);pb.position.set(-86.26,24.88,8.34);pb.rotation.y=-1.391;SG.add(pb);
var mBo=new THREE.MeshStandardMaterial({color:0xe8c21a,roughness:.5,metalness:.3});
pipeP([[-95,7.95,2.4],[-95,12,2.4],[-87.0,12,2.4]],1.2,2.5,mYe,'Труба от люка ёмкости к вертикали');SG.remove(SG.children[SG.children.length-1]);
var jr=new THREE.Mesh(new THREE.TorusGeometry(1.3,.14,10,36),new THREE.MeshStandardMaterial({color:0x1f8f3a,roughness:.5,metalness:.3}));jr.rotation.x=Math.PI/2;jr.position.set(-95,8.05,2.4);jr.userData.name='Врезка в люк ёмкости';SG.add(jr);
var cl2=new THREE.Mesh(new THREE.CylinderGeometry(3.0,3.2,.5,8),mCn);cl2.rotation.y=Math.PI/8;cl2.position.set(-87.28,.25,2.73);cl2.userData.name='Бетонное основание ввода трубы в землю';SG.add(cl2);
for(var bj=0;bj<12;bj++){var bb=bj/12*Math.PI*2,bo2=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.45,8),mBo);bo2.position.set(-87.28+Math.cos(bb)*2.3,.7,2.73+Math.sin(bb)*2.3);SG.add(bo2);}
var rg4=new THREE.Mesh(new THREE.CylinderGeometry(2.15,2.15,.3,32),mRg);rg4.position.set(-87.28,.65,2.73);rg4.userData.name='Фланец ввода в землю';SG.add(rg4);
var fr4=new THREE.Mesh(new THREE.CylinderGeometry(2.1,2.1,.3,28),mRg);fr4.position.set(-82.5,27.0,29);fr4.userData.name='Фланец на крыше ёмкости';SG.add(fr4);
var cl=new THREE.Mesh(new THREE.CylinderGeometry(3.0,3.2,.5,8),mCn);cl.rotation.y=Math.PI/8;cl.position.set(-94.2,.25,13.4);cl.userData.name='Бетонное основание ввода трубы в землю';SG.add(cl);
var mBo=new THREE.MeshStandardMaterial({color:0xe8c21a,roughness:.5,metalness:.3});
for(var bi=0;bi<12;bi++){var ba=bi/12*Math.PI*2,bo=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.45,8),mBo);bo.position.set(-94.2+Math.cos(ba)*2.3,.7,13.4+Math.sin(ba)*2.3);SG.add(bo);}
var rg3=new THREE.Mesh(new THREE.CylinderGeometry(2.15,2.15,.3,32),mRg);rg3.position.set(-94.2,.65,13.4);rg3.userData.name='Фланец ввода в землю';SG.add(rg3);
G.add(SG);})();
/* ===== Вторая колонна: рядом на востоке (15 м), вдвое ниже и на 15% шире ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Колонна вертикальная 2 (Ø8,6 м, 17,4 м)';SG.position.set(-70,0,-6);
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mBl=M2(0xb4ccd6,.35,.3),mGn=M2(0x1f8f3a,.5,.3),mDg=M2(0x0f4d24,.5,.2),mCb=M2(0x2a86b8,.45,.3),mCn=M2(0x7a7c7e,.9,.05);
function add(m,x,y,z,name){m.position.set(x,y,z);if(name)m.userData.name=name;SG.add(m);return m;}
var R=4.3,H=17.4,y0=.75;
add(new THREE.Mesh(new THREE.CylinderGeometry(R+1.0,R+1.0,.75,48),mCn),0,.375,0,'Фундамент колонны 2');
add(new THREE.Mesh(new THREE.CylinderGeometry(R,R,H,56),mBl),0,y0+H/2,0,'Колонна вертикальная 2');
add(new THREE.Mesh(new THREE.CylinderGeometry(2.1,R+.03,3.0,56),mBl),0,y0+H+1.5,0,'Коническая крыша колонны 2');
add(new THREE.Mesh(new THREE.CylinderGeometry(2.1,2.1,1.4,32),mCb),0,y0+H+3.45,0,'Верхний штуцер');
add(new THREE.Mesh(new THREE.CylinderGeometry(2.55,2.55,.3,32),M2(0xd9cdb0,.6,.1)),0,y0+H+3.05,0,'Фланец штуцера');
function hatch(r,y,col,name,ang){var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.25,28),col);m.position.set(Math.cos(ang)*(R+.05),y,Math.sin(ang)*(R+.05));m.rotation.z=Math.PI/2;m.rotation.y=-ang;m.userData.name=name;SG.add(m);}
hatch(1.7,y0+H*.62,mDg,'Люк колонны 2',-.35);
hatch(.57,y0+H*.58,mCb,'Люк малый',.45);
hatch(.57,y0+H*.2,mCb,'Люк малый',.15);
hatch(.6,y0+H*.66,mCb,'Люк малый (запад)',-2.18);
hatch(1.7,y0+H*.2,mCb,'Люк малый (запад)',Math.PI);
for(var k=0;k<24;k++){var a=k/24*Math.PI*2;var b=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1.65,6),mGn);b.position.set(Math.cos(a)*(R+.6),1.55,Math.sin(a)*(R+.6));SG.add(b);}
G.add(SG);})();
(function(){
var SG=new THREE.Group();SG.userData.name='Колонна вертикальная 3 (Ø24 м, 35 м)';SG.position.set(-58,0,-44);SG.scale.set(2.8,2.0,2.8);
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mBl=M2(0xb4ccd6,.35,.3),mGn=M2(0x1f8f3a,.5,.3),mDg=M2(0x0f4d24,.5,.2),mCb=M2(0x2a86b8,.45,.3),mCn=M2(0x7a7c7e,.9,.05);
function add(m,x,y,z,name){m.position.set(x,y,z);if(name)m.userData.name=name;SG.add(m);return m;}
var R=4.3,H=17.4,y0=.75;
add(new THREE.Mesh(new THREE.CylinderGeometry(R+1.0,R+1.0,.75,48),mCn),0,.375,0,'Фундамент колонны 3');
add(new THREE.Mesh(new THREE.CylinderGeometry(R,R,H,56),mBl),0,y0+H/2,0,'Колонна вертикальная 3');
function hatch(r,y,col,name,ang){var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.25,28),col);m.position.set(Math.cos(ang)*(R+.05),y,Math.sin(ang)*(R+.05));m.rotation.z=Math.PI/2;m.rotation.y=-ang;m.userData.name=name;SG.add(m);}
hatch(.57,y0+H*.58,mCb,'Люк малый (к скрубберу)',0);
hatch(.57,y0+H*.2,mCb,'Люк малый (к скрубберу)',0);
hatch(.57,y0+H*.2,mCb,'Люк малый (к газоохладителю)',1.363);
hatch(.6,y0+H*.66,mCb,'Люк малый (запад)',Math.PI+.35);
G.add(SG);})();
/* ===== Площадка обслуживания с западной стороны горизонтальной ёмкости ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Площадка обслуживания ёмкости (запад)';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mSt=M2(0xf2f4f5,.5,.35),mDc=M2(0x363a3e,.7,.3),mCn=M2(0x7a7c7e,.9,.05);
function bx(w,h2,d,mat,x,y,z,name){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h2,d),mat);m.position.set(x,y,z);if(name)m.userData.name=name;SG.add(m);return m;}
var cx=-100.3,cz=2.4,W=3.2,D=2.6,Y=4.2;
[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){var px=cx+s[0]*(W/2-.15),pz=cz+s[1]*(D/2-.15);bx(.22,Y,.22,mSt,px,Y/2,pz,'Стойка площадки');bx(.9,.3,.9,mCn,px,.15,pz,'Фундамент');});
/* раскосы */
[-1,1].forEach(function(s){var a=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,Math.hypot(W-.3,Y*.55),6),mSt);a.position.set(cx,Y*.5,cz+s*(D/2-.15));a.rotation.z=Math.atan2(Y*.55,W-.3);SG.add(a);});
bx(W,.18,D,mSt,cx,Y-.09,cz,'Балки площадки');
bx(W-.1,.07,D-.1,mDc,cx,Y+.03,cz,'Настил площадки');
/* перила */
var RH=1.1;
function rail(x1,z1,x2,z2){var dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz);[RH,RH*.5].forEach(function(hh){var r=new THREE.Mesh(new THREE.BoxGeometry(L,.06,.06),mSt);r.position.set((x1+x2)/2,Y+hh,(z1+z2)/2);r.rotation.y=-Math.atan2(dz,dx);SG.add(r);});}
var x0=cx-W/2+.05,x1=cx+W/2-.05,z0=cz-D/2+.05,z1=cz+D/2-.05;
rail(x0,z0,x1,z0);rail(x0,z0,x0,z1);rail(x1,z0,x1,z1);
rail(x0,z1,cx-.5,z1);rail(cx+.5,z1,x1,z1);
[[x0,z0],[x1,z0],[x0,z1],[x1,z1],[cx,z0],[cx-.5,z1],[cx+.5,z1]].forEach(function(p){bx(.05,RH,.05,mSt,p[0],Y+RH/2,p[1]);});
/* вертикальная лестница с ограждением у южной стороны */
var lz=z1+.25,lx=cx;
[-.25,.25].forEach(function(o){bx(.05,Y+1.0,.05,mSt,lx+o,(Y+1.0)/2,lz);});
for(var q=0;q<Math.floor(Y/.3);q++){bx(.5,.03,.03,mSt,lx,.35+q*.3,lz);}
for(var c=0;c<Math.floor((Y-2)/.9);c++){var ring=new THREE.Mesh(new THREE.TorusGeometry(.4,.015,5,16,Math.PI*1.5),mSt);ring.position.set(lx,2.3+c*.9,lz+.05);ring.rotation.x=Math.PI/2;ring.rotation.z=Math.PI*.75;SG.add(ring);}
G.add(SG);})();
/* ===== Два насоса (турбовоздуходувки): рама, электродвигатель, улитка, конус всаса, диффузор, маслостанция ===== */
(function(){
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mGr=M2(0x8f9395,.7,.2),mGl=M2(0xb4b8ba,.5,.25),mDg=M2(0x5d6165,.6,.2),mTl=M2(0x17789a,.45,.3),mMo=M2(0x1a8aa8,.45,.3),mTd=M2(0x0f5f7a,.5,.3),mYl=M2(0xd9d3a2,.45,.2),mRg=M2(0xc8c4a0,.5,.3),mCn=M2(0x9a9c9e,.9,.05),mPk=M2(0xc58fbd,.5,.2),mRd=M2(0xc0201a,.5,.2),mWh=M2(0xf1f1f1,.9,0),mGy=M2(0xb0a58a,.5,.3);
function unit(name,x,z){
 var g=new THREE.Group();g.userData.name=name;g.position.set(x,0,z);G.add(g);
 function bx(w,h2,d,mat,px,py,pz,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h2,d),mat);m.position.set(px,py,pz);if(nm)m.userData.name=nm;g.add(m);return m;}
 function cy(r1,r2,L,mat,px,py,pz,ax,nm){var m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,L,40),mat);m.position.set(px,py,pz);if(ax==='x')m.rotation.z=Math.PI/2;if(ax==='z')m.rotation.x=Math.PI/2;if(nm)m.userData.name=nm;g.add(m);return m;}
 function ring(r,tube,px,py,pz,ax,mat){var m=new THREE.Mesh(new THREE.TorusGeometry(r,tube,8,40),mat);m.position.set(px,py,pz);if(ax==='x')m.rotation.y=Math.PI/2;if(ax==='y')m.rotation.x=Math.PI/2;g.add(m);return m;}
 var SY=2.3;
 /* фундамент и массивная рама с рёбрами */
 bx(16.2,.4,8.6,mCn,0,.2,0,'Фундаментная плита насоса');
 bx(14.6,SY-.4,7.4,mGr,0,.4+(SY-.4)/2,0,'Рама агрегата');
 for(var r=0;r<11;r++)bx(14.7,.06,7.5,mDg,0,.65+r*.15,0);
 bx(14.9,.15,7.7,mGl,0,SY+.07,0,'Верх рамы');
 /* электродвигатель: закруглённый корпус с рёбрами */
 bx(6.2,2.2,3.4,mMo,-1.95,SY+1.1+.05,0,'Электродвигатель');
 var lid=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.7,6.2,36,1,false,0,Math.PI),mMo);lid.rotation.z=Math.PI/2;lid.position.set(-1.95,SY+2.15,0);lid.userData.name='Кожух двигателя';g.add(lid);
 for(var rb=0;rb<9;rb++)bx(.12,2.3,3.5,mTd,-4.75+rb*.7,SY+1.15,0);
 bx(1.4,.9,1.4,mMo,-1.95,SY+4.0,0,'Клеммная коробка');
 bx(.5,1.2,2.4,mGr,-5.05,SY+.6,0);
 /* кожух муфты */
 
 /* корпус нагнетателя: большая улитка с торцевым диском */
 cy(3.0,3.0,2.8,mTl,3.2,SY+3.0,0,'x','Корпус нагнетателя');
 cy(3.15,3.15,.35,mTd,1.65,SY+3.0,0,'x','Торцевой фланец корпуса');
 cy(3.15,3.15,.35,mTd,4.75,SY+3.0,0,'x');
 cy(1.0,1.0,.5,mTd,1.4,SY+3.0,0,'x','Подшипниковый узел');
 var cap=new THREE.Mesh(new THREE.SphereGeometry(3.0,32,10,0,Math.PI*2,0,Math.PI/2),mTl);cap.scale.set(.35,1,1);cap.rotation.z=-Math.PI/2;cap.position.set(4.9,SY+3.0,0);g.add(cap);
 bx(3.4,2.4,5.0,mTl,3.2,SY+1.2,0,'Лапы корпуса');
 /* всасывающая шея с зелёными кольцами, конус с кольцами, труба */
 var NY=SY+6.0;
 cy(1.6,1.6,2.4,mTl,3.2,NY+1.2,0,null,'Патрубок всаса');
 for(var k=0;k<6;k++)ring(1.64,.07,3.2,NY+.35+k*.38,0,'y',mGl);
 cy(2.2,2.2,.28,mRg,3.2,NY+2.5,0,null,'Фланец');
 cy(2.8,1.6,4.6,mYl,3.2,NY+4.9,0,null,'Конус всаса');
 for(var c2=0;c2<4;c2++)ring(1.7+c2*.3,.08,3.2,NY+3.3+c2*1.05,0,'y',mRg);
 cy(2.9,2.9,.32,mRg,3.2,NY+7.3,0,null,'Фланец конуса');
 cy(2.8,2.8,3.2,mYl,3.2,NY+9.0,0,null,'Труба всаса');
 ring(2.82,.1,3.2,NY+8.0,0,'y',mRg);ring(2.82,.1,3.2,NY+10.0,0,'y',mRg);
 cy(2.9,2.9,.32,mRg,3.2,NY+10.7,0,null,'Фланец трубы всаса');
 /* диффузор на восток с кольцами */
 cy(1.8,3.0,6.0,mYl,8.2,SY+3.0,0,'x','Диффузор');
 for(var d=0;d<5;d++)ring(1.95+d*.23,.09,5.9+d*1.15,SY+3.0,0,'x',mRg);
 cy(3.05,3.05,.34,mRg,11.35,SY+3.0,0,'x','Фланец диффузора');
 cy(3.0,3.0,3.2,mYl,13.1,SY+3.0,0,'x','Труба напора');
 /* маслостанция-каркас: рама с площадкой + вертикальный бак */
 [[-1.2,-2.3],[0.8,-2.3],[-1.2,-.6],[0.8,-.6]].forEach(function(p){});
 [[-2.6,-3.8],[-.6,-3.8],[-2.6,-2.4],[-.6,-2.4]].forEach(function(p){bx(.14,3.0,.14,mGl,p[0]+0,SY+1.5+.0,p[1],'Стойка маслостанции');});
 bx(2.4,.12,1.9,mGr,-1.6,SY+3.05,-3.1,'Площадка маслостанции');
 for(var s2=0;s2<5;s2++)bx(2.4,.05,.05,mGl,-1.6,SY+1.0+s2*.5,-3.8);
 cy(.6,.6,2.8,mGl,1.2,SY+1.4,-3.4,null,'Маслобак вертикальный');
 var tp=new THREE.Mesh(new THREE.SphereGeometry(.6,16,8,0,Math.PI*2,0,Math.PI/2),mGl);tp.position.set(1.2,SY+2.8,-3.4);g.add(tp);
 /* трубки */
 [[-2,SY+.9],[-1.6,SY+1.1],[-1.2,SY+.7]].forEach(function(p){var t=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,6,6),mGl);t.rotation.z=Math.PI/2;t.position.set(p[0]+.6,p[1],3.3);g.add(t);});
 /* стойка КИП */
 bx(.1,3.2,.1,mPk,6.4,SY+1.6,-3.4,'Стойка КИП');bx(.6,.5,.25,mPk,6.4,SY+3.1,-3.4);bx(.5,.3,.2,mPk,6.4,SY+2.5,-3.35);
 /* огнетушитель на тележке */
 cy(.22,.22,1.1,mRd,-7.2,SY+.55,-4.1,null,'Огнетушитель');
 /* масляные стойки отдельно: синий шкаф на ступенчатом основании */
 bx(4.2,1.2,4.2,mGr,-10.2,.8,5.5,'Основание маслостанции');
 bx(3.6,.6,3.6,mTl,-10.2,1.7,5.5);
 bx(2.0,3.0,1.8,mTl,-10.2,3.5,5.5,'Маслостанция');
 bx(.14,2.4,.14,mPk,-8.6,3.0,6.6,'Стойка КИП');
 /* белые площадки вокруг */
 [[-10.5,-4.8],[10.8,-4.8],[-3.5,8.4],[9.5,9.2]].forEach(function(p){bx(2.6,.04,2.6,mWh,p[0],.02,p[1]);});
 return g;}
unit('Насос 1 (воздуходувка)',-95.5,-53.5).scale.set(.5,.5,.5);
unit('Насос 2 (воздуходувка)',-95.5,-43.5).scale.set(.5,.5,.5);
})();
/* ===== Скруббер: широкая колонна с кольцами, головной бокс, верхняя труба, боковой стояк на стойке ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Скруббер (колонна с верхней трубой, 56 м)';SG.position.set(-21,0,-44);SG.rotation.y=Math.PI/2;
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mG=M2(0xeceff1,.35,.3),mRd=M2(0x8a1414,.45,.3),mD=M2(0x0f6a17,.5,.3),mL=M2(0x2fae3a,.5,.3),mCn=M2(0x7a7c7e,.9,.05),mDk=M2(0x0a3d12,.6,.2);
function add(m,x,y,z,nm){m.position.set(x,y,z);if(nm)m.userData.name=nm;SG.add(m);return m;}
function cyl(r1,r2,h2,mat,x,y,z,nm,seg){return add(new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h2,seg||48),mat),x,y,z,nm);}
function box(w,h2,d,mat,x,y,z,nm){return add(new THREE.Mesh(new THREE.BoxGeometry(w,h2,d),mat),x,y,z,nm);}
function ring(r,t,y,mat){var m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,48),mat);m.rotation.x=Math.PI/2;m.position.y=y;SG.add(m);return m;}
var R=3.52,Ru=1.55,DY=15.2;
cyl(R+.9,R+.9,.6,mCn,0,.3,0,'Фундамент скруббера');
cyl(R+.35,R+.35,.3,mD,0,.75,0,'Опорный фланец');
cyl(R,R,30.8,mRd,0,.6+15.4,0,'Корпус скруббера (нижняя часть)');
for(var k=0;k<19;k++)ring(R+.04,.07,2.25+k*1.6,mD);
for(var a=0;a<16;a++){var an=a/16*Math.PI*2;box(.12,.12,.5,mD,Math.cos(an)*(R+.05),31.4-.05,Math.sin(an)*(R+.05));}
cyl(2.0,R,4.8,mRd,0,33.8,0,'Конус-переход');
box(4.4,3.2,4.4,mRd,0,(22.6+DY),0,'Головной бокс');
var w1=box(1.7,2.2,1.7,mG,2.5,(22.6+DY),0,'Боковой клин');w1.rotation.y=Math.PI/4;
var w2=box(1.7,2.2,1.7,mG,-2.5,(22.6+DY),0,'Боковой клин');w2.rotation.y=Math.PI/4;
cyl(.55,.55,.2,mDk,0,(22.6+DY),2.25,'Люк головного бокса').rotation.x=Math.PI/2;
for(var q=-1;q<=1;q++){box(.1,2.6,.12,mD,q*.9,(22.6+DY),2.24);box(3.6,.1,.12,mD,0,(22.6+DY)+q*.9,2.24);}
box(4.6,.25,4.6,mD,0,24.3+DY,0,'Плита головного бокса');
cyl(Ru,Ru,22,mRd,0,35.3+DY,0,'Верхняя труба');
for(var u=0;u<5;u++)ring(Ru+.04,.08,26.5+DY+u*4.6,mD);
cyl(Ru+.15,Ru+.15,.3,mD,0,46.3+DY,0,'Оголовок трубы');
cyl(.45,.45,.2,mDk,0,30+DY,Ru+.05,'Люк трубы').rotation.x=Math.PI/2;
cyl(.7,.7,.2,mDk,-R-.05,19.2,0,'Люк корпуса').rotation.z=Math.PI/2;
/* боковой стояк (труба) */
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var pr=.95,py=3.4,px=7.6;
var path=rounded([new THREE.Vector3(1.8,(22.6+DY),0),new THREE.Vector3(px,(22.6+DY),0),new THREE.Vector3(px,py,0),new THREE.Vector3(R-.2,py,0)],2.0);
add(new THREE.Mesh(new THREE.TubeGeometry(path,220,pr,20,false),mG),0,0,0,'Боковой стояк');
cyl(pr+.2,pr+.2,.25,mL,2.3,(22.6+DY),0,'Фланец стояка').rotation.z=Math.PI/2;
/* стойка под нижним коленом */
box(2.6,.25,2.2,mD,px,2.45,0,'Площадка стойки');
[[-1,-.9],[1,-.9],[-1,.9],[1,.9]].forEach(function(p){box(.2,2.0,.2,mL,px+p[0],1.4,p[1],'Стойка');});
[-.9,.9].forEach(function(z2){[1,-1].forEach(function(s){var d=box(.1,2.4,.1,mL,px,1.4,z2);d.rotation.z=s*Math.atan2(2,2.0);});});
/* кронштейн-площадка на стояке */
box(2.6,.12,1.6,mL,px-1.5,20.8,0,'Площадка');
var br=box(.12,2.0,.12,mL,px-2.3,20.0,0);br.rotation.z=.9;
/* вентилятор у основания (с востока) */
cyl(1.1,1.1,1.0,mG,0,1.8,R+2.6,'Вентилятор (корпус)').rotation.z=Math.PI/2;
box(1.8,1.4,1.6,mG,0,1.8,R+1.1,'Короб вентилятора');
box(1.2,1.0,1.3,mD,1.4,1.8,R+2.6,'Двигатель вентилятора');
box(.9,1.1,.9,mD,.2,3.1,R+2.6,'Патрубок вентилятора');
G.add(SG);})();
/* ===== Газоохладитель: серо-голубой короб на зелёных опорах, коллекторы спереди (на юг), жёлтый патрубок справа ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Газоохладитель (фасад на юг)';SG.position.set(-50,0,-6);SG.scale.set(.75,.75,.75);
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mB=M2(0x9db6c0,.45,.25),mB2=M2(0x8aa5b0,.5,.25),mG=M2(0x1f8f3a,.5,.3),mDg=M2(0x0f6a17,.55,.2),mY=M2(0xd9d3a2,.45,.2),mYd=M2(0xb8b080,.5,.2),mCb=M2(0x1f78b4,.45,.3),mGy=M2(0xc9d2d6,.4,.35),mDk=M2(0x30383c,.7,.2);
function add(m,x,y,z,nm){m.position.set(x,y,z);if(nm)m.userData.name=nm;SG.add(m);return m;}
function box(w,h2,d,mat,x,y,z,nm){return add(new THREE.Mesh(new THREE.BoxGeometry(w,h2,d),mat),x,y,z,nm);}
function cyl(r,L,mat,x,y,z,ax,nm,seg){var m=add(new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,seg||32),mat),x,y,z,nm);if(ax==='x')m.rotation.z=Math.PI/2;if(ax==='z')m.rotation.x=Math.PI/2;return m;}
var W=10,D=10,Y0=1.7,H=12.5;
/* опоры */
[[-4.2,-4],[0,-4],[4.2,-4],[-4.2,4],[0,4],[4.2,4]].forEach(function(p){box(1.3,.35,1.3,mDg,p[0],.18,p[1],'Опорная плита');box(.8,1.2,.8,mG,p[0],.95,p[1],'Опора газоохладителя');});
box(W+.4,.35,D+.4,mG,0,Y0-.17,0,'Нижняя рама');
/* зелёная обвязка нижнего яруса */
[[-W/2,-D/2],[W/2,-D/2],[-W/2,D/2],[W/2,D/2],[0,D/2],[0,-D/2]].forEach(function(p){box(.25,3.2,.25,mG,p[0],Y0+1.6,p[1],'Стойка обвязки');});
box(W+.3,.2,.2,mG,0,Y0+3.3,D/2+.1,'Балка обвязки');box(W+.3,.2,.2,mG,0,Y0+3.3,-D/2-.1);
/* основной короб */
box(W,H,D,mB,0,Y0+H/2,0,'Корпус газоохладителя');
box(W+.15,.12,D+.15,mB2,0,Y0+4.8,0,'Шов корпуса');
box(W+.15,.12,D+.15,mB2,0,Y0+8.6,0,'Шов корпуса');
var rf=add(new THREE.Mesh(new THREE.CylinderGeometry(W*.42,W*.5,1.4,4),mB),0,Y0+H+.7,0,'Скат крыши');rf.rotation.y=Math.PI/4;rf.scale.set(1,1,D/W);
box(4.2,.35,4.2,mB2,-.67,Y0+H+1.55,0,'Крышка');
/* два верхних коллектора на фасаде (юг = +z) */
[10.6,7.4].forEach(function(yy,i){
 box(6.4,1.5,1.7,mGy,-.2,Y0+yy,D/2+.85,'Коллектор '+(i+1));
 box(6.6,.2,1.9,mDk,-.2,Y0+yy+.85,D/2+.85);
 box(.2,1.5,1.8,mDk,-3.4,Y0+yy,D/2+.85);box(.2,1.5,1.8,mDk,3.0,Y0+yy,D/2+.85);
 for(var k=0;k<6;k++)cyl(.22,.5,mGy,-2.7+k*1.1,Y0+yy-.95,D/2+.8,'y','Штуцер');
});
/* два нижних трубных коллектора и синие патрубки */
[3.9,2.9].forEach(function(yy){
 cyl(.42,7.0,mGy,-.2,Y0+yy+.3,D/2+.75,'x','Трубный коллектор');
 cyl(.55,.25,mB2,-3.9,Y0+yy+.3,D/2+.75,'x');cyl(.55,.25,mB2,3.4,Y0+yy+.3,D/2+.75,'x');
 for(var k=0;k<3;k++){box(.9,.7,.8,mCb,-2.2+k*2.2,Y0+yy+1.1,D/2+.6,'Синий патрубок');box(.9,.6,.8,mCb,-2.2+k*2.2,Y0+yy-.55,D/2+.6,'Синий патрубок');}
});
/* жёлтый патрубок на правой (восточной) стороне с большим фланцем */
var py=Y0+3.1;
cyl(3.5,.5,mGy,W/2+.25,py,0,'x','Фланец патрубка',48);
cyl(2.8,6.1,mY,W/2+3.4,py,0,'x','Патрубок жёлтый',48);
cyl(3.3,.45,mYd,W/2+.7,py,0,'x','Фланец жёлтый',48);
cyl(3.3,.45,mYd,W/2+6.2,py,0,'x','Фланец жёлтый',48);
box(.4,1.8,2.4,mDk,W/2+1.2,py,0,'Заслонка в патрубке');
/* верхние жёлтые патрубки */
cyl(2.8,6,mY,-.67,Y0+H+4.2,0,'y','Верхний патрубок',48);cyl(3.05,.35,mYd,-.67,Y0+H+1.9,0,'y','Фланец',48);cyl(3.05,.35,mYd,-.67,Y0+H+7.1,0,'y','Фланец',48);
cyl(1.85,.25,mYd,2.12,Y0+H+4.2,0,'x','Фланец малого люка',40);cyl(1.53,.67,mCb,2.3,Y0+H+4.2,0,'x','Люк малый (восток)',40);
G.add(SG);})();
/* ===== Колонна 4: серо-голубой цилиндр, конус-горловина, зелёные люки ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Колонна вертикальная 4 (Ø7,5 м, 31 м)';SG.position.set(-28,0,-25);
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mB=M2(0xb4ccd6,.35,.3),mDg=M2(0x0f4d24,.5,.2),mGn=M2(0x1f8f3a,.5,.3),mCn=M2(0x7a7c7e,.9,.05),mSm=M2(0x4a6670,.6,.3);
function add(m,x,y,z,nm){m.position.set(x,y,z);if(nm)m.userData.name=nm;SG.add(m);return m;}
function cyl(r1,r2,h2,mat,x,y,z,nm,seg){return add(new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h2,seg||56),mat),x,y,z,nm);}
var R=3.75,H=24,y0=.6,Rn=2.2;
cyl(R+.9,R+.9,.6,mCn,0,.3,0,'Фундамент колонны 4');
cyl(R+.2,R+.2,.3,mSm,0,.75,0,'Опорное кольцо');
cyl(R,R,H,mB,0,y0+H/2,0,'Корпус колонны 4');
var sm=new THREE.Mesh(new THREE.TorusGeometry(R+.02,.04,6,64),mSm);sm.rotation.x=Math.PI/2;sm.position.y=y0+H*.52;sm.userData.name='Монтажный шов';SG.add(sm);
cyl(Rn,R,3.2,mB,0,y0+H+1.6,0,'Конус-горловина');
cyl(Rn,Rn,2.6,mB,0,y0+H+3.2+1.3,0,'Горловина');
cyl(Rn+.1,Rn+.1,.25,mSm,0,y0+H+5.9,0,'Верхний фланец');
cyl(1.45,1.45,.3,mDg,0,y0+H+6.15,0,'Верхний люк');
function hatch(r,y,ang,nm,rr){var d=rr||R;var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.25,32),mDg);m.position.set(Math.cos(ang)*(d+.05),y,Math.sin(ang)*(d+.05));m.rotation.z=Math.PI/2;m.rotation.y=-ang;m.userData.name=nm;SG.add(m);}
hatch(1.4,y0+2.9,Math.PI/2,'Люк большой (юг)');
hatch(1.2,y0+22.5,Math.PI/2+.85,'Люк большой');
hatch(.85,y0+H+4.3,Math.PI/2+.45,'Люк горловины',Rn);
for(var k=0;k<24;k++){var a=k/24*Math.PI*2;var b=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,1.4,6),mGn);b.position.set(Math.cos(a)*(R+.55),1.4,Math.sin(a)*(R+.55));SG.add(b);}
G.add(SG);})();
/* ===== Труба от серого переходника агрегатов: сужение к «горловине», длинный раструб, широкая труба и колено в землю ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба агрегаты → в землю (с горловиной)';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mP=M2(0xeceff1,.14,.45),mC=M2(0xaebcc6,.4,.5),mF=M2(0xc4c7c8,.4,.5),mBd=M2(0x1b8fb5,.5,.3),mCn=M2(0x7a7c7e,.9,.05),mBo=M2(0xe8c21a,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var YH=15.5,XS=-10,ZE=-25,RW=1.45;
function seg(z0,z1,r0,r1,mat,nm){var m=new THREE.Mesh(new THREE.CylinderGeometry(r0,r1,Math.abs(z1-z0),32),mat);m.rotation.x=Math.PI/2;m.position.set(XS,YH,(z0+z1)/2);m.userData.name=nm;SG.add(m);return m;}
function band(z,r,mat){var t=new THREE.Mesh(new THREE.TorusGeometry(r+.05,.14,8,32),mat||mBd);t.position.set(XS,YH,z);SG.add(t);}
seg(-9.5,-11,1.25,1.25,mC,'Прямая вставка');
seg(-11,-15,1.25,.7,mC,'Сужение трубы');
seg(-15,-15.8,.7,.7,mC,'Горловина');
seg(-15.8,-21.5,.7,RW,mC,'Раструб');
band(-15,.7,mF);band(-15.8,.7,mF);band(-11,1.25,mBd);band(-21.5,RW,mBd);
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XS,YH,-21.5),V(XS,YH,ZE),V(XS,-1.2,ZE)],2.8),160,RW,24,false),mP);m.userData.name='Широкая труба в землю';SG.add(m);
var bs=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,.35,8),mCn);bs.position.set(XS,.18,ZE);bs.userData.name='Бетонная база трубы';SG.add(bs);
for(var k=0;k<12;k++){var an=k/12*Math.PI*2;var b=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.5,6),mBo);b.position.set(XS+Math.cos(an)*2.5,.6,ZE+Math.sin(an)*2.5);SG.add(b);}
var fr=new THREE.Mesh(new THREE.CylinderGeometry(RW+.55,RW+.55,.25,32),mF);fr.position.set(XS,.5,ZE);fr.userData.name='Фланец у земли';SG.add(fr);
[9,4].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(RW+.05,.14,8,32),mBd);t.rotation.x=Math.PI/2;t.position.set(XS,y,ZE);SG.add(t);});
/* боковая труба от вертикали к колонне 4 (по оси юг-север не меняется: Z=-25) */
(function(){var YB=5.0,RB=RW,x0=XS-RW+.1,x1=-24.1;
var m2=new THREE.Mesh(new THREE.CylinderGeometry(RB,RB,x0-x1,28),mP);m2.rotation.z=Math.PI/2;m2.position.set((x0+x1)/2,YB,ZE);m2.userData.name='Труба к колонне 4';SG.add(m2);
var f1=new THREE.Mesh(new THREE.CylinderGeometry(RB+.3,RB+.3,.25,28),mF);f1.rotation.z=Math.PI/2;f1.position.set(-24.3,YB,ZE);f1.userData.name='Фланец у колонны 4';SG.add(f1);
var f2=new THREE.Mesh(new THREE.CylinderGeometry(RB+.3,RB+.3,.25,28),mF);f2.rotation.z=Math.PI/2;f2.position.set(XS-RW-.1,YB,ZE);SG.add(f2);
[-14,-19].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(RB+.05,.13,8,28),mBd);t.rotation.y=Math.PI/2;t.position.set(x,YB,ZE);SG.add(t);});
var pst=new THREE.Mesh(new THREE.BoxGeometry(.5,YB-RB,.5),mCn);pst.position.set(-17,(YB-RB)/2,ZE);pst.userData.name='Опора трубы';SG.add(pst);})();
G.add(SG);})();
/* ===== Верх колонны 3: плоская крыша с сеткой панелей, барабан, тёмно-зелёная улитка, жёлтые трубы ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Верх колонны 3 (плоская крыша, барабан, улитка, трубы)';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mB=M2(0xb4ccd6,.35,.3),mDg=M2(0xeceff1,.14,.45),mY=M2(0xd9d3a2,.45,.2),mYd=M2(0xb8b080,.5,.2),mGl=M2(0x9db3bd,.5,.3),mGr=M2(0x6f8590,.7,.2),mBl=M2(0xeceff1,.14,.45),mCg=M2(0xc5ccd0,.5,.3);
var CX=-58,CZ=-44,YT=36.3,RT=12.05;
function add(m,x,y,z,nm){m.position.set(x,y,z);if(nm)m.userData.name=nm;SG.add(m);return m;}
function cyl(r1,r2,h2,mat,x,y,z,nm,seg){return add(new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h2,seg||48),mat),x,y,z,nm);}
function V(x,y,z){return new THREE.Vector3(x,y,z);}
cyl(RT,RT,.5,mB,CX,YT+.25,CZ,'Плоская крыша колонны 3',72);
var lip=new THREE.Mesh(new THREE.TorusGeometry(RT-.05,.22,8,72),mGl);lip.rotation.x=Math.PI/2;lip.position.set(CX,YT+.5,CZ);lip.userData.name='Борт крыши';SG.add(lip);
for(var i=-4;i<=4;i++){var d=i*2.4,ch=2*Math.sqrt(Math.max(RT*RT-d*d,0))-.6;if(ch<=0)continue;
 add(new THREE.Mesh(new THREE.BoxGeometry(.1,.08,ch),mGr),CX+d,YT+.54,CZ);
 add(new THREE.Mesh(new THREE.BoxGeometry(ch,.08,.1),mGr),CX,YT+.54,CZ+d);}
/* барабан и улитка */
var vol=new THREE.Mesh(new THREE.TorusGeometry(5.0,1.55,20,64),mDg);vol.rotation.x=Math.PI/2;vol.scale.z=.7;vol.position.set(CX,YT+1.9,CZ);vol.userData.name='Улитка (тёмно-зелёная)';SG.add(vol);
var fl2=new THREE.Mesh(new THREE.CylinderGeometry(1.6,2.8,4.2,40),mDg);fl2.rotation.z=Math.PI/2;fl2.position.set(CX+7.5,YT+1.9,CZ);fl2.userData.name='Зелёный раструб (восток, от улитки)';SG.add(fl2);
var cf2=new THREE.Mesh(new THREE.TorusGeometry(1.7,.15,8,36),mYd);cf2.rotation.y=Math.PI/2;cf2.position.set(CX+5.5,YT+1.9,CZ);cf2.userData.name='Манжета раструба на улитке';SG.add(cf2);
var vol2=new THREE.Mesh(new THREE.TorusGeometry(5.0,1.55,20,64),mDg);vol2.rotation.x=Math.PI/2;vol2.scale.z=.7;vol2.position.set(CX,YT+3.4,CZ);vol2.userData.name='Улитка верхняя (тёмно-зелёная)';SG.add(vol2);
cyl(4.8,4.8,11.1,mB,CX,YT+.9+5.55,CZ,'Барабан на крыше');
cyl(4.95,4.95,.35,mGl,CX,YT+.9+11.1,CZ,'Верхний обод барабана');
var dome=new THREE.Mesh(new THREE.SphereGeometry(2.25,24,12,0,Math.PI*2,0,Math.PI/2),mBl);dome.scale.y=.55;dome.position.set(CX,YT+12.2,CZ);dome.userData.name='Купол барабана';SG.add(dome);
/* западная труба: зелёный раструб + широкая жёлтая труба */
cyl(1.8,1.3,3.2,mDg,CX-6.3,YT+2.3,CZ,'Зелёный раструб (запад)').rotation.z=Math.PI/2;
(function(){var YW=YT+2.3,XB=CX-16.25,YL=11.8,XS=-93.9,ZS=-43.5;
var YA=31,YB=YA-10;
var tw=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(CX-7.9,YW,CZ),V(XB,YW,CZ),V(XB,YA,CZ)],3.2),200,1.3,20,false),mY);tw.userData.name='Труба на запад (верхняя часть)';SG.add(tw);
var tw2=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XB,YB,CZ),V(XB,YL,CZ),V(XS,YL,ZS),V(XS,9.7,ZS)],2.0),300,1.3,20,false),mY);tw2.userData.name='Труба на запад → всас насоса 2';SG.add(tw2);
var mCo=M2(0xaebcc6,.4,.5);
cyl(1.55,.6,5,mCo,XB,YA-2.5,CZ,'Сужение (диффузор-конфузор)',40);
cyl(.6,.6,.8,mCo,XB,YA-5.4,CZ,'Горловина',40);
cyl(.6,1.43,2,mCo,XB,YA-6.8,CZ,'Расширение',40);
cyl(1.43,1.43,2.2,mCo,XB,YA-8.9,CZ,'Цилиндр после расширения',40);
cyl(1.8,1.8,.3,mYd,XB,YA-10.1,CZ,'Фланец',40);
cyl(1.5,1.5,.3,mYd,XB,YA+.1,CZ,'Фланец',40);
cyl(1.75,1.75,.25,mYd,XS,9.75,ZS,'Фланец на трубе всаса насоса 2');
[16].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(1.35,.12,8,32),mYd);t.rotation.x=Math.PI/2;t.position.set(XB,y,CZ);SG.add(t);});
var t3=new THREE.Mesh(new THREE.TorusGeometry(1.35,.12,8,32),mYd);t3.rotation.y=Math.PI/2;t3.position.set(-84,YL,CZ);SG.add(t3);
var XT=-84.1,ZP=-53.5;
var tb=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XT,YL,CZ),V(XT,YL,ZP),V(XS,YL,ZP),V(XS,9.7,ZP)],2.0),300,1.3,20,false),mY);tb.userData.name='Труба на запад → всас насоса 1';SG.add(tb);
cyl(1.75,1.75,.25,mYd,XS,9.75,ZP,'Фланец на трубе всаса насоса 1');
var t4=new THREE.Mesh(new THREE.TorusGeometry(1.35,.12,8,32),mYd);t4.position.set(XT,YL,-48.5);SG.add(t4);
cyl(1.75,1.75,.2,mYd,XT,YL,CZ-1.45,'Отвод от трубы (тройник)').rotation.x=Math.PI/2;})();

[-12].forEach(function(dx){var t=new THREE.Mesh(new THREE.TorusGeometry(1.35,.12,8,32),mYd);t.rotation.y=Math.PI/2;t.position.set(CX+dx,YT+2.3,CZ);SG.add(t);});
/* восточная труба: зелёный раструб + труба с коленом вниз */
var rd=cyl(2.8,1.9,4.2,mDg,CX+6.1*.845,YT+7.3,CZ+6.1*.535,'Зелёный раструб (к колонне 4)');rd.rotation.z=Math.PI/2;rd.rotation.y=-.5646;
var cl=new THREE.Mesh(new THREE.TorusGeometry(2.85,.22,8,36),mYd);cl.rotation.y=1.0062;cl.position.set(CX+4.8*.845,YT+7.3,CZ+4.8*.535);cl.userData.name='Манжета раструба на барабане';SG.add(cl);
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var tm=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(CX+8*.845,YT+7.3,CZ+8*.535),V(-28,YT+7.3,-25),V(-28,30.95,-25)],3.2),320,1.9,20,false),mY);tm.userData.name='Труба колонна 3 → верхний люк колонны 4';SG.add(tm);
cyl(2.3,2.3,.3,mYd,-28,31.1,-25,'Фланец на верхнем люке колонны 4');cyl(2.3,2.3,.3,mYd,-28,36.4,-25,'Бандаж');
var t2=new THREE.Mesh(new THREE.TorusGeometry(1.95,.14,8,32),mYd);t2.rotation.x=Math.PI/2;t2.position.set(-28,34,-25);SG.add(t2);
/* малый бак на крыше */
cyl(1.1,1.1,2.4,mCg,CX+7.5,YT+.5+1.2,CZ+6,'Малый бак на крыше');
G.add(SG);})();
/* ===== Труба от средней высокой ёмкости: диагональ, у колонны 4 уходит в землю (напротив большого южного люка) и отвод в люк ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба средняя высокая ёмкость → земля → люк колонны 4';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xc4c7c8,.4,.5),mBd=M2(0x1b8fb5,.5,.3),mS=M2(0xc9ccce,.6,.3),mDg=M2(0x0f4d24,.5,.2),mC=M2(0x7a7c7e,.9,.05),mB=M2(0xe8c21a,.5,.4);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var X0=-10,Z0=-25,Y=10,R=1.3,TX=-67.5,TZ=29,TR=6.3,HX=-28,HZ=-21.05,YH=3.5;
var dx=TX-X0,dz=TZ-Z0,L=Math.sqrt(dx*dx+dz*dz),ux=dx/L,uz=dz/L;
var X1=TX-ux*TR,Z1=TZ-uz*TR;
var lenP=Math.sqrt((X1-X0)*(X1-X0)+(Z1-Z0)*(Z1-Z0));
var yaw=Math.atan2(ux,uz);
var t0=(HX-X0)/ux, ZD=Z0+uz*t0; /* точка ухода в землю: на диагонали, строго напротив люка (x=-28) */
var ZG=-15.5,TE=lenP-4.5,YD=7.6,YG=4.6;
function P(t,y){return V(X0+ux*t,y,Z0+uz*t);}
function cylD(r,len,mat,t,nm,y){var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,28),mat);m.rotation.order='YXZ';m.rotation.y=yaw;m.rotation.x=Math.PI/2;m.position.set(X0+ux*t,y||Y,Z0+uz*t);if(nm)m.userData.name=nm;SG.add(m);return m;}
/* горизонталь: от точки над землёй (t0+3) до колена у ёмкости */
cylD(R,TE-3-(t0+3),mY,((TE-3)+(t0+3))/2,'Труба к средней высокой ёмкости');
/* колено вниз в землю у колонны 4 */
var d=new THREE.Mesh(new THREE.TubeGeometry(rounded([P(t0+3,Y),P(t0,Y),V(HX,Y,ZG),V(HX,-1.2,ZG)],1.9),90,R,24,false),mY);d.userData.name='Труба в землю напротив люка';SG.add(d);
/* бетонная база, болты, фланец */
var bs=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.4,.8,8),mC);bs.position.set(HX,.4,ZG);bs.userData.name='Бетонная база трубы';SG.add(bs);
for(var i=0;i<12;i++){var a=i/12*Math.PI*2;var bt=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.7,8),mB);bt.position.set(HX+Math.cos(a)*2.3,1.15,ZG+Math.sin(a)*2.3);SG.add(bt);}
var fr=new THREE.Mesh(new THREE.CylinderGeometry(R+.6,R+.6,.3,28),mF);fr.position.set(HX,.95,ZG);fr.userData.name='Фланец у земли';SG.add(fr);
/* отвод от вертикали в большой южный люк колонны 4, на отметке люка */
var bl=Math.abs(ZG-HZ);
var br=new THREE.Mesh(new THREE.CylinderGeometry(R,R,bl,28),mY);br.rotation.x=Math.PI/2;br.position.set(HX,YH,(ZG+HZ)/2);br.userData.name='Отвод к люку колонны 4';SG.add(br);
var bf=new THREE.Mesh(new THREE.CylinderGeometry(R+.35,R+.35,.3,28),mF);bf.rotation.x=Math.PI/2;bf.position.set(HX,YH,HZ-.15-.0+.0);bf.userData.name='Фланец у большого люка';SG.add(bf);
for(var k=1;k<=2;k++){var rg=new THREE.Mesh(new THREE.TorusGeometry(R+.1,.15,10,28),mF);rg.position.set(HX,YH,ZG-(ZG-HZ)*k/3);SG.add(rg);}
/* колено вниз и зелёное колено у ёмкости */
var el=new THREE.Mesh(new THREE.TubeGeometry(rounded([P(TE-3,Y),P(TE,Y),P(TE,YD)],1.9),80,R,24,false),mY);el.userData.name='Колено вниз у ёмкости';SG.add(el);
function ringH(t,nm){var tr=new THREE.Mesh(new THREE.TorusGeometry(R+.12,.17,10,32),mF);tr.rotation.order='YXZ';tr.rotation.y=yaw;tr.position.set(X0+ux*t,Y,Z0+uz*t);tr.userData.name=nm;SG.add(tr);}
ringH(TE-6.2,'Фланец трубы');ringH(TE-5.7,'Фланец трубы');
function ringV(y,nm){var tr=new THREE.Mesh(new THREE.TorusGeometry(R+.12,.17,10,32),mF);tr.rotation.x=Math.PI/2;tr.position.set(X0+ux*TE,y,Z0+uz*TE);tr.userData.name=nm;SG.add(tr);}
ringV(YD+.15,'Фланец вертикали');ringV(YD-.2,'Фланец вертикали');
var Rg=R+.15;
var gr=new THREE.Mesh(new THREE.TubeGeometry(rounded([P(TE,YD-.4),P(TE,YG),P(lenP,YG)],1.9),80,Rg,24,false),new THREE.MeshStandardMaterial({color:0xeceff1,roughness:.35,metalness:.3}));gr.userData.name='Труба-колено в ёмкость';SG.add(gr);
var fg=new THREE.Mesh(new THREE.CylinderGeometry(Rg+.3,Rg+.3,.3,28),mF);fg.rotation.order='YXZ';fg.rotation.y=yaw;fg.rotation.x=Math.PI/2;fg.position.set(X0+ux*(lenP-.15),YG,Z0+uz*(lenP-.15));fg.userData.name='Фланец у ёмкости';SG.add(fg);
[.3,.55,.8].forEach(function(f){var t=t0+(lenP-t0)*f;var tr=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.13,8,28),mBd);tr.rotation.order='YXZ';tr.rotation.y=yaw;tr.position.set(X0+ux*t,Y,Z0+uz*t);SG.add(tr);});
[t0+26,t0+40].forEach(function(t){var c=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,Y-R-.28,12),mS);c.position.set(X0+ux*t,.28+(Y-R-.28)/2,Z0+uz*t);c.userData.name='Опора трубы';SG.add(c);var fb=new THREE.Mesh(new THREE.BoxGeometry(1.4,.2,1.4),mS);fb.position.set(X0+ux*t,.38,Z0+uz*t);SG.add(fb);});
G.add(SG);})();
/* ===== Труба от верхнего штуцера колонны 2 к малому люку колонны 3 (юг) ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба колонна 2 → малый люк колонны 3';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.4,.4),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=2.1,XN=-70,ZN=-6,YN=22.3,XH=-59.6,YH=20.6,ZH=-31.3,YT=29,ZV=-25.5;
var LX=function(z){return XN+(XH-XN)*(ZN-z)/(ZN-ZH);};var XD=LX(ZV),ang=-Math.atan2(XH-XN,ZN-ZH);
var pts=[V(XN,YN-.5,ZN),V(XN,YT,ZN),V(XD,YT,ZV),V(XD,YH,ZV),V(XH,YH,ZH)];
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded(pts,2.8),260,R,28,false),mY);m.userData.name='Труба колонна 2 → малый люк колонны 3';SG.add(m);
/* фланец на штуцере и у люка */
var f1=new THREE.Mesh(new THREE.CylinderGeometry(R+.45,R+.45,.3,32),mF);f1.position.set(XN,YN+.1,ZN);f1.userData.name='Фланец на штуцере';SG.add(f1);
var f2=new THREE.Mesh(new THREE.CylinderGeometry(R+.45,R+.45,.3,32),mF);f2.rotation.order='YXZ';f2.rotation.y=ang;f2.rotation.x=Math.PI/2;f2.position.set(XH+Math.sin(ang)*.15,YH,ZH+Math.cos(ang)*.15);f2.userData.name='Фланец у малого люка';SG.add(f2);
/* бандажи на горизонтали и вертикали */
[-29.2].forEach(function(z){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.14,8,32),mBd);t.rotation.y=ang;t.position.set(LX(z),YH,z);SG.add(t);});[-16,-21].forEach(function(z){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.14,8,32),mBd);t.rotation.y=ang;t.position.set(LX(z),YT,z);SG.add(t);});

G.add(SG);})();
/* ===== Малый люк колонны 3 (юг), Ø5,1 м как фланец трубы — в мировых координатах, чтобы был круглым ===== */
(function(){
var mCb=new THREE.MeshStandardMaterial({color:0x2a86b8,roughness:.45,metalness:.3});
var m=new THREE.Mesh(new THREE.CylinderGeometry(2.55,2.55,.8,40),mCb);
m.rotation.order='YXZ';m.rotation.y=-.129;m.rotation.x=Math.PI/2;
m.position.set(-59.6,20.6,-31.9);m.userData.name='Люк малый (запад)';G.add(m);
})();
/* ===== Труба от малого люка колонны 2 (запад) к большому люку колонны 1 ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба малый люк колонны 2 → люк колонны 1';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.4,.4),mBd=M2(0x1b8fb5,.5,.3),mS=M2(0xc9ccce,.6,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=1.7,Z=-6,X2=-74.45,Y2=4.2,X1=-91.05,Y1=20.2,XB=-84;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(X2,Y2,Z),V(XB,Y2,Z),V(XB,Y1,Z),V(X1,Y1,Z)],2.5),240,R,28,false),mY);m.userData.name='Труба малый люк колонны 2 → люк колонны 1';SG.add(m);
function fl(x,y,nm){var f=new THREE.Mesh(new THREE.CylinderGeometry(R+.45,R+.45,.3,32),mF);f.rotation.z=Math.PI/2;f.position.set(x,y,Z);f.userData.name=nm;SG.add(f);}
fl(X2-.05,Y2,'Фланец у малого люка колонны 2');fl(X1+.1,Y1,'Фланец у люка колонны 1');
[-87.6,-89.3].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.13,8,32),mBd);t.rotation.y=Math.PI/2;t.position.set(x,Y1,Z);SG.add(t);});[-77.2,-79.4].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.13,8,32),mBd);t.rotation.y=Math.PI/2;t.position.set(x,Y2,Z);SG.add(t);});[9,13.5,18].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.13,8,32),mBd);t.rotation.x=Math.PI/2;t.position.set(XB,y,Z);SG.add(t);});
[].forEach(function(x){var c=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,Y1-R-.28,12),mS);c.position.set(x,.28+(Y1-R-.28)/2,Z);c.userData.name='Опора трубы';SG.add(c);var fb=new THREE.Mesh(new THREE.BoxGeometry(1.5,.2,1.5),mS);fb.position.set(x,.38,Z);SG.add(fb);});
G.add(SG);})();
/* ===== Перемычка: от стояка над штуцером колонны 2 на запад и вниз в горизонтальный участок нижней трубы ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба перемычка (стояк колонны 2 → нижняя труба)';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=1.2,Z=-6,YU=26,XT=-75.5,YL=4.2;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(-69.8,YU,Z),V(XT,YU,Z),V(XT,YL,Z)],2.5),200,R,28,false),mY);m.userData.name='Труба перемычка';SG.add(m);
[-68].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.13,8,32),mBd);t.rotation.y=Math.PI/2;t.position.set(x,YU,Z);SG.add(t);});
[16,10].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.13,8,32),mBd);t.rotation.x=Math.PI/2;t.position.set(XT,y,Z);SG.add(t);});
G.add(SG);})();
/* ===== Малый люк колонны 3, смотрит на колонну 1 (Ø5,1 м, мировые координаты) ===== */
(function(){
var mCb=new THREE.MeshStandardMaterial({color:0x2a86b8,roughness:.45,metalness:.3});
var m=new THREE.Mesh(new THREE.CylinderGeometry(2.55,2.55,.8,40),mCb);
m.rotation.order='YXZ';m.rotation.y=-0.7721;m.rotation.x=Math.PI/2;
m.position.set(-66.399,6.6,-35.374);m.userData.name='Люк малый (к колонне 1)';G.add(m);
})();
/* ===== Труба от верхнего штуцера колонны 1 в сторону малого люка колонны 3, на половине пути резко вниз в землю ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба колонна 1 → вниз в землю';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.4,.4),mBd=M2(0x1b8fb5,.5,.3),mC=M2(0x7a7c7e,.9,.05),mB=M2(0xe8c21a,.5,.4);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=2.1,XN=-95,ZN=-6,YN=29.3,YT=32,XM=(-95-66.4)/2,ZM=(-6-35.4)/2+3;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XN,YN-.4,ZN),V(XN,YT,ZN),V(XM,YT,ZM),V(XM,-1.2,ZM)],3.0),260,R,28,false),mY);m.userData.name='Труба колонна 1 → вниз в землю';SG.add(m);
var f1=new THREE.Mesh(new THREE.CylinderGeometry(R+.45,R+.45,.3,32),mF);f1.position.set(XN,YN+.1,ZN);f1.userData.name='Фланец на штуцере колонны 1';SG.add(f1);
/* бетонная база, болты, фланец у земли */
var bs=new THREE.Mesh(new THREE.CylinderGeometry(3.7,3.9,.8,8),mC);bs.position.set(XM,.4,ZM);bs.userData.name='Бетонная база трубы';SG.add(bs);
for(var i=0;i<12;i++){var a=i/12*Math.PI*2;var bt=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.7,8),mB);bt.position.set(XM+Math.cos(a)*2.9,1.15,ZM+Math.sin(a)*2.9);SG.add(bt);}
var fr=new THREE.Mesh(new THREE.CylinderGeometry(R+.6,R+.6,.3,32),mF);fr.position.set(XM,.95,ZM);fr.userData.name='Фланец у земли';SG.add(fr);
/* бандажи */
var dx=XM-XN,dz=ZM-ZN,yaw=Math.atan2(dx,dz);
[.3,.65].forEach(function(f){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.14,8,32),mBd);t.rotation.order='YXZ';t.rotation.y=yaw;t.position.set(XN+dx*f,YT,ZN+dz*f);SG.add(t);});
[22,12].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.14,8,32),mBd);t.rotation.x=Math.PI/2;t.position.set(XM,y,ZM);SG.add(t);});
G.add(SG);})();
/* ===== Прямая труба от малого люка колонны 3 (к колонне 1) к трубе колонны 1, уходящей в землю ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба малый люк колонны 3 → труба колонны 1';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.4,.4),mBd=M2(0x1b8fb5,.5,.3),mS=M2(0xc9ccce,.6,.3);
var R=2.1,Y=6.6,XH=-66.399,ZH=-35.374,nx=-.6954,nz=.7186;
var XS=XH+nx*.4,ZS=ZH+nz*.4,XM=(-95-66.4)/2,ZM=(-6-35.4)/2+3;
var dx=XM-XS,dz=ZM-ZS,L=Math.sqrt(dx*dx+dz*dz),ux=dx/L,uz=dz/L,yaw=Math.atan2(ux,uz);
function cyl(r,len,mat,t,nm){var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,32),mat);m.rotation.order='YXZ';m.rotation.y=yaw;m.rotation.x=Math.PI/2;m.position.set(XS+ux*t,Y,ZS+uz*t);if(nm)m.userData.name=nm;SG.add(m);return m;}
cyl(R,L,mY,L/2,'Труба малый люк колонны 3 → труба колонны 1');
cyl(R+.45,.3,mF,.15,'Фланец у малого люка колонны 3');
[.3,.55,.8].forEach(function(f){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.06,.14,8,32),mBd);t.rotation.order='YXZ';t.rotation.y=yaw;t.position.set(XS+ux*L*f,Y,ZS+uz*L*f);SG.add(t);});
[.35,.7].forEach(function(f){var c=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,Y-R-.28,12),mS);c.position.set(XS+ux*L*f,.28+(Y-R-.28)/2,ZS+uz*L*f);c.userData.name='Опора трубы';SG.add(c);var fb=new THREE.Mesh(new THREE.BoxGeometry(1.6,.2,1.6),mS);fb.position.set(XS+ux*L*f,.38,ZS+uz*L*f);SG.add(fb);});
G.add(SG);})();
/* ===== Труба от малого люка колонны 1 (север) к трубе колонны 1, уходящей в землю ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба малый люк колонны 1 → труба колонны 1';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.4,.4),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=.9,XH=-94.9,YH=6.6,ZH=-10.0,ZM=-17.7,XM=-80.7;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XH,YH,ZH),V(XH,YH,ZM),V(XM,YH,ZM)],2.0),160,R,24,false),mY);m.userData.name='Труба малый люк колонны 1 → труба колонны 1';SG.add(m);
var f=new THREE.Mesh(new THREE.CylinderGeometry(R+.3,R+.3,.25,28),mF);f.rotation.x=Math.PI/2;f.position.set(XH,YH,ZH-.1);f.userData.name='Фланец у малого люка колонны 1';SG.add(f);
[-11.5].forEach(function(z){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,28),mBd);t.position.set(XH,YH,z);SG.add(t);});
[-88].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,28),mBd);t.rotation.y=Math.PI/2;t.position.set(x,6.6,ZM);SG.add(t);});
G.add(SG);})();
/* ===== Труба к колонне 3: от стенки (северо-западнее малого люка) по диагонали, севернее вертикали колонны 1, и к углу трубы малого люка колонны 1 ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба к колонне 3 (с северной стороны вертикали)';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.4,.4),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=.9,Y=6.6,XW=-68.643,ZW=-38.370,XK=-80,ZK=-26,XE=-94.9,ZE=-17.7;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XW,Y,ZW),V(XK,Y,ZK),V(XE,Y,ZK),V(XE,Y,ZE)],3.0),240,R,24,false),mY);m.userData.name='Труба к колонне 3';SG.add(m);
var f=new THREE.Mesh(new THREE.CylinderGeometry(R+.3,R+.3,.25,28),mF);f.rotation.order='YXZ';f.rotation.y=-1.0842;f.rotation.x=Math.PI/2;f.position.set(XW,Y,ZW);f.userData.name='Фланец у колонны 3';SG.add(f);
var dx=XK-XW,dz=ZK-ZW,yaw=Math.atan2(dx,dz);
[.3,.6].forEach(function(k){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,28),mBd);t.rotation.order='YXZ';t.rotation.y=yaw;t.position.set(XW+dx*k,Y,ZW+dz*k);SG.add(t);});
[-86,-91].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,28),mBd);t.rotation.y=Math.PI/2;t.position.set(x,Y,ZK);SG.add(t);});
G.add(SG);})();
/* ===== Общий коллектор напора двух насосов: сходятся на X -82 и коллектор смотрит на юг ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Коллектор напора насосов 1 и 2';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.4,.4),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var Y=2.65,XO=-88.4,XJ=-82,Z1=-43.5,Z2=-53.5,ZEND=-33,R=1.5,RH=1.2;
/* насос 1: прямо на восток до стыка */
var a=new THREE.Mesh(new THREE.CylinderGeometry(R,R,XJ-XO,24),mY);a.rotation.z=Math.PI/2;a.position.set((XO+XJ)/2,Y,Z1);a.userData.name='Труба напора → коллектор 1';SG.add(a);
/* насос 2: на восток, поворот на юг и дальше — коллектор (шире) */
var b=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XO,Y,Z2),V(XJ,Y,Z2),V(XJ,Y,Z1)],2.5),100,R,24,false),mY);b.userData.name='Труба напора → коллектор 2';SG.add(b);
var hd=new THREE.Mesh(new THREE.CylinderGeometry(RH,RH,ZEND-Z1,28),mY);hd.rotation.x=Math.PI/2;hd.position.set(XJ,Y,(Z1+ZEND)/2);hd.userData.name='Коллектор напора';SG.add(hd);
[[-85.5,Z1],[-85.5,Z2]].forEach(function(p){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.12,8,28),mBd);t.rotation.y=Math.PI/2;t.position.set(p[0],Y,p[1]);SG.add(t);});
[-38].forEach(function(z){var t=new THREE.Mesh(new THREE.TorusGeometry(RH+.05,.13,8,32),mBd);t.position.set(XJ,Y,z);SG.add(t);});
G.add(SG);})();

/* ===== Продолжение коллектора: вверх и по диагонали к верхнему малому люку колонны 2 ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба коллектор → верхний малый люк колонны 2';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.4,.4),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=1.2,XC=-82,YC=2.65,YH=12.2,XH=-72.50,ZH=-9.60,yaw=0.4358;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XC,YC,-33.5),V(XC,YC,-30),V(XC,YH,-30),V(XH,YH,ZH)],2.5),240,R,24,false),mY);m.userData.name='Труба коллектор → верхний малый люк колонны 2';SG.add(m);
var f=new THREE.Mesh(new THREE.CylinderGeometry(R+.45,R+.45,.3,28),mF);f.rotation.order='YXZ';f.rotation.y=yaw;f.rotation.x=Math.PI/2;f.position.set(XH,YH,ZH);f.userData.name='Фланец у верхнего малого люка колонны 2';SG.add(f);
[4,8].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.12,8,28),mBd);t.rotation.x=Math.PI/2;t.position.set(XC,y,-30);SG.add(t);});
[.35,.65].forEach(function(k){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.12,8,28),mBd);t.rotation.order='YXZ';t.rotation.y=yaw;t.position.set(XC+(XH-XC)*k,YH,-30+(ZH+30)*k);SG.add(t);});
G.add(SG);})();
/* ===== Тонкая труба от зелёного раструба (запад) на крыше колонны 3: через край крыши, вниз вдоль стенки (0,5 м от неё) и в трубу к колонне 3 ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Тонкая труба раструб → труба к колонне 3';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mBd=M2(0x1b8fb5,.5,.3),mS=M2(0xc9ccce,.6,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=.6,XS=-64.3,YS=38.0,ZS=-42.0,PX=-69.423,PZ=-37.505,YB=6.6;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XS,YS,ZS),V(PX,YS,PZ),V(PX,YB,PZ)],1.5),260,R,20,false),mY);m.userData.name='Тонкая труба раструб → труба к колонне 3';SG.add(m);
[30,20,12].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.09,8,24),mBd);t.rotation.x=Math.PI/2;t.position.set(PX,y,PZ);SG.add(t);});
G.add(SG);})();
/* ===== Труба: верхний патрубок газоохладителя → малый люк колонны 3 (к газоохладителю) ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба газоохладитель → малый люк колонны 3';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.5,.3),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=2.1,XN=-50.5,ZN=-6,YN=16.0,YT=22,XH=-54.5,ZV=-24,YH=8.45,ZH=-31.45;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XN,YN-.1,ZN),V(XN,YT,ZN),V(XH,YT,ZV),V(XH,YH,ZV),V(XH,YH,ZH)],2.8),300,R,20,false),mY);
m.userData.name='Труба газоохладитель → малый люк колонны 3';SG.add(m);
var f1=new THREE.Mesh(new THREE.CylinderGeometry(R+.3,R+.3,.35,28),mF);f1.position.set(XN,YN+.1,ZN);f1.userData.name='Фланец на патрубке газоохладителя';SG.add(f1);
var f2=new THREE.Mesh(new THREE.CylinderGeometry(R+.4,R+.4,.35,28),mF);f2.rotation.x=Math.PI/2;f2.position.set(XH,YH,ZH-.15);f2.userData.name='Фланец у малого люка';SG.add(f2);
[19,13].forEach(function(y){});
[[XN,19,ZN,0],[XH,15,ZV,0],[XH,11.5,ZV,0]].forEach(function(p){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.x=Math.PI/2;t.position.set(p[0],p[1],p[2]);SG.add(t);});
G.add(SG);})();
/* ===== Труба: жёлтый патрубок газоохладителя (восток) → вверх → большой люк колонны 4 ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба газоохладитель (восток) → большой люк колонны 4';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.5,.3),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=2.1,X0=-41.45,Y0=3.6,Z0=-6,XP=-36.26,YT=23.1;
var nx=-Math.sin(.85),nz=Math.cos(.85);
var HX=-28+nx*3.8,HZ=-25+nz*3.8;
var EX=HX+nx*.45,EZ=HZ+nz*.45;
var AX=HX+nx*7,AZ=HZ+nz*7;
var pts=[V(X0,Y0,Z0),V(XP,Y0,Z0),V(XP,YT,Z0),V(AX,YT,AZ),V(EX,YT,EZ)];
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded(pts,2.8),360,R,24,false),mY);
m.userData.name='Труба газоохладитель (восток) → большой люк колонны 4';SG.add(m);
var f=new THREE.Mesh(new THREE.CylinderGeometry(R+.4,R+.4,.35,32),mF);f.rotation.order='YXZ';f.rotation.y=Math.atan2(nx,nz);f.rotation.x=Math.PI/2;
f.position.set(HX+nx*.35,YT,HZ+nz*.35);f.userData.name='Фланец у большого люка';SG.add(f);
[[XP,8],[XP,13],[XP,18]].forEach(function(p){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,28),mBd);t.rotation.x=Math.PI/2;t.position.set(p[0],p[1],Z0);SG.add(t);});
G.add(SG);})();
/* ===== Коллекторы на южной стороне средней высокой ёмкости: два верхних коробчатых, два нижних трубных, синие патрубки ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Коллекторы на южной стороне ёмкости';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mGy=M2(0x8aa5b0,.45,.3),mDk=M2(0x56707a,.6,.3),mCb=M2(0x2a86b8,.45,.3),mTb=M2(0x9db6c0,.4,.35);
var TX=-67.5,TZ=29,RL=5.98,F=5.0,DC=F+.85;
function box(w,h2,d,mat,x,y,z,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h2,d),mat);m.position.set(x,y,z);if(nm)m.userData.name=nm;SG.add(m);return m;}
function cyl(r,L,mat,x,y,z,ax,nm){var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,28),mat);m.position.set(x,y,z);if(ax==='x')m.rotation.z=Math.PI/2;if(nm)m.userData.name=nm;SG.add(m);return m;}
/* два верхних коробчатых коллектора */
[12.6,9.4].forEach(function(yy,i){
 box(7.4,1.7,1.9,mGy,TX,yy,TZ+DC,'Коллектор коробчатый '+(i+1));
 box(7.6,.22,2.1,mDk,TX,yy+.96,TZ+DC);
 box(.22,1.7,2.0,mDk,TX-3.7,yy,TZ+DC);box(.22,1.7,2.0,mDk,TX+3.7,yy,TZ+DC);
 for(var k=0;k<6;k++)cyl(.3,1.0,mCb,TX-3.0+k*1.2,yy+1.4,TZ+DC,'y','Патрубок синий');
 for(var k=0;k<6;k++)cyl(.26,.9,mGy,TX-3.0+k*1.2,yy-1.25,TZ+DC-.1,'y','Штуцер');
});
/* два нижних трубных коллектора */
[5.6,4.0].forEach(function(yy,i){
 cyl(.55,8.0,mTb,TX,yy,TZ+DC,'x','Трубный коллектор '+(i+1));
 cyl(.7,.3,mDk,TX-4.1,yy,TZ+DC,'x');cyl(.7,.3,mDk,TX+4.1,yy,TZ+DC,'x');
 for(var k=0;k<3;k++){box(1.0,.8,.9,mCb,TX-2.4+k*2.4,yy+.95,TZ+DC-.2,'Синий патрубок');box(1.0,.7,.9,mCb,TX-2.4+k*2.4,yy-.8,TZ+DC-.2,'Синий патрубок');}
 box(.3,.6,1.4,mDk,TX-3.2,yy,TZ+DC-.6);box(.3,.6,1.4,mDk,TX+3.2,yy,TZ+DC-.6);
});
G.add(SG);})();
/* ===== Труба: малый люк (восток) на верхнем патрубке газоохладителя → вниз на жёлтый патрубок сверху ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба малый люк патрубка → жёлтый патрубок';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.5,.3),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=1.15,Z=-6,XH=-48.0,YH=13.8,XD=-43.7,YE=5.2,YTop=5.7;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XH,YH,Z),V(XD,YH,Z),V(XD,YE,Z)],2.5),160,R,24,false),mY);
m.userData.name='Труба малый люк патрубка → жёлтый патрубок';SG.add(m);
var f1=new THREE.Mesh(new THREE.CylinderGeometry(R+.35,R+.35,.3,28),mF);f1.rotation.z=Math.PI/2;f1.position.set(XH+.1,YH,Z);f1.userData.name='Фланец у малого люка патрубка';SG.add(f1);
var f2=new THREE.Mesh(new THREE.CylinderGeometry(R+.4,R+.4,.3,28),mF);f2.position.set(XD,YTop+.1,Z);f2.userData.name='Фланец на жёлтом патрубке';SG.add(f2);
[[XD,10.5],[XD,7.5]].forEach(function(p){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.x=Math.PI/2;t.position.set(p[0],p[1],Z);SG.add(t);});
var t2=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t2.rotation.y=Math.PI/2;t2.position.set(-46.2,YH,Z);SG.add(t2);
G.add(SG);})();
/* ===== Горизонтальная ёмкость между газоохладителем и колонной 2 (ось вдоль Z): серый корпус, коричневые днища, зелёные опоры и люки ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Ёмкость горизонтальная (между газоохладителем и колонной 2)';SG.position.set(-59.7,0,-6);
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mB=M2(0xa9acae,.4,.45),mE=M2(0x5d4742,.55,.3),mG=M2(0x2dc236,.5,.25),mDg=M2(0x0f4d24,.5,.2),mS=M2(0x8d9093,.5,.4);
var D=4.2,Rr=D/2,L=14.4,YC=26.6;
function add(m,x,y,z,nm){m.position.set(x,y,z);if(nm)m.userData.name=nm;SG.add(m);return m;}
var body=new THREE.Mesh(new THREE.CylinderGeometry(Rr,Rr,L,48),mB);body.rotation.x=Math.PI/2;add(body,0,YC,0,'Корпус ёмкости горизонтальной');
[-1,1].forEach(function(s){var e=new THREE.Mesh(new THREE.SphereGeometry(Rr,32,12,0,Math.PI*2,0,Math.PI/2),mE);e.scale.set(1,.32,1);e.rotation.x=s*Math.PI/2;add(e,0,YC,s*L/2,'Днище');
 var r=new THREE.Mesh(new THREE.TorusGeometry(Rr+.02,.06,6,48),mS);add(r,0,YC,s*L/2*.995,'Кольцо днища');});
/* опоры: зелёные стойки с основанием */
var YB=YC-Rr,TB=YB-1.05,XC=3.4;
/* седла ёмкости на верхних балках */
[-4.8,4.8].forEach(function(z){[-1.5,1.5].forEach(function(x){add(new THREE.Mesh(new THREE.BoxGeometry(.4,1.25,2.6),mG),x,TB+.15+.625,z,'Опора ёмкости');});add(new THREE.Mesh(new THREE.BoxGeometry(4.0,.3,2.8),mG),0,TB+.15,z,'Основание опоры');});
/* густая стальная конструкция под ёмкостью */
var mSt=M2(0x6f7d86,.55,.45),mDk=M2(0x3b4247,.8,.3);
function bx(w,hh,d,x,y,z,nm,mat){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(x,y,z);m.userData.name=nm||'Металлоконструкция';SG.add(m);return m;}
function dg(a,b,nm){var d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),Ln=d.length();var m=new THREE.Mesh(new THREE.BoxGeometry(.2,Ln,.2),mSt);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());m.userData.name=nm||'Раскос';SG.add(m);}
var ZS=[-8,-4,0,4,8],LV=[2.6,5.0,7.5,9.5,11.5,13.5,15.5,17.5,19.5,21.5,TB],LL=[.3].concat(LV);
ZS.forEach(function(z){[-XC,XC].forEach(function(x){bx(.5,TB-.3,.5,x,.3+(TB-.3)/2,z,'Колонна каркаса');bx(1.3,.3,1.3,x,.15,z,'Фундамент колонны каркаса',M2(0x7a7c7e,.9,.05));});
 LV.forEach(function(y){bx(2*XC,.3,.28,0,y,z,'Балка поперечная');});});
[-XC,XC].forEach(function(x){LV.forEach(function(y){bx(.28,.3,16.4,x,y,0,'Балка продольная');});});
LV.forEach(function(y,i){if(i>0)bx(.28,.3,16.4,0,y,0,'Балка продольная');});
/* раскосы по длинным сторонам и торцам */
[-XC,XC].forEach(function(x){for(var k=0;k<4;k++){var z0=ZS[k],z1=ZS[k+1];for(var j=0;j<LL.length-1;j++){var up=((k+j)%2===0);dg([x,LL[j],up?z0:z1],[x,LL[j+1],up?z1:z0]);}}});
[-8,8].forEach(function(z){for(var j=0;j<LL.length-1;j++){var up=(j%2===0);dg([up?-XC:XC,LL[j],z],[up?XC:-XC,LL[j+1],z]);}});
/* площадка обслуживания на отметке 5 м и перила */
bx(2*XC+.6,.1,16.8,0,5.2,0,'Площадка',mDk);
[-1,1].forEach(function(s){bx(.06,.06,16.8,s*(XC+.3),6.2,0,'Перила');bx(.06,.06,16.8,s*(XC+.3),5.7,0,'Перила');for(var k=0;k<9;k++)bx(.06,1.0,.06,s*(XC+.3),5.7,-8+k*2,'Стойка перил');});
/* люки по бокам (тёмно-зелёные) */
function hat(sx,z,dy,r){var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.35,24),mDg);m.rotation.z=Math.PI/2;m.position.set(sx*(Rr+.1),YC+dy,z);m.userData.name='Люк ёмкости';SG.add(m);}
[-5.6,-3.4,-1.2,1.2,3.4,5.6].forEach(function(z,i){hat(1,z,i%2?-.5:.1,.34);});
[-5.9,-4.7,-2.2,2.2,4.7,5.9].forEach(function(z,i){hat(-1,z,(i<2||i>3)?(i%2?-.9:.7):-.3,.3);});
/* патрубки сверху и снизу */
[-6,-3.4,-0.5,2.4,5.2].forEach(function(z){var n=new THREE.Mesh(new THREE.CylinderGeometry(.26,.26,.7,16),mDg);n.position.set(0,YC+Rr+.25,z);n.userData.name='Патрубок ёмкости';SG.add(n);var f=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.12,16),mDg);f.position.set(0,YC+Rr+.6,z);SG.add(f);});
[-6.4,-4,-1.4,1.4,4,6.4].forEach(function(z){var n=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.6,12),mDg);n.position.set(0,YC-Rr-.2,z);n.userData.name='Дренаж ёмкости';SG.add(n);});
G.add(SG);})();
/* ===== Труба от бокового клина скруббера (юг): на юг, на восток, вниз в середину трубы к колонне 4 ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба боковой клин скруббера → труба к колонне 4';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mG=M2(0xeceff1,.35,.3),mL=M2(0x2fae3a,.5,.3),mBd=M2(0x0f6a17,.5,.3),mFw=M2(0xd0d4d6,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=.95,XW=-21,YW=37.8,ZW=-41.3,ZA=-38.5,XT=-17.7,YP=4.95,ZE=-26.3;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XW,YW,ZW),V(XW,YW,ZA),V(XT,YW,ZA),V(XT,YP,ZA),V(XT,YP,ZE)],1.4),300,R,20,false),mG);
m.userData.name='Труба боковой клин скруббера → труба к колонне 4';SG.add(m);
var f1=new THREE.Mesh(new THREE.CylinderGeometry(R+.3,R+.3,.28,24),mL);f1.rotation.x=Math.PI/2;f1.position.set(XW,YW,-40.35);f1.userData.name='Фланец у бокового клина';SG.add(f1);
var f2=new THREE.Mesh(new THREE.CylinderGeometry(R+.35,R+.35,.3,24),mFw);f2.rotation.x=Math.PI/2;f2.position.set(XT,YP,-27.0);f2.userData.name='Фланец у трубы к колонне 4';SG.add(f2);
[28,20,12].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.09,8,24),mBd);t.rotation.x=Math.PI/2;t.position.set(XT,y,ZA);SG.add(t);});
[-35,-31].forEach(function(z){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.09,8,24),mBd);t.position.set(XT,YP,z);SG.add(t);});
G.add(SG);})();
/* ===== Малый люк (восток) на трубе над верхним люком колонны 4 и труба от него вниз на «Трубу к колонне 4» сверху ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Малый люк верхнего люка колонны 4 и труба вниз';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.5,.3),mBd=M2(0x1b8fb5,.5,.3),mCb=M2(0x2a86b8,.45,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var RH=1.15,Z=-25,YH=33.6,XP=-28,RP=1.9,XT=-17.7,YE=6.0;
var hc=new THREE.Mesh(new THREE.CylinderGeometry(RH,RH,.5,32),mCb);hc.rotation.z=Math.PI/2;hc.position.set(XP+RP+.1,YH,Z);hc.userData.name='Люк малый (восток)';SG.add(hc);
var hf=new THREE.Mesh(new THREE.CylinderGeometry(RH+.35,RH+.35,.25,32),mF);hf.rotation.z=Math.PI/2;hf.position.set(XP+RP+.45,YH,Z);hf.userData.name='Фланец малого люка';SG.add(hf);
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XP+RP+.5,YH,Z),V(XT,YH,Z),V(XT,YE,Z)],2.2),240,RH,24,false),mY);
m.userData.name='Труба малый люк колонны 4 → труба к колонне 4';SG.add(m);
var f2=new THREE.Mesh(new THREE.CylinderGeometry(RH+.35,RH+.35,.3,28),mF);f2.position.set(XT,6.6,Z);f2.userData.name='Фланец на трубе к колонне 4';SG.add(f2);
[28,22,16,10].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(RH+.05,.1,8,24),mBd);t.rotation.x=Math.PI/2;t.position.set(XT,y,Z);SG.add(t);});
[-24,-22].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(RH+.05,.1,8,24),mBd);t.rotation.y=Math.PI/2;t.position.set(x,YH,Z);SG.add(t);});
G.add(SG);})();
/* ===== Труба от восточного зелёного раструба (от улитки): 5 м на восток, вниз и в нижний малый люк колонны 3 (к скрубберу) ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба раструб (восток) → малый люк колонны 3 (к скрубберу)';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.5,.3),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=2.1,Z=-44,X0=-48.4,Y0=38.2,XV=-33,YH=8.45,XH=-45.55;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(X0,Y0,Z),V(XV,Y0,Z),V(XV,YH,Z),V(XH,YH,Z)],2.8),300,R,24,false),mY);
m.userData.name='Труба раструб (восток) → малый люк колонны 3 (к скрубберу)';SG.add(m);
var f1=new THREE.Mesh(new THREE.CylinderGeometry(R+.4,R+.4,.3,28),mF);f1.rotation.z=Math.PI/2;f1.position.set(X0+.2,Y0,Z);f1.userData.name='Фланец на раструбе (восток)';SG.add(f1);
var f2=new THREE.Mesh(new THREE.CylinderGeometry(R+.35,R+.35,.3,28),mF);f2.rotation.z=Math.PI/2;f2.position.set(XH-.1,YH,Z);f2.userData.name='Фланец у малого люка (к скрубберу)';SG.add(f2);
[30,22,14].forEach(function(y){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.x=Math.PI/2;t.position.set(XV,y,Z);SG.add(t);});
var t2=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t2.rotation.y=Math.PI/2;t2.position.set(-46.4,Y0,Z);SG.add(t2);[-41,-36.5].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.y=Math.PI/2;t.position.set(x,Y0,Z);SG.add(t);});[-37,-42].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.y=Math.PI/2;t.position.set(x,YH,Z);SG.add(t);});
G.add(SG);})();
/* ===== Труба от верхнего малого люка колонны 3 (к скрубберу) на восток к вертикали трубы от раструба ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба верхний малый люк колонны 3 (к скрубберу) → вертикаль';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.5,.3),mBd=M2(0x1b8fb5,.5,.3);
var R=2.1,Z=-44,Y=21.65,XH=-45.5,XV=-33;
var c=new THREE.Mesh(new THREE.CylinderGeometry(R,R,XH-XV>0?XH-XV:XV-XH,28),mY);c.rotation.z=Math.PI/2;c.position.set((XH+XV)/2,Y,Z);c.userData.name='Труба верхний малый люк колонны 3 (к скрубберу) → вертикаль';SG.add(c);
var f=new THREE.Mesh(new THREE.CylinderGeometry(R+.35,R+.35,.3,28),mF);f.rotation.z=Math.PI/2;f.position.set(XH+.05,Y,Z);f.userData.name='Фланец у верхнего малого люка (к скрубберу)';SG.add(f);
var f2=new THREE.Mesh(new THREE.CylinderGeometry(R+.3,R+.3,.3,28),mF);f2.rotation.z=Math.PI/2;f2.position.set(-34.9,Y,Z);f2.userData.name='Фланец у вертикали';SG.add(f2);
[-43,-40,-37].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.y=Math.PI/2;t.position.set(x,Y,Z);SG.add(t);});
G.add(SG);})();
/* ===== Труба от корпуса скруббера (высота 10 м) на запад к нижней части вертикали трубы от раструба ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба корпус скруббера → вертикаль';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.5,.3),mBd=M2(0x1b8fb5,.5,.3);
var R=2.1,Z=-44,Y=28,XS=-24.4,XV=-33;
var c=new THREE.Mesh(new THREE.CylinderGeometry(R,R,XS-XV,28),mY);c.rotation.z=Math.PI/2;c.position.set((XS+XV)/2,Y,Z);c.userData.name='Труба корпус скруббера → вертикаль';SG.add(c);
var f=new THREE.Mesh(new THREE.CylinderGeometry(R+.4,R+.4,.3,28),mF);f.rotation.z=Math.PI/2;f.position.set(XS-.2,Y,Z);f.userData.name='Фланец у корпуса скруббера';SG.add(f);
[-27,-30].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.y=Math.PI/2;t.position.set(x,Y,Z);SG.add(t);});
G.add(SG);})();
/* ===== Труба от улитки (юг): 2 м на юг, на восток за край крыши колонны 3, вниз до 15 м и на широкую трубу в землю ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Труба улитка (юг) → широкая труба в землю';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mY=M2(0xd9d3a2,.3,.3),mF=M2(0xb8b080,.5,.3),mBd=M2(0x1b8fb5,.5,.3);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();
 for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}
 cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var R=.95,XC=-58,YC=38.2,Z0=-39.0,ZA=-34.9,XE=-45.5,YL=7,XW=-10,ZW=-28.45;
var m=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XC,YC,Z0),V(XC,YC,ZA),V(XE,YC,ZA),V(XE,YL,ZA),V(-29.4,YL,-30.9)],2.4),420,R,24,false),mY);
m.userData.name='Труба улитка (юг) → широкая труба в землю';SG.add(m);
var f1=new THREE.Mesh(new THREE.CylinderGeometry(R+.3,R+.3,.28,24),mF);f1.rotation.x=Math.PI/2;f1.position.set(XC,YC,-37.0);f1.userData.name='Фланец у улитки (юг)';SG.add(f1);
var DX=-29.4-XE,DZ=-30.9-ZA,DL=Math.sqrt(DX*DX+DZ*DZ),NX=DX/DL,NZ=DZ/DL,YA=Math.atan2(NX,NZ);var f2=new THREE.Mesh(new THREE.CylinderGeometry(R+.35,R+.35,.3,24),mF);f2.rotation.order='YXZ';f2.rotation.y=YA;f2.rotation.x=Math.PI/2;f2.position.set(-29.4-NX*.15,YL,-30.9-NZ*.15);f2.userData.name='Фланец конца трубы';SG.add(f2);
[[XE,31],[XE,23],[XE,15]].forEach(function(p){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.x=Math.PI/2;t.position.set(p[0],p[1],ZA);SG.add(t);});
[-52,-48.5].forEach(function(x){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.y=Math.PI/2;t.position.set(x,YC,ZA);SG.add(t);});
[.3,.55,.8].forEach(function(u){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.y=YA;t.position.set(XE+DX*u,YL,ZA+DZ*u);SG.add(t);});
var BX=-29.4+NX*2.0,BZ=-30.9+NZ*2.0,YG=4.95;
var m2=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(-29.4+NX*.15,YL,-30.9+NZ*.15),V(BX,YL,BZ),V(BX,YG,BZ),V(-18.2,YG,BZ)],.95),200,R,24,false),mY);
m2.userData.name='Труба от конца (вниз) → бок трубы клина скруббера (с запада)';SG.add(m2);
[[-24,BZ],[-21,BZ]].forEach(function(p){var t=new THREE.Mesh(new THREE.TorusGeometry(R+.05,.1,8,24),mBd);t.rotation.y=Math.PI/2;t.position.set(p[0],YG,p[1]);SG.add(t);});
G.add(SG);})();
/* ===== Горизонтальная ёмкость с малой вертикальной ёмкостью сверху (восточнее трубы газоохладитель → малый люк колонны 3) ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Ёмкость горизонтальная с малой ёмкостью сверху';SG.position.set(-43,0,-20.5);
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mS=M2(0xb4ccd6,.35,.3),mG=M2(0x1f8f3a,.5,.3),mDg=M2(0x0f4d24,.5,.2),mBl=M2(0x2a86b8,.5,.3),mFl=M2(0x4a6670,.6,.3);
var T=new THREE.Group();T.position.y=20;T.userData.name='Ёмкость (поднята на 20 м)';SG.add(T);
function add(g,mat,x,y,z,nm,rx,rz){var m=new THREE.Mesh(g,mat);m.position.set(x,y,z);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;m.userData.name=nm;T.add(m);return m;}
function cylZ(r,l,mat,x,y,z,nm){return add(new THREE.CylinderGeometry(r,r,l,40),mat,x,y,z,nm,Math.PI/2);}
function cylX(r,l,mat,x,y,z,nm){return add(new THREE.CylinderGeometry(r,r,l,32),mat,x,y,z,nm,0,Math.PI/2);}
function cylY(r,l,mat,x,y,z,nm){return add(new THREE.CylinderGeometry(r,r,l,32),mat,x,y,z,nm);}
var R=2.1,LC=11,YC=3.1;
cylZ(R,LC,mS,0,YC,0,'Корпус ёмкости горизонтальной');
[-1,1].forEach(function(s){var d=add(new THREE.SphereGeometry(R,40,20),mS,0,YC,s*LC/2,'Днище ёмкости');d.scale.set(1,1,.45);});
/* седла */
[-3.7,3.7].forEach(function(z){
 add(new THREE.BoxGeometry(3.8,.25,1.5),mG,0,.125,z,'Седло (плита)');
 [-1.5,1.5].forEach(function(x){add(new THREE.BoxGeometry(.3,1.4,1.2),mG,x,.95,z,'Седло (ребро)');});
 add(new THREE.BoxGeometry(3.4,.18,1.3),mDg,0,1.5,z,'Седло (подкладка)');});
/* штуцеры сверху */
[-5,-4.2,-2.6,3.6,4.4,5.2].forEach(function(z,i){
 cylY(.25,.6,mFl,0,YC+R+.2,z,'Штуцер сверху');cylY(.42,.12,mBl,0,YC+R+.52,z,'Фланец штуцера');});
/* люк на боку (восток) */
cylX(.6,.6,mG,R+.15,YC-.2,-3.3,'Люк ёмкости (горловина)');cylX(.85,.14,mDg,R+.5,YC-.2,-3.3,'Люк ёмкости (крышка)');
cylX(.25,.5,mFl,R+.1,YC-1.1,3.2,'Дренаж');
/* малая вертикальная ёмкость */
var RV=1.0,ZV=2.0,YV=6.5;
[-.8,.8].forEach(function(x){[-.8,.8].forEach(function(z){var yt=YC+Math.sqrt(R*R-x*x)-.05;var hh=YV+1.0-yt;add(new THREE.BoxGeometry(.3,hh,.3),mG,x,yt+hh/2,ZV+z,'Опора малой ёмкости');});});
add(new THREE.BoxGeometry(2.2,.2,2.2),mDg,0,YV+.9,ZV,'Опорная рама малой ёмкости');
var b=cylY(RV,2.4,mS,0,YV+1.2+.35,ZV,'Корпус малой ёмкости');
var h1=add(new THREE.SphereGeometry(RV,32,16),mS,0,YV+.35,ZV,'Днище малой ёмкости');h1.scale.set(1,.35,1);
var h2=add(new THREE.SphereGeometry(RV,32,16),mS,0,YV+2.75,ZV,'Крышка малой ёмкости');h2.scale.set(1,.35,1);
[-.45,0,.45].forEach(function(x,i){cylY(.15,.4,mFl,x,YV+3.05+(i==1?.1:0),ZV,'Штуцер малой ёмкости');cylY(.27,.1,mBl,x,YV+3.3+(i==1?.1:0),ZV,'Фланец штуцера малой ёмкости');});
cylX(.28,.8,mFl,RV+.2,YV+2.0,ZV,'Патрубок малой ёмкости');cylX(.55,.14,mG,RV+.65,YV+2.0,ZV,'Фланец патрубка малой ёмкости');
cylZ(.55,.25,mG,0,YV+1.2,ZV-RV-.05,'Люк малой ёмкости');

/* густая металлоконструкция под ёмкостью */
var mSt=M2(0x56656e,.6,.4);
function bx(w,hh,d,x,y,z,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mSt);m.position.set(x,y,z);m.userData.name=nm;SG.add(m);return m;}
function dg(x1,y1,z1,x2,y2,z2){var l=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1)+(z2-z1)*(z2-z1));var m=new THREE.Mesh(new THREE.BoxGeometry(.2,.2,l),mSt);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);m.userData.name='Раскос каркаса';SG.add(m);}
var XF=2.3,ZS=[-6,-3.7,0,3.7,6],LV=[0,4,8,12,16,19.5];
ZS.forEach(function(z){[-XF,XF].forEach(function(x){bx(.45,19.5,.45,x,9.75,z,'Колонна каркаса');bx(1,.25,1,x,.125,z,'Опорная плита каркаса');});});
LV.slice(1).forEach(function(y){
 [-XF,XF].forEach(function(x){bx(.3,.35,12.6,x,y,0,'Балка каркаса (вдоль)');});
 ZS.forEach(function(z){bx(2*XF,.35,.3,0,y,z,'Балка каркаса (поперёк)');});});
[-3.7,3.7].forEach(function(z){bx(2*XF+.4,.5,.5,0,19.75,z,'Балка под седлом');});
for(var k=0;k<LV.length-1;k++){var y1=LV[k]+(k==0?.1:0),y2=LV[k+1];
 for(var i=0;i<ZS.length-1;i++){var fl=((i+k)%2==0);
  [-XF,XF].forEach(function(x){dg(x,fl?y1:y2,ZS[i],x,fl?y2:y1,ZS[i+1]);});}
 var fx=(k%2==0);[-6,6].forEach(function(z){dg(fx?-XF:XF,y1,z,fx?XF:-XF,y2,z);});}
/* площадка и лестница */
bx(2*XF+1.4,.12,13,0,8.1,0,'Площадка каркаса');
for(var q=0;q<26;q++){bx(.9,.06,.35,XF+.9,.3+q*.31,6.9,'Ступень лестницы');}
bx(.1,8,.1,XF+.4,4.2,6.9,'Стойка лестницы');bx(.1,8,.1,XF+1.4,4.2,6.9,'Стойка лестницы');
G.add(SG);})();
/* ===== Северная сторона колонны 3: башни с лестницами, площадки обслуживания, кольцевые площадки, мелкие трубопроводы ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Колонна 3 (север): металлоконструкции и площадки';
function M2(c,r,m,ds){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:ds?THREE.DoubleSide:THREE.FrontSide});}
var mSt=M2(0xf2f4f5,.55,.35),mGr=M2(0x3a3c3f,.8,.2),mRl=M2(0xe8c21a,.5,.3),mGn=M2(0x1f8f3a,.5,.3),mY=M2(0xd9d3a2,.35,.3),mW=M2(0xeceff1,.35,.3),mBl=M2(0x1b8fb5,.5,.3),mFl=M2(0x4a6670,.6,.3),mRg=M2(0x3a3c3f,.8,.2,true);
function bx(w,hh,d,x,y,z,mat,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(x,y,z);m.userData.name=nm||'Металлоконструкция';TARGET.add(m);return m;}
function dg(x1,y1,z1,x2,y2,z2,t){var l=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1)+(z2-z1)*(z2-z1));var m=new THREE.Mesh(new THREE.BoxGeometry(t||.14,t||.14,l),mSt);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);m.userData.name='Раскос';TARGET.add(m);}
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var CX=-58,CZ=-44;var TG=new THREE.Group();TG.position.set(CX,0,CZ);TG.rotation.y=-Math.PI/4;TG.userData.name='Башни и эстакада (северо-восток колонны 3)';var IN=new THREE.Group();IN.position.set(-CX,0,-CZ);TG.add(IN);SG.add(TG);var TARGET=IN;
var LH=4.5;
function tower(x0,x1,z0,z1,H,withStairs,nm){
 var w=x1-x0,d=z1-z0,xs=w>4?[x0,(x0+x1)/2,x1]:[x0,x1],n=Math.floor(H/LH);
 xs.forEach(function(x){[z0,z1].forEach(function(z){bx(.35,H,.35,x,H/2,z,mSt,nm+': колонна');bx(.9,.15,.9,x,.08,z,mGr,'Плита основания');});});
 for(var k=1;k<=n;k++){var y=k*LH;
  [z0,z1].forEach(function(z){bx(w,.25,.22,(x0+x1)/2,y-.15,z,mSt,'Балка');});
  xs.forEach(function(x){bx(.22,.25,d,x,y-.15,(z0+z1)/2,mSt,'Балка');});
  /* настил */
  if(withStairs){bx(w-.1,.1,d-1.5,(x0+x1)/2,y,z1-(d-1.5)/2,mGr,'Площадка (настил)');bx(1.3,.1,1.4,x0+.7,y,z0+.75,mGr,'Площадка (посадочная)');bx(1.3,.1,1.4,x1-.7,y,z0+.75,mGr,'Площадка (посадочная)');}
  else bx(w-.1,.1,d-.1,(x0+x1)/2,y,(z0+z1)/2,mGr,'Площадка (настил)');
  /* ограждение */
  bx(w,.05,.05,(x0+x1)/2,y+1.05,z0,mRl,'Поручень');bx(w,.05,.05,(x0+x1)/2,y+1.05,z1,mRl,'Поручень');bx(.05,.05,d,x0,y+1.05,(z0+z1)/2,mRl,'Поручень');bx(.05,.05,d,x1,y+1.05,(z0+z1)/2,mRl,'Поручень');
  bx(w,.04,.04,(x0+x1)/2,y+.55,z0,mRl,'Ограждение');bx(w,.04,.04,(x0+x1)/2,y+.55,z1,mRl,'Ограждение');bx(.04,.04,d,x0,y+.55,(z0+z1)/2,mRl,'Ограждение');bx(.04,.04,d,x1,y+.55,(z0+z1)/2,mRl,'Ограждение');
  for(var px=x0;px<=x1+.01;px+=1.5){bx(.05,1.05,.05,px,y+.52,z0,mRl,'Стойка ограждения');bx(.05,1.05,.05,px,y+.52,z1,mRl,'Стойка ограждения');}
  /* лестница */
  if(withStairs){var dir=(k%2==1)?1:-1,sx=dir>0?x0+1.4:x1-1.4,run=(w-2.8)/15;for(var i=0;i<15;i++){bx(run+.02,.07,1.15,sx+dir*(i+.5)*run,y-LH+(i+1)*(LH/15),z0+.75,mGr,'Ступень');}
   bx(w-2.6,.12,.1,(x0+x1)/2,y-LH/2,z0+.15,mSt,'Косоур');bx(w-2.6,.12,.1,(x0+x1)/2,y-LH/2,z0+1.35,mSt,'Косоур');}
  /* раскосы */
  if(k>0){var ya=y-LH,yb=y-.15,f=(k%2==0);
   for(var i=0;i<xs.length-1;i++){dg(f?xs[i]:xs[i+1],ya+.2,z0,f?xs[i+1]:xs[i],yb,z0);dg(f?xs[i+1]:xs[i],ya+.2,z1,f?xs[i]:xs[i+1],yb,z1);}
   dg(x0,ya+.2,f?z0:z1,x0,yb,f?z1:z0);dg(x1,ya+.2,f?z1:z0,x1,yb,f?z0:z1);}
 }
}
/* башня A (с лестницей) и башня B */
tower(-61,-55,-61.3,-56.3,36,true,'Башня A');
tower(-67.6,-64.4,-59,-55.8,18,false,'Башня B');
/* мосты между башнями */
[9,18].forEach(function(y){bx(3.4,.1,1.1,-62.7,y,-57.6,mGr,'Мостик (настил)');bx(3.4,.05,.05,-62.7,y+1.05,-57.05,mRl,'Поручень моста');bx(3.4,.05,.05,-62.7,y+1.05,-58.15,mRl,'Поручень моста');bx(3.4,.2,.2,-62.7,y-.15,-57.1,mSt,'Балка моста');bx(3.4,.2,.2,-62.7,y-.15,-58.1,mSt,'Балка моста');});
/* вертикальная лестница с ограждением на северной грани башни A */
var LX=-59.8,LZ=-61.75;
bx(.06,36,.06,LX-.4,18,LZ,mSt,'Тетива лестницы');bx(.06,36,.06,LX+.4,18,LZ,mSt,'Тетива лестницы');
for(var y=.4;y<35.8;y+=.3){bx(.8,.04,.04,LX,y,LZ,mSt,'Ступень лестницы');}
for(var y=2.6;y<35.8;y+=.9){var t=new THREE.Mesh(new THREE.TorusGeometry(.48,.02,6,20,Math.PI*1.5),mSt);t.rotation.x=Math.PI/2;t.rotation.z=Math.PI*.75;t.position.set(LX,y,LZ-.1);t.userData.name='Ограждение лестницы (дуга)';TARGET.add(t);}
for(var y=2.6;y<35.8;y+=3.6){bx(.06,.06,.5,LX-.4,y,LZ+.25,mSt,'Кронштейн лестницы');bx(.06,.06,.5,LX+.4,y,LZ+.25,mSt,'Кронштейн лестницы');}
/* шкаф у основания */
bx(2.4,2.4,2.4,-62.5,1.2,-59.6,mGn,'Шкаф (зелёный)');bx(.1,2,.1,-61.3,1.2,-58.4,mFl,'Ручка шкафа');
/* кольцевые площадки вокруг колонны 3 */
TARGET=SG;
[9,18,27].forEach(function(y){
 var r=new THREE.Mesh(new THREE.RingGeometry(12.1,13.9,72,1,0,Math.PI),mRg);r.rotation.x=-Math.PI/2;r.position.set(CX,y,CZ);r.userData.name='Кольцевая площадка (север)';TARGET.add(r);
 [1.05,.55].forEach(function(dy){var t=new THREE.Mesh(new THREE.TorusGeometry(13.9,.03,6,72,Math.PI),mRl);t.rotation.x=-Math.PI/2;t.position.set(CX,y+dy,CZ);t.userData.name='Ограждение площадки';TARGET.add(t);});
 var eb=new THREE.Mesh(new THREE.TorusGeometry(13.85,.1,6,72,Math.PI),mSt);eb.rotation.x=-Math.PI/2;eb.position.set(CX,y-.1,CZ);eb.userData.name='Балка площадки';TARGET.add(eb);
 for(var a=.04;a<Math.PI;a+=.16){bx(.05,1.05,.05,CX+13.9*Math.cos(a),y+.52,CZ-13.9*Math.sin(a),mRl,'Стойка ограждения');}
 for(var a=.1;a<Math.PI;a+=.35){var bxx=CX+13*Math.cos(a),bzz=CZ-13*Math.sin(a);dg(CX+12.1*Math.cos(a),y-1.6,CZ-12.1*Math.sin(a),CX+13.85*Math.cos(a),y-.12,CZ-13.85*Math.sin(a),.12);}
});
TARGET=SG;
/* штуцеры мелких труб в стенку колонны (северо-запад) */
[9,18,27].forEach(function(y,i){var ph=(100+i*10)*Math.PI/180,x=CX+12.05*Math.cos(ph),wz=CZ-12.05*Math.sin(ph);var c=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,1.6,16),mY);c.rotation.x=Math.PI/2;c.position.set(x,y+.9,wz-.7);c.userData.name='Мелкий патрубок на стенке';TARGET.add(c);var f=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.1,16),mFl);f.rotation.x=Math.PI/2;f.position.set(x,y+.9,wz-1.55);f.userData.name='Фланец';TARGET.add(f);});
G.add(SG);})();
/* ===== Металлоконструкция вокруг вертикали трубы «раструб (восток) → малый люк колонны 3»: каркас с площадками, лестничная башня, эстакада ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='МК вертикали трубы (восток колонны 3)';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mSt=M2(0xf2f4f5,.55,.35),mGr=M2(0x3a3c3f,.8,.2),mRl=M2(0xe8c21a,.5,.3),mFl=M2(0x4a6670,.6,.3);
function bx(w,hh,d,x,y,z,mat,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(x,y,z);m.userData.name=nm||'Металлоконструкция';SG.add(m);return m;}
function dg(x1,y1,z1,x2,y2,z2,t){var l=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1)+(z2-z1)*(z2-z1));var m=new THREE.Mesh(new THREE.BoxGeometry(t||.14,t||.14,l),mSt);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);m.userData.name='Раскос';SG.add(m);}
function rail(x0,x1,z0,z1,y){/* ограждение по линии */var dx=x1-x0,dz=z1-z0,l=Math.sqrt(dx*dx+dz*dz),cx=(x0+x1)/2,cz=(z0+z1)/2;var a=Math.atan2(dx,dz);
 [1.05,.55].forEach(function(dy){var m=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,l),mRl);m.position.set(cx,y+dy,cz);m.rotation.y=a;m.userData.name='Поручень';SG.add(m);});
 var n=Math.max(1,Math.round(l/1.5));for(var i=0;i<=n;i++){bx(.05,1.05,.05,x0+dx*i/n,y+.52,z0+dz*i/n,mRl,'Стойка ограждения');}}
var X0=-37,X1=-29,Z0=-47.5,Z1=-40.5,XM=-33,LV=[0,4.5,12,17,25,32];
/* основной каркас вокруг вертикали */
[[X0,Z0],[X1,Z0],[X0,Z1],[X1,Z1],[XM,Z0],[XM,Z1]].forEach(function(p){bx(.4,32,.4,p[0],16,p[1],mSt,'Колонна каркаса');bx(1,.15,1,p[0],.08,p[1],mGr,'Плита основания');});
for(var k=1;k<LV.length;k++){var y=LV[k];
 [Z0,Z1].forEach(function(z){bx(X1-X0,.28,.24,XM,y-.15,z,mSt,'Балка');});
 [X0,X1].forEach(function(x){bx(.24,.28,Z1-Z0,x,y-.15,-44,mSt,'Балка');});
 /* настил с проёмом под трубу (пятно 5×5) */
 bx(X1-X0,.1,1.0,XM,y,Z0+.5,mGr,'Площадка (настил)');bx(X1-X0,.1,1.0,XM,y,Z1-.5,mGr,'Площадка (настил)');
 bx(1.5,.1,Z1-Z0-2,X0+.75,y,-44,mGr,'Площадка (настил)');bx(1.5,.1,Z1-Z0-2,X1-.75,y,-44,mGr,'Площадка (настил)');
 rail(X0,X1,Z0,Z0,y);rail(X0,X1,Z1,Z1,y);rail(X0,X0,Z0,Z1,y);rail(X1,X1,Z0,Z1,y);
 /* раскосы по северной и южной граням */
 var ya=LV[k-1]+.2,yb=y-.15,f=(k%2==0);
 [Z0,Z1].forEach(function(z){dg(f?X0:XM,ya,z,f?XM:X0,yb,z);dg(f?XM:X1,yb,z,f?X1:XM,ya,z);});
 /* промежуточные балки-связи */
 bx(.2,.2,Z1-Z0,XM,y-.2,-44.0-2.6,mSt,'Связь');
}
/* боковые раскосы только между уровнями 12 и 17 (между трубами) */
[X0,X1].forEach(function(x){dg(x,12.2,Z0,x,16.9,Z1);dg(x,12.2,Z1,x,16.9,Z0);});
/* лестничная башня с юга (X −43…−31, Z −40,5…−37) */
var SX0=-43,SX1=-31,SZ0=-40.5,SZ1=-37;
[[SX0,SZ1],[SX1,SZ1],[SX0,SZ0],[-37,SZ1],[SX0+4,SZ1]].forEach(function(p){bx(.35,32,.35,p[0],16,p[1],mSt,'Колонна лестничной башни');bx(.9,.15,.9,p[0],.08,p[1],mGr,'Плита основания');});
for(var k=1;k<LV.length;k++){var y=LV[k],y0=LV[k-1];
 [SZ0,SZ1].forEach(function(z){bx(SX1-SX0,.25,.2,(SX0+SX1)/2,y-.15,z,mSt,'Балка');});
 [SX0,-37,SX1].forEach(function(x){bx(.2,.25,SZ1-SZ0,x,y-.15,(SZ0+SZ1)/2,mSt,'Балка');});
 bx(SX1-SX0-.1,.1,2.0,(SX0+SX1)/2,y,SZ1-1.0,mGr,'Площадка (настил)');
 bx(1.3,.1,1.4,SX0+.7,y,SZ0+.75,mGr,'Площадка (посадочная)');bx(1.3,.1,1.4,SX1-.7,y,SZ0+.75,mGr,'Площадка (посадочная)');
 rail(SX0,SX1,SZ1,SZ1,y);rail(SX0,SX0,SZ0,SZ1,y);rail(SX1,SX1,SZ0,SZ1,y);
 var rise=y-y0,ns=Math.round(rise/.3),dir=(k%2==1)?1:-1,sx=dir>0?SX0+1.4:SX1-1.4,run=.32;
 for(var i=0;i<ns;i++){bx(run+.02,.07,1.1,sx+dir*(i+.5)*run,y0+(i+1)*(rise/ns),SZ0+.75,mGr,'Ступень');}
 bx(ns*run,.12,.1,sx+dir*ns*run/2,y0+rise/2,SZ0+.15,mSt,'Косоур');bx(ns*run,.12,.1,sx+dir*ns*run/2,y0+rise/2,SZ0+1.35,mSt,'Косоур');
 var f2=(k%2==0);dg(f2?SX0:-37,y0+.2,SZ1,f2?-37:SX0,y-.15,SZ1);dg(f2?-37:SX1,y0+.2,SZ1,f2?SX1:-37,y-.15,SZ1);
}
/* вертикальная лестница с ограждением на западном торце */
var LX=SX0-.5,LZ=-38.8;
bx(.06,32,.06,LX,16,LZ-.4,mSt,'Тетива лестницы');bx(.06,32,.06,LX,16,LZ+.4,mSt,'Тетива лестницы');
for(var y=.4;y<31.8;y+=.3){bx(.04,.04,.8,LX,y,LZ,mSt,'Ступень лестницы');}
for(var y=2.6;y<31.8;y+=.9){var t=new THREE.Mesh(new THREE.TorusGeometry(.48,.02,6,20,Math.PI*1.5),mSt);t.rotation.x=Math.PI/2;t.rotation.z=Math.PI*1.25;t.position.set(LX-.1,y,LZ);t.userData.name='Ограждение лестницы (дуга)';SG.add(t);}
/* портал под горизонтальные участки трубы (опоры) на X −41 */
var PX=-41,PZ0=-47.4,PZ1=-41.0;
[PZ0,PZ1].forEach(function(z){bx(.45,36,.45,PX,18,z,mSt,'Колонна эстакады трубы');bx(1.1,.15,1.1,PX,.08,z,mGr,'Плита основания');});
[6.2,19.4,36.0].forEach(function(y){bx(.5,.3,PZ1-PZ0+.6,PX,y-.1,-44.2,mSt,'Траверса под трубу');bx(1.5,.1,PZ1-PZ0-.8,PX,y-.2+.1,-44.2,mGr,'Настил обслуживания');});
for(var y=0;y<34;y+=5.8){var f=(Math.round(y/5.8)%2==0);dg(PX,y+.2,f?PZ0:PZ1,PX,y+5.6,f?PZ1:PZ0,.12);}
rail(PX,PX,PZ0-.2,PZ1+.2,19.4-.2);rail(PX,PX,PZ0-.2,PZ1+.2,6.2-.2);rail(PX,PX,PZ0-.2,PZ1+.2,36-.2);
/* мелкие трубопроводы вдоль каркаса */
function V(x,y,z){return new THREE.Vector3(x,y,z);}
var mY=M2(0xd9d3a2,.35,.3),mW=M2(0xeceff1,.35,.3),mBl=M2(0x1b8fb5,.5,.3);
[[-47.2,.18,mW,31],[-46.8,.14,mBl,28.5],[-46.4,.12,mY,26]].forEach(function(p,i){
 var tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(V(-36.4,.4,p[0]),V(-36.4,p[3],p[0])),40,p[1],12,false),p[2]);tb.userData.name='Мелкая труба вдоль каркаса '+(i+1);SG.add(tb);
 for(var y=3;y<p[3];y+=5){var c=new THREE.Mesh(new THREE.TorusGeometry(p[1]+.04,.04,6,14),mFl);c.rotation.x=Math.PI/2;c.position.set(-36.4,y,p[0]);c.userData.name='Хомут';SG.add(c);}
});

/* ===== верхняя часть: МК вокруг верхнего горизонтального участка и колена, площадка обслуживания на 41,5 м ===== */
var YD=41.5,UX=[-44.8,-41,-37,-33,-29],UZ0=-47.5,UZ1=-40.5;
[[X0,Z0],[XM,Z0],[X1,Z0],[X0,Z1],[XM,Z1],[X1,Z1]].forEach(function(p){bx(.4,YD-32,.4,p[0],32+(YD-32)/2,p[1],mSt,'Колонна верхнего яруса');});
[-47.4,-41.0].forEach(function(z){bx(.45,YD-36,.45,-41,36+(YD-36)/2,z,mSt,'Колонна верхнего яруса (портал)');});
[UZ0,UZ1].forEach(function(z){bx(.45,YD,.45,-44.8,YD/2,z,mSt,'Колонна верхней эстакады');bx(1.1,.15,1.1,-44.8,.08,z,mGr,'Плита основания');});
/* пояса и раскосы по северной и южной граням */
[37,YD-.2].forEach(function(y){[UZ0,UZ1].forEach(function(z){bx(15.8,.26,.22,-36.9,y,z,mSt,'Балка верхнего яруса');});});
[UZ0,UZ1].forEach(function(z){
 for(var i=0;i<UX.length-1;i++){var f=(i%2==0);dg(f?UX[i]:UX[i+1],32.2,z,f?UX[i+1]:UX[i],36.9,z);dg(f?UX[i+1]:UX[i],37.2,z,f?UX[i]:UX[i+1],YD-.3,z);}
 /* вертикальные раскосы колонны -44.8: на нижние уровни */
 for(var y=0;y<32;y+=6.4){var ff=(Math.round(y/6.4)%2==0);dg(-44.8,y+.2,z,-41,y+6.3,z,.12);}
});
UX.forEach(function(x){bx(.22,.26,UZ1-UZ0,x,YD-.2,-44,mSt,'Балка настила');});
/* настил и ограждение верхней площадки */
bx(15.8,.1,UZ1-UZ0,-36.9,YD,-44,mGr,'Площадка обслуживания (верх)');
rail(-44.8,-29,UZ0,UZ0,YD);rail(-44.8,-29,UZ1,UZ1,YD);rail(-44.8,-44.8,UZ0,UZ1,YD);rail(-29,-29,UZ0,UZ1,YD);
/* ограждённый люк-проём и малая площадка обслуживания (над коленом) */
bx(3.2,.1,2.4,-31.2,YD+.9,-44,mGr,'Малая площадка (над коленом)');
[-32.8,-29.6].forEach(function(x){[-45.2,-42.8].forEach(function(z){bx(.12,.8,.12,x,YD+.45,z,mSt,'Стойка малой площадки');});});
rail(-32.8,-29.6,-45.2,-45.2,YD+.9);rail(-32.8,-29.6,-42.8,-42.8,YD+.9);rail(-32.8,-32.8,-45.2,-42.8,YD+.9);rail(-29.6,-29.6,-45.2,-42.8,YD+.9);
/* лестница с ограждением на верхнюю площадку (с востока) */
var KX=-28.45,KZ=-45.2;
bx(.06,YD-31.5,.06,KX,(YD+31.5)/2,KZ-.4,mSt,'Тетива лестницы');bx(.06,YD-31.5,.06,KX,(YD+31.5)/2,KZ+.4,mSt,'Тетива лестницы');
for(var y=32.4;y<YD+.9;y+=.3){bx(.04,.04,.8,KX,y,KZ,mSt,'Ступень лестницы');}
for(var y=34.6;y<YD;y+=.9){var t2=new THREE.Mesh(new THREE.TorusGeometry(.48,.02,6,20,Math.PI*1.5),mSt);t2.rotation.x=Math.PI/2;t2.rotation.z=Math.PI*.25;t2.position.set(KX+.1,y,KZ);t2.userData.name='Ограждение лестницы (дуга)';SG.add(t2);}
/* мелкие трубы к верхней площадке */
[[-46.6,.12,mY],[-46.2,.1,mW]].forEach(function(p,i){var tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(V(-36.0,31,p[0]),V(-36.0,YD-.4,p[0])),20,p[1],12,false),p[2]);tb.userData.name='Мелкая труба на верхнюю площадку '+(i+1);SG.add(tb);});
G.add(SG);})();
/* ===== МК вокруг «Трубы к колонне 4» (белая, Y 5, X −24…−11, Z −25): опорные порталы, два яруса площадок, лестницы с ограждением ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='МК трубы к колонне 4';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mSt=M2(0xf2f4f5,.55,.35),mGr=M2(0x3a3c3f,.8,.2),mRl=M2(0xe8c21a,.5,.3),mFl=M2(0x4a6670,.6,.3),mGn=M2(0x1f8f3a,.5,.3),mW=M2(0xeceff1,.35,.3),mBl=M2(0x1b8fb5,.5,.3),mCn=M2(0x7a7c7e,.9,.05);
function bx(w,hh,d,x,y,z,mat,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(x,y,z);m.userData.name=nm||'Металлоконструкция';SG.add(m);return m;}
function dg(x1,y1,z1,x2,y2,z2,t){var l=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1)+(z2-z1)*(z2-z1));var m=new THREE.Mesh(new THREE.BoxGeometry(t||.14,t||.14,l),mSt);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);m.userData.name='Раскос';SG.add(m);}
function rail(x0,x1,z0,z1,y){var dx=x1-x0,dz=z1-z0,l=Math.sqrt(dx*dx+dz*dz),cx=(x0+x1)/2,cz=(z0+z1)/2;var a=Math.atan2(dx,dz);
 [1.05,.55].forEach(function(dy){var m=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,l),mRl);m.position.set(cx,y+dy,cz);m.rotation.y=a;m.userData.name='Поручень';SG.add(m);});
 var k=new THREE.Mesh(new THREE.BoxGeometry(.03,.15,l),mRl);k.position.set(cx,y+.12,cz);k.rotation.y=a;k.userData.name='Бортик';SG.add(k);
 var n=Math.max(1,Math.round(l/1.4));for(var i=0;i<=n;i++){bx(.05,1.05,.05,x0+dx*i/n,y+.52,z0+dz*i/n,mRl,'Стойка ограждения');}}
function ladder(x,z,y0,y1,faceZ){/* вертикальная лестница с ограждающими дугами; faceZ: ось ширины = x (лестница смотрит по z) */
 bx(.06,y1-y0,.06,x-.4,(y0+y1)/2,z,mSt,'Тетива лестницы');bx(.06,y1-y0,.06,x+.4,(y0+y1)/2,z,mSt,'Тетива лестницы');
 for(var y=y0+.4;y<y1;y+=.3){bx(.8,.04,.04,x,y,z,mSt,'Ступень лестницы');}
 for(var y=y0+2.4;y<y1+.9;y+=.9){var t=new THREE.Mesh(new THREE.TorusGeometry(.48,.02,6,20,Math.PI*1.5),mSt);t.rotation.x=Math.PI/2;t.rotation.z=faceZ>0?Math.PI*1.25:Math.PI*.25;t.position.set(x,y,z+(faceZ>0?.1:-.1)*(-1));t.userData.name='Ограждение лестницы (дуга)';SG.add(t);}
 for(var y=y0+2;y<y1;y+=3){bx(.06,.06,.5,x-.4,y,z+(faceZ>0?-.25:.25),mSt,'Кронштейн лестницы');bx(.06,.06,.5,x+.4,y,z+(faceZ>0?-.25:.25),mSt,'Кронштейн лестницы');}}
var Z0=-28.5,Z1=-21.5,XS=[-22.6,-20.1,-15.3,-12.2],X0=-22.6,X1=-12.2,L1=8.5,L2=13,HX0=-19.3,HX1=-16.1,HZ0=-26.6,HZ1=-23.4,PY=-25;
/* колонны и основания */
XS.forEach(function(x){[Z0,Z1].forEach(function(z){bx(.4,L2,.4,x,L2/2,z,mSt,'Колонна каркаса');bx(1,.2,1,x,.1,z,mCn,'Бетонная подушка');bx(.7,.06,.7,x,.23,z,mFl,'Опорная плита');});});
[L1,L2].forEach(function(y,li){
 [Z0,Z1].forEach(function(z){bx(X1-X0,.28,.24,(X0+X1)/2,y-.16,z,mSt,'Балка');});
 XS.forEach(function(x){bx(.24,.28,Z1-Z0,x,y-.16,-25,mSt,'Балка');});
 bx(HX0-X0,.1,Z1-Z0,(X0+HX0)/2,y,-25,mGr,'Площадка (настил)');bx(X1-HX1,.1,Z1-Z0,(HX1+X1)/2,y,-25,mGr,'Площадка (настил)');
 bx(HX1-HX0,.1,HZ0-Z0,(HX0+HX1)/2,y,(Z0+HZ0)/2,mGr,'Площадка (настил)');bx(HX1-HX0,.1,Z1-HZ1,(HX0+HX1)/2,y,(Z1+HZ1)/2,mGr,'Площадка (настил)');
 rail(X0,X1,Z0,Z0,y);rail(X0,X1,Z1,Z1,y);rail(X0,X0,Z0,Z1,y);rail(X1,X1,Z0,Z1,y);
 /* ограждение вокруг проёма трубы */
 rail(HX0,HX1,HZ0,HZ0,y);rail(HX0,HX1,HZ1,HZ1,y);rail(HX0,HX0,HZ0,HZ1,y);rail(HX1,HX1,HZ0,HZ1,y);
 bx(HX1-HX0,.1,.1,(HX0+HX1)/2,y-.05,HZ0,mSt,'Окантовка проёма');bx(HX1-HX0,.1,.1,(HX0+HX1)/2,y-.05,HZ1,mSt,'Окантовка проёма');
});
/* раскосы: южная грань и северная (кроме панели с трубой клина), торцевые грани — только выше трубы */
for(var i=0;i<XS.length-1;i++){var f=(i%2==0);
 [[0.2,L1-.2],[L1+.1,L2-.2]].forEach(function(r,k){
  dg(f?XS[i]:XS[i+1],r[0],Z1,f?XS[i+1]:XS[i],r[1],Z1);
  if(i!=1)dg(f?XS[i+1]:XS[i],r[0],Z0,f?XS[i]:XS[i+1],r[1],Z0);});
}
dg(X0,L1+.1,Z0,X0,L2-.2,Z1);dg(X0,L1+.1,Z1,X0,L2-.2,Z0);dg(X1,L1+.1,Z0,X1,L2-.2,Z1);dg(X1,L1+.1,Z1,X1,L2-.2,Z0);
/* промежуточные пояса на южной грани */
[4.4].forEach(function(y){bx(X1-X0,.2,.2,(X0+X1)/2,y,Z1,mSt,'Связь');});
/* портальные опоры под трубой (низкие, как на скрине) */
[-21.4,-14.8].forEach(function(x,i){
 [-27.3,-22.7].forEach(function(z){bx(.35,3.3,.35,x,1.65,z,mSt,'Стойка опоры трубы');bx(.9,.2,.9,x,.1,z,mCn,'Бетонная подушка');bx(.6,.06,.6,x,.23,z,mFl,'Опорная плита');});
 bx(.3,.35,5.2,x,3.35,-25,mSt,'Траверса под трубу');bx(1.1,.12,.5,x,3.58,-25,mFl,'Седло');
 dg(x,.3,-27.3,x,3.1,-26.2,.12);dg(x,.3,-22.7,x,3.1,-23.8,.12);
});
/* лестницы */
ladder(-18,-21.05,0,L1,1);ladder(-21.4,-28.95,L1,L2,-1);
/* шкаф управления и мелкие трубы у основания */
bx(1.6,1.8,.9,-23.4,.9,-20.5,mGn,'Шкаф (зелёный)');bx(.08,1.4,.08,-22.7,.9,-20.0,mFl,'Ручка шкафа');
function V(x,y,z){return new THREE.Vector3(x,y,z);}
[[-21.8,-21.0,.14,mW],[-21.3,-21.0,.1,mBl]].forEach(function(p,i){var tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(V(p[0],.4,p[1]),V(p[0],L2-.3,p[1])),30,p[2],12,false),p[3]);tb.userData.name='Мелкая труба вдоль каркаса '+(i+1);SG.add(tb);
 for(var y=2;y<L2-.5;y+=3.2){var c=new THREE.Mesh(new THREE.TorusGeometry(p[2]+.04,.04,6,14),mFl);c.rotation.x=Math.PI/2;c.position.set(p[0],y,p[1]);c.userData.name='Хомут';SG.add(c);}});
G.add(SG);})();
/* ===== Площадки обслуживания на стенке колонны 3 со стороны тонкой трубы (запад-юго-запад): дуги, лестницы, люки, кронштейны ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Колонна 3 (запад): площадки обслуживания';
function M2(c,r,m,ds){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:ds?THREE.DoubleSide:THREE.FrontSide});}
var mSt=M2(0xf2f4f5,.55,.35),mRl=M2(0xe8c21a,.5,.3),mRg=M2(0x3a3c3f,.8,.2,true),mGn=M2(0x1f8f3a,.5,.3),mDg=M2(0x0f4d24,.5,.2),mFl=M2(0x4a6670,.6,.3),mLp=M2(0xf2e9a0,.4,.1);
var CX=-58,CZ=-44,RW=12.05,RI=12.05,RO=13.25,D=Math.PI/180;
function P(R,ph){return [CX+R*Math.cos(ph),CZ-R*Math.sin(ph)];}
function bxp(w,hh,d,R,ph,y,mat,nm,rot){var p=P(R,ph);var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(p[0],y,p[1]);m.rotation.y=(rot===undefined?ph+Math.PI/2:rot);m.userData.name=nm||'Металлоконструкция';SG.add(m);return m;}
function arc(y,a0,a1){var len=(a1-a0)*D,p0=a0*D;
 var r=new THREE.Mesh(new THREE.RingGeometry(RI,RO,40,1,p0,len),mRg);r.rotation.x=-Math.PI/2;r.position.set(CX,y,CZ);r.userData.name='Площадка обслуживания (дуга)';SG.add(r);
 [1.05,.55].forEach(function(dy){var t=new THREE.Mesh(new THREE.TorusGeometry(RO,.03,6,40,len),mRl);t.rotation.order='XYZ';t.rotation.z=p0;t.rotation.x=-Math.PI/2;t.position.set(CX,y+dy,CZ);t.userData.name='Ограждение площадки';SG.add(t);});
 var eb=new THREE.Mesh(new THREE.TorusGeometry(RO-.05,.09,6,40,len),mSt);eb.rotation.z=p0;eb.rotation.x=-Math.PI/2;eb.position.set(CX,y-.12,CZ);eb.userData.name='Балка площадки';SG.add(eb);
 var kb=new THREE.Mesh(new THREE.TorusGeometry(RO,.03,6,40,len),mRl);kb.rotation.z=p0;kb.rotation.x=-Math.PI/2;kb.position.set(CX,y+.12,CZ);kb.userData.name='Бортик';SG.add(kb);
 /* стойки и кронштейны */
 var n=Math.max(2,Math.round((a1-a0)/5));for(var i=0;i<=n;i++){var ph=(a0+(a1-a0)*i/n)*D;bxp(.05,1.05,.05,RO,ph,y+.52,mRl,'Стойка ограждения');}
 var m=Math.max(2,Math.round((a1-a0)/12));for(var i=0;i<=m;i++){var ph=(a0+(a1-a0)*i/m)*D;var p0_=P(RW,ph),p1_=P(RO-.1,ph);
  var dxx=p1_[0]-p0_[0],dzz=p1_[1]-p0_[1];var l=Math.sqrt(dxx*dxx+dzz*dzz);
  var br=new THREE.Mesh(new THREE.BoxGeometry(.1,.1,l),mSt);br.position.set((p0_[0]+p1_[0])/2,y-.2,(p0_[1]+p1_[1])/2);br.rotation.y=Math.atan2(dxx,dzz);br.userData.name='Кронштейн площадки';SG.add(br);
  var pp=P(RW+.6,ph);var dg=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,1.5),mSt);dg.position.set(pp[0],y-.9,pp[1]);dg.rotation.order='YXZ';dg.rotation.y=Math.atan2(dxx,dzz);dg.rotation.x=Math.PI/4;dg.userData.name='Подкос площадки';SG.add(dg);}
 /* зелёные стойки с фонарём на торцах */
 [a0+1,a1-1].forEach(function(a,i){var ph=a*D;bxp(.12,2.6,.12,RO-.2,ph,y+1.3,mGn,'Стойка (зелёная)');bxp(.5,.1,.3,RO-.45,ph,y+2.6,mGn,'Консоль фонаря');bxp(.3,.18,.3,RO-.7,ph,y+2.5,mLp,'Светильник');});
}
function ladderW(ph,y0,y1){/* вертикальная лестница на стенке с ограждающими дугами */
 [-.4,.4].forEach(function(s){var p=P(RW+.35,ph),t=(ph+Math.PI/2);var m=new THREE.Mesh(new THREE.BoxGeometry(.06,y1-y0,.06),mSt);m.position.set(p[0]+Math.cos(t)*s,(y0+y1)/2,p[1]-Math.sin(t)*s);m.userData.name='Тетива лестницы';SG.add(m);});
 for(var y=y0+.4;y<y1;y+=.3){bxp(.8,.04,.04,RW+.35,ph,y,mSt,'Ступень лестницы');}
 for(var y=y0+2.4;y<y1+.9;y+=.9){var p=P(RW+.35,ph);var tr=new THREE.Mesh(new THREE.TorusGeometry(.48,.02,6,20,Math.PI*1.5),mSt);tr.rotation.x=Math.PI/2;tr.rotation.z=ph+Math.PI*.25;tr.position.set(p[0],y,p[1]);tr.userData.name='Ограждение лестницы (дуга)';SG.add(tr);}
 for(var y=y0+2;y<y1;y+=3){bxp(.7,.06,.5,RW+.2,ph,y,mSt,'Кронштейн лестницы');}}
function hatch(ph,y,r){var p=P(RW+.02,ph);var t=new THREE.Mesh(new THREE.TorusGeometry(r,r*.28,8,24),mDg);t.rotation.y=Math.atan2(Math.cos(ph),-Math.sin(ph));t.position.set(p[0],y,p[1]);t.userData.name='Люк на стенке (кольцо)';SG.add(t);}
var LV=[6,11,16,21,26,31];
LV.forEach(function(y,k){arc(y,184,201);arc(y,218,250);
 hatch((190+((k*7)%10))*D,y+1.6,.5);hatch((235+((k*5)%12))*D,y+1.5,.5);
 var pp=P(RW,209.6*D);
});
/* лестницы между ярусами (чередуются у торцов дуг) */
for(var k=0;k<LV.length-1;k++){ladderW((k%2==0?200:245)*D,LV[k],LV[k+1]);}
ladderW(228*D,0,LV[0]);
/* кронштейны крепления тонкой трубы к стенке (в окне между дугами, угол 209,6°) */
[11,21,31].forEach(function(y){bxp(1.15,.16,.3,RW+.62,209.6*D,y,mSt,'Кронштейн крепления трубы',209.6*D);bxp(.5,.3,.5,RW+1.1,209.6*D,y,mFl,'Хомут трубы',209.6*D);});
G.add(SG);})();
/* ===== Горизонтальная ёмкость (между газоохладителем и колонной 2): площадки вокруг, лестничная башня, верхний мостик, трубы, доп. МК ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Ёмкость горизонтальная: площадки, МК и трубы';SG.position.set(-59.7,0,-6);
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mSt=M2(0xf2f4f5,.55,.35),mGr=M2(0x3a3c3f,.8,.2),mRl=M2(0xe8c21a,.5,.3),mFl=M2(0x4a6670,.6,.3),mPg=M2(0xeceff1,.45,.3),mPd=M2(0xeceff1,.45,.3);
function bx(w,hh,d,x,y,z,mat,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(x,y,z);m.userData.name=nm||'Металлоконструкция';SG.add(m);return m;}
function dg(x1,y1,z1,x2,y2,z2,t){var l=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1)+(z2-z1)*(z2-z1));var m=new THREE.Mesh(new THREE.BoxGeometry(t||.14,t||.14,l),mSt);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);m.userData.name='Раскос';SG.add(m);}
function rail(x0,x1,z0,z1,y){var dx=x1-x0,dz=z1-z0,l=Math.sqrt(dx*dx+dz*dz),cx=(x0+x1)/2,cz=(z0+z1)/2,a=Math.atan2(dx,dz);
 [1.05,.55].forEach(function(dy){var m=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,l),mRl);m.position.set(cx,y+dy,cz);m.rotation.y=a;m.userData.name='Поручень';SG.add(m);});
 var k=new THREE.Mesh(new THREE.BoxGeometry(.03,.15,l),mRl);k.position.set(cx,y+.12,cz);k.rotation.y=a;k.userData.name='Бортик';SG.add(k);
 var n=Math.max(1,Math.round(l/1.4));for(var i=0;i<=n;i++){bx(.05,1.05,.05,x0+dx*i/n,y+.52,z0+dz*i/n,mRl,'Стойка ограждения');}}
function ladder(x,z,y0,y1,fz){bx(.06,y1-y0,.06,x-.4,(y0+y1)/2,z,mSt,'Тетива лестницы');bx(.06,y1-y0,.06,x+.4,(y0+y1)/2,z,mSt,'Тетива лестницы');
 for(var y=y0+.4;y<y1;y+=.3){bx(.8,.04,.04,x,y,z,mSt,'Ступень лестницы');}
 for(var y=y0+2.4;y<y1+.9;y+=.9){var t=new THREE.Mesh(new THREE.TorusGeometry(.48,.02,6,20,Math.PI*1.5),mSt);t.rotation.x=Math.PI/2;t.rotation.z=fz>0?Math.PI*1.25:Math.PI*.25;t.position.set(x,y,z+(fz>0?-.1:.1));t.userData.name='Ограждение лестницы (дуга)';SG.add(t);}
 for(var y=y0+2;y<y1;y+=3){bx(.06,.06,.5,x-.4,y,z+(fz>0?-.25:.25),mSt,'Кронштейн лестницы');bx(.06,.06,.5,x+.4,y,z+(fz>0?-.25:.25),mSt,'Кронштейн лестницы');}}
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var TB=23.45,XC=3.4,YD=23.62;
/* 1. Площадка вокруг ёмкости на отметке 23,6 м: боковые настилы, торцевые настилы, ограждение */
[-1,1].forEach(function(s){bx(2.5,.1,16.8,s*3.35,YD,0,mGr,'Площадка вокруг ёмкости (боковая)');rail(s*4.6,s*4.6,-8.4,8.4,YD);
 bx(.2,.3,16.8,s*4.5,YD-.2,0,mSt,'Балка площадки');
 for(var z=-8;z<=8;z+=2){dg(s*XC,YD-1.4,z,s*4.5,YD-.15,z,.12);}});
[-1,1].forEach(function(s){bx(9.2,.1,1.1,0,YD,s*7.85,mGr,'Площадка вокруг ёмкости (торцевая)');rail(-4.6,4.6,s*8.4,s*8.4,YD);});
/* 2. Лестничная башня с юга (z 8,4…11,6, x −4…4), марши между отметками */
var SX0=-4,SX1=4,SZ0=8.4,SZ1=11.6,LH=4.7,LVT=[4.7,9.4,14.1,18.8,23.5];
[[SX0,SZ0],[SX1,SZ0],[SX0,SZ1],[SX1,SZ1],[0,SZ1]].forEach(function(p){bx(.35,23.5,.35,p[0],11.75,p[1],mSt,'Колонна лестничной башни');bx(.9,.15,.9,p[0],.08,p[1],mGr,'Плита основания');});
LVT.forEach(function(y,k){var y0=k?LVT[k-1]:0;
 [SZ0,SZ1].forEach(function(z){bx(SX1-SX0,.25,.2,0,y-.15,z,mSt,'Балка');});[SX0,0,SX1].forEach(function(x){bx(.2,.25,SZ1-SZ0,x,y-.15,(SZ0+SZ1)/2,mSt,'Балка');});
 bx(SX1-SX0-.1,.1,1.6,0,y,SZ1-.8,mGr,'Площадка (настил)');bx(1.3,.1,1.4,SX0+.7,y,SZ0+.75,mGr,'Площадка (посадочная)');bx(1.3,.1,1.4,SX1-.7,y,SZ0+.75,mGr,'Площадка (посадочная)');
 rail(SX0,SX1,SZ1,SZ1,y);rail(SX0,SX0,SZ0,SZ1,y);rail(SX1,SX1,SZ0,SZ1,y);
 var ns=Math.round((y-y0)/.3),dir=(k%2==0)?1:-1,sx=dir>0?SX0+1.4:SX1-1.4,run=.3;
 for(var i=0;i<ns;i++){bx(run+.02,.07,1.1,sx+dir*(i+.5)*run,y0+(i+1)*((y-y0)/ns),SZ0+.75,mGr,'Ступень');}
 bx(ns*run,.12,.1,sx+dir*ns*run/2,(y0+y)/2,SZ0+.15,mSt,'Косоур');bx(ns*run,.12,.1,sx+dir*ns*run/2,(y0+y)/2,SZ0+1.35,mSt,'Косоур');
 var f=(k%2==0);dg(f?SX0:0,y0+.2,SZ1,f?0:SX0,y-.15,SZ1);dg(f?0:SX1,y0+.2,SZ1,f?SX1:0,y-.15,SZ1);
 dg(SX0,y0+.2,f?SZ0:SZ1,SX0,y-.15,f?SZ1:SZ0);dg(SX1,y0+.2,f?SZ1:SZ0,SX1,y-.15,f?SZ0:SZ1);});
bx(1.4,.1,.9,0,YD,8.4,mGr,'Переход на площадку (с башни)');
/* 3. Верхний мостик над ёмкостью на отметке 29,6 м */
var YT=29.6;
[-6.8,-3.4,0,3.4,6.8].forEach(function(z){[-2.55,2.55].forEach(function(x){bx(.22,YT-YD,.22,x,(YT+YD)/2,z,mSt,'Стойка мостика');});bx(5.4,.2,.22,0,YT-.15,z,mSt,'Балка мостика');});
[-2.55,2.55].forEach(function(x){bx(.2,.22,14.4,x,YT-.15,0,mSt,'Балка мостика (продольная)');});
bx(1.4,.1,14.4,0,YT,0,mGr,'Верхний мостик (настил)');
rail(-.7,-.7,-7.2,7.2,YT);rail(.7,.7,-7.2,7.2,YT);rail(-.7,.7,-7.2,-7.2,YT);rail(-.7,.7,7.2,7.2,YT);
[-1,1].forEach(function(s){for(var k=0;k<4;k++){var z0=-6.8+k*3.4,z1=z0+3.4,up=(k%2==0);dg(s*2.55,up?YD:YT-.2,up?z0:z0,s*2.55,up?YT-.2:YD,z1,.12);}});
ladder(2.0,-7.9,YD,YT,1);
/* 4. Дополнительные раскосы и промежуточные стойки верхней зоны каркаса */
[-1,1].forEach(function(s){[-6,-2,2,6].forEach(function(z){bx(.3,TB-17.5,.3,s*XC,17.5+(TB-17.5)/2,z,mSt,'Промежуточная стойка');
 dg(s*XC,19.6,z-2,s*XC,21.5,z,.12);dg(s*XC,21.6,z,s*XC,23.4,z+2,.12);});});
/* 5. Зелёные трубы вдоль каркаса (западный проход) и к площадкам */
var routes=[
 [[-4.2,3,-7.4],[-4.2,15,-7.4],[-4.2,15,5.8],[-4.2,22,5.8]],
 [[-4.55,3,-7.0],[-4.55,17,-7.0],[-4.55,17,6.2],[-4.55,22.8,6.2]],
 [[-4.9,3,-6.6],[-4.9,19,-6.6],[-4.9,19,4.2],[-4.9,23.2,4.2]],
 [[-5.25,3,-6.2],[-5.25,13,-6.2],[-5.25,13,6.6],[-5.25,21,6.6]],
 [[-4.2,23.4,-7.4],[-4.2,23.4,-7.4],[-4.2,16,-7.4]]
];
routes.slice(0,4).forEach(function(r,i){var pts=r.map(function(p){return V(p[0],p[1],p[2]);});
 var tb=new THREE.Mesh(new THREE.TubeGeometry(rounded(pts,.9),160,.13+.02*(i%2),12,false),i%2?mPd:mPg);tb.userData.name='Зелёная труба '+(i+1);SG.add(tb);
 for(var y=5;y<pts[1].y;y+=4){var c=new THREE.Mesh(new THREE.TorusGeometry(.19,.04,6,14),mFl);c.rotation.x=Math.PI/2;c.position.set(r[0][0],y,r[0][2]);c.userData.name='Хомут';SG.add(c);}});
/* трубы по эстакаде на 17,5 м с востока и мелкие отводы к ёмкости */
[[4.1,17.4],[4.45,17.4],[4.8,17.4]].forEach(function(p,i){var tb=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(p[0],11,-7.6),V(p[0],p[1]+i*.2,-7.6),V(p[0],p[1]+i*.2,7.4),V(p[0],23.3,7.4)],.8),120,.12,12,false),i==1?mPd:mPg);tb.userData.name='Зелёная труба (восток) '+(i+1);SG.add(tb);});
G.add(SG);})();
/* ===== Зелёные трубы от южного днища горизонтальной ёмкости: на корпус газоохладителя (восток) и на колонну 2 (запад) ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Зелёные трубы ёмкость → газоохладитель и колонна 2';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mG=M2(0xeceff1,.35,.3),mG2=M2(0xeceff1,.35,.3),mFl=M2(0x4a6670,.6,.3),mSt=M2(0xf2f4f5,.55,.35),mCn=M2(0x7a7c7e,.9,.05);
function V(x,y,z){return new THREE.Vector3(x,y,z);}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
function flange(x,y,z,axis,r,nm){var f=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.14,18),mFl);if(axis=='z')f.rotation.x=Math.PI/2;f.position.set(x,y,z);f.userData.name=nm;SG.add(f);}
function clamp(x,y,z,axis,r){var c=new THREE.Mesh(new THREE.TorusGeometry(r+.04,.04,6,14),mFl);if(axis=='x')c.rotation.y=Math.PI/2;if(axis=='y')c.rotation.x=Math.PI/2;c.position.set(x,y,z);c.userData.name='Хомут';SG.add(c);}
function bx(w,hh,d,x,y,z,mat,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(x,y,z);m.userData.name=nm||'Опора труб';SG.add(m);return m;}
var RP=.2,YS=26.8,ZS=1.65;
/* к газоохладителю: две трубы, вход в южную грань корпуса (Z −2,25), высота 7 и 8 */
[0,1].forEach(function(i){var o=i*.55,xs=-58.9+o,xe=-52.6+o,zd=6.6+o,yh=7+i*1.1;
 var tb=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(xs,YS,ZS),V(xs,YS,zd),V(xs,yh,zd),V(xe,yh,zd),V(xe,yh,-2.2)],.9),200,RP,14,false),i?mG2:mG);tb.userData.name='Зелёная труба ёмкость → газоохладитель '+(i+1);SG.add(tb);
 flange(xs,YS,ZS+.25,'z',RP+.14,'Фланец у ёмкости');flange(xe,yh,-2.35,'z',RP+.14,'Фланец у газоохладителя');
 for(var y=yh+3;y<YS-1;y+=4)clamp(xs,y,zd,'y',RP);for(var x=xs+3;x<xe-.5;x+=3.2)clamp(x,yh,zd,'x',RP);for(var z=zd-3;z>-1.5;z-=3.2)clamp(xe,yh,z,'z',RP);
});
/* к колонне 2: две трубы, вход в южную стенку колонны (Z −1,7), высота 12 и 13 */
[0,1].forEach(function(i){var o=i*.55,xs=-60.5-o,zd=7.4+o,yh=12+i*1.1;
 var tb=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(xs,YS,ZS),V(xs,YS,zd),V(xs,yh,zd),V(-70+o,yh,zd),V(-70+o,yh,-1.5)],.9),240,RP,14,false),i?mG2:mG);tb.userData.name='Зелёная труба ёмкость → колонна 2 '+(i+1);SG.add(tb);
 flange(xs,YS,ZS+.25,'z',RP+.14,'Фланец у ёмкости');flange(-70+o,yh,-1.7,'z',RP+.14,'Фланец на колонне 2');
 for(var y=yh+3;y<YS-1;y+=4)clamp(xs,y,zd,'y',RP);for(var x=xs-3;x>-69.5;x-=3.2)clamp(x,yh,zd,'x',RP);for(var z=zd-3;z>-1;z-=3.2)clamp(-70+o,yh,z,'z',RP);
});
/* опоры под горизонтальными участками */
[[-55.8,7.0,7.7],[-61.2,12.0,8.0],[-65,12,8.0],[-68.5,12,8.0]].forEach(function(p){var h=p[1]-.55;bx(.25,h,.25,p[0],h/2,p[2]-.2,mSt,'Стойка опоры труб');bx(.9,.18,.9,p[0],.09,p[2]-.2,mCn,'Бетонная подушка');bx(1.5,.2,.25,p[0],p[1]-.5,p[2]-.2,mSt,'Траверса опоры труб');});
G.add(SG);})();
/* ===== МК и площадки обслуживания вокруг вертикального изгиба трубы «малый люк колонны 2 → люк колонны 1» (X −84, Z −6) ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='МК изгиба трубы колонна 2 → колонна 1';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mSt=M2(0xf2f4f5,.55,.35),mGr=M2(0x3a3c3f,.8,.2),mRl=M2(0xe8c21a,.5,.3),mFl=M2(0x4a6670,.6,.3),mGn=M2(0x1f8f3a,.5,.3),mCn=M2(0x7a7c7e,.9,.05),mLp=M2(0xf2e9a0,.4,.1);
function bx(w,hh,d,x,y,z,mat,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(x,y,z);m.userData.name=nm||'Металлоконструкция';SG.add(m);return m;}
function dg(x1,y1,z1,x2,y2,z2,t){var l=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1)+(z2-z1)*(z2-z1));var m=new THREE.Mesh(new THREE.BoxGeometry(t||.14,t||.14,l),mSt);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);m.userData.name='Раскос';SG.add(m);}
function rail(x0,x1,z0,z1,y){var dx=x1-x0,dz=z1-z0,l=Math.sqrt(dx*dx+dz*dz),cx=(x0+x1)/2,cz=(z0+z1)/2,a=Math.atan2(dx,dz);
 [1.05,.55].forEach(function(dy){var m=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,l),mRl);m.position.set(cx,y+dy,cz);m.rotation.y=a;m.userData.name='Поручень';SG.add(m);});
 var k=new THREE.Mesh(new THREE.BoxGeometry(.03,.15,l),mRl);k.position.set(cx,y+.12,cz);k.rotation.y=a;k.userData.name='Бортик';SG.add(k);
 var n=Math.max(1,Math.round(l/1.4));for(var i=0;i<=n;i++){bx(.05,1.05,.05,x0+dx*i/n,y+.52,z0+dz*i/n,mRl,'Стойка ограждения');}}
function ladder(x,z,y0,y1,fz){bx(.06,y1-y0,.06,x-.4,(y0+y1)/2,z,mSt,'Тетива лестницы');bx(.06,y1-y0,.06,x+.4,(y0+y1)/2,z,mSt,'Тетива лестницы');
 for(var y=y0+.4;y<y1;y+=.3){bx(.8,.04,.04,x,y,z,mSt,'Ступень лестницы');}
 for(var y=y0+2.4;y<y1+.9;y+=.9){var t=new THREE.Mesh(new THREE.TorusGeometry(.48,.02,6,20,Math.PI*1.5),mSt);t.rotation.x=Math.PI/2;t.rotation.z=fz>0?Math.PI*1.25:Math.PI*.25;t.position.set(x,y,z+(fz>0?-.1:.1));t.userData.name='Ограждение лестницы (дуга)';SG.add(t);}
 for(var y=y0+2;y<y1;y+=3){bx(.06,.06,.5,x-.4,y,z+(fz>0?-.25:.25),mSt,'Кронштейн лестницы');bx(.06,.06,.5,x+.4,y,z+(fz>0?-.25:.25),mSt,'Кронштейн лестницы');}}
var X0=-87.6,X1=-80.4,Z0=-9.6,Z1=-2.4,XM=-84,CZ=-6,HX0=-86.2,HX1=-81.8,HZ0=-8.2,HZ1=-3.8,LV=[7.5,12,16.5,23.5],HT=23.5;
/* колонны */
[[X0,Z0],[X1,Z0],[X0,Z1],[X1,Z1],[XM,Z0],[XM,Z1]].forEach(function(p){bx(.4,HT,.4,p[0],HT/2,p[1],mSt,'Колонна каркаса');bx(1.1,.2,1.1,p[0],.1,p[1],mCn,'Бетонная подушка');bx(.7,.06,.7,p[0],.23,p[1],mFl,'Опорная плита');});
LV.forEach(function(y){
 [Z0,Z1].forEach(function(z){bx(X1-X0,.28,.24,XM,y-.16,z,mSt,'Балка');});
 [X0,XM,X1].forEach(function(x){bx(.24,.28,Z1-Z0,x,y-.16,CZ,mSt,'Балка');});
 bx(X1-X0,.1,HZ0-Z0,XM,y,(Z0+HZ0)/2,mGr,'Площадка (настил)');bx(X1-X0,.1,Z1-HZ1,XM,y,(Z1+HZ1)/2,mGr,'Площадка (настил)');
 bx(HX0-X0,.1,HZ1-HZ0,(X0+HX0)/2,y,CZ,mGr,'Площадка (настил)');bx(X1-HX1,.1,HZ1-HZ0,(HX1+X1)/2,y,CZ,mGr,'Площадка (настил)');
 rail(X0,X1,Z0,Z0,y);rail(X0,X1,Z1,Z1,y);rail(X0,X0,Z0,Z1,y);rail(X1,X1,Z0,Z1,y);
 rail(HX0,HX1,HZ0,HZ0,y);rail(HX0,HX1,HZ1,HZ1,y);rail(HX0,HX0,HZ0,HZ1,y);rail(HX1,HX1,HZ0,HZ1,y);
 bx(HX1-HX0,.1,.1,XM,y-.05,HZ0,mSt,'Окантовка проёма');bx(HX1-HX0,.1,.1,XM,y-.05,HZ1,mSt,'Окантовка проёма');
});
/* раскосы: северная и южная грани по всем ярусам, торцевые — между трубами */
var LL=[0.2].concat(LV);
for(var j=0;j<LL.length-1;j++){var ya=LL[j]+(j?.1:0),yb=LV[j]-.2,f=(j%2==0);
 [Z0,Z1].forEach(function(z){dg(f?X0:XM,ya,z,f?XM:X0,yb,z);dg(f?XM:X1,yb,z,f?X1:XM,ya,z);});
 if(j>=1)dg(X1,ya,Z0,X1,yb,Z1);if(j>=1)dg(X1,ya,Z1,X1,yb,Z0);
 if(j<=2){dg(X0,ya,Z0,X0,yb,Z1);dg(X0,ya,Z1,X0,yb,Z0);}}
bx(X1-X0,.2,.2,XM,3.5,Z1,mSt,'Связь');bx(X1-X0,.2,.2,XM,3.5,Z0,mSt,'Связь');
/* лестницы */
ladder(-82,Z1+.45,0,LV[0],1);ladder(-86.2,Z0-.45,LV[0],LV[1],-1);ladder(-82,Z1+.45,LV[1],LV[2],1);ladder(-86.2,Z0-.45,LV[2],LV[3],-1);
/* опоры под нижним и верхним горизонтальными участками */
[-77.5].forEach(function(x){[-8.2,-3.8].forEach(function(z){bx(.35,2.2,.35,x,1.1,z,mSt,'Стойка опоры трубы');bx(.9,.2,.9,x,.1,z,mCn,'Бетонная подушка');});bx(.3,.35,5.2,x,2.25,CZ,mSt,'Траверса под трубу');bx(1.1,.12,.5,x,2.48,CZ,mFl,'Седло');});
[-89.4].forEach(function(x){[-8.4,-3.6].forEach(function(z){bx(.45,18.4,.45,x,9.2,z,mSt,'Колонна опоры трубы');bx(1.1,.2,1.1,x,.1,z,mCn,'Бетонная подушка');});bx(.4,.4,5.6,x,18.3,CZ,mSt,'Траверса под трубу');bx(1.4,.12,.6,x,18.55,CZ,mFl,'Седло');
 for(var y=0;y<17;y+=5.7){var ff=(Math.round(y/5.7)%2==0);dg(x,y+.2,ff?-8.4:-3.6,x,y+5.5,ff?-3.6:-8.4,.12);}});
/* лампа-стойка и шкаф */
bx(.12,2.6,.12,X0-.4,1.3,Z1+.8,mGn,'Стойка (зелёная)');bx(.5,.1,.3,X0-.15,2.6,Z1+.8,mGn,'Консоль фонаря');bx(.3,.18,.3,X0+.1,2.5,Z1+.8,mLp,'Светильник');
bx(1.4,1.8,.8,X1+1,.9,Z1+.4,mGn,'Шкаф (зелёный)');
G.add(SG);})();
/* ===== МК насосной (насосы 1 и 2, труба на запад → всас насоса 1): колонны, нижние площадки (7,5 м), верхняя палуба (15,5 м), лестничная башня, лестницы ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='МК насосов 1 и 2 (трубы всаса)';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mSt=M2(0xf2f4f5,.55,.35),mGr=M2(0x3a3c3f,.8,.2),mRl=M2(0xe8c21a,.5,.3),mFl=M2(0x4a6670,.6,.3),mGn=M2(0x1f8f3a,.5,.3),mCn=M2(0x7a7c7e,.9,.05),mLp=M2(0xf2e9a0,.4,.1),mRd=M2(0xc62828,.6,.2);
function bx(w,hh,d,x,y,z,mat,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(x,y,z);m.userData.name=nm||'Металлоконструкция';SG.add(m);return m;}
function dg(x1,y1,z1,x2,y2,z2,t){var l=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1)+(z2-z1)*(z2-z1));var m=new THREE.Mesh(new THREE.BoxGeometry(t||.14,t||.14,l),mSt);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);m.userData.name='Раскос';SG.add(m);}
function rail(x0,x1,z0,z1,y){var dx=x1-x0,dz=z1-z0,l=Math.sqrt(dx*dx+dz*dz),cx=(x0+x1)/2,cz=(z0+z1)/2,a=Math.atan2(dx,dz);
 [1.05,.55].forEach(function(dy){var m=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,l),mRl);m.position.set(cx,y+dy,cz);m.rotation.y=a;m.userData.name='Поручень';SG.add(m);});
 var k=new THREE.Mesh(new THREE.BoxGeometry(.03,.15,l),mRl);k.position.set(cx,y+.12,cz);k.rotation.y=a;k.userData.name='Бортик';SG.add(k);
 var n=Math.max(1,Math.round(l/1.5));for(var i=0;i<=n;i++){bx(.05,1.05,.05,x0+dx*i/n,y+.52,z0+dz*i/n,mRl,'Стойка ограждения');}}
function ladder(x,z,y0,y1,fz){bx(.06,y1-y0,.06,x-.4,(y0+y1)/2,z,mSt,'Тетива лестницы');bx(.06,y1-y0,.06,x+.4,(y0+y1)/2,z,mSt,'Тетива лестницы');
 for(var y=y0+.4;y<y1;y+=.3){bx(.8,.04,.04,x,y,z,mSt,'Ступень лестницы');}
 for(var y=y0+2.4;y<y1+.9;y+=.9){var t=new THREE.Mesh(new THREE.TorusGeometry(.48,.02,6,20,Math.PI*1.5),mSt);t.rotation.x=Math.PI/2;t.rotation.z=fz>0?Math.PI*1.25:Math.PI*.25;t.position.set(x,y,z+(fz>0?-.1:.1));t.userData.name='Ограждение лестницы (дуга)';SG.add(t);}
 for(var y=y0+2;y<y1;y+=3){bx(.06,.06,.5,x-.4,y,z+(fz>0?-.25:.25),mSt,'Кронштейн лестницы');bx(.06,.06,.5,x+.4,y,z+(fz>0?-.25:.25),mSt,'Кронштейн лестницы');}}
var XL=-103.5,XR=-78.5,ZN=-58.6,ZS=-36.2,ZM=-47.4,L1=7.5,L2=15.5;
var XC=[-103.5,-98,-93.9,-89,-84.1,-78.5],ZC=[ZN,ZM,ZS];
/* колонны (без колонны в трассе трубы 1: X −84,1 Z −47,4) */
XC.forEach(function(x){ZC.forEach(function(z){if(x==-84.1&&z==ZM)return;bx(.45,L2,.45,x,L2/2,z,mSt,'Колонна каркаса');bx(1.2,.2,1.2,x,.1,z,mCn,'Бетонная подушка');bx(.8,.06,.8,x,.23,z,mFl,'Опорная плита');});});
/* нижние площадки на 7,5 м: восточный блок и полосы по северу, югу и западу */
[L1,L2].forEach(function(y){
 [ZN,ZS].forEach(function(z){bx(XR-XL,.28,.24,(XL+XR)/2,y-.16,z,mSt,'Балка');});
 XC.forEach(function(x){bx(.24,.28,ZS-ZN,x,y-.16,(ZN+ZS)/2,mSt,'Балка');});
 if(y==L2){bx(XR-XL,.28,.24,(XL+XR)/2,y-.16,ZM,mSt,'Балка');}
});
bx(XR-(-88),.28,.24,(XR-88)/2,L1-.16,ZM,mSt,'Балка');
/* настилы */
bx(XR-(-88),.1,ZS-ZN,(XR-88)/2,L1,(ZN+ZS)/2,mGr,'Площадка 7,5 (восточный блок)');
bx(-88-XL,.1,1.6,(XL-88)/2,L1,ZN+.8,mGr,'Площадка 7,5 (северная полоса)');bx(-88-XL,.1,1.6,(XL-88)/2,L1,ZS-.8,mGr,'Площадка 7,5 (южная полоса)');
bx(1.5,.1,ZS-ZN-3.2,XL+.75,L1,(ZN+ZS)/2,mGr,'Площадка 7,5 (западная полоса)');
rail(XL,XR,ZN,ZN,L1);rail(XL,XR,ZS,ZS,L1);rail(XL,XL,ZN,ZS,L1);rail(XR,XR,ZN,ZS,L1);
rail(XL+1.5,-88,ZN+1.6,ZN+1.6,L1);rail(XL+1.5,-88,ZS-1.6,ZS-1.6,L1);rail(XL+1.5,XL+1.5,ZN+1.6,ZS-1.6,L1);rail(-88,-88,ZN+1.6,ZS-1.6,L1);
/* верхняя палуба на 15,5 м */
bx(XR-XL,.1,ZS-ZN,(XL+XR)/2,L2,(ZN+ZS)/2,mGr,'Верхняя палуба (15,5 м)');
rail(XL,XR,ZN,ZN,L2);rail(XL,XR,ZS,ZS,L2);rail(XL,XL,ZN,ZS,L2);rail(XR,XR,ZN,ZS,L2);
/* раскосы по северной, южной и западной граням; по восточной — только панель Z −58,6…−47,4 */
for(var j=0;j<2;j++){var ya=j?L1+.1:.3,yb=j?L2-.2:L1-.2;
 for(var i=0;i<XC.length-1;i++){var f=((i+j)%2==0);[ZN,ZS].forEach(function(z){dg(f?XC[i]:XC[i+1],ya,z,f?XC[i+1]:XC[i],yb,z);});}
 var g=(j%2==0);dg(XL,ya,g?ZN:ZM,XL,yb,g?ZM:ZN);dg(XL,ya,g?ZM:ZS,XL,yb,g?ZS:ZM);
 dg(XR,ya,ZN,XR,yb,ZM);
 if(j==0){dg(XR,ya,ZM,XR,yb,ZS);}
}
/* горизонтальные связи на 3,7 м по северной и южной граням */
[ZN,ZS].forEach(function(z){bx(XR-XL,.2,.2,(XL+XR)/2,3.7,z,mSt,'Связь');});bx(.2,.2,ZS-ZN,XL,3.7,(ZN+ZS)/2,mSt,'Связь');
/* подвесная монорельсовая балка для обслуживания насосов на 19 м */
[-98.5,-88.5].forEach(function(x){bx(.3,.3,ZS-ZN-2,x,19,(ZN+ZS)/2,mSt,'Монорельс');[ZN+1,ZS-1].forEach(function(z){bx(.3,3.5,.3,x,L2+1.75,z,mSt,'Стойка монорельса');});});
bx(10.6,.3,.3,-93.5,19,ZN+1,mSt,'Монорельс (поперёк)');bx(10.6,.3,.3,-93.5,19,ZS-1,mSt,'Монорельс (поперёк)');
/* лестничная башня на восточном торце (X −79…−69,5, Z −58,6…−55,6): 2 марша на 7,5 и 15,5 м */
var TX0=-79,TX1=-69.5,TZ0=ZN,TZ1=ZN+3;
[[TX0,TZ0],[TX1,TZ0],[TX0,TZ1],[TX1,TZ1],[-74.2,TZ1]].forEach(function(p){bx(.35,L2,.35,p[0],L2/2,p[1],mSt,'Колонна лестничной башни');bx(.9,.15,.9,p[0],.08,p[1],mGr,'Плита основания');});
[L1,L2].forEach(function(y,k){var y0=k?L1:0,ns=Math.round((y-y0)/.3),run=.25,dir=(k%2==0)?1:-1,sx=dir>0?TX0+1.4:TX1-1.4;
 [TZ0,TZ1].forEach(function(z){bx(TX1-TX0,.25,.2,(TX0+TX1)/2,y-.15,z,mSt,'Балка');});[TX0,-74.2,TX1].forEach(function(x){bx(.2,.25,TZ1-TZ0,x,y-.15,(TZ0+TZ1)/2,mSt,'Балка');});
 bx(TX1-TX0-.1,.1,1.5,(TX0+TX1)/2,y,TZ1-.75,mGr,'Площадка (настил)');bx(1.3,.1,1.4,TX0+.7,y,TZ0+.75,mGr,'Площадка (посадочная)');bx(1.3,.1,1.4,TX1-.7,y,TZ0+.75,mGr,'Площадка (посадочная)');
 rail(TX0,TX1,TZ1,TZ1,y);rail(TX1,TX1,TZ0,TZ1,y);if(k==1)rail(TX0,TX1,TZ0,TZ0,y);
 for(var i=0;i<ns;i++){bx(run+.02,.07,1.1,sx+dir*(i+.5)*run,y0+(i+1)*((y-y0)/ns),TZ0+.75,mGr,'Ступень');}
 bx(ns*run,.12,.1,sx+dir*ns*run/2,(y0+y)/2,TZ0+.15,mSt,'Косоур');bx(ns*run,.12,.1,sx+dir*ns*run/2,(y0+y)/2,TZ0+1.35,mSt,'Косоур');
 var f=(k%2==0);dg(f?TX0:-74.2,y0+.2,TZ1,f?-74.2:TX0,y-.15,TZ1);dg(f?-74.2:TX1,y0+.2,TZ1,f?TX1:-74.2,y-.15,TZ1);});
bx(1.2,.1,1.0,-78.8,L1,ZN+1.5,mGr,'Переход на площадку 7,5');bx(1.2,.1,1.0,-78.8,L2,ZN+1.5,mGr,'Переход на верхнюю палубу');
/* вертикальные лестницы с ограждением: с запада на 7,5 и 15,5 м, с юга на 15,5 */
ladder(-104.0,-52,0,L1,1);ladder(-104.0,-42,L1,L2,1);ladder(-91,ZS+.5,L1,L2,1);ladder(-100,ZS+.5,0,L1,1);
/* лампы-стойки, шкафы, огнетушители у основания */
[[-103.9,-56.6],[-103.9,-38.2],[-78,-37]].forEach(function(p){bx(.12,3,.12,p[0],1.5,p[1],mGn,'Стойка (зелёная)');bx(.6,.1,.3,p[0]+.25,3,p[1],mGn,'Консоль фонаря');bx(.3,.18,.3,p[0]+.5,2.9,p[1],mLp,'Светильник');});
bx(1.6,2,.9,-77.2,1,-40.5,mGn,'Шкаф (зелёный)');bx(1.6,2,.9,-77.2,1,-39.4,mGn,'Шкаф (зелёный)');
[[-102.8,-56.2],[-79.2,-40.2],[-102.8,-38.2]].forEach(function(p){var c=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.7,10),mRd);c.position.set(p[0],.75,p[1]);c.userData.name='Огнетушитель';SG.add(c);});
G.add(SG);})();
/* ===== Эстакада по краю площадки цеха: южная ветка (вдоль Z −3,8 с запада на восток) → восточная магистраль (X −2,5, с севера на юг) + ответвление к зданию ===== */
(function(){
var SG=new THREE.Group();SG.userData.name='Эстакада цеха (по краю площадки): МК, трубы, кабельные лотки';
function M2(c,r,m){return new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});}
var mSt=M2(0xf2f4f5,.6,.15),mGr=M2(0x3a3c3f,.8,.2),mRl=M2(0xe8c21a,.5,.2),mFl=M2(0x4a6670,.6,.3),mCn=M2(0x7a7c7e,.9,.05),mTr=M2(0xf2f4f5,.6,.15),mCb=M2(0xf2f4f5,.7,.05),mGl=M2(0x4d4f52,.8,.15);
var mCr=M2(0xe6eaed,.14,.45),mYl=mCr,mWh=mCr,mBu=mCr,mGn2=M2(0x1f8f3a,.45,.3),mGn=mGn2;
function V(x,y,z){return new THREE.Vector3(x,y,z);}
var TARGET=SG;
function bx(w,hh,d,x,y,z,mat,nm){var m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),mat||mSt);m.position.set(x,y,z);m.userData.name=nm||'Металлоконструкция';TARGET.add(m);return m;}
function dg(x1,y1,z1,x2,y2,z2,t){var l=Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1)+(z2-z1)*(z2-z1));var m=new THREE.Mesh(new THREE.BoxGeometry(t||.13,t||.13,l),mSt);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);m.lookAt(x2,y2,z2);m.userData.name='Раскос';TARGET.add(m);}
function rail(x0,x1,z0,z1,y){var dx=x1-x0,dz=z1-z0,l=Math.sqrt(dx*dx+dz*dz),cx=(x0+x1)/2,cz=(z0+z1)/2,a=Math.atan2(dx,dz);
 [1.05,.55].forEach(function(dy){var m=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,l),mRl);m.position.set(cx,y+dy,cz);m.rotation.y=a;m.userData.name='Поручень';TARGET.add(m);});
 var n=Math.max(1,Math.round(l/1.5));for(var i=0;i<=n;i++){bx(.05,1.05,.05,x0+dx*i/n,y+.52,z0+dz*i/n,mRl,'Стойка ограждения');}}
function rounded(pts,rad){var cp=new THREE.CurvePath();var cur=pts[0].clone();for(var i=1;i<pts.length-1;i++){var A=pts[i-1],P=pts[i],B=pts[i+1];var d1=P.clone().sub(A).normalize(),d2=B.clone().sub(P).normalize();var p1=P.clone().addScaledVector(d1,-rad),p2=P.clone().addScaledVector(d2,rad);cp.add(new THREE.LineCurve3(cur,p1));cp.add(new THREE.QuadraticBezierCurve3(p1,P,p2));cur=p2;}cp.add(new THREE.LineCurve3(cur,pts[pts.length-1]));return cp;}
var W=1.6,Y1=8.0,Y2=10.5,Y3=12.5,XR=-3.5,ZR=-4.8;
/* модуль эстакады в локальных координатах: ось вдоль +x от a до b, ширина по z ±W; bents — массив позиций порталов */
function module(a,b,bents,opt){opt=opt||{};
 bents.forEach(function(x){[-W,W].forEach(function(z){bx(.4,Y3,.4,x,Y3/2,z,mSt,'Колонна эстакады');bx(1.1,.2,1.1,x,.1,z,mCn,'Бетонная подушка');bx(.7,.06,.7,x,.23,z,mFl,'Опорная плита');});
  [Y1-.4,Y2-.4,Y3-.25].forEach(function(y){bx(.25,.3,2*W+.8,x,y,0,mSt,'Ригель');});
  dg(x,.3,-W,x,Y1-.4,0,.13);dg(x,.3,W,x,Y1-.4,0,.13);dg(x,Y1-.4,-W,x,Y2-.4,W,.12);dg(x,Y1-.4,W,x,Y2-.4,-W,.12);dg(x,Y2-.4,-W,x,Y3-.25,0,.12);dg(x,Y2-.4,W,x,Y3-.25,0,.12);});
 var L=b-a,cx=(a+b)/2;
 [-W,W].forEach(function(z){(opt.noLow?[Y1-.4,Y2-.4,Y3-.25]:[4.0,Y1-.4,Y2-.4,Y3-.25]).forEach(function(y){bx(L,.28,.22,cx,y,z,mSt,'Балка продольная');});});
 [-W+.9,0,W-.9].forEach(function(z){bx(L,.22,.2,cx,Y1-.4,z,mSt,'Балка под трубы');});
 for(var i=0;i<bents.length-1;i++){var f=(i%2==0),x0=bents[i],x1=bents[i+1];[-W,W].forEach(function(z){if(opt.gap!==i)dg(f?x0:x1,.3,z,f?x1:x0,Y1-.4,z);dg(f?x1:x0,Y1-.4,z,f?x0:x1,Y2-.4,z);dg(f?x0:x1,Y2-.4,z,f?x1:x0,Y3-.25,z);});
  dg(x0,Y2-.3,-W,x1,Y2-.3,W,.1);dg(x0,Y2-.3,W,x1,Y2-.3,-W,.1);}
 /* кабельные лотки на Y2: три нитки */
 [-1.1,0,1.1].forEach(function(z){bx(L,.22,.05,cx,Y2,z-.3,mTr,'Лоток (борт)');bx(L,.22,.05,cx,Y2,z+.3,mTr,'Лоток (борт)');bx(L,.04,.6,cx,Y2-.1,z,mTr,'Лоток (дно)');bx(L,.12,.4,cx,Y2+.02,z,mCb,'Кабели');bx(L,.05,.45,cx,Y2+.1,z,mCb,'Кабели');
  for(var x=a+.75;x<b;x+=1.5){bx(.05,.06,.66,x,Y2+.14,z,mTr,'Поперечина лотка');}});
 /* верхняя палуба обслуживания с ограждением */
 bx(L,.1,2*W-.6,cx,Y3,0,mGr,'Палуба обслуживания эстакады');rail(a,b,-W+.3,-W+.3,Y3);rail(a,b,W-.3,W-.3,Y3);
 /* хомуты на опорах трубного уровня и лампы */
 bents.forEach(function(x,i){if(i%3==1){bx(.12,3,.12,x,Y3+1.5,W-.3,mGn,'Стойка фонаря');bx(.5,.1,.3,x,Y3+3,W-.4,mGn,'Фонарь');}});}
/* ---------- южная ветка: X −39 … −4,1 вдоль Z −3,8 ---------- */
var B=new THREE.Group();B.position.set(0,0,ZR);SG.add(B);TARGET=B;
var bB=[-31.5,-26.5,-21.5,-16.5,-11.5,-6.5];
module(-32.5,-5.1,bB);
/* ---------- восточная магистраль: Z −60 … +14 вдоль X −2,5 (локальный +x = на север) ---------- */
var A=new THREE.Group();A.position.set(XR,0,0);A.rotation.y=Math.PI/2;SG.add(A);TARGET=A;
var bA=[];for(var k=-3;k<=11;k++){bA.push(-ZR+5*k);}   /* x_лок = −z_мир: z=3,8…−58,8 (+ юг) */
bA=bA.map(function(x){return x;});
(function(){var arr=[];arr.push(-7.2);for(var k=0;k<=11;k++){arr.push(4.8+5*k);}bA=arr;})();
module(-7.8,60,bA,{noLow:true,gap:0});
[-W,W].forEach(function(z){bx(60-bA[1],.28,.22,(60+bA[1])/2,4.0,z,mSt,'Балка продольная');});
/* ---------- трубы южной ветки поворачивают на север по магистрали (6 штук, поворот вложенный) ---------- */
TARGET=SG;
var PP=[[-1.2,.45,mYl,'Жёлтая труба'],[-.7,.3,mWh,'Белая труба'],[-.2,.25,mBu,'Синяя труба 1'],[.3,.2,mBu,'Синяя труба 2'],[.8,.2,mCr,'Труба (хром)'],[1.3,.3,mBu,'Синяя труба 3']];
PP.forEach(function(p,k){var zb=ZR+p[0],xt=XR-1.0+.4*k;
 var tb=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(-32.5,.2,zb),V(-32.5,Y1,zb),V(xt,Y1,zb),V(xt,Y1,-59)],.95),160,p[1],14,false),p[2]);tb.userData.name=p[3];SG.add(tb);
 [-31.5,-26.5,-21.5,-16.5,-11.5,-6.5].forEach(function(x){if(x<xt-1){var c=new THREE.Mesh(new THREE.TorusGeometry(p[1]+.04,.04,6,14),mFl);c.rotation.y=Math.PI/2;c.position.set(x,Y1,zb);c.userData.name='Хомут';SG.add(c);}});
 for(var z=-55;z<-6;z+=5){if(Math.abs(z-ZR)>2.4){var c2=new THREE.Mesh(new THREE.TorusGeometry(p[1]+.04,.04,6,14),mFl);c2.position.set(xt,Y1,z);c2.userData.name='Хомут';SG.add(c2);}}});
/* ---------- ответвление к зданию вдоль Z −33: X −0,9 … 14 ---------- */
var ZC=-33,BR=new THREE.Group();BR.position.set(0,0,ZC);SG.add(BR);TARGET=BR;
var bR=[9.4,12.6];
module(-.9,14,bR,{noLow:true});
TARGET=SG;
/* три трубы ответвления (из магистрали) идут в здание */
[[-.6,.3,mYl,'Жёлтая труба (ответвление)'],[0,.25,mWh,'Белая труба (ответвление)'],[.6,.22,mBu,'Синяя труба (ответвление)']].forEach(function(p){var zb=ZC+p[0];
 var tb=new THREE.Mesh(new THREE.TubeGeometry(rounded([V(XR+.6,Y1,zb),V(XR+.6,Y1,zb),V(14,Y1,zb)].slice(1),.5),40,p[1],12,false),p[2]);tb.userData.name=p[3];SG.add(tb);});
/* галерея ввода в здание (X 13…14,3) */
bx(1.6,6.4,6.2,13.3,9.6,ZC,mGl,'Галерея ввода в здание');bx(.1,2.6,1.6,14.05,9.9,ZC,mFl,'Дверь на эстакаду');
/* лестничная башня на западной стороне магистрали (X −8,4…−4,4, Z −54…−51): три марша до 12 м, мостик на палубу */
var TX0=-9.4,TX1=-5.4,TZ0=-54,TZ1=-51,LVT=[4,8,12];
[[TX0,TZ0],[TX1,TZ0],[TX0,TZ1],[TX1,TZ1]].forEach(function(p){bx(.35,12,.35,p[0],6,p[1],mSt,'Колонна лестничной башни');bx(.9,.15,.9,p[0],.08,p[1],mGr,'Плита основания');});
LVT.forEach(function(y,k){var y0=k?LVT[k-1]:0,ns=Math.round((y-y0)/.3),run=(TX1-TX0-1.6)/ns*1.0,dir=(k%2==0)?1:-1,sx=dir>0?TX0+.8:TX1-.8;
 [TZ0,TZ1].forEach(function(z){bx(TX1-TX0,.25,.2,(TX0+TX1)/2,y-.15,z,mSt,'Балка');});[TX0,TX1].forEach(function(x){bx(.2,.25,TZ1-TZ0,x,y-.15,(TZ0+TZ1)/2,mSt,'Балка');});
 bx(TX1-TX0-.1,.1,1.0,(TX0+TX1)/2,y,TZ1-.6,mGr,'Площадка (настил)');bx(1.0,.1,1.0,TX0+.55,y,TZ0+.6,mGr,'Площадка (посадочная)');bx(1.0,.1,1.0,TX1-.55,y,TZ0+.6,mGr,'Площадка (посадочная)');
 rail(TX0,TX1,TZ1,TZ1,y);rail(TX0,TX0,TZ0,TZ1,y);rail(TX1,TX1,TZ0,TZ1,y);if(k==2)rail(TX0,TX1,TZ0,TZ0,y);
 for(var i=0;i<ns;i++){bx(run+.02,.07,.9,sx+dir*(i+.5)*run,y0+(i+1)*((y-y0)/ns),TZ0+.55,mGr,'Ступень');}
 bx(ns*run,.12,.1,sx+dir*ns*run/2,(y0+y)/2,TZ0+.12,mSt,'Косоур');bx(ns*run,.12,.1,sx+dir*ns*run/2,(y0+y)/2,TZ0+.98,mSt,'Косоур');});
bx(.6,.1,1.2,-5.2,Y3,-52.5,mGr,'Мостик башня → палуба эстакады');
/* шкаф и лампа на южном конце магистрали */
bx(.12,3,.12,-6.6,1.5,8.6,mGn,'Стойка (зелёная)');bx(1.8,1.9,.9,-7.8,.95,8.6,mGn,'Шкаф (зелёный)');
G.add(SG);})();
/* ===== все зелёные материалы цеха → серые (тот же тон светлоты) ===== */
(function(){var seen=[],hsl={};G.traverse(function(o){if(!o.isMesh||!o.material)return;(Array.isArray(o.material)?o.material:[o.material]).forEach(function(mt){if(!mt.color||seen.indexOf(mt)>=0)return;seen.push(mt);mt.color.getHSL(hsl);if(hsl.h>=.2&&hsl.h<=.45&&hsl.s>.2){mt.color.setHSL(0,0,Math.min(.72,Math.max(.4,hsl.l)));}});});})();
/* ===== КОНЕЦ ДЕТАЛЕЙ ===== */

return S;};})();
