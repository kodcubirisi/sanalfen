/* Araç tanıtımları. parca: [anahtar, ad, açıklama]; anahtar, 3B modeldeki parçanın adıdır. */
window.L = window.L || {};
L.araclar = [
{id:'beher',ad:'Beher',tur:'Cam kap',is:'Sıvıları karıştırmak ve ısıtmak',
 ne:'Beher, sıvıları koymak, karıştırmak ve ısıtmak için kullandığımız geniş ağızlı cam kaptır.',dikkat:'Üzerindeki çizgiler yaklaşık değer gösterir. Kesin ölçüm için mezür kullan.',
 parca:[['agiz','Dökme ağzı','Sıvıyı taşırmadan dökmemizi sağlayan küçük oluk.'],['govde','Geniş gövde','Baget ile rahat karıştırma yapmamıza izin verir.'],['cizgi','Hacim çizgileri','İçindeki sıvının yaklaşık hacmini gösterir.']]},
{id:'erlen',ad:'Erlenmayer',tur:'Cam kap',is:'Sıvıyı sıçratmadan çalkalamak',
 ne:'Erlenmayer, sıvıları dökmeden çalkalamak için kullanılan koni biçiminde bir kaptır.',dikkat:'Ağzı kapalıyken ısıtma, basınç artar ve patlayabilir.',
 parca:[['boyun','Dar boyun','Çalkalarken sıvının dışarı sıçramasını önler, tıpa takılabilir.'],['govde','Konik gövde','Geniş tabanı sayesinde devrilmeden durur.'],['cizgi','Hacim çizgileri','Yaklaşık hacmi gösterir.']]},
{id:'joje',ad:'Balon joje',tur:'Cam kap',is:'Belirli hacimde çözelti hazırlamak',
 ne:'Balon joje, belirli hacimde çözelti hazırlamak için kullanılan uzun boyunlu cam balondur.',dikkat:'Balon joje ısıtılmaz, hacmi bozulur.',
 parca:[['boyun','Uzun boyun','Seviyeyi hassas görmemizi sağlar.'],['halka','Ölçü çizgisi','Sıvı tam bu çizgiye gelince hacim doğrudur.'],['govde','Yuvarlak gövde','Çözeltinin iyice karışmasını kolaylaştırır.']]},
{id:'mezur',ad:'Dereceli silindir (mezür)',tur:'Ölçme',is:'Sıvının hacmini ölçmek',
 ne:'Dereceli silindir, yani mezür, sıvıların hacmini ölçer.',dikkat:'Okurken gözünü sıvının yüzeyiyle aynı hizaya getir.',
 parca:[['cizgi','Dereceler','Her çizgi belirli bir mililitreyi gösterir.'],['govde','İnce silindir gövde','Dar olduğu için küçük hacim farkları bile görünür.'],['taban','Geniş taban','Uzun gövdenin devrilmesini önler.']]},
{id:'tup',ad:'Deney tüpü ve tüplük',tur:'Cam kap',is:'Az miktarda maddeyle deney yapmak',
 ne:'Deney tüpü az miktarda maddeyle çalışmak için, tüplük ise tüpleri dik tutmak için kullanılır.',dikkat:'Tüpü ısıtırken ağzını kimseye doğru tutma.',
 parca:[['tup','Cam tüp','Dibi yuvarlaktır, bu yüzden kendi başına ayakta duramaz.'],['tupluk','Tüplük','Tüpleri dik ve sıralı tutar.']]},
{id:'damlalik',ad:'Damlalık',tur:'Aktarma',is:'Sıvıyı damla damla aktarmak',
 ne:'Damlalık, sıvıları damla damla aktarmaya yarar.',dikkat:'Her madde için ayrı damlalık kullan, maddeler birbirine karışmasın.',
 parca:[['lastik','Lastik başlık','Sıkınca hava çıkar, bırakınca sıvı içeri dolar.'],['govde','Cam boru','Çekilen sıvı burada durur.'],['uc','İnce uç','Sıvının damla damla akmasını sağlar.']]},
{id:'huni',ad:'Huni',tur:'Aktarma',is:'Sıvıyı dar ağızlı kaba aktarmak veya süzmek',
 ne:'Huni, sıvıyı dar ağızlı kaba dökmeye ve süzgeç kâğıdıyla karışımları süzmeye yarar.',dikkat:'Huniyi kaba tam yapıştırma, havanın çıkacağı küçük bir aralık bırak.',
 parca:[['koni','Geniş koni','Dökülen sıvıyı toplar, süzgeç kâğıdı buraya konur.'],['sap','İnce boru','Sıvıyı kabın içine yönlendirir.']]},
{id:'ocak',ad:'İspirto ocağı',tur:'Isıtma',is:'Maddeleri alevle ısıtmak',
 ne:'İspirto ocağı, küçük bir alevle ısıtma yapmamızı sağlar.',dikkat:'Alevi üfleyerek söndürme, kapağını üstüne kapat.',
 parca:[['kapak','Kapak','Alevin havasını keserek onu güvenle söndürür.'],['fitil','Fitil','İspirtoyu yukarı çeker ve ucunda alev oluşur.'],['hazne','Hazne','Yanıcı ispirto burada durur. Yarısından çok, dörtte üçünden az doldurulur.']]},
{id:'sacayagi',ad:'Sacayağı ve ısıtma teli',tur:'Isıtma',is:'Kabı alevin üstünde güvenle tutmak',
 ne:'Sacayağı kabı alevin üstünde taşır, üstündeki tel ise ısıyı her yere eşit dağıtır.',dikkat:'Isıtmadan sonra uzun süre sıcak kalır, hemen dokunma.',
 parca:[['tel','Isıtma teli','Isıyı dağıtır, camın tek noktadan ısınıp çatlamasını önler.'],['halka','Üst halka','Teli ve kabı taşır.'],['ayak','Üç ayak','Üç ayak olduğu için eğri masada bile sallanmaz.']]},
{id:'statif',ad:'Destek çubuğu ve kıskaç',tur:'Destek',is:'Cam malzemeyi yüksekte sabit tutmak',
 ne:'Destek çubuğu ve kıskaç, cam malzemeyi istediğimiz yükseklikte sabit tutar.',dikkat:'Kıskacı camı kıracak kadar sıkma.',
 parca:[['cubuk','Dik çubuk','Kıskacı istediğin yüksekliğe ayarlarsın.'],['kiskac','Kıskaç','Tüpü ya da balonu kavrar.'],['vida','Bağlama parçası','Kıskacı çubuğa sabitleyen vidalı parçadır.'],['taban','Ağır taban','Düzeneğin devrilmesini önler.']]},
{id:'termometre',ad:'Termometre',tur:'Ölçme',is:'Sıcaklığı ölçmek',
 ne:'Termometre, maddelerin sıcaklığını ölçer. Birimi derece selsiyustur.',dikkat:'Haznesini kabın dibine değdirme, yanlış ölçersin.',
 parca:[['hazne','Hazne','İçindeki renkli sıvı ısınınca genleşir.'],['sutun','İnce sıvı sütunu','Genleşen sıvı burada yükselir.'],['cizgi','Dereceler','Sıvının ulaştığı çizgi sıcaklığı gösterir.']]},
{id:'terazi',ad:'Eşit kollu terazi',tur:'Ölçme',is:'Kütleyi ölçmek',
 ne:'Eşit kollu terazi, kütleyi ölçer. Birimi gram veya kilogramdır.',dikkat:'Ölçümden önce kefeler boşken ibrenin ortada olduğuna bak.',
 parca:[['kol','Eşit kollar','İki kol eşit uzunluktadır, ağır taraf aşağı iner.'],['kefe','Kefeler','Birine cisim, diğerine kütlesi bilinen ağırlıklar konur.'],['ibre','İbre','Ortada durunca iki tarafın kütlesi eşittir.'],['taban','Taban','Terazinin düz durmasını sağlar.']]},
{id:'dinamometre',ad:'Dinamometre',tur:'Ölçme',is:'Kuvveti veya ağırlığı ölçmek',
 ne:'Dinamometre, kuvveti ve ağırlığı ölçer. Birimi nevtondur.',dikkat:'Ölçebileceğinden ağır cisim asma, yayı bozulur.',
 parca:[['halka','Üst halka','Aleti elinle veya askıyla buradan tutarsın.'],['yay','Yay','Çekilince uzar, kuvvet ne kadar büyükse o kadar uzar.'],['cizgi','Nevton çizgileri','Göstergenin geldiği yer kuvveti gösterir.'],['kanca','Kanca','Ölçülecek cisim buraya asılır.']]},
{id:'mikroskop',ad:'Işık mikroskobu',tur:'Gözlem',is:'Gözle görülmeyen canlıları büyütmek',
 ne:'Işık mikroskobu, çıplak gözle göremediğimiz küçük varlıkları büyütür.',dikkat:'Mikroskobu bir elinle kolundan, bir elinle altından tutarak taşı.',
 parca:[['oküler','Oküler','Gözümüzle baktığımız mercektir.'],['objektif','Objektif','İncelenen maddeye yakın olan mercektir, görüntüyü büyütür.'],['tabla','Tabla','İncelenecek preparat buraya konur.'],['ayar','Ayar düğmeleri','Görüntüyü netleştirir.'],['isik','Işık kaynağı','Preparatı alttan aydınlatır.'],['kol','Kol','Mikroskobu taşırken buradan tutarız.']]},
{id:'buyutec',ad:'Büyüteç',tur:'Gözlem',is:'Küçük ayrıntıları yakından görmek',
 ne:'Büyüteç, küçük ayrıntıları büyük göstermeye yarar.',dikkat:'Büyüteçle güneşe bakma, kuru yaprakların üstünde bırakma.',
 parca:[['mercek','Mercek','Ortası kalın, kenarı ince camdır. Görüntüyü büyütür.'],['cerceve','Çerçeve','Merceği çizilmeye ve kırılmaya karşı korur.'],['sap','Sap','Büyüteci buradan tutarız.']]},
{id:'uboru',ad:'U borusu',tur:'Ölçme',is:'Basınç farkını görmek',
 ne:'U borusu, iki kolundaki sıvı seviyesiyle basınç farkını gösterir.',dikkat:'Renkli su kullan, seviye daha kolay okunur.',
 parca:[['boru','U biçimli cam boru','İki kolu alttan birleşiktir.'],['sivi','Renkli sıvı','Basınç eşitse iki kolda aynı seviyede durur.'],['hortum','Bağlantı hortumu','Ölçülecek basıncı boruya taşır.']]},
{id:'siringa',ad:'Şırınga',tur:'Aktarma',is:'Sıvıyı ölçülü çekip itmek',
 ne:'Şırınga, sıvıyı ölçülü biçimde çekip itmemizi sağlar. Laboratuvarda iğnesiz kullanılır.',dikkat:'Şırıngayı kimseye doğru tutma.',
 parca:[['piston','Piston','Çekince iç basınç düşer ve sıvı dolar.'],['govde','Dereceli gövde','Üzerindeki çizgiler hacmi gösterir.'],['uc','Uç','Hortum veya kap buraya bağlanır.']]},
{id:'masa',ad:'Tahta maşa',tur:'Destek',is:'Sıcak deney tüpünü tutmak',
 ne:'Tahta maşa, ısınan deney tüpünü elimiz yanmadan tutmamızı sağlar.',dikkat:'Tüpü ağzına yakın yerden kavra.',
 parca:[['kol','Tahta kollar','Tahta ısıyı kötü iletir, elin yanmaz.'],['yay','Yay','Maşanın tüpü sıkıca kavramasını sağlar.']]},
{id:'baget',ad:'Baget ve spatül',tur:'Aktarma',is:'Karıştırmak ve katı madde almak',
 ne:'Baget sıvıları karıştırmaya, spatül ise katı maddeleri almaya yarar.',dikkat:'Termometreyle karıştırma, baget kullan.',
 parca:[['baget','Cam baget','Sıvıyı karıştırır ve dökerken sıvıya yol gösterir.'],['spatul','Metal spatül','Toz maddeleri küçük miktarda alır.']]},
{id:'havan',ad:'Havan ve tokmağı',tur:'Hazırlama',is:'Katı maddeleri ezip toz yapmak',
 ne:'Havan, katı maddeleri ezip toz haline getirmeye yarar.',dikkat:'Bilmediğin maddeyi havanda dövme, bazıları patlayabilir.',
 parca:[['kase','Porselen kâse','İçindeki pürüzlü yüzey ezmeyi kolaylaştırır.'],['tokmak','Tokmak','Maddeyi bastırıp döndürerek ezer.']]},
{id:'petri',ad:'Petri kabı',tur:'Cam kap',is:'Tohum ve mikroorganizma yetiştirmek',
 ne:'Petri kabı, tohum çimlendirmek ve mikroorganizma yetiştirmek için kullanılan yassı kaptır.',dikkat:'Küf veya bakteri üretilmiş kabın kapağını açma.',
 parca:[['kapak','Kapak','İçeriyi tozdan ve mikroplardan korur.'],['taban','Taban','Örnek buraya yerleştirilir.']]},
{id:'gozluk',ad:'Koruyucu gözlük ve eldiven',tur:'Güvenlik',is:'Gözü ve eli korumak',
 ne:'Koruyucu gözlük ve eldiven, sıçrayan maddelerden gözümüzü ve elimizi korur.',dikkat:'Deney bitene kadar çıkarma, eldivenli elini yüzüne sürme.',
 parca:[['cam','Şeffaf siper','Sıçrayan damlaları durdurur.'],['bant','Lastik bant','Gözlüğü başında sabit tutar.'],['eldiven','Eldiven','Asit, baz ve boyaların cilde değmesini önler.']]}
];
/* Serbest laboratuvar: keşifler ve uyarılar */
L.kesifler = [
 ['gaz','Köpüren karışım','Köpürdü! Asit ile çamaşır sodası ya da karbonat birleşince karbondioksit gazı çıktı.'],
 ['balon','Balonu gazla şişir','Balon kendi kendine şişti! Kabın içinde çıkan gaz balonu doldurdu.'],
 ['pembe','Pembe baz','Fenolftalein pembeye döndü. Demek ki bu karışım baz.'],
 ['kirmizi','Kırmızı asit','Metil oranj kırmızı oldu. Demek ki bu karışım asit.'],
 ['lahanaP','Pembe lahana suyu','Mor lahana suyu pembeleşti, ortam asidik.'],
 ['lahanaY','Yeşil lahana suyu','Mor lahana suyu yeşillendi, ortam bazik.'],
 ['notr','Nötrleşme','Asit ile baz birbirini dengeledi. Karışım artık nötre çok yakın.'],
 ['kat2','İki katlı sıvı','İki sıvı birbirine karışmadı, yoğunluğu küçük olan üstte kaldı.'],
 ['kat3','Üç katlı kule','Tebrikler! Üç katlı bir yoğunluk kulesi yaptın.'],
 ['kaynama','Kaynayan su','Su kaynadı. Kaynarken sıcaklığı artık yükselmiyor.'],
 ['erime','Eriyen buz','Buz eridi ve karışımın sıcaklığını düşürdü.'],
 ['cozunme','Kaybolan tuz','Karıştırınca tuz gözden kayboldu. Yok olmadı, suda çözündü.']
];
L.uyarilar = {
 alkolAtes:'Dikkat! İspirto yanıcıdır, alevle ısıtılmaz. Gerçek laboratuvarda bu yangın çıkarırdı.',
 bosIsitma:'Kap boşken ısıtılmaz. Cam çatlayabilir.',
 mezurIsitma:'Mezür ısıtılmaz. Isınan camın ölçüsü bozulur, kap çatlayabilir.',
 doldu:'Kap doldu. Taşırmadan önce boşalt.',
 balonIsitma:'Ağzı balonla kapalı kabı ısıtıyorsun. Balon şişer, çok ısıtırsan patlar.',
 kariskanYag:'Ne kadar karıştırırsan karıştır, yağ ile su yeniden ayrılır.'
};
L.arayuz = {
 hos:'Üç boyutlu fen laboratuvarımıza hoş geldin! Ben Elif Öğretmen.',
 deneyler:'Bir deney seç. Önce dersi izle, sonra deneyi kendin yap.',
 uygula:'Şimdi sıra sende. Yanlış yapmaktan korkma, her sonuç bize bir şey öğretir.',
 araclar:'Laboratuvar araçlarını tanıyalım. Bir araç seç ve parçalarını incele.',
 serbest:'Serbest laboratuvardasın. Kabını seç, maddeleri ekle ve ne olacağını gözle.',
 beklenen:'Beklenen buydu ve sen bunu başardın!',
 hatali:'Deneyde bazı yanlışlar var. Birlikte bakalım.',
 tehlike:'Sonuç doğru ama güvenlik kuralını atladın.',
 tamsinav:'Harika! Bütün soruları doğru bildin.',
 iyisinav:'İyi gidiyorsun. Yanlışlarına bir kez daha bak.',
 tekrarsinav:'Biraz daha çalışalım. Dersi yeniden izleyip tekrar dene.',
 dogru:'Doğru bildin!', yanlis:'Bu sefer olmadı.'
};
/* Sese dönüşecek bütün cümleleri [konuşan, metin, paket] olarak verir. Ses üretim aracı da bunu kullanır. */
L.tumSesler = function(){
 const s=[]; const e=(k,m,p)=>{ if(m) s.push([k,m,p]); };
 for(const d of L.deneyler){ const p='d-'+d.id;
  d.giris.forEach(x=>e(x[0],x[1],p));
  d.adimlar.forEach(a=>{ a.anlat.forEach(x=>e(x[0],x[1],p)); e('O',a.soru,p);
   if(a.sec) a.sec.forEach(o=>e('O',o[3],p)); else { e('O',a.kaydir.az,p); e('O',a.kaydir.cok,p); } });
  Object.values(d.sonuclar).forEach(m=>e('O',m,p)); d.sonDers.forEach(x=>e(x[0],x[1],p));
  e('O',d.neden,p); e('O',d.fayda,p); e('O',d.yanilgi,p); d.gunluk.forEach(g=>e('O',g[1],p)); d.sinav.forEach(q=>e('O',q[0],p));
 }
 L.araclar.forEach((a,i)=>{ const p='a-'+(1+Math.floor(i/6)); e('O',a.ne,p); e('O',a.dikkat,p); a.parca.forEach(x=>e('O',x[2],p)); });
 L.kesifler.forEach(k=>e('O',k[2],'ortak')); Object.values(L.uyarilar).forEach(m=>e('O',m,'ortak')); Object.values(L.arayuz).forEach(m=>e('O',m,'ortak'));
 return s;
};
L.sesAnahtari = function(k,m){ let h=5381, g=52711; const t=k+'|'+m; for(let i=0;i<t.length;i++){ const c=t.charCodeAt(i); h=((h*33)^c)>>>0; g=((g*31)+c)>>>0; } return h.toString(36)+g.toString(36); };
