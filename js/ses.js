/* Ses: Ahenk ile önceden üretilmiş cümleler (ses/*.js) ve efektler */
(()=>{
const paket={}, bekleyen={}, konum={}; let el, url, bitir=null, ctx, ana;
L.sesPaketi=(ad,v)=>{ paket[ad]=v; };
const yukle=ad=>paket[ad]?Promise.resolve():bekleyen[ad]||(bekleyen[ad]=new Promise(ok=>{ const s=document.createElement('script'); s.src='ses/'+ad+'.js'; s.onload=ok; s.onerror=()=>{ delete bekleyen[ad]; ok(); }; document.head.appendChild(s); }));
const S=L.ses={ yukle, calan:false,
 ac(){ // ilk dokunuşta sesi serbest bırak (iPhone gereği)
  if(!el){ el=new Audio(); el.preload='auto'; el.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='; el.play().catch(()=>{}); }
  if(!ctx){ const C=window.AudioContext||window.webkitAudioContext; if(C){ ctx=new C(); ana=ctx.createGain(); ana.connect(ctx.destination); } } if(ctx&&ctx.state==='suspended') ctx.resume(); },
 /* cümleyi söyle; bitince çözülür */
 async soyle(k,m){ S.sus(); let iptal=false, son; const p=new Promise(r=>son=r); bitir=()=>{ iptal=true; if(el) el.pause(); son(false); }; const benim=bitir;
  const id=L.sesAnahtari(k,m); if(!konum[id]) L.tumSesler().forEach(x=>konum[L.sesAnahtari(x[0],x[1])]=x[2]);
  const ad=konum[id]; const yazili=()=>{ let t=Math.max(1.5,m.length*.062)/L.ayar.hiz, s=performance.now(); const don=()=>{ if(iptal) return; const n=performance.now(); if(!L.dunya.dur) t-=(n-s)/1000; s=n; t<=0?son(true):setTimeout(don,60); }; don(); };
  if(!L.ayar.ses||!ad||!el) yazili(); else { await yukle(ad); if(iptal) return p; const b=paket[ad]&&paket[ad][id]; if(!b) yazili(); else { const a=atob(b), u=new Uint8Array(a.length); for(let i=0;i<a.length;i++) u[i]=a.charCodeAt(i); if(url) URL.revokeObjectURL(url); url=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'})); el.onended=()=>son(true); el.onerror=()=>{ if(!iptal) yazili(); }; el.src=url; el.volume=L.ayar.seviye; el.playbackRate=L.ayar.hiz; const c=()=>el.play().catch(()=>{ if(!iptal) yazili(); }); L.dunya.dur?S.devamda=c:c(); } }
  const r=await p; if(bitir===benim) bitir=null; return r; },
 sus(){ if(bitir){ const b=bitir; bitir=null; b(); } },
 durakla(v){ if(!el) return; if(v) el.pause(); else if(S.devamda){ S.devamda(); S.devamda=null; } else if(bitir&&el.src&&!el.ended) el.play().catch(()=>{}); },
 fx(ad){ if(!ctx||!L.ayar.efekt) return; const t=ctx.currentTime, v=L.ayar.seviye*.5; ana.gain.value=v;
  const ton=(f,b,s,g=.3,tip='sine',f2)=>{ const o=ctx.createOscillator(), k=ctx.createGain(); o.type=tip; o.frequency.setValueAtTime(f,t+b); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+b+s); k.gain.setValueAtTime(.0001,t+b); k.gain.exponentialRampToValueAtTime(g,t+b+.015); k.gain.exponentialRampToValueAtTime(.0001,t+b+s); o.connect(k).connect(ana); o.start(t+b); o.stop(t+b+s+.05); };
  const gur=(s,f,q,g=.3,f2,b=0)=>{ const n=ctx.sampleRate*s|0, bf=ctx.createBuffer(1,n,ctx.sampleRate), d=bf.getChannelData(0); for(let i=0;i<n;i++) d[i]=Math.random()*2-1; const o=ctx.createBufferSource(); o.buffer=bf; const h=ctx.createBiquadFilter(); h.type='bandpass'; h.frequency.setValueAtTime(f,t+b); if(f2) h.frequency.linearRampToValueAtTime(f2,t+b+s); h.Q.value=q; const k=ctx.createGain(); k.gain.setValueAtTime(.0001,t+b); k.gain.linearRampToValueAtTime(g,t+b+Math.min(.08,s*.3)); k.gain.linearRampToValueAtTime(.0001,t+b+s); o.connect(h).connect(k).connect(ana); o.start(t+b); };
  ({ tik:()=>ton(900,0,.07,.25,'triangle'), tak:()=>{ ton(140,0,.18,.6,'triangle',70); gur(.08,300,1,.4); }, dok:()=>{ gur(1.2,700,1.2,.35,1500); for(let i=0;i<7;i++) ton(420+Math.random()*500,i*.14,.09,.12,'sine',900); }, damla:()=>ton(700,0,.09,.35,'sine',1500), blop:()=>ton(260,0,.2,.4,'sine',620), cakmak:()=>{ gur(.07,3500,2,.6); gur(.6,500,.8,.3,250,.1); }, cos:()=>gur(.9,3800,.7,.35,1800), puf:()=>gur(.35,500,.8,.4,200), ruzgar:()=>gur(3,350,2.2,.6,800), ezil:()=>{ for(let i=0;i<6;i++) gur(.06,900+Math.random()*1600,3,.8,0,i*.07+Math.random()*.04); }, pat:()=>{ gur(.5,200,.5,1.6,80); ton(100,0,.4,1,'square',40); }, cam:()=>{ for(let i=0;i<6;i++) ton(2200+Math.random()*2600,i*.05,.2,.2,'triangle'); }, fiskiye:()=>gur(3,1200,1,.35,2200), kopur:()=>gur(1.6,2600,.8,.3,1200), oldu:()=>[523,659,784,1047].forEach((f,i)=>ton(f,i*.1,.3,.25,'triangle')), hata:()=>{ ton(260,0,.22,.3,'triangle',200); ton(200,.18,.35,.3,'triangle',150); } })[ad]?.(); }
};
})();
