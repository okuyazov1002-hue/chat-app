/* UPMO — анимированный фон «песчаная волна» (WebGL, запасной вариант на 2D canvas).
   Подключение: <script src="/bg-waves.js" defer></script> перед </body>.
   Фон страницы (body) должен быть прозрачным. */
(function(){
  if(window.__upmoBg)return;window.__upmoBg=true;
  function boot(){
    var c=document.createElement('canvas');
    c.id='upmo-bg';
    c.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none;display:block';
    document.documentElement.style.background='#fff';
    document.body.insertBefore(c,document.body.firstChild);
  var VS=[
  'precision highp float;',
  'attribute vec3 a1;attribute vec3 a2;',
  'uniform float uT,uW,uH,uD,uGs;',
  'varying vec4 vC;',
  'float H(float x,float z,float t){return sin(1.9*x+.5*t+1.6*sin(.9*z-.3*t))+.7*sin(2.4*z-.6*t+x)+.5*sin(3.6*x+.9*t+1.1*z)+.3*sin(5.2*x-.7*t+2.6*z);}',
  'void main(){',
  ' float u=a1.x;float z=a1.y;float x=u*5.0;',
  ' float h=H(x,z,uT);',
  ' float sl=(H(x+.05,z,uT)-h)/.05;',
  ' float b=clamp(.45+sl*.18+(h+1.5)*.1,0.0,1.0);',
  ' float py=uH*.30+(2.5-h)*(uH*.52)/z+a2.y*1.4;',
  ' float px=uW*.5+u*uW*.68+a2.x*uGs*.9;',
  ' gl_Position=vec4(px/uW*2.0-1.0,1.0-py/uH*2.0,0.0,1.0);',
  ' float fade=pow(max(.18,1.0-(z-.75)/9.4),1.1);',
  ' float a=min(1.0,fade*(.45+.55*b)*(.7+.3*a1.z)*2.2);',
  ' if(a2.z<.12)a*=.35;',
  ' vec3 c0=vec3(90.0,70.0,45.0)/255.0;vec3 c1=vec3(123.0,93.0,56.0)/255.0;vec3 c2=vec3(184.0,151.0,95.0)/255.0;vec3 c3=vec3(217.0,164.0,65.0)/255.0;',
  ' float s=b*3.0;',
  ' vec3 col=(s<1.0)?mix(c0,c1,s):((s<2.0)?mix(c1,c2,s-1.0):mix(c2,c3,s-2.0));',
  ' vC=vec4(col,a);',
  ' float dia=clamp(.75/pow(z,.6),.45,.85);',
  ' gl_PointSize=max(1.0,dia*uD);',
  '}'].join('\n');
  var FS=[
  'precision mediump float;',
  'varying vec4 vC;',
  'void main(){float d=length(gl_PointCoord-vec2(.5));float m=smoothstep(.5,.25,d);gl_FragColor=vec4(vC.rgb,vC.a*m);}'
  ].join('\n');
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  function gl(){
    var cv=document.getElementById('upmo-bg');
    var g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
    if(!g)return false;
    function sh(type,src){var s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);return g.getShaderParameter(s,g.COMPILE_STATUS)?s:null}
    var vs=sh(g.VERTEX_SHADER,VS),fs=sh(g.FRAGMENT_SHADER,FS);
    if(!vs||!fs)return false;
    var p=g.createProgram();g.attachShader(p,vs);g.attachShader(p,fs);g.linkProgram(p);
    if(!g.getProgramParameter(p,g.LINK_STATUS))return false;
    g.useProgram(p);
    var l1=g.getAttribLocation(p,'a1'),l2=g.getAttribLocation(p,'a2');
    var uT=g.getUniformLocation(p,'uT'),uW=g.getUniformLocation(p,'uW'),uH=g.getUniformLocation(p,'uH'),uD=g.getUniformLocation(p,'uD'),uGs=g.getUniformLocation(p,'uGs');
    var bf=g.createBuffer(),N=0,W=0,Hh=0,D=1,gs=1;
    g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.clearColor(1,1,1,1);
    function fit(){
      D=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;Hh=cv.clientHeight;
      cv.width=Math.floor(W*D);cv.height=Math.floor(Hh*D);g.viewport(0,0,cv.width,cv.height);
      var cols=Math.min(Math.round(W/1.0),1700),rows=200,zs=.042;N=cols*rows;gs=W*.68*2/(cols-1);
      var data=new Float32Array(N*6),i=0,s=12345;
      function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
      for(var r=rows-1;r>=0;r--){var z=.75+r*zs;
        for(var c=0;c<cols;c++){data[i++]=c/(cols-1)*2-1;data[i++]=z;data[i++]=rnd();data[i++]=rnd()-.5;data[i++]=rnd()-.5;data[i++]=rnd()}}
      g.bindBuffer(g.ARRAY_BUFFER,bf);g.bufferData(g.ARRAY_BUFFER,data,g.STATIC_DRAW);
      g.enableVertexAttribArray(l1);g.vertexAttribPointer(l1,3,g.FLOAT,false,24,0);
      g.enableVertexAttribArray(l2);g.vertexAttribPointer(l2,3,g.FLOAT,false,24,12);
    }
    fit();window.addEventListener('resize',function(){fit();if(still)frame(0)});
    var t0=performance.now();
    function frame(t){
      g.clear(g.COLOR_BUFFER_BIT);
      g.uniform1f(uT,t);g.uniform1f(uW,W);g.uniform1f(uH,Hh);g.uniform1f(uD,D);g.uniform1f(uGs,gs);
      g.drawArrays(g.POINTS,0,N);
    }
    function loop(now){frame((now-t0)/1000*.7);requestAnimationFrame(loop)}
    if(still)frame(0);else requestAnimationFrame(loop);
    return true;
  }
  function cpu(){
  var cv=document.getElementById('upmo-bg'),ctx=cv.getContext('2d');
  var img,buf,cols,rows,jx,jy,jr,jb,hg,D=1,W=0,Hh=0,st=1,avg=16,bad=0;
  function fit(){
    D=Math.min(window.devicePixelRatio||1,1.5);W=cv.clientWidth;Hh=cv.clientHeight;
    cv.width=Math.floor(W*D);cv.height=Math.floor(Hh*D);
    img=ctx.createImageData(cv.width,cv.height);buf=new Uint32Array(img.data.buffer);
    cols=Math.round(W/1.6);rows=180;var N=cols*rows;
    jx=new Float32Array(N);jy=new Float32Array(N);jr=new Float32Array(N);jb=new Float32Array(N);hg=new Float32Array(N);
    var s=12345;function rnd(){s=(s*1664525+1013904223)>>>0;return s/4294967296}
    for(var i=0;i<N;i++){jx[i]=rnd()-.5;jy[i]=rnd()-.5;jr[i]=rnd();jb[i]=rnd()}
  }
  fit();window.addEventListener('resize',fit);
  var C=[[90,70,45],[123,93,56],[184,151,95],[217,164,65]];
  var LUT=[];for(var q=0;q<256;q++){var b=q/255,sc=b*3,i=Math.min(2,Math.floor(sc)),f=sc-i,A=C[i],B=C[i+1];LUT.push([A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f])}
  function H(x,z,t){return 1.0*Math.sin(1.9*x+.5*t+1.6*Math.sin(.9*z-.3*t))+.7*Math.sin(2.4*z-.6*t+1.0*x)+.5*Math.sin(3.6*x+.9*t+1.1*z)+.3*Math.sin(5.2*x-.7*t+2.6*z)}
  function put(X,Y,s,pix,cw,ch){
    for(var dy=0;dy<s;dy++){var yy=Y+dy;if(yy<0||yy>=ch)continue;
      for(var dx=0;dx<s;dx++){if(s>=3&&(dx==0||dx==s-1)&&(dy==0||dy==s-1))continue;var xx=X+dx;if(xx<0||xx>=cw)continue;buf[yy*cw+xx]=pix}}
  }
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var t0=performance.now(),last=0;
  function draw(now){
    if(!still&&now-last<33){requestAnimationFrame(draw);return}
    last=now;var ts=performance.now(),t=still?0:(now-t0)/1000*.7,cw=cv.width,ch=cv.height;
    buf.fill(0xFFFFFFFF);
    var hz=Hh*.30,F=Hh*.52,gs=W*.68*2/(cols-1),zs=.0437;
    /* высоты считаем на сетке вдвое реже и достраиваем */
    for(var r=0;r<rows;r+=2){
      var z=.75+r*zs,o=r*cols;
      for(var c=0;c<cols;c+=2)hg[o+c]=H((c/(cols-1)*2-1)*5,z,t);
      for(c=1;c<cols;c+=2)hg[o+c]=c+1<cols?(hg[o+c-1]+hg[o+c+1])*.5:hg[o+c-1];
    }
    for(r=1;r<rows;r+=2){
      var o1=(r-1)*cols,o2=r*cols,o3=(r+1)*cols;
      for(c=0;c<cols;c++)hg[o2+c]=r+1<rows?(hg[o1+c]+hg[o3+c])*.5:hg[o1+c];
    }
    var xs=10/(cols-1);
    for(r=rows-1;r>=0;r-=st){
      var z=.75+r*zs,fade=Math.pow(Math.max(.1,1-(z-.75)/9.4),1.25),F2=F/z;
      var rad=Math.min(.7,Math.max(.3,.9/Math.pow(z,.6))),s=Math.max(1,Math.round(rad*D*1.6))+(st>1?1:0);
      for(c=0;c<cols;c+=st){
        var k=r*cols+c,u=c/(cols-1)*2-1,h=hg[k],sl=c?(h-hg[k-1])/xs:0;
        var b=.45+sl*.18+(h+1.5)*.1;b=b<0?0:b>1?1:b;
        var y=hz+(2.5-h)*F2+jy[k]*1.4,px=W/2+u*W*.68+jx[k]*gs*.9;
        if(y<-3||y>Hh+3)continue;
        var a=fade*(.3+.7*b)*(.65+.35*jr[k])*1.15;if(a>1)a=1;if(jb[k]<.12)a*=.35;
        var L=LUT[(b*255)|0],R=(255+(L[0]-255)*a)|0,G=(255+(L[1]-255)*a)|0,B2=(255+(L[2]-255)*a)|0;
        put((px*D)|0,(y*D)|0,s,0xFF000000|(B2<<16)|(G<<8)|R,cw,ch);
        if(st==1){var a2=a*.8;put(((px+(jr[k]-.5)*gs*1.6)*D)|0,((y+(jb[k]-.5)*2.4)*D)|0,s,0xFF000000|(((255+(L[2]-255)*a2)|0)<<16)|(((255+(L[1]-255)*a2)|0)<<8)|((255+(L[0]-255)*a2)|0),cw,ch)}
      }
    }
    ctx.putImageData(img,0,0);
    avg=avg*.9+(performance.now()-ts)*.1;
    if(avg>24&&st<3){bad++;if(bad>8){st++;bad=0;avg=14}}else bad=0;
    if(!still)requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  }
  if(!gl()){var o=document.getElementById('upmo-bg'),n=o.cloneNode(false);o.parentNode.replaceChild(n,o);cpu();}

  }
  if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot);
})();
