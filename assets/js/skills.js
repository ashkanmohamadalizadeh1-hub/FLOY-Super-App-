(function(){
"use strict";
const main=document.querySelector("main.wrap");
if(!main)return;
const header=main.querySelector(".top");
const footer=main.querySelector(".footer");
const oldNav=main.querySelector(".bottom-nav");
const legacy=document.createElement("div");
legacy.id="legacyContent";
[...main.children].forEach(node=>{
 if(node!==header&&node!==footer&&node!==oldNav)legacy.appendChild(node);
});
if(oldNav)oldNav.remove();
const nav=document.createElement("nav");
nav.id="holoySkillNav";
nav.setAttribute("aria-label","بخش‌های آموزش آلمانی");
const pages=document.createElement("div");
pages.id="holoyPages";
const defs=[
 ["Alphabet","الفبا","holoyPageAlphabet"],
 ["Vocabulary","واژگان","holoyPageVocabulary"],
 ["Conversation","مکالمه","holoyPageConversation"],
 ["Reading","خواندن","holoyPageReading"],
 ["Writing","نوشتن","holoyPageWriting"],
 ["Listening","شنیداری","holoyPageListening"],
 ["Grammar","گرامر","holoyPageGrammar"],
 ["Dictionary","دیکشنری","holoyPageDictionary"],
 ["Exams","آزمون‌ها","holoyPageExams"],
 ["Progress","کارنامه","holoyPageProgress"],
 ["Extras","بیشتر","holoyPageExtras"],
 ["Ausbildung","آوسبیلدونگ","holoyPageAusbildung"]
];
const pageMap={};
defs.forEach((d,i)=>{
 const b=document.createElement("button");
 b.type="button";b.className="holoy-tab";b.textContent=d[1];b.dataset.page=d[2];
 b.addEventListener("click",()=>showPage(d[2]));
 nav.appendChild(b);
 const p=document.createElement("section");
 p.className="holoy-page";p.id=d[2];p.setAttribute("aria-label",d[1]);
 pages.appendChild(p);pageMap[d[2]]=p;
});
// Keep the learning navigation and its first page directly below the brand header.
// This guarantees Alphabet is the first visible learning content on every fresh app open.
if(header&&header.parentNode===main){
 main.insertBefore(nav,header.nextSibling);
 main.insertBefore(pages,nav.nextSibling);
}else{
 main.insertBefore(nav,footer||null);
 main.insertBefore(pages,footer||null);
}
function heading(page,title,desc){
 const h=document.createElement("h2");h.className="holoy-page-title";h.textContent=title;page.appendChild(h);
 if(desc){const p=document.createElement("p");p.className="holoy-page-intro";p.textContent=desc;page.appendChild(p);}
}
function move(id,page){
 const el=document.getElementById(id);
 if(el)page.appendChild(el);
 return el;
}
function showPage(id){
 Object.values(pageMap).forEach(p=>p.classList.toggle("active",p.id===id));
 nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.page===id));
 try{sessionStorage.setItem("holoyActivePage",id);}catch(e){}
 window.scrollTo({top:0,behavior:"auto"});
}
const alphabetPage=pageMap.holoyPageAlphabet;
heading(alphabetPage,"قدم اول: الفبا و تلفظ آلمانی","اول صدای حروف را یاد بگیر؛ بعد وارد مکالمه و چهار مهارت اصلی شو.");
// Activate Alphabet immediately, before building the remaining lessons.
showPage("holoyPageAlphabet");
const alphabetIntro=document.createElement("div");
alphabetIntro.className="holoy-panel";
alphabetIntro.innerHTML="<h3>قبل از شروع</h3><p>روی بلندگوی هر حرف بزن تا نام حرف و یک واژه نمونه را به آلمانی بشنوی. حروف Ä، Ö، Ü و ß هم جداگانه تمرین می‌شوند.</p><button class=\"btn\" type=\"button\" id=\"playWholeAlphabet\">🔊 شنیدن الفبای کامل</button><p class=\"holoy-feedback\" id=\"alphabetStatus\" aria-live=\"polite\">اگر صدا پخش نشد، وضعیت تلفظ را در بخش امکانات بیشتر بررسی کن.</p>";
alphabetPage.appendChild(alphabetIntro);
const alphabet=[
 ["A","آ (آا)","Apfel","سیب"],["B","بِه","Ball","توپ"],["C","تسِه","Computer","رایانه"],["D","دِه","Danke","متشکرم"],["E","اِی کشیده","Elefant","فیل"],["F","اِف","Familie","خانواده"],["G","گِه","Guten Tag","روز بخیر"],["H","ها","Haus","خانه"],["I","ای کشیده","Insel","جزیره"],["J","یوت","Ja","بله"],["K","کا","Kind","کودک"],["L","اِل","Lampe","چراغ"],["M","اِم","Mutter","مادر"],["N","اِن","Name","نام"],["O","او کشیده","Oma","مادربزرگ"],["P","پِه","Papier","کاغذ"],["Q","کو","Quelle","چشمه؛ منبع"],["R","اِر (با ر آلمانی)","Radio","رادیو"],["S","اِس","Sonne","خورشید"],["T","تِه","Tisch","میز"],["U","او کشیده","Uhr","ساعت"],["V","فاو","Vater","پدر"],["W","وِه","Wasser","آب"],["X","ایکس","Xylophon","زیلوفون"],["Y","اوپسيلون","Yoga","یوگا"],["Z","تسِت","Zeit","زمان"],["Ä","اِ کشیده","Äpfel","سیب‌ها"],["Ö","اُ کشیده با لب گرد","Öl","روغن"],["Ü","او با لب گرد","Tür","در"],["ß","اِس‌تسِت","Straße","خیابان"]
];
const letterGrid=document.createElement("div");letterGrid.className="holoy-letter-grid";
letterGrid.setAttribute("aria-label","تمام ۳۰ کارت حروف الفبای آلمانی");
const alphabetCount=document.createElement("p");alphabetCount.className="holoy-alphabet-count";alphabetCount.textContent="۳۰ کارت آموزشی: ۲۶ حرف اصلی A تا Z و ۴ نویسه ویژه آلمانی (Ä، Ö، Ü، ß). همه کارت‌ها زیر همین بخش نمایش داده می‌شوند.";
const germanLetterNames={"A":"Ah","B":"Beh","C":"Tseh","D":"Deh","E":"Eh","F":"Eff","G":"Geh","H":"Ha","I":"Ih","J":"Jott","K":"Ka","L":"Ell","M":"Em","N":"En","O":"Oh","P":"Peh","Q":"Ku","R":"Err","S":"Ess","T":"Teh","U":"Uh","V":"Fau","W":"Weh","X":"Iks","Y":"Ypsilon","Z":"Zett","Ä":"Äh","Ö":"Öh","Ü":"Üh","ß":"Eszett"};
alphabet.forEach(([letter,letterSound,word,meaning])=>{
 const card=document.createElement("article");card.className="holoy-letter";
 const mainPart=document.createElement("div");mainPart.className="holoy-letter-main";
 const strong=document.createElement("strong");strong.textContent=letter;
 const label=document.createElement("div");label.className="holoy-letter-details";
 const sound=document.createElement("span");sound.className="holoy-letter-sound";sound.textContent="نام حرف: "+letterSound;
 const example=document.createElement("span");example.className="holoy-letter-example";example.textContent=word+" — "+meaning;
 label.append(sound,example);mainPart.append(strong,label);
 const audioControls=document.createElement("div");audioControls.className="holoy-letter-audio";
 const letterButton=document.createElement("button");letterButton.type="button";letterButton.className="holoy-audio-action";letterButton.textContent="🔊 نام حرف";letterButton.setAttribute("aria-label","شنیدن نام آلمانی حرف "+letter);
 letterButton.addEventListener("click",()=>{if(typeof speak==="function")speak(germanLetterNames[letter]||letter);});
 const wordButton=document.createElement("button");wordButton.type="button";wordButton.className="holoy-audio-action";wordButton.textContent="🔊 مثال";wordButton.setAttribute("aria-label","شنیدن واژه نمونه "+word);
 wordButton.addEventListener("click",()=>{if(typeof speak==="function")speak(word);});
 audioControls.append(letterButton,wordButton);
 card.append(mainPart,audioControls);letterGrid.appendChild(card);
});
alphabetPage.appendChild(alphabetCount);
alphabetPage.appendChild(letterGrid);
document.getElementById("playWholeAlphabet").addEventListener("click",()=>{
 const names="A, Be, Tse, De, E, Eff, Ge, Ha, I, Jot, Ka, Ell, Em, En, O, Pe, Ku, Er, Ess, Te, U, Fau, We, Iks, Ypsilon, Zett. Ä, Ö, Ü, Eszett.";
 if(typeof speak==="function")speak(names);
});
heading(pageMap.holoyPageConversation,"مکالمه (Sprechen)","درس‌ها و تمرین گفتاری را قدم‌به‌قدم انجام بده؛ هر توضیح زیر مثال خودش آمده است.");
move("lessonsSection",pageMap.holoyPageConversation);
move("lessons",pageMap.holoyPageConversation);
move("lessonPanel",pageMap.holoyPageConversation);
heading(pageMap.holoyPageVocabulary,"واژگان روزانه","واژه‌ها را با معنی و تلفظ تمرین کن؛ این بخش همیشه در نوار دسته‌بندی‌ها در دسترس است.");
heading(pageMap.holoyPageExams,"آزمون و تمرین","آزمون روزانه و شبیه‌سازی مهارت‌های آزمون Goethe A1.");
const vocab=document.getElementById("vocabCard");
if(vocab){if(vocab.previousElementSibling)pageMap.holoyPageVocabulary.appendChild(vocab.previousElementSibling);pageMap.holoyPageVocabulary.appendChild(vocab);}
const quiz=document.getElementById("quizQuestion");
if(quiz){const card=quiz.closest(".card");if(card){if(card.previousElementSibling)pageMap.holoyPageExams.appendChild(card.previousElementSibling);pageMap.holoyPageExams.appendChild(card);}}
const writing=document.getElementById("writingAnswer");
const speaking=document.querySelector(".speaking-checklist");
if(writing&&writing.closest(".card"))pageMap.holoyPageWriting.appendChild(writing.closest(".card"));
if(speaking&&speaking.closest(".card"))pageMap.holoyPageConversation.appendChild(speaking.closest(".card"));
heading(pageMap.holoyPageGrammar,"گرامر آلمانی A1","آموزش مرحله‌ای قواعد، مثال‌ها و تمرین‌های گرامری.");
const grammarHeadOriginal=document.getElementById("grammarSection");
const grammarIntro=grammarHeadOriginal&&grammarHeadOriginal.nextElementSibling;
move("grammarSection",pageMap.holoyPageGrammar);
if(grammarIntro)pageMap.holoyPageGrammar.appendChild(grammarIntro);
move("grammarLab",pageMap.holoyPageGrammar);
heading(pageMap.holoyPageDictionary,"دیکشنری آلمانی–فارسی","جست‌وجوی واژه‌ها، صرف فعل‌ها، آرتیکل اسم‌ها و تلفظ.");
const dictionaryHeadOriginal=document.getElementById("dictionarySection");
const dictionaryCard=dictionaryHeadOriginal&&dictionaryHeadOriginal.nextElementSibling;
move("dictionarySection",pageMap.holoyPageDictionary);
if(dictionaryCard)pageMap.holoyPageDictionary.appendChild(dictionaryCard);
const examHeadOriginal=document.getElementById("examSection");
const examCard=examHeadOriginal&&examHeadOriginal.nextElementSibling;
move("examSection",pageMap.holoyPageExams);
if(examCard)pageMap.holoyPageExams.appendChild(examCard);
heading(pageMap.holoyPageProgress,"کارنامه و روند پیشرفت","نتیجه آزمون‌ها و سنجش مسیر یادگیری.");
const reportHeadOriginal=document.getElementById("reportSection");
const reportCard=reportHeadOriginal&&reportHeadOriginal.nextElementSibling;
move("reportSection",pageMap.holoyPageProgress);
if(reportCard)pageMap.holoyPageProgress.appendChild(reportCard);
const stats=legacy.querySelector(".stats");
const analytics=legacy.querySelector("#scoreAnalytics");
if(stats)pageMap.holoyPageProgress.appendChild(stats);
if(analytics)pageMap.holoyPageProgress.appendChild(analytics);
heading(pageMap.holoyPageReading,"خواندن (Lesen)","متن‌های کوتاه را بخوان، معنی کلی را پیدا کن و بعد به پرسش پاسخ بده.");
const readingItems=[
 {title:"۱. معرفی کوتاه",text:"Hallo! Ich heiße Anna. Ich wohne in Berlin. Ich lerne Deutsch.",q:"آنا کجا زندگی می‌کند؟",a:["در برلین","در هامبورگ","در مونیخ"],correct:0,why:"در متن گفته شده: Ich wohne in Berlin."},
 {title:"۲. ساعت کاری",text:"Der Supermarkt ist heute bis 20 Uhr geöffnet.",q:"فروشگاه تا چه ساعتی باز است؟",a:["۱۸:۰۰","۲۰:۰۰","۲۲:۰۰"],correct:1,why:"عبارت bis 20 Uhr یعنی تا ساعت ۲۰."},
 {title:"۳. پیام کوتاه",text:"Hallo Tom, ich komme heute zehn Minuten später. Der Zug hat Verspätung. Anna",q:"چرا آنا دیر می‌رسد؟",a:["قطار تأخیر دارد","بیمار است","اتوبوس را از دست داده"],correct:0,why:"Der Zug hat Verspätung یعنی قطار تأخیر دارد."}
];
readingItems.forEach((item,i)=>addReadingCard(pageMap.holoyPageReading,item,i));
function addReadingCard(page,item,i){
 const card=document.createElement("article");card.className="holoy-panel";
 card.innerHTML="<h3>"+item.title+"</h3><p class=\"holoy-reading\">"+item.text+"</p><p>"+item.q+"</p>";
 const feedback=document.createElement("div");feedback.className="holoy-feedback";
 item.a.forEach((answer,j)=>{
  const b=document.createElement("button");b.className="holoy-option";b.type="button";b.textContent=answer;
  b.addEventListener("click",()=>choose(b,card,item,j,feedback));
  card.appendChild(b);
 });
 card.appendChild(feedback);page.appendChild(card);
}
function choose(button,card,item,index,feedback){
 if(card.dataset.answered==="1")return;card.dataset.answered="1";
 [...card.querySelectorAll(".holoy-option")].forEach((b,j)=>{if(j===item.correct)b.classList.add("correct");if(j===index&&index!==item.correct)b.classList.add("wrong");b.disabled=true;});
 feedback.textContent=(index===item.correct?"آفرین، درست است. ":"پاسخ درست: "+item.a[item.correct]+". ")+item.why;
}
heading(pageMap.holoyPageWriting,"نوشتن (Schreiben)","با جمله‌های کوتاه شروع کن؛ اول معرفی خودت، بعد پیام و ایمیل ساده.");
const writingIntro=document.createElement("div");writingIntro.className="holoy-panel";
writingIntro.innerHTML="<h3>الگوی ساده برای معرفی خود</h3><p class=\"holoy-reading\">Ich heiße … . Ich wohne in … . Ich komme aus … .</p><p>نام، محل زندگی و کشور خودت را در سه جمله بنویس. سپس دکمه بررسی را بزن.</p>";
pageMap.holoyPageWriting.appendChild(writingIntro);
heading(pageMap.holoyPageListening,"شنیداری (Hören)","اول پیام را گوش کن؛ لازم نیست متن را ببینی. بعد پاسخ مناسب را انتخاب کن.");
const listeningItems=[
 {title:"۱. زمان حرکت قطار",audio:"Der Zug nach Bonn fährt heute um zehn Uhr dreißig.",q:"قطار چه ساعتی حرکت می‌کند؟",a:["۱۰:۰۰","۱۰:۳۰","۱۱:۳۰"],correct:1,why:"ده و نیم گفته شد."},
 {title:"۲. محل حرکت اتوبوس",audio:"Der Bus Nummer fünf fährt heute von Gleis zwei ab.",q:"اتوبوس از کدام سکو حرکت می‌کند؟",a:["سکوی یک","سکوی دو","سکوی سه"],correct:1,why:"در پیام گفته شد Gleis zwei."},
 {title:"۳. زمان قرار",audio:"Wir treffen uns am Samstag um halb vier vor dem Kino.",q:"قرار چه روزی است؟",a:["جمعه","شنبه","یکشنبه"],correct:1,why:"در پیام گفته شد am Samstag."}
];
listeningItems.forEach((item,i)=>{
 const card=document.createElement("article");card.className="holoy-panel";
 card.innerHTML="<h3>"+item.title+"</h3><p>برای شنیدن پیام روی دکمه زیر بزن.</p>";
 const play=document.createElement("button");play.type="button";play.className="holoy-audio-action";play.textContent="🔊 پخش پیام آلمانی";
 play.addEventListener("click",()=>{if(typeof speak==="function")speak(item.audio);});
 card.appendChild(play);
 const q=document.createElement("p");q.textContent=item.q;card.appendChild(q);
 const feedback=document.createElement("div");feedback.className="holoy-feedback";
 item.a.forEach((answer,j)=>{
  const b=document.createElement("button");b.type="button";b.className="holoy-option";b.textContent=answer;
  b.addEventListener("click",()=>choose(b,card,item,j,feedback));card.appendChild(b);
 });
 card.appendChild(feedback);pageMap.holoyPageListening.appendChild(card);
});
heading(pageMap.holoyPageExtras,"امکانات بیشتر","تنظیمات، پشتیبان‌گیری و ابزارهای تکمیلی.");
pageMap.holoyPageExtras.appendChild(legacy);
const oldHeading=legacy.querySelector(".section-head:not(#examSection):not(#grammarSection):not(#dictionarySection)");
if(oldHeading&&oldHeading.textContent.includes("تمرین نوشتاری"))oldHeading.remove();
const emptyGrid=legacy.querySelector("#writingAnswer")?.closest(".grid");
if(emptyGrid&&!emptyGrid.children.length)emptyGrid.remove();
const bottomNote=document.createElement("p");bottomNote.className="holoy-bottom-note";bottomNote.textContent="Holoy by FLOY · مسیر یادگیری آلمانی A1";
main.insertBefore(bottomNote,footer||null);
showPage("holoyPageAlphabet");
})();