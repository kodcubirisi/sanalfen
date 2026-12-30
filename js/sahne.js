/* 3B dünya: sınıf, kamera, öğretmen ve öğrenciler, zaman çizelgesi */
(()=>{
const T=THREE, V=L.V, mat=L.mat, PI=Math.PI;
const D=L.dunya={ hiz:1, dur:false, guncel:new Set(), tw:new Set(), bosluk:{sol:0,sag:0,alt:0,ust:0} };
let r,sc,cam,oda,kum,ortam;
D.kalite=()=>L.ayar&&L.ayar.kalite||'oto';

/* ---------- Temalar ---------- */
L.temalar={
 okul:{ad:'Okul laboratuvarı',duvar:0xeef0e6,zemin:0xb9c1c4,masa:0x6fae3c,ayak:0xf1f4f4,gok:0xbfe6fb,isik:1,dolap:0xe7cfa2,serit:0x2f7d8c},
 deniz:{ad:'Mercan kıyısı',duvar:0xc9ecec,zemin:0x8fb9bd,masa:0xff8f6b,ayak:0xffffff,gok:0x7fd6ea,isik:1,dolap:0xf7e6cf,serit:0x0d7f8c},
 lale:{ad:'Lale bahçesi',duvar:0xfbe4ea,zemin:0xd9bfc6,masa:0xd9365f,ayak:0xfff6f2,gok:0xc6e8ff,isik:1,dolap:0xf6efe3,serit:0x8f1f45},
 uzay:{ad:'Uzay istasyonu',duvar:0x3a4468,zemin:0x262d49,masa:0x8a7bff,ayak:0xc9cff0,gok:0x0a0f28,isik:.62,dolap:0x515d8a,serit:0xffc94a,gece:true},
 aksam:{ad:'Akşam çalışması',duvar:0x5d4a52,zemin:0x3f3238,masa:0xf2a541,ayak:0xe8d8c8,gok:0xf07f4f,isik:.68,dolap:0x7d5f52,serit:0xffd9a0,gece:true},
 tebesir:{ad:'Yüksek karşıtlık',duvar:0x10181a,zemin:0x050808,masa:0xffe14a,ayak:0xffffff,gok:0x000000,isik:.8,dolap:0x26363a,serit:0xffffff,gece:true}
};
const om={}; // temaya göre değişen malzemeler
const yeni=(ad,ek)=>om[ad]=new T.MeshStandardMaterial({roughness:.8,envMapIntensity:.35,...ek});

function ortamHaritasi(){ // cam yansımaları için basit stüdyo ışığı
 const s=new T.Scene(); s.background=new T.Color(0x2b3336); const k=(x,y,z,a,b,c,i)=>{ const m=new T.Mesh(new T.BoxGeometry(a,b,c),new T.MeshBasicMaterial({color:new T.Color(i,i,i)})); m.position.set(x,y,z); s.add(m); };
 k(0,9,0,10,.2,6,5); k(-9,2,3,.2,7,5,4); k(9,3,-2,.2,6,3,2.5); k(0,1,9,7,3,.2,1.6); k(0,-6,0,20,.2,20,.35);
 const p=new T.PMREMGenerator(r), e=p.fromScene(s,.03).texture; p.dispose(); return e; }

/* ---------- Akıllı tahta ---------- */
const tc=document.createElement('canvas'); tc.width=1024; tc.height=600; let td;
D.tahta=(baslik,satirlar=[],vurgu)=>{ const x=tc.getContext('2d'); x.fillStyle='#0f3d45'; x.fillRect(0,0,1024,600); x.fillStyle='#ffd45e'; x.fillRect(0,0,1024,14);
 const sar=(m,f,mx)=>{ x.font=f; const o=[]; let s=''; for(const w of m.split(' ')){ if(x.measureText(s+' '+w).width>mx&&s){ o.push(s); s=w; } else s=s?s+' '+w:w; } o.push(s); return o; };
 x.textBaseline='top'; x.textAlign='left'; x.fillStyle='#fff'; let y=54; for(const s of sar(baslik,'700 62px Lexend, sans-serif',930)){ x.fillText(s,48,y); y+=74; } y+=18;
 for(const m of satirlar){ x.fillStyle='#cfeef0'; for(const s of sar(m,'400 40px Lexend, sans-serif',920)){ if(y>520) break; x.fillText(s,48,y); y+=54; } y+=10; }
 if(vurgu){ x.fillStyle='#ffd45e'; x.font='700 44px Lexend, sans-serif'; const s=sar(vurgu,x.font,920).slice(0,2); let q=580-s.length*56; if(q<y) q=y; s.forEach(a=>{ x.fillText(a,48,q); q+=56; }); }
 if(td) td.needsUpdate=true; };

function odaKur(){ oda=L.G(sc);
 yeni('duvar'); yeni('zemin',{roughness:.55}); yeni('masa',{roughness:.42}); yeni('ayak'); yeni('dolap'); yeni('serit'); om.gok=new T.MeshBasicMaterial();
 L.kutu(70,.4,60,om.zemin,0,-8.7,4,oda); const dc=new T.LineBasicMaterial({color:0,transparent:true,opacity:.09}); for(let i=-8;i<=8;i++){ const l=new T.Line(new T.BufferGeometry().setFromPoints([V(i*4,-8.48,-18),V(i*4,-8.48,30)]),dc); oda.add(l); } for(let i=-4;i<8;i++) oda.add(new T.Line(new T.BufferGeometry().setFromPoints([V(-34,-8.48,i*4),V(34,-8.48,i*4)]),dc));
 L.kutu(70,34,.5,om.duvar,0,8,-18,oda); L.kutu(.5,34,60,om.duvar,-32,8,4,oda); L.kutu(.5,34,60,om.duvar,32,8,4,oda); L.kutu(70,1.1,.3,om.serit,0,-8,-17.7,oda); L.kutu(70,.35,.3,om.serit,0,-1.2,-17.7,oda);
 // tahta
 td=new T.CanvasTexture(tc); td.colorSpace=T.SRGBColorSpace; td.anisotropy=4; L.kutu(18.6,11.2,.5,mat(0x1c2a2e,{roughness:.4}),5.5,7.6,-17.5,oda); const e=L.M(new T.PlaneGeometry(17.6,10.3),new T.MeshBasicMaterial({toneMapped:false,map:td}),5.5,7.6,-17.2,oda); e.castShadow=false;
 // pencere
 for(const x of [-21]){ L.kutu(10,11.5,.4,mat(0xffffff),x,8,-17.65,oda); const p=L.M(new T.PlaneGeometry(9,10.5),om.gok,x,8,-17.4,oda); p.castShadow=false; L.kutu(.3,10.5,.3,mat(0xffffff),x,8,-17.3,oda); L.kutu(9,.3,.3,mat(0xffffff),x,9,-17.3,oda); om.tepe=new T.MeshBasicMaterial({color:0x7fb86a}); const t=L.M(new T.CircleGeometry(4.4,40,0,PI),om.tepe,x,2.78,-17.35,oda); t.scale.set(1,.55,1); om.gunes=new T.MeshBasicMaterial({color:0xfff2b0}); L.M(new T.CircleGeometry(1,30),om.gunes,x+2.4,10.8,-17.36,oda); }
 // bayrak
 { const c=document.createElement('canvas'); c.width=300;c.height=200; const x=c.getContext('2d'); x.fillStyle='#e30a17'; x.fillRect(0,0,300,200); x.fillStyle='#fff'; x.beginPath(); x.arc(100,100,50,0,7); x.fill(); x.fillStyle='#e30a17'; x.beginPath(); x.arc(112.5,100,40,0,7); x.fill(); x.fillStyle='#fff'; x.beginPath(); const cx=164.2,cy=100; for(let i=0;i<10;i++){ const a=PI+i*PI/5, q=i%2?9.55:25; x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q); } x.fill(); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; L.kutu(4.9,3.4,.2,mat(0xffffff),5.5,16.2,-17.6,oda); L.M(new T.PlaneGeometry(4.6,3.07),new T.MeshBasicMaterial({toneMapped:false,map:t}),5.5,16.2,-17.4,oda); }
 // periyodik tablo afişi
 { const c=document.createElement('canvas'); c.width=512;c.height=340; const x=c.getContext('2d'); x.fillStyle='#fdfcf6'; x.fillRect(0,0,512,340); x.fillStyle='#17343c'; x.font='700 30px Lexend, sans-serif'; x.fillText('Periyodik Sistem',24,42); const rk=['#ff9c7d','#ffd166','#8fd3a5','#7cc5ea','#c6a4ee','#f5a8c8']; for(let i=1;i<=18;i++) for(let j=1;j<=7;j++){ const var_=j==1?(i==1||i==18):j<4?(i<3||i>12):true; if(var_){ x.fillStyle=rk[i==1?0:i==2?1:i<13?3:i<17?2:i==17?5:4]; x.fillRect(18+(i-1)*26.5,62+(j-1)*36,24,33); } } const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; L.kutu(8.6,5.9,.15,mat(0x24505f),-9.4,10,-17.65,oda); L.M(new T.PlaneGeometry(8.2,5.5),new T.MeshBasicMaterial({toneMapped:false,map:t}),-9.4,10,-17.5,oda); }
 // dolap ve cam malzemeler
 { const g=L.G(oda,22.5,-8.5,-15.4); L.kutu(9,19,.3,om.dolap,0,9.5,-1.7,g); for(const x of [-4.5,4.5]) L.kutu(.3,19,3.6,om.dolap,x,9.5,0,g); for(const y of [.2,5.2,9.4,13.6,18.9]) L.kutu(9,.3,3.6,om.dolap,0,y,0,g); L.kutu(4.35,4.8,.2,om.dolap,-2.2,2.7,1.75,g); L.kutu(4.35,4.8,.2,om.dolap,2.2,2.7,1.75,g); for(const s of [-1,1]) L.kure(.18,mat(0x24505f),s*.5,3,1.95,g);
  const koy=(k,x,y,h,c)=>{ if(h) k.sivi(h,c); k.g.position.set(x,y,.2); g.add(k.g); };
  const K=L.kaplar; koy(K.beher(.95),-3,5.4,1.1,0x3aa0e0); koy(K.erlen(.95),-.4,5.4,.9,0xe0508a); koy(K.joje(.9),2.6,5.4,1,0xf2a832); koy(K.mezur(.75),-3.3,9.7,1.8,0x8a3fd0); koy(K.mezur(.6),-1.8,9.7,1,0x2fae6a); koy(K.kavanoz(.9),.6,9.6,1.6,0xe8d25a); koy(K.beher(.7),3,9.6,.7,0xe0304a); ['#','b'].forEach((_,i)=>{ const s=L.sise([0x2fae6a,0xf28a1c][i],['Tuz','Şeker'][i],{s:1.3,op:1}); s.position.set(-2.6+i*2.2,13.8,.3); g.add(s); }); const m=L.sise(0x8a3fd0,'İspirto',{s:1.3}); m.position.set(2.2,13.8,.3); g.add(m); }
 // öğretmen masası
 const mg=L.masa=L.G(oda); L.kutu(18,.5,7,om.masa,0,-.25,0,mg); L.kutu(17.4,.5,6.4,om.ayak,0,-.75,0,mg); for(const x of [-8.2,8.2]) for(const z of [-2.8,2.8]) L.kutu(.55,7.6,.55,om.ayak,x,-4.7,z,mg);
 // öğrenci sıraları (arkadan görünen grup)
 D.siralar=L.G(oda); for(const [x,z] of [[-19,-6],[19,-5]]){ const g=L.G(D.siralar,x,0,z); L.kutu(8,.35,4.4,om.masa,0,-1.6,0,g); for(const a of [-3.6,3.6]) for(const b of [-1.8,1.8]) L.kutu(.35,6.8,.35,om.ayak,a,-5.1,b,g); }
}

/* ---------- Kişiler ---------- */
L.Kisi=class{ constructor({boy=1,ten=0xf0c09a,sac=0x3a241a,tip='uzun',ust=0x2a86d8,onluk=true,alt=0x2d3b55,gozluk=false,ortu=0}){
  const g=this.g=new T.Group(); g.scale.setScalar(boy); const t=mat(ten,{roughness:.7}), o=onluk?mat(0xfbfcfa,{roughness:.85}):mat(ust), u=mat(ust,{roughness:.85}), h=mat(sac,{roughness:.75}), al=mat(alt);
  for(const s of [-1,1]){ L.kapsul(.72,5.6,al,s*.85,3.6,0,g); L.kutu(1.2,.7,2.3,mat(0x26292e),s*.85,.35,.35,g); }
  const gv=this.govde=L.G(g,0,7,0); const b=L.lat([[0,0],[1.85,0],[1.8,1.4],[1.62,2.6],[1.78,4],[1.6,4.9],[.9,5.4],[.5,5.6],[0,5.6]],o,gv,26); b.scale.z=.68;
  if(onluk){ L.lat([[1.88,.05],[2.05,-3.2],[2.1,-3.6]],mat(0xfbfcfa,{roughness:.85,side:T.DoubleSide}),gv,26).scale.z=.75; const y=L.M(new T.ConeGeometry(.75,2.3,3),u,0,4.35,.92,gv); y.rotation.set(PI-.12,0,0); y.scale.z=.35; for(let i=0;i<3;i++) L.kure(.09,mat(0x9fb0b5),0,2.6-i*1.05,1.13+i*.05,gv); L.kutu(.75,.7,.08,mat(0xeef2f0),.95,3,1.02,gv).rotation.y=.35; L.kutu(.09,.55,.09,mat(0xd8394a),.9,3.4,1.1,gv); }
  L.sil(.48,.55,.9,t,0,5.8,0,gv);
  const k=this.kafa=L.G(gv,0,6.1,0); const kf=L.kure(1.3,t,0,1.35,0,k); kf.scale.set(.95,1.08,.98);
  for(const s of [-1,1]) L.kure(.24,t,s*1.22,1.25,0,k).scale.x=.6;
  const beyaz=mat(0xffffff,{roughness:.3}); this.goz=[]; for(const s of [-1,1]){ const e=L.G(k,s*.45,1.5,1.06); const a=L.kure(.235,beyaz,0,0,0,e); a.scale.set(1,1.2,.5); const p=L.kure(.135,mat(0x3a2415,{roughness:.2}),0,0,.09,e); p.scale.z=.45; L.kure(.045,new T.MeshBasicMaterial({color:0xffffff}),.05,.06,.15,e); this.goz.push(e); const ks=L.kapsul(.055,.34,h,s*.46,1.98,1.13,k); ks.rotation.z=PI/2+s*.12; }
  L.kure(.15,mat(new T.Color(ten).multiplyScalar(.94).getHex(),{roughness:.7}),0,1.17,1.28,k);
  this.agiz=L.kure(.27,mat(0x8f2f36,{roughness:.5}),0,.72,1.12,k); this.agiz.scale.set(1,.16,.35); this.agiz.castShadow=false; const gul=this.gul=L.M(new T.TorusGeometry(.34,.05,8,18,PI*.8),mat(0x9c3a3f,{roughness:.6}),0,1.02,1.17,k); gul.rotation.set(.12,0,PI+PI*.1); gul.castShadow=false;
  for(const s of [-1,1]){ const y=L.kure(.2,new T.MeshStandardMaterial({color:0xef8f82,transparent:true,opacity:.35}),s*.78,.98,.96,k); y.scale.z=.3; }
  if(ortu){ const m=mat(ortu,{roughness:.9,side:T.DoubleSide}); const c=L.M(new T.SphereGeometry(1.52,30,22,PI/2+.86,PI*2-1.72),m,0,1.38,-.06,k); c.scale.set(.97,1.06,1); const f=L.tor(1.13,.17,m,0,1.42,.72,k); f.rotation.x=.0; f.scale.set(.98,1.13,1); L.lat([[.95,1.1],[1.25,.3],[1.75,-.7],[1.85,-1.05]],m,k,26).scale.z=.82; }
  else { const c=L.M(new T.SphereGeometry(1.42,28,18,0,PI*2,0,PI*.5),h,0,1.55,-.12,k); c.scale.set(.98,1.02,1.02); c.rotation.x=-.32; const p=L.kapsul(.33,1.25,h,.1,2.38,.82,k); p.rotation.set(.3,0,PI/2-.13);
   if(tip==='uzun'){ L.M(new T.SphereGeometry(1.4,26,18),h,0,.75,-.42,k).scale.set(.98,1.3,.78); for(const s of [-1,1]) L.kapsul(.3,1.5,h,s*1.16,.7,-.05,k); }
   if(tip==='topuz'){ L.kure(.68,h,0,2.65,-.95,k); L.kure(1.3,h,0,1.2,-.24,k).scale.set(1,1,.92); for(const s of [-1,1]) L.kapsul(.16,.6,h,s*1.2,1.55,.3,k); }
   if(tip==='kisa'){ L.kure(1.32,h,0,1.35,-.2,k).scale.set(1.0,1,.92); for(const s of [-1,1]) L.kapsul(.14,.4,h,s*1.2,1.7,.25,k); }
   if(tip==='atki'){ L.kure(1.3,h,0,1.3,-.2,k).scale.set(1,1,.92); const q=L.kapsul(.42,1.6,h,0,.5,-1.6,k); q.rotation.x=-.25; } }
  if(gozluk){ const m=mat(0x24505f,{roughness:.4}); for(const s of [-1,1]){ const a=L.tor(.36,.045,m,s*.46,1.5,1.22,k); a.rotation.x=0; const b=L.kutu(.05,.05,1.1,m,s*1.12,1.52,.65,k); b.rotation.y=s*.25; } L.kutu(.22,.05,.05,m,0,1.55,1.28,k); }
  // koruyucu gözlük (deneyde takılır)
  this.koruma=L.G(k); { const m=mat(0xf08a24,{roughness:.4}); const c=L.M(new T.CylinderGeometry(1.32,1.32,.72,24,1,true,-.85,1.7),L.camMat(0xa8e4ff,.32,.9),0,1.5,.08,this.koruma); c.renderOrder=9; const b=L.tor(1.33,.07,m,0,1.87,.05,this.koruma); const d=L.tor(1.33,.07,m,0,1.13,.05,this.koruma); } this.koruma.visible=false;
  this.kol=[]; for(const s of [-1,1]){ const a=L.G(gv,s*1.72,4.75,0); L.kure(.5,o,0,0,0,a); L.kapsul(.44,1.9,o,0,-1.3,0,a); const d=L.G(a,0,-2.6,0); L.kure(.45,o,0,0,0,d); L.kapsul(.4,1.35,o,0,-1,0,d); const el=L.G(d,0,-2.3,0); el.eldiven=[]; const m1=L.kure(.4,t,0,-.15,0,el); m1.scale.set(.85,1.1,.6); const pr=L.kapsul(.13,.35,t,0,-.6,.05,el); const pr2=L.kapsul(.12,.25,t,s*-.3,-.2,.15,el); pr2.rotation.z=s*-.6; el.tenler=[m1,pr,pr2]; el.ten=t; a.s=s; a.dirsek=d; a.el=el; this.kol.push(a); a.q=new T.Quaternion(); a.hq=new T.Quaternion(); a.b=0; }
  this.t=Math.random()*9; this.konusuyor=false; this.isaret=null; this.bak=null; this.kirp=2; this.a=0; }
 eldiven(renk){ for(const a of this.kol) for(const m of a.el.tenler) m.material=renk?mat(renk,{roughness:.6}):a.el.ten; }
 adim(dt){ const t=this.t+=dt; this.govde.scale.y=1+Math.sin(t*1.7)*.006; 
  this.kirp-=dt; const k=this.kirp<.12&&this.kirp>0?.08:1; if(this.kirp<0) this.kirp=2+Math.random()*3; this.goz.forEach(e=>e.scale.y=k);
  const h=this.konusuyor?.25+.75*Math.abs(Math.sin(t*9.3)*Math.sin(t*5.1+1)):0; this.a+=(h-this.a)*Math.min(1,dt*18); this.agiz.visible=this.a>.06; this.gul.visible=!this.agiz.visible; this.agiz.scale.set(1-.25*this.a,.16+.62*this.a,.35);
  let hy=Math.sin(t*.6)*.06, hx=this.konusuyor?Math.sin(t*2.6)*.05:0; if(this.bak){ const p=this.kafa.worldToLocal?this.govde.worldToLocal(this.bak.clone()):V(); hy=Math.max(-1.1,Math.min(1.1,Math.atan2(p.x,p.z))); hx=Math.max(-.5,Math.min(.6,-Math.atan2(p.y-7.4,Math.hypot(p.x,p.z))))+hx; }
  this.kafa.rotation.y+=(hy-this.kafa.rotation.y)*Math.min(1,dt*4); this.kafa.rotation.x+=(hx-this.kafa.rotation.x)*Math.min(1,dt*4);
  for(const a of this.kol){ let b=.35; const e=new T.Euler(-.12,0,a.s*.13);
   if(this.isaret&&a.s===this.isaretKol){ const p=this.govde.worldToLocal(this.isaret.clone()).sub(a.position); const u=p.length(); a.hq.setFromUnitVectors(V(0,-1,0),p.normalize()); b=u<4.6?Math.acos(Math.max(-.2,Math.min(1,u/5)))*1.1:.04; if(b>.1) a.hq.premultiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),b*.5)); }
   else { if(this.konusuyor){ e.x=-.45+Math.sin(t*2.1+a.s)*.22; e.z=a.s*(.22+Math.sin(t*1.7)*.08); b=1.15+Math.sin(t*2.9+a.s*2)*.3; } if(this.el&&a.s===1){ e.x=0; e.z=2.75; b=.15; } a.hq.setFromEuler(e); }
   a.quaternion.slerp(a.hq,Math.min(1,dt*6)); a.b+=(b-a.b)*Math.min(1,dt*6); a.dirsek.rotation.x=-a.b; } }
};
function kisilerKur(){ const E=(o,x,y,z,ry)=>{ const k=new L.Kisi(o); k.g.position.set(x,y,z); k.g.rotation.y=ry; sc.add(k.g); return k; };
 D.kisi={ O:E({boy:1.02,tip:'topuz',sac:0x5a3420,ust:0x0f8a8f,gozluk:true},-6.3,-8.5,-5.2,.2),
  Z:E({boy:.9,ortu:0x7a4fb8,ust:0x7a4fb8,ten:0xf3c8a4},9.6,-8.5,-4.4,-.5), K:E({boy:.93,tip:'kisa',sac:0x2a1a12,ust:0xe0532f,ten:0xe5ac80},-12,-8.5,-3.6,.5) };
 D.arka=[E({boy:.88,tip:'uzun',sac:0x8a5a2a,ust:0xf2a832,onluk:false},-17.2,-8.5,-9.4,.6),E({boy:.9,tip:'kisa',sac:0x1f1712,ust:0x2fae6a,onluk:false,ten:0xd99a6c},-20.6,-8.5,-9.2,.7),E({boy:.9,ortu:0x2a86d8,ust:0x2a86d8,onluk:false},17.6,-8.5,-8.8,-.6),E({boy:.92,tip:'kisa',sac:0x6b3a1c,ust:0xd8394a,onluk:false},21,-8.5,-8.6,-.7)];
}

/* ---------- Kamera ---------- */
const kam={h:V(0,2,0),az:0,el:.2,d:20,H:V(0,2,0),AZ:0,EL:.2,gen:20,yuk:12,zoom:1,ZOOM:1,ekaz:0,ekel:0};
D.kam=(o,ani)=>{ kam.H.set(...(o.h||[0,2,0])); kam.AZ=o.az||0; kam.EL=o.el??.2; kam.gen=o.gen||16; kam.yuk=o.yuk||9; if(!o.koru){ kam.ekaz=0; kam.ekel=0; kam.ZOOM=1; } if(ani){ kam.h.copy(kam.H); kam.az=kam.AZ; kam.el=kam.EL; kam.ani=true; } };
function kamAdim(dt){ const w=innerWidth,h=innerHeight,b=D.bosluk; const fw=Math.max(80,w-b.sol-b.sag), fh=Math.max(80,h-b.alt-b.ust); const tf=Math.tan(cam.fov*PI/360)*2;
 const hd=Math.max(kam.gen*h/(tf*fw),kam.yuk*h/(tf*fh)); const k=kam.ani?1:1-Math.exp(-dt*3.2); kam.ani=false; kam.h.lerp(kam.H,k); kam.az+=(kam.AZ+kam.ekaz-kam.az)*k; kam.el+=(kam.EL+kam.ekel-kam.el)*k; kam.d+=(hd-kam.d)*k; kam.zoom+=(kam.ZOOM-kam.zoom)*Math.min(1,dt*8);
 const d=kam.d*kam.zoom, ce=Math.cos(kam.el); cam.position.set(kam.h.x+Math.sin(kam.az)*ce*d,kam.h.y+Math.sin(kam.el)*d,kam.h.z+Math.cos(kam.az)*ce*d); cam.position.x=Math.max(-31,Math.min(31,cam.position.x)); cam.position.z=Math.max(-14,cam.position.z); cam.position.y=Math.max(-7.5,Math.min(24,cam.position.y)); cam.lookAt(kam.h);
 const ox=(b.sag-b.sol)/2, oy=(b.alt-b.ust)/2; cam.setViewOffset(w,h,ox,oy,w,h); }
D.ekran=(v)=>{ const p=v.clone().project(cam); return {x:(p.x+1)/2*innerWidth,y:(1-p.y)/2*innerHeight,z:p.z}; };

/* ---------- Dokunma ---------- */
const ray=new T.Raycaster(); D.isin=(x,y)=>{ ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cam); return ray; };
D.kapilabilir=[]; // {o:Object3D, ad, birak(ev), tikla()}
function dokunma(el){ const par=new Map(); let tut=null, sx,sy,oynadi, uz;
 el.addEventListener('pointerdown',e=>{ el.setPointerCapture(e.pointerId); par.set(e.pointerId,[e.clientX,e.clientY]); sx=e.clientX; sy=e.clientY; oynadi=false; uz=null; if(par.size>1){ if(tut) tut.don(); tut=null; return; }
  const R=D.isin(sx,sy); let en=null,m=1e9; for(const k of D.kapilabilir){ const kt=new T.Box3().setFromObject(k.o).expandByScalar(.18); const c=R.ray.intersectBox(kt,V()); if(c){ const u=c.distanceTo(R.ray.origin); if(u<m){ m=u; en=k; } } } if(en){ tut={k:en,ev:en.o.position.clone(),don(){ en.o.position.copy(this.ev); }}; const n=V(); cam.getWorldDirection(n); tut.duz=new T.Plane().setFromNormalAndCoplanarPoint(n,en.o.getWorldPosition(V())); } });
 el.addEventListener('pointermove',e=>{ if(!par.has(e.pointerId)) return; const o=par.get(e.pointerId), dx=e.clientX-o[0], dy=e.clientY-o[1]; par.set(e.pointerId,[e.clientX,e.clientY]); if(Math.hypot(e.clientX-sx,e.clientY-sy)>7) oynadi=true;
  if(par.size>1){ const p=[...par.values()], u=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]); if(uz) kam.ZOOM=Math.max(.45,Math.min(1.7,kam.ZOOM*uz/u)); uz=u; return; }
  if(tut&&oynadi){ if(tut.k.surukle===false) return; const q=D.isin(e.clientX,e.clientY).ray.intersectPlane(tut.duz,V()); if(q){ tut.k.o.parent.worldToLocal(q); tut.k.o.position.copy(q); tut.k.o.position.y-=.6; } return; }
  if(!tut&&oynadi){ kam.ekaz=Math.max(-1.5,Math.min(1.5,kam.ekaz-dx*.006)); kam.ekel=Math.max(-.35,Math.min(1,kam.ekel+dy*.005)); if(D.dondur) D.dondur(dx,dy); } });
 const bit=e=>{ if(!par.has(e.pointerId)) return; par.delete(e.pointerId); if(tut&&!par.size){ const t=tut; tut=null; if(!oynadi||t.k.surukle===false) t.k.tikla&&t.k.tikla(); else if(!t.k.birak||!t.k.birak({x:e.clientX,y:e.clientY})) t.don(); } else if(!oynadi&&D.bosTik) D.bosTik(e.clientX,e.clientY); };
 el.addEventListener('pointerup',bit); el.addEventListener('pointercancel',e=>{ if(tut) tut.don(); tut=null; par.delete(e.pointerId); });
 el.addEventListener('wheel',e=>{ e.preventDefault(); kam.ZOOM=Math.max(.45,Math.min(1.7,kam.ZOOM*(1+Math.sign(e.deltaY)*.08))); },{passive:false}); }

/* ---------- Zaman çizelgesi ---------- */
const yum=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
L.Sahne=class{ constructor(){ this.g=L.G(sc); this.bitti=false; this.canli=new Set(); this.d={}; this.o={}; }
 sil(){ this.bitti=true; sc.remove(this.g); this.g.traverse(o=>{ if(o.geometry) o.geometry.dispose(); }); for(const t of D.tw) if(t.s===this) D.tw.delete(t); }
 ekle(x){ this.canli.add(x); return x; }
 sayi(a,b,sn,f,ez=yum){ if(this.bitti) return new Promise(()=>{}); return new Promise(ok=>{ if(this.aninda){ f(b); return ok(); } D.tw.add({s:this,t:0,sn:Math.max(.01,sn),f:t=>f(a+(b-a)*ez(t)),ok}); }); }
 bekle(sn){ return this.sayi(0,1,sn,()=>{}); }
 git(o,h,sn=.8){ const b={}; for(const k in h) b[k]=k[0]==='r'?o.rotation[k[1]]:k==='s'?o.scale.x:o.position[k]; return this.sayi(0,1,sn,t=>{ for(const k in h){ const v=b[k]+(h[k]-b[k])*t; if(k[0]==='r') o.rotation[k[1]]=v; else if(k==='s') o.scale.setScalar(Math.max(.001,v)); else o.position[k]=v; } }); }
 fx(ad){ if(!this.aninda&&!this.sessiz) L.ses.fx(ad); }
 /* Şişeden dökme: kaynak grubunun ağzı hedefe gelir, eğilir, akar */
 async dok(o,hd,sn,cb,renk=0x9fdcf5,{kalsin}={}){ const h=o.agiz||1.6, a=1.95, e=V(hd[0]+.1,hd[1]+.75,hd[2]); const px=e.x+Math.sin(a)*h, py=e.y-Math.cos(a)*h; this.isaret(px,py,e.z);
  await this.git(o,{x:e.x+h*.9,y:Math.max(o.position.y,e.y+.3),z:e.z},.7); await this.git(o,{x:px,y:py,rz:a},.55); const ak=L.sil(.075,.05,1,L.siviMat(renk,.8),e.x,0,e.z,this.g,10); ak.castShadow=false; const dip=hd[3]??hd[1]-1; this.fx('dok');
  const uz=(ust,alt)=>{ ak.scale.y=Math.max(.01,ust-alt); ak.position.y=(ust+alt)/2; }; if(o.kap) this.sayi(o.kap.h||0,.12,sn,v=>o.kap.sivi(v,o.kap.renk)); await this.sayi(0,1,sn,t=>{ uz(e.y,Math.max(dip,e.y-t*sn*9)); cb&&cb(t); },t=>t); this.g.remove(ak); if(!kalsin){ await this.git(o,{x:px+1.2,rz:0},.45); } this.isaret(); }
 isaret(x,y,z){ const O=D.kisi.O; if(x===undefined||this.ogretmenYok){ O.isaret=null; return; } O.isaret=V(x,y+.4,z-.5); O.isaretKol=x>O.g.position.x+1?1:-1; if(x>O.g.position.x-2) O.isaretKol=1; O.isaretKol=O.g.position.x<x?1:-1; }
 adim(dt){ this.canli.forEach(c=>c.adim(dt)); this.her&&this.her(dt); }
};
D.canliNesne=new Set();
function dongu(){ requestAnimationFrame(dongu); const dt=Math.min(.05,saat.getDelta()); kare(dt); }
const saat=new T.Clock();
function kare(dt){ const z=D.dur?0:dt*D.hiz; for(const t of [...D.tw]){ if(t.s.bitti){ D.tw.delete(t); continue; } t.t+=z/t.sn; if(t.t>=1){ D.tw.delete(t); t.f(1); t.ok(); } else t.f(t.t); }
 for(const k of Object.values(D.kisi)) k.adim(dt); for(const k of D.arka) k.adim(dt); if(D.sahne) D.sahne.adim(z); D.canliNesne.forEach(c=>c.adim(dt)); D.guncel.forEach(f=>f(dt)); kamAdim(dt); D.sonra&&D.sonra(dt); r.render(sc,cam); }
D.kare=kare;

D.tema=(id)=>{ const t=L.temalar[id]||L.temalar.okul; for(const k of ['duvar','zemin','masa','ayak','dolap','serit','gok']) om[k].color.setHex(t[k]); om.tepe.color.setHex(t.gece?0x1c2836:0x7fb86a); om.gunes.color.setHex(t.gece?0xf4f0dc:0xfff2b0); sc.background=new T.Color(t.duvar); D.isik.h.intensity=1.55*t.isik; D.isik.g.intensity=1.9*t.isik; D.isik.o.intensity=t.gece?26:0; };
D.boyut=()=>{ const w=innerWidth,h=innerHeight; const pr=Math.min(devicePixelRatio||1,D.kalite()==='dusuk'?1:D.kalite()==='yuksek'?2:Math.min(w,h)<700?1.6:1.75); r.setPixelRatio(pr); r.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); };
D.sahneAc=(s)=>{ if(D.sahne) D.sahne.sil(); D.sahne=s; D.kapilabilir=[]; D.dondur=null; D.kisi.O.isaret=null; return s; };
D.kur=(canvas)=>{ r=D.r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!window.TESTRESIM}); r.shadowMap.enabled=D.kalite()!=='dusuk'; r.shadowMap.type=T.PCFSoftShadowMap; r.toneMapping=T.LinearToneMapping; r.toneMappingExposure=1; sc=D.sc=new T.Scene(); cam=D.cam=new T.PerspectiveCamera(34,1,.5,140);
 sc.environment=ortamHaritasi();  const h=new T.HemisphereLight(0xffffff,0x9aa39a,1.2); sc.add(h); const g=new T.DirectionalLight(0xfff4e2,2); g.position.set(-9,20,14); g.castShadow=true; g.shadow.mapSize.set(1024,1024); Object.assign(g.shadow.camera,{left:-18,right:18,top:16,bottom:-14,near:4,far:60}); g.shadow.bias=-.0006; g.shadow.normalBias=.04; g.shadow.radius=4; sc.add(g); const o=new T.PointLight(0xfff0d0,0,26,1.5); o.position.set(0,9,5); sc.add(o); D.isik={h,g,o};
 odaKur(); kisilerKur(); dokunma(canvas); D.boyut(); addEventListener('resize',D.boyut); D.tahta('Fen Laboratuvarı',['8. sınıf deneyleri']); D.kam({h:[0,1.5,-2],gen:30,yuk:17,el:.16},1); };
D.basla=()=>dongu();
D.kisilerGoster=(v)=>{ Object.values(D.kisi).forEach(k=>k.g.visible=v); };
})();
