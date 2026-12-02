const dictionaryWords=[
{de:"sein",fa:"بودن",type:"فعل",kind:"verb",present:"ich bin · du bist · er/sie ist · wir sind",past:"ich war · du warst · er/sie war · wir waren",perfect:"ich bin gewesen",future:"ich werde sein"},
{de:"haben",fa:"داشتن",type:"فعل",kind:"verb",present:"ich habe · du hast · er/sie hat · wir haben",past:"ich hatte · du hattest · er/sie hatte",perfect:"ich habe gehabt",future:"ich werde haben"},
{de:"werden",fa:"شدن؛ فعل کمکی آینده",type:"فعل",kind:"verb",present:"ich werde · du wirst · er/sie wird · wir werden",past:"ich wurde · du wurdest · er/sie wurde",perfect:"ich bin geworden",future:"ich werde werden"},
{de:"machen",fa:"انجام دادن؛ ساختن",type:"فعل",kind:"verb",present:"ich mache · du machst · er/sie macht",past:"ich machte · du machtest · er/sie machte",perfect:"ich habe gemacht",future:"ich werde machen"},
{de:"gehen",fa:"رفتن",type:"فعل",kind:"verb",present:"ich gehe · du gehst · er/sie geht",past:"ich ging · du gingst · er/sie ging",perfect:"ich bin gegangen",future:"ich werde gehen"},
{de:"kommen",fa:"آمدن",type:"فعل",kind:"verb",present:"ich komme · du kommst · er/sie kommt",past:"ich kam · du kamst · er/sie kam",perfect:"ich bin gekommen",future:"ich werde kommen"},
{de:"wohnen",fa:"ساکن بودن",type:"فعل",kind:"verb",present:"ich wohne · du wohnst · er/sie wohnt",past:"ich wohnte · du wohntest · er/sie wohnte",perfect:"ich habe gewohnt",future:"ich werde wohnen"},
{de:"lernen",fa:"یاد گرفتن",type:"فعل",kind:"verb",present:"ich lerne · du lernst · er/sie lernt",past:"ich lernte · du lerntest · er/sie lernte",perfect:"ich habe gelernt",future:"ich werde lernen"},
{de:"sprechen",fa:"صحبت کردن",type:"فعل",kind:"verb",present:"ich spreche · du sprichst · er/sie spricht",past:"ich sprach · du sprachst · er/sie sprach",perfect:"ich habe gesprochen",future:"ich werde sprechen"},
{de:"arbeiten",fa:"کار کردن",type:"فعل",kind:"verb",present:"ich arbeite · du arbeitest · er/sie arbeitet",past:"ich arbeitete · du arbeitetest · er/sie arbeitete",perfect:"ich habe gearbeitet",future:"ich werde arbeiten"},
{de:"essen",fa:"غذا خوردن",type:"فعل",kind:"verb",present:"ich esse · du isst · er/sie isst",past:"ich aß · du aßest · er/sie aß",perfect:"ich habe gegessen",future:"ich werde essen"},
{de:"trinken",fa:"نوشیدن",type:"فعل",kind:"verb",present:"ich trinke · du trinkst · er/sie trinkt",past:"ich trank · du trankst · er/sie trank",perfect:"ich habe getrunken",future:"ich werde trinken"},
{de:"kaufen",fa:"خریدن",type:"فعل",kind:"verb",present:"ich kaufe · du kaufst · er/sie kauft",past:"ich kaufte · du kauftest · er/sie kaufte",perfect:"ich habe gekauft",future:"ich werde kaufen"},
{de:"bezahlen",fa:"پرداخت کردن",type:"فعل",kind:"verb",present:"ich bezahle · du bezahlst · er/sie bezahlt",past:"ich bezahlte · du bezahltest · er/sie bezahlte",perfect:"ich habe bezahlt",future:"ich werde bezahlen"},
{de:"brauchen",fa:"نیاز داشتن",type:"فعل",kind:"verb",present:"ich brauche · du brauchst · er/sie braucht",past:"ich brauchte · du brauchtest · er/sie brauchte",perfect:"ich habe gebraucht",future:"ich werde brauchen"},
{de:"finden",fa:"پیدا کردن؛ یافتن",type:"فعل",kind:"verb",present:"ich finde · du findest · er/sie findet",past:"ich fand · du fandest · er/sie fand",perfect:"ich habe gefunden",future:"ich werde finden"},
{de:"geben",fa:"دادن",type:"فعل",kind:"verb",present:"ich gebe · du gibst · er/sie gibt",past:"ich gab · du gabst · er/sie gab",perfect:"ich habe gegeben",future:"ich werde geben"},
{de:"nehmen",fa:"گرفتن؛ برداشتن",type:"فعل",kind:"verb",present:"ich nehme · du nimmst · er/sie nimmt",past:"ich nahm · du nahmst · er/sie nahm",perfect:"ich habe genommen",future:"ich werde nehmen"},
{de:"sehen",fa:"دیدن",type:"فعل",kind:"verb",present:"ich sehe · du siehst · er/sie sieht",past:"ich sah · du sahst · er/sie sah",perfect:"ich habe gesehen",future:"ich werde sehen"},
{de:"fahren",fa:"رفتن با وسیله؛ رانندگی کردن",type:"فعل",kind:"verb",present:"ich fahre · du fährst · er/sie fährt",past:"ich fuhr · du fuhrst · er/sie fuhr",perfect:"ich bin gefahren",future:"ich werde fahren"},
{de:"lesen",fa:"خواندن",type:"فعل",kind:"verb",present:"ich lese · du liest · er/sie liest",past:"ich las · du lasest · er/sie las",perfect:"ich habe gelesen",future:"ich werde lesen"},
{de:"schreiben",fa:"نوشتن",type:"فعل",kind:"verb",present:"ich schreibe · du schreibst · er/sie schreibt",past:"ich schrieb · du schriebst · er/sie schrieb",perfect:"ich habe geschrieben",future:"ich werde schreiben"},
{de:"schlafen",fa:"خوابیدن",type:"فعل",kind:"verb",present:"ich schlafe · du schläfst · er/sie schläft",past:"ich schlief · du schliefst · er/sie schlief",perfect:"ich habe geschlafen",future:"ich werde schlafen"},
{de:"aufstehen",fa:"از خواب بیدار شدن؛ برخاستن",type:"فعل جداشدنی",kind:"verb",present:"ich stehe auf · du stehst auf · er/sie steht auf",past:"ich stand auf · du standest auf · er/sie stand auf",perfect:"ich bin aufgestanden",future:"ich werde aufstehen"},
{de:"anrufen",fa:"تلفن کردن",type:"فعل جداشدنی",kind:"verb",present:"ich rufe an · du rufst an · er/sie ruft an",past:"ich rief an · du riefst an · er/sie rief an",perfect:"ich habe angerufen",future:"ich werde anrufen"},
{de:"helfen",fa:"کمک کردن",type:"فعل",kind:"verb",present:"ich helfe · du hilfst · er/sie hilft",past:"ich half · du halfst · er/sie half",perfect:"ich habe geholfen",future:"ich werde helfen"},
{de:"können",fa:"توانستن",type:"فعل مُدال",kind:"verb",present:"ich kann · du kannst · er/sie kann · wir können",past:"ich konnte · du konntest · er/sie konnte",perfect:"ich habe gekonnt",future:"ich werde können"},
{de:"müssen",fa:"مجبور بودن؛ باید",type:"فعل مُدال",kind:"verb",present:"ich muss · du musst · er/sie muss · wir müssen",past:"ich musste · du musstest · er/sie musste",perfect:"ich habe gemusst",future:"ich werde müssen"},
{de:"wollen",fa:"خواستن",type:"فعل مُدال",kind:"verb",present:"ich will · du willst · er/sie will · wir wollen",past:"ich wollte · du wolltest · er/sie wollte",perfect:"ich habe gewollt",future:"ich werde wollen"},
{de:"möchten",fa:"خواستن مؤدبانه",type:"فعل مُدال",kind:"verb",present:"ich möchte · du möchtest · er/sie möchte · wir möchten",past:"ich wollte (معادل رایج در گذشته)",perfect:"— (در A1 معمولاً با wollte بیان می‌شود)",future:"ich werde gern ... möchten (کم‌کاربرد)"},
{de:"fragen",fa:"پرسیدن",type:"فعل",kind:"verb",present:"ich frage · du fragst · er/sie fragt",past:"ich fragte · du fragtest · er/sie fragte",perfect:"ich habe gefragt",future:"ich werde fragen"},
{de:"antworten",fa:"پاسخ دادن",type:"فعل",kind:"verb",present:"ich antworte · du antwortest · er/sie antwortet",past:"ich antwortete · du antwortetest · er/sie antwortete",perfect:"ich habe geantwortet",future:"ich werde antworten"},
{de:"der Mensch",fa:"انسان",type:"اسم",kind:"noun",article:"der",plural:"die Menschen",example:"Der Mensch lernt."},
{de:"die Familie",fa:"خانواده",type:"اسم",kind:"noun",article:"die",plural:"die Familien",example:"Meine Familie ist groß."},
{de:"das Haus",fa:"خانه",type:"اسم",kind:"noun",article:"das",plural:"die Häuser",example:"Das Haus ist schön."},
{de:"die Wohnung",fa:"آپارتمان؛ محل سکونت",type:"اسم",kind:"noun",article:"die",plural:"die Wohnungen",example:"Meine Wohnung ist klein."},
{de:"die Arbeit",fa:"کار",type:"اسم",kind:"noun",article:"die",plural:"die Arbeiten",example:"Ich gehe zur Arbeit."},
{de:"der Beruf",fa:"شغل؛ حرفه",type:"اسم",kind:"noun",article:"der",plural:"die Berufe",example:"Was ist dein Beruf?"},
{de:"die Schule",fa:"مدرسه",type:"اسم",kind:"noun",article:"die",plural:"die Schulen",example:"Die Schule beginnt um acht."},
{de:"das Essen",fa:"غذا",type:"اسم",kind:"noun",article:"das",plural:"die Essen",example:"Das Essen ist lecker."},
{de:"das Wasser",fa:"آب",type:"اسم",kind:"noun",article:"das",plural:"— (غیرقابل‌شمارش)",example:"Ich trinke Wasser."},
{de:"der Kaffee",fa:"قهوه",type:"اسم",kind:"noun",article:"der",plural:"die Kaffees",example:"Ich trinke einen Kaffee."},
{de:"die Zeit",fa:"زمان",type:"اسم",kind:"noun",article:"die",plural:"die Zeiten",example:"Ich habe heute keine Zeit."},
{de:"der Tag",fa:"روز",type:"اسم",kind:"noun",article:"der",plural:"die Tage",example:"Heute ist ein schöner Tag."},
{de:"die Woche",fa:"هفته",type:"اسم",kind:"noun",article:"die",plural:"die Wochen",example:"Eine Woche hat sieben Tage."},
{de:"das Jahr",fa:"سال",type:"اسم",kind:"noun",article:"das",plural:"die Jahre",example:"Ein Jahr hat zwölf Monate."},
{de:"die Stadt",fa:"شهر",type:"اسم",kind:"noun",article:"die",plural:"die Städte",example:"Die Stadt ist groß."},
{de:"der Bahnhof",fa:"ایستگاه قطار",type:"اسم",kind:"noun",article:"der",plural:"die Bahnhöfe",example:"Ich bin am Bahnhof."},
{de:"der Zug",fa:"قطار",type:"اسم",kind:"noun",article:"der",plural:"die Züge",example:"Der Zug kommt gleich."},
{de:"das Auto",fa:"خودرو",type:"اسم",kind:"noun",article:"das",plural:"die Autos",example:"Das Auto ist neu."},
{de:"der Freund",fa:"دوست مذکر",type:"اسم",kind:"noun",article:"der",plural:"die Freunde",example:"Mein Freund heißt Ali."},
{de:"die Frage",fa:"پرسش",type:"اسم",kind:"noun",article:"die",plural:"die Fragen",example:"Ich habe eine Frage."},
{de:"die Sprache",fa:"زبان",type:"اسم",kind:"noun",article:"die",plural:"die Sprachen",example:"Deutsch ist eine Sprache."},
{de:"gut",fa:"خوب",type:"صفت",kind:"adj",compare:"gut → besser → am besten"},
{de:"groß",fa:"بزرگ",type:"صفت",kind:"adj",compare:"groß → größer → am größten"},
{de:"klein",fa:"کوچک",type:"صفت",kind:"adj",compare:"klein → kleiner → am kleinsten"},
{de:"schön",fa:"زیبا",type:"صفت",kind:"adj",compare:"schön → schöner → am schönsten"},
{de:"teuer",fa:"گران",type:"صفت",kind:"adj",compare:"teuer → teurer → am teuersten"},
{de:"kalt",fa:"سرد",type:"صفت",kind:"adj",compare:"kalt → kälter → am kältesten"}

{de:"bleiben",fa:"ماندن",type:"فعل",kind:"verb",present:"ich bleibe · du bleibst · er/sie bleibt",past:"ich blieb · du bliebst · er/sie blieb",perfect:"ich bin geblieben",future:"ich werde bleiben"},
{de:"bringen",fa:"آوردن",type:"فعل",kind:"verb",present:"ich bringe · du bringst · er/sie bringt",past:"ich brachte · du brachtest · er/sie brachte",perfect:"ich habe gebracht",future:"ich werde bringen"},
{de:"denken",fa:"فکر کردن",type:"فعل",kind:"verb",present:"ich denke · du denkst · er/sie denkt",past:"ich dachte · du dachtest · er/sie dachte",perfect:"ich habe gedacht",future:"ich werde denken"},
{de:"wissen",fa:"دانستن",type:"فعل",kind:"verb",present:"ich weiß · du weißt · er/sie weiß",past:"ich wusste · du wusstest · er/sie wusste",perfect:"ich habe gewusst",future:"ich werde wissen"},
{de:"dürfen",fa:"اجازه داشتن",type:"فعل مُدال",kind:"verb",present:"ich darf · du darfst · er/sie darf",past:"ich durfte · du durftest · er/sie durfte",perfect:"ich habe gedurft",future:"ich werde dürfen"},
{de:"mögen",fa:"دوست داشتن؛ میل داشتن",type:"فعل مُدال",kind:"verb",present:"ich mag · du magst · er/sie mag",past:"ich mochte · du mochtest · er/sie mochte",perfect:"ich habe gemocht",future:"ich werde mögen"},
{de:"suchen",fa:"جست‌وجو کردن",type:"فعل",kind:"verb",present:"ich suche · du suchst · er/sie sucht",past:"ich suchte · du suchtest · er/sie suchte",perfect:"ich habe gesucht",future:"ich werde suchen"},
{de:"hören",fa:"شنیدن؛ گوش دادن",type:"فعل",kind:"verb",present:"ich höre · du hörst · er/sie hört",past:"ich hörte · du hörtest · er/sie hörte",perfect:"ich habe gehört",future:"ich werde hören"},
{de:"spielen",fa:"بازی کردن؛ نواختن",type:"فعل",kind:"verb",present:"ich spiele · du spielst · er/sie spielt",past:"ich spielte · du spieltest · er/sie spielte",perfect:"ich habe gespielt",future:"ich werde spielen"},
{de:"kochen",fa:"آشپزی کردن؛ جوشاندن",type:"فعل",kind:"verb",present:"ich koche · du kochst · er/sie kocht",past:"ich kochte · du kochtest · er/sie kochte",perfect:"ich habe gekocht",future:"ich werde kochen"},
{de:"öffnen",fa:"باز کردن",type:"فعل",kind:"verb",present:"ich öffne · du öffnest · er/sie öffnet",past:"ich öffnete · du öffnetest · er/sie öffnete",perfect:"ich habe geöffnet",future:"ich werde öffnen"},
{de:"schließen",fa:"بستن",type:"فعل",kind:"verb",present:"ich schließe · du schließt · er/sie schließt",past:"ich schloss · du schlossest · er/sie schloss",perfect:"ich habe geschlossen",future:"ich werde schließen"},
{de:"verstehen",fa:"فهمیدن",type:"فعل",kind:"verb",present:"ich verstehe · du verstehst · er/sie versteht",past:"ich verstand · du verstandest · er/sie verstand",perfect:"ich habe verstanden",future:"ich werde verstehen"},
{de:"treffen",fa:"ملاقات کردن؛ برخورد کردن",type:"فعل",kind:"verb",present:"ich treffe · du triffst · er/sie trifft",past:"ich traf · du trafst · er/sie traf",perfect:"ich habe getroffen",future:"ich werde treffen"},
{de:"bekommen",fa:"دریافت کردن؛ گرفتن",type:"فعل",kind:"verb",present:"ich bekomme · du bekommst · er/sie bekommt",past:"ich bekam · du bekamst · er/sie bekam",perfect:"ich habe bekommen",future:"ich werde bekommen"},
{de:"vergessen",fa:"فراموش کردن",type:"فعل",kind:"verb",present:"ich vergesse · du vergisst · er/sie vergisst",past:"ich vergaß · du vergaßest · er/sie vergaß",perfect:"ich habe vergessen",future:"ich werde vergessen"},
{de:"warten",fa:"منتظر ماندن",type:"فعل",kind:"verb",present:"ich warte · du wartest · er/sie wartet",past:"ich wartete · du wartetest · er/sie wartete",perfect:"ich habe gewartet",future:"ich werde warten"},
{de:"reisen",fa:"سفر کردن",type:"فعل",kind:"verb",present:"ich reise · du reist · er/sie reist",past:"ich reiste · du reistest · er/sie reiste",perfect:"ich bin gereist",future:"ich werde reisen"},
{de:"einkaufen",fa:"خرید کردن",type:"فعل جداشدنی",kind:"verb",present:"ich kaufe ein · du kaufst ein · er/sie kauft ein",past:"ich kaufte ein · du kauftest ein · er/sie kaufte ein",perfect:"ich habe eingekauft",future:"ich werde einkaufen"},
{de:"anfangen",fa:"شروع کردن",type:"فعل جداشدنی",kind:"verb",present:"ich fange an · du fängst an · er/sie fängt an",past:"ich fing an · du fingst an · er/sie fing an",perfect:"ich habe angefangen",future:"ich werde anfangen"},
{de:"der Tisch",fa:"میز",type:"اسم",kind:"noun",article:"der",plural:"die Tische",example:"Der Tisch ist groß."},
{de:"der Stuhl",fa:"صندلی",type:"اسم",kind:"noun",article:"der",plural:"die Stühle",example:"Der Stuhl ist bequem."},
{de:"das Zimmer",fa:"اتاق",type:"اسم",kind:"noun",article:"das",plural:"die Zimmer",example:"Mein Zimmer ist hell."},
{de:"die Küche",fa:"آشپزخانه",type:"اسم",kind:"noun",article:"die",plural:"die Küchen",example:"Die Küche ist sauber."},
{de:"das Bad",fa:"حمام؛ سرویس بهداشتی",type:"اسم",kind:"noun",article:"das",plural:"die Bäder",example:"Das Bad ist klein."},
{de:"der Schlüssel",fa:"کلید",type:"اسم",kind:"noun",article:"der",plural:"die Schlüssel",example:"Wo ist mein Schlüssel?"},
{de:"die Tür",fa:"در",type:"اسم",kind:"noun",article:"die",plural:"die Türen",example:"Die Tür ist offen."},
{de:"das Fenster",fa:"پنجره",type:"اسم",kind:"noun",article:"das",plural:"die Fenster",example:"Das Fenster ist offen."},
{de:"der Einkauf",fa:"خرید؛ خریدهای انجام‌شده",type:"اسم",kind:"noun",article:"der",plural:"die Einkäufe",example:"Der Einkauf ist teuer."},
{de:"das Geld",fa:"پول",type:"اسم",kind:"noun",article:"das",plural:"— (غیرقابل‌شمارش)",example:"Ich brauche Geld."},
{de:"der Preis",fa:"قیمت",type:"اسم",kind:"noun",article:"der",plural:"die Preise",example:"Der Preis ist gut."},
{de:"die Familie",fa:"خانواده",type:"اسم",kind:"noun",article:"die",plural:"die Familien",example:"Meine Familie ist nett."},
{de:"das Kind",fa:"کودک",type:"اسم",kind:"noun",article:"das",plural:"die Kinder",example:"Das Kind spielt."},
{de:"der Arzt",fa:"پزشک مرد",type:"اسم",kind:"noun",article:"der",plural:"die Ärzte",example:"Der Arzt arbeitet heute."},
{de:"die Ärztin",fa:"پزشک زن",type:"اسم",kind:"noun",article:"die",plural:"die Ärztinnen",example:"Die Ärztin ist freundlich."},
{de:"der Termin",fa:"قرار ملاقات؛ وقت",type:"اسم",kind:"noun",article:"der",plural:"die Termine",example:"Ich habe morgen einen Termin."},
{de:"die Straße",fa:"خیابان",type:"اسم",kind:"noun",article:"die",plural:"die Straßen",example:"Die Straße ist lang."},
{de:"die Haltestelle",fa:"ایستگاه اتوبوس یا تراموا",type:"اسم",kind:"noun",article:"die",plural:"die Haltestellen",example:"Die Haltestelle ist dort."},
{de:"das Wetter",fa:"آب‌وهوا",type:"اسم",kind:"noun",article:"das",plural:"— (معمولاً بدون جمع)",example:"Das Wetter ist heute schön."},
{de:"der Monat",fa:"ماه",type:"اسم",kind:"noun",article:"der",plural:"die Monate",example:"Ein Jahr hat zwölf Monate."},
{de:"die Nachricht",fa:"پیام؛ خبر",type:"اسم",kind:"noun",article:"die",plural:"die Nachrichten",example:"Ich schreibe eine Nachricht."}

];


function searchWords(query){
 const el=document.getElementById("wordResults");if(!el)return;
 const q=(query||"").trim().toLocaleLowerCase();
 const pool=[...dictionaryWords,...allWords.map(w=>({de:w.de,fa:w.fa,type:"واژه",kind:"simple"}))];
 const unique=[...new Map(pool.map(w=>[w.de,w])).values()];
 const found=unique.filter(w=>!q||w.de.toLocaleLowerCase().includes(q)||w.fa.toLocaleLowerCase().includes(q)).slice(0,60);
 el.innerHTML=found.length?found.map(w=>{
  let details="";
  if(w.kind==="verb")details='<div class="dict-forms"><div><b>حال · Präsens</b><span dir="ltr">'+w.present+'</span></div><div><b>گذشته ساده · Präteritum</b><span dir="ltr">'+w.past+'</span></div><div><b>گذشته کامل · Perfekt</b><span dir="ltr">'+w.perfect+'</span></div><div><b>آینده · Futur I</b><span dir="ltr">'+w.future+'</span></div></div>';
  else if(w.kind==="noun")details='<div class="dict-forms"><div><b>حرف تعریف و جمع</b><span dir="ltr">'+w.article+' '+w.de+' → '+w.plural+'</span></div><div><b>مثال</b><span dir="ltr">'+w.example+'</span></div></div>';
  else if(w.kind==="adj")details='<div class="dict-forms"><div><b>مقایسه</b><span dir="ltr">'+w.compare+'</span></div></div>';
  return '<article class="dict-entry"><div class="dict-head"><div><strong dir="ltr">'+w.de+'</strong><small>'+w.fa+' · '+w.type+'</small></div><div><button class="tab" onclick="speak('+JSON.stringify(w.de).replace(/</g,'\\u003c')+')">🔊</button><button class="tab" title="شنیدن معنی فارسی" onclick="speakFa('+JSON.stringify(w.fa).replace(/</g,'\u003c')+')">🔊 FA</button><button class="tab" onclick="markDictionaryWord('+JSON.stringify(w.de).replace(/</g,'\\u003c')+')">مرور ✓</button></div></div>'+details+'</article>';
 }).join(""):'<p class="muted">واژه‌ای پیدا نشد. املای دیگری را امتحان کن.</p>';
}
function markDictionaryWord(word){if(!state.seen.includes(word))state.seen.push(word);save();searchWords(document.getElementById("wordSearch").value)}

