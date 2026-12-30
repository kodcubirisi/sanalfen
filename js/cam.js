/* Ortak 3B yapı taşları: malzemeler, cam kaplar, sıvılar, alev, duman, etiketler. 1 birim = 10 cm. */
(()=>{
const T=THREE, V=(x,y,z)=>new T.Vector3(x,y,z);
L.V=V;
const onb={};
L.mat=(renk,ek={})=>{ const k=renk+JSON.stringify(ek); return onb[k]||(onb[k]=new T.MeshStandardMaterial({color:renk,roughness:.65,envMapIntensity:ek.metalness?1:.4,...ek})); };
L.camMat=(renk=0xd6eef7,op=.13,kenar=.72)=>{
 const k='c'+renk+op+kenar; if(onb[k]) return onb[k];
 const m=new T.MeshStandardMaterial({color:renk,transparent:true,opacity:op,roughness:.06,metalness:0,envMapIntensity:1.5,side:T.DoubleSide,depthWrite:false});
 m.onBeforeCompile=s=>{ s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',
  'float fr=pow(1.-abs(dot(normalize(vViewPosition),normalize(normal))),2.4); diffuseColor.a=mix(diffuseColor.a,'+kenar.toFixed(2)+',fr);\n#include <opaque_fragment>'); };
 m.customProgramCacheKey=()=>k; return onb[k]=m; };
L.siviMat=(renk,op=.8)=>{ const k='s'+renk+op; return onb[k]||(onb[k]=new T.MeshStandardMaterial({color:renk,transparent:op<1,opacity:op,roughness:.15,envMapIntensity:.7,side:T.DoubleSide,depthWrite:op>=.6})); };
const M=L.M=(geo,mat,x=0,y=0,z=0,g)=>{ const m=new T.Mesh(geo,mat); m.position.set(x,y,z); m.castShadow=!mat.transparent; m.receiveShadow=true; if(g) g.add(m); return m; };
L.kutu=(a,b,c,mat,x,y,z,g)=>M(new T.BoxGeometry(a,b,c),mat,x,y,z,g);
L.sil=(r1,r2,h,mat,x,y,z,g,n=28)=>M(new T.CylinderGeometry(r1,r2,h,n),mat,x,y,z,g);
L.kure=(r,mat,x,y,z,g)=>M(new T.SphereGeometry(r,24,18),mat,x,y,z,g);
L.tor=(r,k,mat,x,y,z,g)=>{ const m=M(new T.TorusGeometry(r,k,10,40),mat,x,y,z,g); m.rotation.x=Math.PI/2; return m; };
L.kapsul=(r,h,mat,x,y,z,g)=>M(new T.CapsuleGeometry(r,h,6,16),mat,x,y,z,g);
L.boru=(noktalar,r,mat,g,n=60)=>{ const e=new T.CatmullRomCurve3(noktalar.map(p=>V(...p))); const m=M(new T.TubeGeometry(e,n,r,12),mat,0,0,0,g); m.egri=e; return m; };
L.lat=(p,mat,g,n=44)=>M(new T.LatheGeometry(p.map(q=>new T.Vector2(Math.max(0,q[0]),q[1])),n),mat,0,0,0,g);
L.G=(g,x=0,y=0,z=0)=>{ const k=new T.Group(); k.position.set(x,y,z); if(g) g.add(k); return k; };

/* Yazı etiketi */
L.yazi=(metin,{boy=.5,renk='#10242c',zemin='#ffffff',kalin=700}={})=>{
 const c=document.createElement('canvas'), x=c.getContext('2d'); const f=`${kalin} 44px Lexend, sans-serif`; x.font=f;
 const w=Math.ceil(x.measureText(metin).width)+44; c.width=w; c.height=76; x.font=f;
 if(zemin){ x.fillStyle=zemin; x.beginPath(); x.roundRect?x.roundRect(2,2,w-4,72,24):x.rect(2,2,w-4,72); x.fill(); }
 x.fillStyle=renk; x.textBaseline='middle'; x.textAlign='center'; x.fillText(metin,w/2,40);
 const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace;
 const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false})); s.scale.set(boy*w/76,boy,1); s.renderOrder=20; return s; };
L.etiketDoku=(metin,zemin='#fff',renk='#12303a')=>{ const c=document.createElement('canvas'); c.width=256;c.height=128; const x=c.getContext('2d'); x.fillStyle=zemin; x.fillRect(0,0,256,128); x.strokeStyle=renk; x.lineWidth=6; x.strokeRect(6,6,244,116); x.fillStyle=renk; x.textAlign='center'; x.textBaseline='middle'; let b=52; do{ x.font=`700 ${b}px Lexend, sans-serif`; b-=3; }while(x.measureText(metin).width>215&&b>16); x.fillText(metin,128,66); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; return t; };

/* Döner profil kap. prof: [[y,yarıçap],...] */
const ara=(p,y)=>{ if(y<=p[0][0]) return p[0][1]; for(let i=1;i<p.length;i++) if(y<=p[i][0]){ const a=p[i-1],b=p[i],t=(y-a[0])/((b[0]-a[0])||1); return a[1]+(b[1]-a[1])*t; } return p[p.length-1][1]; };
L.Kap=class{
 constructor(prof,{mat=L.camMat(),kalin=.05,dudak=.035,acikDip=false,cizgi=null,taban=.05}={}){
  this.g=new T.Group(); this.g.kap=this; this.prof=prof; this.H=prof[prof.length-1][0]; this.kalin=kalin; this.taban=taban; this.katlar=[];
  const p=acikDip?[]:[[0,prof[0][0]]]; prof.forEach(q=>p.push([q[1],q[0]]));
  this.cam=L.lat(p,mat,this.g); this.cam.renderOrder=6; this.cam.castShadow=true;
  if(dudak){ this.dudak=L.tor(this.r(this.H),dudak,L.camMat(0xe8f7fc,.45,.95),0,this.H,0,this.g); this.dudak.renderOrder=7; }
  if(!acikDip){ const t=L.tor(Math.max(.05,this.r(prof[0][0])-.04),dudak||.03,L.camMat(0xe8f7fc,.35,.9),0,prof[0][0]+.03,0,this.g); t.renderOrder=5; this.dip=t; }
  if(cizgi) this.cizgiler(cizgi);
  this.s=L.G(this.g);
 }
 r(y){ return ara(this.prof,y); }
 cizgiler({a=.4,b=this.H*.8,n=8,renk=0xffffff,yay=.7}){ // hacim çizgileri
  const g=this.ciz=L.G(this.g), m=new T.LineBasicMaterial({color:renk,transparent:true,opacity:.95});
  for(let i=0;i<=n;i++){ const y=a+(b-a)*i/n, R=this.r(y)+.012, u=yay*(i%2?.45:.8), pts=[]; for(let k=0;k<=8;k++){ const t=Math.PI/2-.25+u*k/8; pts.push(V(Math.cos(t)*R,y,Math.sin(t)*R)); } const l=new T.Line(new T.BufferGeometry().setFromPoints(pts),m); l.renderOrder=8; g.add(l); } }
 /* kat: [{h,renk,op}] alttan üste */
 doldur(katlar){ this.katlar=katlar; const g=this.s; while(g.children.length){ const c=g.children.pop(); c.geometry.dispose(); c.parent=null; }
  let y=this.prof[0][0]+this.taban;
  for(const k of katlar){ if(k.h<=.004) continue; const y1=Math.min(this.H-.03,y+k.h), n=Math.max(2,Math.ceil((y1-y)/.12)), p=[[0,y]];
   for(let i=0;i<=n;i++){ const q=y+(y1-y)*i/n; p.push([Math.max(.01,this.r(q)-this.kalin),q]); } p.push([0,y1]);
   const m=L.lat(p,L.siviMat(k.renk,k.op??.8),g,32); m.renderOrder=2; m.castShadow=false; 
   const ust=M(new T.CircleGeometry(Math.max(.01,this.r(y1)-this.kalin-.005),32),L.siviMat(new T.Color(k.renk).lerp(new T.Color(0xffffff),.28).getHex(),Math.min(1,(k.op??.8)+.1)),0,y1+.004,0,g); ust.rotation.x=-Math.PI/2; ust.renderOrder=3; ust.castShadow=false; y=y1; }
  this.ust=y; }
 sivi(h,renk,op){ this.renk=renk; this.h=h; this.doldur([{h,renk,op}]); }
};
const kureProf=(R,cy,a,b,n)=>{ const p=[]; for(let i=0;i<=n;i++){ const y=a+(b-a)*i/n; p.push([y,Math.sqrt(Math.max(0,R*R-(y-cy)*(y-cy)))]); } return p; };
const yum=(p)=>p;
L.kaplar={
 beher:(s=1,o={})=>new L.Kap([[0,1.02*s],[.05*s,1.12*s],[.14*s,1.16*s],[2.6*s,1.16*s],[2.72*s,1.2*s],[2.8*s,1.27*s]],{cizgi:{a:.5*s,b:2.1*s,n:7},...o}),
 erlen:(s=1,o={})=>{ const p=[[0,1.15*s],[.06*s,1.27*s],[.2*s,1.32*s]]; for(let i=1;i<=8;i++){ const t=i/8; p.push([(.2+1.85*t)*s,(1.32-.92*(t<.9?t*1.02:.93+.07*t))*s]); } p.push([2.3*s,.39*s],[2.9*s,.39*s],[3*s,.46*s]); return new L.Kap(p,{cizgi:{a:.4*s,b:1.4*s,n:5},...o}); },
 joje:(s=1,o={})=>{ const p=kureProf(1.1*s,1.02*s,.02*s,2.02*s,18).map(q=>[q[0],Math.max(q[1],.36*s)]); p.push([2.2*s,.33*s],[3.5*s,.33*s],[3.6*s,.4*s]); return new L.Kap(p,o); },
 mezur:(s=1,o={})=>{ const k=new L.Kap([[0,.5*s],[.06*s,.54*s],[4.3*s,.54*s],[4.4*s,.6*s]],{cizgi:{a:.5*s,b:3.9*s,n:17,yay:1},...o}); const a=L.sil(.95*s,1.02*s,.16*s,L.mat(0x1f62b5,{roughness:.4}),0,-.08*s,0,k.g); L.sil(.58*s,.7*s,.22*s,L.mat(0x1f62b5,{roughness:.4}),0,.06*s,0,k.g); k.ayak=a; return k; },
 tup:(s=1,o={})=>{ const p=kureProf(.3*s,.3*s,.005,.3*s,8); p.push([2.5*s,.3*s],[2.58*s,.36*s]); return new L.Kap(p,{kalin:.03,dudak:.022,...o}); },
 bardak:(s=1,o={})=>new L.Kap([[0,.62*s],[.1*s,.68*s],[1.9*s,.85*s]],o),
 kavanoz:(s=1,o={})=>new L.Kap([[0,1*s],[.12*s,1.14*s],[2.5*s,1.14*s],[2.75*s,.98*s],[3.05*s,.98*s]],o),
 pet:(s=1,o={})=>new L.Kap([[0,.85*s],[.12*s,1.05*s],[.5*s,1.05*s],[.6*s,.98*s],[.7*s,1.05*s],[1.6*s,1.05*s],[1.7*s,.98*s],[1.8*s,1.05*s],[2.5*s,1.05*s],[3.2*s,.45*s],[3.35*s,.34*s],[3.7*s,.34*s]],{mat:L.camMat(0xc8ecff,.16,.7),...o}),
 kova:(s=1,o={})=>new L.Kap([[0,1.35*s],[.1*s,1.42*s],[2.7*s,1.75*s],[2.8*s,1.85*s]],o),
 kase:(s=1,o={})=>new L.Kap([[0,1*s],[.12*s,1.3*s],[.8*s,1.75*s],[.9*s,1.8*s]],o)
};
/* Etiketli ayraç şişesi */
L.sise=(renk,etiket,{s=1,op=.8,h=.95}={})=>{ const k=new L.Kap([[0,.42*s],[.05*s,.48*s],[1.1*s,.48*s],[1.35*s,.22*s],[1.6*s,.22*s]],{dudak:.025,kalin:.03}); k.sivi(h*s,renk,op);
 if(etiket){ const m=M(new T.CylinderGeometry(.492*s,.492*s,.52*s,24,1,true,-.95,1.9),new T.MeshStandardMaterial({map:L.etiketDoku(etiket),roughness:.8}),0,.58*s,0,k.g); m.renderOrder=9; } k.g.agiz=1.6*s; return k.g; };
L.kapakli=(renk,etiket,kr=0x1c6fd0)=>{ const g=L.sise(renk,etiket); g.kapak=L.sil(.26,.26,.24,L.mat(kr,{roughness:.4}),0,1.66,0,g); return g; };

/* Parçacıklar: yol(p,t) her tanecik için konum verir */
const dokular={};
const yumusak=(ad,ciz)=>dokular[ad]||(dokular[ad]=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; ciz(c.getContext('2d')); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; return t; })());
const duman=()=>yumusak('d',x=>{ const g=x.createRadialGradient(32,32,2,32,32,31); g.addColorStop(0,'rgba(255,255,255,.75)'); g.addColorStop(.5,'rgba(255,255,255,.3)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); });
const kabarcik=()=>yumusak('k',x=>{ x.strokeStyle='rgba(255,255,255,.95)'; x.lineWidth=5; x.fillStyle='rgba(255,255,255,.25)'; x.beginPath(); x.arc(32,32,25,0,7); x.fill(); x.stroke(); x.fillStyle='#fff'; x.beginPath(); x.arc(23,23,6,0,7); x.fill(); });
const alevD=()=>yumusak('a',x=>{ const g=x.createRadialGradient(32,42,2,32,36,28); g.addColorStop(0,'rgba(255,250,200,1)'); g.addColorStop(.35,'rgba(255,190,60,.95)'); g.addColorStop(.75,'rgba(255,90,20,.5)'); g.addColorStop(1,'rgba(255,60,0,0)'); x.fillStyle=g; x.beginPath(); x.moveTo(32,2); x.bezierCurveTo(40,20,58,34,50,50); x.bezierCurveTo(44,64,20,64,14,50); x.bezierCurveTo(6,34,24,20,32,2); x.fill(); });
L.Parcacik=class{ constructor(g,{n=24,tur='duman',renk=0xffffff,sure=3,op=.8,yol,sira=10}){ this.g=L.G(g); this.p=[]; this.sure=sure; this.yol=yol; this.op=op; this.guc=0; this.hedef=0; const d=tur==='duman'?duman():kabarcik();
  for(let i=0;i<n;i++){ const s=new T.Sprite(new T.SpriteMaterial({map:d,color:renk,transparent:true,depthWrite:false,opacity:0})); s.renderOrder=sira; s.t=i/n; s.a=Math.random(); s.b=Math.random(); this.g.add(s); this.p.push(s); } }
 ac(v=1){ this.hedef=v; } kapa(){ this.hedef=0; }
 adim(dt){ this.guc+=(this.hedef-this.guc)*Math.min(1,dt*2.2); this.g.visible=this.guc>.01; if(!this.g.visible) return; for(const s of this.p){ s.t+=dt/this.sure; if(s.t>1){ s.t%=1; s.a=Math.random(); s.b=Math.random(); } const q=this.yol(s,s.t); s.position.set(q[0],q[1],q[2]); s.scale.setScalar(q[3]); s.material.opacity=this.op*this.guc*(q[4]??Math.sin(Math.PI*s.t)); } } };
L.Alev=class{ constructor(g,x,y,z,s=1){ this.g=L.G(g,x,y,z); this.s=s; this.a=new T.Sprite(new T.SpriteMaterial({map:alevD(),transparent:true,depthWrite:false,blending:T.AdditiveBlending})); this.b=new T.Sprite(new T.SpriteMaterial({map:alevD(),transparent:true,depthWrite:false,color:0xffe9b0})); this.a.renderOrder=11; this.b.renderOrder=12; this.g.add(this.a,this.b); this.i=new T.PointLight(0xffa640,0,9,1.6); this.i.position.y=.5; this.g.add(this.i); this.guc=0; this.hedef=0; this.t=0; }
 ac(v=1){ this.hedef=v; } kapa(){ this.hedef=0; }
 adim(dt){ this.t+=dt; this.guc+=(this.hedef-this.guc)*Math.min(1,dt*4); const f=1+.1*Math.sin(this.t*19)+.07*Math.sin(this.t*31), k=this.guc*this.s; this.g.visible=this.guc>.02; this.a.scale.set(.75*k,1.25*k*f,1); this.a.position.y=.45*k*f; this.b.scale.set(.38*k,.72*k*f,1); this.b.position.y=.27*k*f; this.i.intensity=8*k*f; } };

/* Küçük malzeme modelleri (seçenek tepsisi için) */
const kapIc=(renk,buz)=>{ const k=L.kaplar.kase(.55); k.sivi(.3,renk,.8); if(buz) for(let i=0;i<7;i++){ const m=L.kutu(.28,.28,.28,L.camMat(0xe4f6ff,.55,.95),Math.cos(i*2.4)*.45,.42+(i%2)*.12,Math.sin(i*2.4)*.45,k.g); m.rotation.set(i,i*2,i); } return k.g; };
L.buzlar=(g,n,R,y,s=.42)=>{ const o=[]; for(let i=0;i<n;i++){ const a=i*2.4, r=R*Math.sqrt((i+.5)/n); const m=L.kutu(s,s,s,L.camMat(0xdff4ff,.5,.95),Math.cos(a)*r,y+(i%3)*.1,Math.sin(a)*r,g); m.rotation.set(i*1.3,i*2.1,i); m.renderOrder=5; o.push(m); } return o; };
L.buharli=(g,y,R=.5,op=.35)=>new L.Parcacik(g,{n:14,sure:2.6,op,yol:(s,t)=>[(s.a-.5)*R*2+Math.sin(t*5+s.b*6)*.12,y+t*1.8,(s.b-.5)*R*2,.35+t*.7]});
const kahve=0xb98552;
const huni=(s=1,m=L.camMat())=>{ const g=new T.Group(); L.lat([[.09*s,0],[.09*s,1.5*s],[.85*s,2.35*s]],m,g).renderOrder=6; const d=L.tor(.85*s,.03,L.camMat(0xe8f7fc,.45,.95),0,2.35*s,0,g); d.renderOrder=7; return g; };
L.huni=huni;
const tipa=(gev)=>{ const g=new T.Group(); L.sil(.42,.32,.45,L.mat(0xd8394a),0,.25,0,g); L.sil(.09,.09,1.1,L.camMat(),0,.5,0,g); if(gev){ g.children[0].rotation.z=.25; const o=L.yazi('hava çıkar',{boy:.26,zemin:'#dff6e6'}); o.position.set(0,1.25,0); g.add(o);} return g; };
const el=(renk,b)=>{ const g=new T.Group(); const m=L.mat(renk,{roughness:.8}); L.kapsul(.3,.35,m,0,.55,0,g).scale.z=.55; for(let i=0;i<4;i++) L.kapsul(.085,.34,m,-.24+i*.16,1.05+(i==1||i==2?.1:0),0,g); const p=L.kapsul(.09,.28,m,.38,.62,0,g); p.rotation.z=-.7; if(b) L.sil(.3,.33,.3,L.mat(b),0,.14,0,g); return g; };
const ok=(renk)=>{ const g=new T.Group(); const m=L.mat(renk); L.sil(.12,.12,.7,m,0,.9,0,g); M(new T.ConeGeometry(.32,.5,20),m,0,.35,0,g).rotation.x=Math.PI; return g; };
const tugla=L.tugla=(g)=>{ const k=L.G(g); const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); x.fillStyle='#b4512f'; x.fillRect(0,0,128,128); for(let i=0;i<420;i++){ x.fillStyle=['#a4462688','#c6643f88','#8f3b2077'][i%3]; x.fillRect(Math.random()*128,Math.random()*128,3,2); } const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; const m=L.kutu(2.1,.65,1.05,new T.MeshStandardMaterial({map:t,roughness:.95}),0,0,0,k); for(let i=-1;i<2;i++) L.sil(.16,.16,.66,L.mat(0x5e2412),i*.6,.004,0,k); return k; };
L.model={
 kapSicak:()=>{ const g=kapIc(0xff8a70); g.canli=[L.buharli(g,.5,.4,.6)]; g.canli[0].ac(); return g; }, kapIlik:()=>kapIc(0x9fd6ee), kapBuz:()=>kapIc(0xaee4ff,true),
 boruAcik:()=>{ const g=new T.Group(); const m=L.sil(.32,.32,1.6,L.camMat(0xbfe9ff,.3,.85),0,.5,0,g); m.rotation.z=Math.PI/2; return g; },
 boruTikali:()=>{ const g=L.model.boruAcik(); const m=L.sil(.33,.33,.35,L.mat(0xd8394a),0,.5,0,g); m.rotation.z=Math.PI/2; return g; },
 tutsu:()=>{ const g=new T.Group(); const m=L.sil(.035,.035,1.7,L.mat(0x6b4a2f),0,.75,0,g); m.rotation.z=-.35; L.kure(.07,L.mat(0xff5a1c,{emissive:0xff4a00,emissiveIntensity:1.4}),.29,1.55,0,g); g.canli=[new L.Parcacik(g,{n:10,sure:2,yol:(s,t)=>[.29+Math.sin(t*6+s.a*5)*.1,1.6+t*1,0,.2+t*.4]})]; g.canli[0].ac(); return g; },
 bos:()=>{ const g=new T.Group(); const m=L.tor(.42,.06,L.mat(0x9aa7ad),0,.6,0,g); m.rotation.x=0; const c=L.kutu(.1,1,.06,L.mat(0x9aa7ad),0,.6,0,g); c.rotation.z=.78; return g; },
 boya:()=>L.kapakli(0xd8142c,'Boya',0xd8142c),
 okSol:()=>ok(0xf08a24), okSag:()=>ok(0x2a86d8),
 suSicak:()=>{ const g=L.sise(0xffa48f,'Sıcak'); g.canli=[L.buharli(g,1.6,.12,.7)]; g.canli[0].ac(); return g; }, suSoguk:()=>L.sise(0x7fd0ff,'Soğuk'), suIlik:()=>L.sise(0xc4e7f3,'Oda ısısı'),
 kapakSiki:()=>{ const g=new T.Group(); L.sil(.5,.55,.45,L.mat(0x1c6fd0,{roughness:.4}),0,.4,0,g); return g; },
 saat:()=>{ const g=new T.Group(); const a=L.sil(.62,.62,.16,L.mat(0xf7f3e6),0,.7,0,g); a.rotation.x=Math.PI/2; const b=L.tor(.62,.07,L.mat(0x24505f),0,.7,0,g); b.rotation.x=0; L.kutu(.06,.42,.04,L.mat(0x222222),0,.88,.12,g); const c=L.kutu(.05,.3,.04,L.mat(0xd8394a),.12,.7,.12,g); c.rotation.z=-1.57; return g; },
 suRenkli:()=>L.sise(0xd81f3a,'Renkli su'), kum:()=>{ const g=L.sise(0xe0b96a,'Kum',{op:1}); return g; },
 cakmak:()=>{ const g=new T.Group(); L.kutu(.32,.9,.2,L.mat(0xe0243f,{roughness:.3}),0,.45,0,g); L.kutu(.32,.16,.2,L.mat(0xc9d2d6,{metalness:.8,roughness:.3}),0,.98,0,g); const a=new L.Alev(g,0,1.05,0,.7); a.i.visible=false; a.ac(); g.canli=[a]; return g; },
 kavanoz:()=>{ const k=L.kaplar.kavanoz(.55); k.g.rotation.x=Math.PI; k.g.position.y=1.68; const g=new T.Group(); g.add(k.g); return g; },
 siseDelik:()=>{ const g=L.model.kavanoz(); const y=L.yazi('delik',{boy:.26,zemin:'#ffe1d8'}); y.position.set(0,1.95,0); g.add(y); return g; },
 plastikBardak:()=>{ const g=new T.Group(); const k=new L.Kap([[0,.42],[1.3,.62]],{mat:L.camMat(0xffffff,.55,.9)}); k.g.rotation.x=Math.PI; k.g.position.y=1.3; g.add(k.g); return g; },
 havaKap:()=>{ const g=L.model.siringa(0); return g; }, suMavi:()=>L.model.siringa(1), suHava:()=>L.model.siringa(2),
 siringa:(d)=>{ const g=new T.Group(); const k=new L.Kap([[0,.3],[1.3,.3]],{}); g.add(k.g); L.sil(.06,.08,.3,L.camMat(),0,-.15,0,g); L.sil(.28,.28,.12,L.mat(0x333333),0,1.1,0,g); L.sil(.08,.08,.7,L.mat(0xf2f5f6),0,1.5,0,g); L.sil(.3,.3,.07,L.mat(0xf2f5f6),0,1.86,0,g); if(d) k.sivi(d==1?.98:.5,0x1f9be8,.8); if(d==2) for(let i=0;i<5;i++) L.kure(.06,L.camMat(0xffffff,.5,1),(i%3-1)*.12,.2+i*.07,.1,g); g.position.y=.3; const u=new T.Group(); u.add(g); return u; },
 hortumSiki:()=>{ const g=new T.Group(); L.boru([[-.8,.2,0],[-.3,1,0],[.3,.2,0],[.8,1,0]],.09,L.mat(0x35a6e6,{roughness:.3}),g); L.sil(.15,.15,.3,L.mat(0x2f7d4f),.8,1.05,0,g); return g; },
 hortumGevsek:()=>{ const g=new T.Group(); L.boru([[-.8,.2,0],[-.3,1,0],[.3,.2,0],[.7,.8,0]],.09,L.mat(0x35a6e6,{roughness:.3}),g); const m=L.sil(.15,.15,.3,L.mat(0xd8394a),.95,1.15,0,g); m.rotation.z=.6; return g; },
 pistonK:()=>{ const g=new T.Group(); L.sil(.24,.24,.12,L.mat(0x2a86d8),0,.7,0,g); L.sil(.07,.07,.7,L.mat(0xe8eef0),0,.35,0,g); return g; }, pistonB:()=>{ const g=new T.Group(); L.sil(.55,.55,.14,L.mat(0xf08a24),0,.7,0,g); L.sil(.12,.12,.7,L.mat(0xe8eef0),0,.35,0,g); return g; },
 sBal:()=>L.sise(0xe08a12,'Bal',{op:.95}), sSu:()=>L.sise(0xe0304a,'Su'), sYag:()=>L.sise(0xf4dc55,'Yağ'), sAlkol:()=>L.sise(0x8a3fd0,'İspirto'),
 damlalik:()=>{ const g=new T.Group(); L.kapsul(.17,.3,L.mat(0xd8394a),0,1.45,0,g); L.lat([[.03,.1],[.05,.4],[.1,.5],[.1,1.2]],L.camMat(0xd6eef7,.3,.9),g); return g; },
 kovaHizli:()=>{ const g=new T.Group(); const k=new L.Kap([[0,.45],[1.1,.6]],{mat:L.camMat(0x2a86d8,.8,.95)}); k.sivi(.8,0x8a3fd0); k.g.rotation.z=.9; k.g.position.set(.5,.3,0); g.add(k.g); return g; },
 zarGergin:()=>{ const g=new T.Group(); L.sil(.7,.7,.06,L.mat(0xf08a24,{roughness:.4}),0,.6,0,g).rotation.x=1.1; return g; }, zarDelik:()=>{ const g=L.model.zarGergin(); const m=L.sil(.2,.2,.08,L.mat(0x222222),.1,.62,.05,g); m.rotation.x=1.1; return g; },
 tuzlu:()=>L.sise(0x8fc7e6,'Tuzlu su'),
 gozluk:()=>{ const g=new T.Group(); const c=L.camMat(0x9fe0ff,.4,.9), m=L.mat(0x24505f); for(const s of [-1,1]){ const t=L.tor(.34,.07,m,s*.42,.7,0,g); t.rotation.x=0; const a=L.sil(.33,.33,.04,c,s*.42,.7,0,g); a.rotation.x=Math.PI/2; } L.kutu(.2,.09,.09,m,0,.72,0,g); return g; },
 rSirke:()=>L.sise(0xf3e3b0,'Sirke',{op:.6}), rLimon:()=>L.sise(0xf6ec7a,'Limon',{op:.7}), rSoda:()=>L.sise(0xe6f3f7,'Soda',{op:.6}), rSu:()=>L.sise(0xc9ecf7,'Saf su',{op:.55}), rSabun:()=>L.sise(0xd9f2e2,'Sabunlu',{op:.75}),
 bFenol:()=>L.kapakli(0xf2f7f8,'Fenol',0x2f7d4f), bMetil:()=>L.kapakli(0xf28a1c,'Metil',0xf28a1c),
 tipaSiki:()=>tipa(), tipaGevsek:()=>tipa(1), tipaPipet:()=>{ const g=tipa(); L.sil(.06,.06,1.9,L.mat(0xa03fd6),0,.8,0,g); return g; }, tipaDeliksiz:()=>{ const g=new T.Group(); L.sil(.42,.32,.5,L.mat(0x4b4f52),0,.35,0,g); return g; },
 el:()=>el(0xe8b48e), isiEldiven:()=>el(0xf08a24,0x24505f),
 beherBos:()=>L.kaplar.beher(.45).g, beherSoguk:()=>{ const k=L.kaplar.beher(.45); k.sivi(.75,0xd81f3a); return k.g; }, beherSicak:()=>{ const k=L.kaplar.beher(.45); k.sivi(.75,0xff7a50); k.g.canli=[L.buharli(k.g,.9,.25,.7)]; k.g.canli[0].ac(); return k.g; },
 lahana:()=>{ const g=new T.Group(); for(let i=0;i<7;i++){ const m=M(new T.SphereGeometry(.42,14,10,0,3.4,0,1.7),L.mat(i%2?0x7a2f8f:0x9b4fb0,{side:T.DoubleSide,roughness:.5}),Math.cos(i*.9)*.12,.45,Math.sin(i*.9)*.12,g); m.rotation.y=i*.9; m.rotation.x=.25; } return g; },
 tahta:()=>{ const g=new T.Group(); L.kutu(1.7,.16,1,L.mat(kahve),0,.3,0,g); return g; }, cubuk:()=>{ const g=new T.Group(); for(const s of [-.3,.3]) L.kutu(1.4,.14,.12,L.mat(kahve),0,.3,s,g); return g; },
 sunger:()=>{ const g=new T.Group(); L.kutu(1.5,.5,.9,L.mat(0xffd84a,{roughness:1}),0,.3,0,g); return g; },
 tuglaYatik:()=>{ const g=new T.Group(); const t=tugla(g); t.scale.setScalar(.65); t.position.y=.25; return g; }, tuglaYan:()=>{ const g=new T.Group(); const t=tugla(g); t.scale.setScalar(.65); t.rotation.x=Math.PI/2; t.position.y=.38; return g; }, tuglaDik:()=>{ const g=new T.Group(); const t=tugla(g); t.scale.setScalar(.65); t.rotation.z=Math.PI/2; t.position.y=.7; return g; }
};
})();
