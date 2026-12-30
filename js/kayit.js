/* Öğrenci kayıtları ve ayarlar: yalnızca bu cihazda, tarayıcının deposunda tutulur */
(()=>{
const A='fenlab8'; let v; try{ v=JSON.parse(localStorage.getItem(A)); }catch(e){} v=v||{ogr:[],aktif:null,ayar:{}};
L.ayar=Object.assign({tema:'okul',ses:true,efekt:true,seviye:1,hiz:1,yazi:1,kalite:'oto'},v.ayar);
const yaz=()=>{ v.ayar=L.ayar; try{ localStorage.setItem(A,JSON.stringify(v)); }catch(e){} };
const K=L.kayit={ yaz, hepsi:()=>v.ogr, ben:()=>v.ogr.find(o=>o.id===v.aktif)||null,
 gir(ad,sinif){ ad=ad.trim(); let o=v.ogr.find(q=>q.ad.toLocaleLowerCase('tr')===ad.toLocaleLowerCase('tr')&&q.sinif===sinif); if(!o){ o={id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),ad,sinif,ilk:Date.now(),sure:0,deney:{},arac:{},aracSinav:[],kesif:{}}; v.ogr.push(o); } v.aktif=o.id; o.son=Date.now(); yaz(); return o; },
 cik(){ v.aktif=null; yaz(); }, sil(id){ v.ogr=v.ogr.filter(o=>o.id!==id); if(v.aktif===id) v.aktif=null; yaz(); },
 deney(id){ const o=K.ben()||{deney:{}}; return o.deney[id]||(o.deney[id]={izledi:0,deneme:[],sinav:[]}); },
 izledi(id){ K.deney(id).izledi++; yaz(); }, deneme(id,k){ K.deney(id).deneme.push({...k,t:Date.now()}); yaz(); }, sinav(id,d,n){ K.deney(id).sinav.push({d,n,t:Date.now()}); yaz(); },
 arac(id){ const o=K.ben(); if(o){ o.arac[id]=(o.arac[id]||0)+1; yaz(); } }, aracSinav(d,n){ const o=K.ben(); if(o){ o.aracSinav.push({d,n,t:Date.now()}); yaz(); } }, kesif(id){ const o=K.ben(); if(!o||o.kesif[id]) return false; o.kesif[id]=Date.now(); yaz(); return true; },
 ozet(o){ const d=Object.values(o.deney), en=q=>Math.max(0,...q.deneme.map(x=>x.puan)); const yap=d.filter(q=>q.deneme.length), bas=d.filter(q=>q.deneme.some(x=>x.ok)); const sn=d.flatMap(q=>q.sinav); return {izledi:d.filter(q=>q.izledi).length,yapti:yap.length,basardi:bas.length,deneme:d.reduce((a,q)=>a+q.deneme.length,0),puan:yap.length?Math.round(yap.reduce((a,q)=>a+en(q),0)/yap.length):0,sinav:sn.length?Math.round(100*sn.reduce((a,x)=>a+x.d,0)/sn.reduce((a,x)=>a+x.n,0)):null,arac:Object.keys(o.arac).length,aracS:o.aracSinav.length?Math.max(...o.aracSinav.map(x=>Math.round(100*x.d/x.n))):null,kesif:Object.keys(o.kesif).length}; }
};
setInterval(()=>{ const o=K.ben(); if(o&&!document.hidden){ o.sure+=10; yaz(); } },10000);
})();
