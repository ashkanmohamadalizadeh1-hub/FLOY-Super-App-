(function () {
"use strict";
function initAusbildung() {
  const main = document.querySelector("main.wrap") || document.querySelector("main");
  if (!main) return false;
  let nav = document.getElementById("holoySkillNav");
  let pages = document.getElementById("holoyPages");
  if (!nav) {
    nav = document.createElement("nav");
    nav.id = "holoySkillNav";
    nav.setAttribute("aria-label", "بخش‌های آموزش آلمانی");
    const header = main.querySelector(".top");
    main.insertBefore(nav, header ? header.nextSibling : main.firstChild);
  }
  if (!pages) {
    pages = document.createElement("div");
    pages.id = "holoyPages";
    main.insertBefore(pages, nav.nextSibling);
  }
  let tab = nav.querySelector('button[data-page="holoyPageAusbildung"]');
  if (!tab) {
    tab = document.createElement("button");
    tab.type = "button"; tab.className = "holoy-tab"; tab.textContent = "آوسبیلدونگ";
    tab.dataset.page = "holoyPageAusbildung";
    nav.appendChild(tab);
  }
  let page = document.getElementById("holoyPageAusbildung");
  if (!page) {
    page = document.createElement("section");
    page.className = "holoy-page"; page.id = "holoyPageAusbildung";
    page.setAttribute("aria-label", "راهنمای جامع آوسبیلدونگ و مهاجرت کاری آلمان");
    pages.appendChild(page);
  }
  if (page.dataset.ausbildungInitialized === "true") return true;
  page.dataset.ausbildungInitialized = "true";
  const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x;};
  const add=(parent,tag,cls,txt)=>{const x=el(tag,cls,txt);parent.appendChild(x);return x;};
  const card=(title,desc)=>{const c=add(page,"article","holoy-panel ausbildung-panel");add(c,"h3","",title);if(desc)add(c,"p","",desc);return c;};
  const para=(parent,txt)=>add(parent,"p","",txt);
  const list=(parent,items)=>{const ul=add(parent,"ul","ausbildung-list");items.forEach(t=>add(ul,"li","",t));return ul;};
  const link=(parent,label,url)=>{const a=add(parent,"a","ausbildung-link",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;};
  const speak=(t)=>{if(typeof window.speak==="function")window.speak(t);else if(typeof window.speakText==="function")window.speakText(t,"de-DE");};
  const show=()=>{pages.querySelectorAll(".holoy-page").forEach(p=>p.classList.toggle("active",p===page));nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===tab));try{sessionStorage.setItem("holoyActivePage",page.id);}catch(e){}window.scrollTo({top:0,behavior:"auto"});};
  tab.addEventListener("click",show);
  let progress=[],profession="";
  try{progress=JSON.parse(localStorage.getItem("holoyAusbildungProgress")||"[]");if(!Array.isArray(progress))progress=[];profession=localStorage.getItem("holoyAusbildungProfession")||"";}catch(e){progress=[];}
  add(page,"h2","holoy-page-title","راهنمای جامع Ausbildung در آلمان");
  add(page,"p","holoy-page-intro","از انتخاب شغل و یادگیری زبان تا قرارداد آموزشی، ویزا، ورود به آلمان و شروع کارآموزی؛ قدم‌به‌قدم و با توضیح فارسی.");
  const intro=card("اول یک تصویر روشن: Ausbildung چیست؟","آوسبیلدونگ مسیر رسمی آموزش یک حرفه در آلمان است؛ ترکیبی از یادگیری مهارت، تجربه محیط واقعی کار و آموزش تخصصی. برای بسیاری از افراد، این مسیر راهی برای ورود هدفمند به بازار کار آلمان است، اما پذیرش و ویزا خودکار یا تضمینی نیست.");
  list(intro,["مدل دوگانه (duale Ausbildung): بخشی از هفته در شرکت کار و آموزش عملی داری و بخشی را در مدرسه حرفه‌ای (Berufsschule) درس می‌خوانی؛ معمولاً حقوق آموزشی دریافت می‌کنی.","مدل مدرسه‌ای (schulische Ausbildung): آموزش عمدتاً در مدرسه یا مرکز آموزشی انجام می‌شود؛ در بسیاری از رشته‌ها حقوق ماهانه وجود ندارد و باید هزینه زندگی را جداگانه تأمین کنی. در برخی حوزه‌های سلامت استثنا وجود دارد.","مدت دوره معمولاً حدود ۲ تا ۳.۵ سال است؛ به رشته، سوابق قبلی و امکان کوتاه‌سازی قانونی دوره بستگی دارد."]);
  para(intro,"در پایان دوره و قبولی در آزمون نهایی، مدرک حرفه‌ای شناخته‌شده می‌گیری. این مدرک می‌تواند پایه استخدام تخصصی باشد؛ اما استخدام دائمی بعد از دوره تضمین‌شده نیست.");
  const steps=[
   ["۱. شناخت بازار کار و واقعیت فرصت‌ها","بازار کار آلمان یکدست نیست. بعضی رشته‌ها و مناطق نیروی بیشتری می‌خواهند و بعضی موقعیت‌ها رقابتی‌اند. عنوان «کمبود نیرو» به معنی استخدام قطعی یک متقاضی خارجی یا آسان بودن گرفتن قرارداد Ausbildung نیست."],
   ["۲. انتخاب رشته بر اساس توانایی و کار روزانه","قبل از انتخاب، وظایف واقعی شغل، شرایط جسمی، شیفت، محیط کار، سطح زبان، حقوق آموزشی، شهر و فرصت استخدام پس از فارغ‌التحصیلی را مقایسه کن."],
   ["۳. آماده‌سازی زبان آلمانی","برای ویزای آموزش حرفه‌ای معمولاً B1 لازم است؛ ولی شرکت، مدرسه و رشته ممکن است B2 یا زبان تخصصی قوی‌تر بخواهند. کلاس‌ها، دستورهای ایمنی، امتحان‌ها و ارتباط روزمره به آلمانی‌اند."],
   ["۴. مدارک و معادل‌سازی","برای Ausbildung دوگانه قانون فدرال یک مدرک تحصیلی واحد و اجباری برای همه رشته‌ها تعیین نکرده؛ شرکت معیار خودش را دارد. اما برای دوره مدرسه‌ای معمولاً مدرک تحصیلی باید طبق مقررات ایالت بررسی یا به رسمیت شناخته شود."],
   ["۵. پیدا کردن موقعیت و درخواست","آگهی‌ها را از سایت‌های رسمی و خود شرکت‌ها پیدا کن. برای شروع ماه اوت/سپتامبر، خیلی از شرکت‌ها ۱۲ تا ۱۸ ماه زودتر آگهی می‌دهند؛ بعضی موقعیت‌ها دیرتر هم باز می‌شوند."],
   ["۶. مصاحبه و آزمون انتخاب","ممکن است مصاحبه، آزمون استعداد، آزمون ریاضی/منطق، روز آزمایشی یا کارآموزی کوتاه داشته باشی. باید بتوانی به آلمانی ساده توضیح بدهی چرا این شغل را انتخاب کرده‌ای و چه شناختی از آن داری."],
   ["۷. قرارداد آموزشی و بررسی جزئیات","پیش از امضا، نام رشته، تاریخ شروع، مدت، دوره آزمایشی، ساعات کار، حقوق هر سال، مرخصی، محل آموزش، تعهدات و مقررات فسخ را بخوان. نسخه امضاشده و برنامه آموزشی را نگه دار."],
   ["۸. درخواست ویزای Ausbildung","پس از دریافت جایگاه قطعی و قرارداد، برای ویزای ملی آموزش حرفه‌ای بر اساس §16a قانون اقامت اقدام می‌کنی. باید شرایط زبان، هزینه زندگی، بیمه و مدارک هویتی و آموزشی را طبق چک‌لیست سفارت/پرتال رسمی تکمیل کنی."],
   ["۹. ورود، ثبت‌نام و شروع دوره","بعد از دریافت ویزا وارد آلمان می‌شوی، محل سکونت و ثبت آدرس (Anmeldung) را انجام می‌دهی، بیمه و امور بانکی/مالیاتی را تکمیل می‌کنی و طبق قرارداد به شرکت و Berufsschule معرفی می‌شوی."],
   ["۱۰. بعد از پایان دوره","با قبولی در آزمون نهایی، مدرک حرفه‌ای می‌گیری. می‌توانی برای استخدام در شرکت فعلی یا کارفرمای دیگر اقدام کنی. برای ادامه اقامت کاری باید شرایط مجوز اقامت و اشتغال مربوط را رعایت کنی."]
  ];
  const roadmap=card("نقشه راه کامل از صفر تا شروع Ausbildung","این مسیر را به ترتیب طی کن؛ هر مرحله پیش‌نیاز مرحله بعدی است.");
  const progressText=add(roadmap,"strong","ausbildung-progress-label","");
  const track=add(roadmap,"div","ausbildung-progress-track");const fill=add(track,"span","ausbildung-progress-fill");
  const checklist=add(roadmap,"div","ausbildung-checklist");
  steps.forEach((s,i)=>{const d=add(checklist,"details","ausbildung-lesson");if(i===0)d.open=true;const sum=add(d,"summary","",s[0]);add(d,"p","","");para(d,s[1]);const l=add(d,"label","ausbildung-complete");const cb=add(l,"input","");cb.type="checkbox";cb.checked=progress.includes(i);add(l,"span","","این مرحله را مطالعه کردم");cb.addEventListener("change",()=>{progress=progress.filter(n=>n!==i);if(cb.checked)progress.push(i);try{localStorage.setItem("holoyAusbildungProgress",JSON.stringify(progress));}catch(e){}update();});});
  function update(){progressText.textContent=progress.length+" از "+steps.length+" مرحله مطالعه شده";fill.style.width=(progress.length/steps.length*100)+"%";}
  update();
  const market=card("بازار کار آلمان؛ کدام حوزه‌ها ارزش بررسی دارند؟","این بخش تصویر کلی می‌دهد، نه تضمین شغل. وضعیت به شهر، ایالت، زبان، مدرک، سابقه و سال استخدام بستگی دارد.");
  const marketFacts=add(market,"div","ausbildung-facts");
  [["157","گروه شغلی دارای کمبود نیروی متخصص در تحلیل سال ۲۰۲۵ آژانس فدرال کار؛ کمتر از ۱۶۳ گروه در ۲۰۲۴."],["48,000","جایگاه آموزشی شرکتی در ۳۰ سپتامبر ۲۰۲۶ هنوز خالی بود؛ در همان سال تعداد فرصت‌های اعلام‌شده کاهش یافت."],["99 به 100","در سال آموزشی ۲۰۲۵/۲۶ به ازای هر ۱۰۰ موقعیت آموزشی شرکتی گزارش‌شده، حدود ۹۹ متقاضی ثبت‌شده وجود داشت؛ رقابت و عدم تطابق منطقه‌ای همچنان مهم است."]].forEach(([n,t])=>{const f=add(marketFacts,"div","ausbildung-fact");add(f,"strong","",n);add(f,"span","",t);});
  para(market,"حوزه‌هایی که در تحلیل کمبود نیروی ۲۰۲۵ بیشتر دیده شده‌اند شامل مراقبت و پرستاری، برخی مشاغل پزشکی، ساخت‌وساز و مشاغل فنی‌وحرفه‌ای، آشپزی، رانندگی حرفه‌ای و آموزش/مراقبت کودک هستند. اما کمبود نیروی متخصص در کل بازار به معنی کمبود جایگاه Ausbildung در همه شهرها نیست.");
  para(market,"در گزارش بازار آموزش ۲۰۲۵/۲۶، پر کردن برخی موقعیت‌ها در صنایع غذایی، هتل و رستوران، ساخت‌وساز، فلزکاری و حمل‌ونقل دشوارتر بوده است. این یک سرنخ برای جست‌وجو است، نه فهرست تضمینی بهترین رشته‌ها.");
  const fields=[
   ["صنعت، تولید و مکانیک","Industriemechaniker/in، Mechatroniker/in، Zerspanungsmechaniker/in، Maschinen- und Anlagenführer/in","مناسب علاقه‌مندان به ماشین‌آلات، مونتاژ، نگهداری و تولید. ریاضی پایه، نقشه‌خوانی، دقت، ایمنی و آلمانی فنی مهم‌اند. بررسی کن که شرکت واقعاً آموزش رسمی ارائه می‌دهد."],
   ["برق و اتوماسیون","Elektroniker/in für Betriebstechnik، Automatisierungstechnik","کار با مدار، سنسور، موتور، تابلو برق و عیب‌یابی. دانش پایه ریاضی و فیزیک و رعایت دقیق ایمنی ضروری است."],
   ["سلامت و مراقبت","Pflegefachfrau/Pflegefachmann، Medizinische/r Fachangestellte/r","ارتباط انسانی، مسئولیت، تحمل فشار و زبان قوی مهم‌اند. شرایط پذیرش، مدارک و الزامات سلامت/زبان را برای هر ایالت و مدرسه جداگانه بررسی کن."],
   ["ساختمان و حرفه‌های فنی","Anlagenmechaniker/in SHK، Elektroniker/in، Maurer/in، Dachdecker/in","کار عملی، شرایط آب‌وهوایی، توان بدنی، ایمنی و گاهی کار در محل پروژه. فرصت‌ها منطقه‌ای‌اند."],
   ["غذا، هتل و رستوران","Koch/Köchin، Fachkraft Küche، Hotelfachmann/-frau","شیفت، آخر هفته، ایستادن طولانی و ارتباط با مشتری رایج است. برای بعضی موقعیت‌ها امکان ورود وجود دارد اما ساعات و شرایط واقعی را دقیق بخوان."],
   ["حمل‌ونقل و انبار","Berufskraftfahrer/in، Fachlagerist/in، Fachkraft für Lagerlogistik","نظم، مسئولیت ایمنی، کار شیفتی و گاهی گواهینامه یا شرایط سنی/قانونی خاص مطرح است."],
   ["فناوری اطلاعات و اداری","Fachinformatiker/in، Kaufmann/-frau für Büromanagement","برای IT رقابت می‌تواند بالا باشد؛ نمونه‌کار، منطق، زبان و مهارت ارتباطی مهم‌اند. صرفاً شنیدن اینکه IT بازار خوبی دارد کافی نیست."]
  ];
  const fieldCard=card("بررسی رشته‌ها؛ کار روزانه، نیازمندی و تناسب","این توضیحات برای انتخاب اولیه است. روی عنوان هر رشته در آگهی رسمی و مقررات آموزشی همان شغل تمرکز کن.");
  fields.forEach(f=>{const d=add(fieldCard,"details","ausbildung-lesson");const s=add(d,"summary","",f[0]);add(d,"p","","عنوان‌های رایج آلمانی: "+f[1]);para(d,f[2]);});
  const compare=card("چطور رشته مناسب خودم را انتخاب کنم؟","به جای انتخاب صرفاً بر اساس حقوق یا شنیده‌ها، این معیارها را برای هر رشته از ۱ تا ۵ امتیاز بده.");
  const criteria=["علاقه به وظایف روزمره","تناسب توانایی جسمی و روحی","سطح زبان موردنیاز و امکان رسیدن به آن","تعداد آگهی‌های واقعی در چند شهر","حقوق آموزشی در برابر هزینه زندگی","امکان رفت‌وآمد و اجاره مسکن","فرصت استخدام پس از پایان دوره"];
  criteria.forEach(t=>{const row=add(compare,"label","ausbildung-rating");add(row,"span","",t);const sel=add(row,"select","ausbildung-select");sel.setAttribute("aria-label",t);["انتخاب امتیاز","۱","۲","۳","۴","۵"].forEach((v,i)=>{const o=add(sel,"option","",v);o.value=i?String(i):"";});});
  const language=card("زبان آلمانی؛ از A1 تا آمادگی واقعی برای شرکت","B1 معمولاً حداقل مرجع ویزای Ausbildung است، نه تضمین کافی بودن برای همه رشته‌ها. برای پرستاری، مشاغل مشتری‌محور یا آموزش نظری سنگین ممکن است B2 یا توانایی بالاتر لازم باشد.");
  list(language,["A1: معرفی خود، اعداد، زمان، خانواده و جمله‌های روزمره؛ برای شروع مسیر یادگیری است، نه آمادگی کامل مدرسه حرفه‌ای.","A2: مکالمه‌های ساده کاری، قرار ملاقات، درخواست کمک و فهم دستورهای کوتاه.","B1: فهم متن و گفت‌وگوی روزمره، توضیح انگیزه و پیگیری آموزش با کمک؛ معمولاً سطح پایه مورد انتظار ویزاست.","B2: درک بهتر درس تخصصی، ایمنی، گفت‌وگوی کاری، گزارش‌نویسی و ارتباط مستقل‌تر؛ برای بسیاری از رشته‌ها مزیت جدی است."]);
  para(language,"برنامه پیشنهادی: ابتدا A1 را کامل کن، سپس A2 و B1 را با تمرکز بر شنیدن و صحبت‌کردن پیش ببر. هم‌زمان واژگان شغل انتخابی، دستورهای ایمنی، ابزارها، اعداد و اصطلاحات محیط کار را یاد بگیر. مدرک زبان مورد قبول و تاریخ اعتبار را از مرجع درخواست ویزا بررسی کن.");
  const docs=card("مدارک درخواست شغل (Bewerbung)","شرکت‌ها ممکن است مدارک متفاوتی بخواهند؛ آگهی شغلی و دستورالعمل پرتال کارفرما ملاک نهایی است.");
  list(docs,["رزومه آلمانی (Lebenslauf): مشخصات تماس، تحصیلات با تاریخ، سابقه کار، مهارت‌ها و زبان‌ها؛ مرتب، دقیق و بدون ادعای غیرواقعی.","نامه انگیزشی (Anschreiben): چرا این حرفه؟ چرا این شرکت؟ چه تجربه یا ویژگی مرتبطی داری؟ متن اختصاصی برای هر کارفرما بنویس.","مدارک تحصیلی و ریزنمرات: اسکن خوانا؛ ترجمه رسمی آلمانی در صورت درخواست. برای دوره مدرسه‌ای ممکن است ارزیابی/به‌رسمیت‌شناسی مدرک لازم باشد.","مدرک زبان، گواهی کارآموزی، سابقه شغلی، توصیه‌نامه یا نمونه‌کار در صورت مرتبط بودن و درخواست کارفرما.","پاسپورت و مدارک هویتی برای مراحل ویزا؛ اصل و ترجمه‌ها را مطابق چک‌لیست رسمی آماده کن."]);
  const search=card("کجا دنبال جایگاه Ausbildung بگردم؟","اول سایت‌های رسمی و صفحه شغلی خود شرکت‌ها را بررسی کن. عبارت Ausbildung + عنوان شغل + شهر را جست‌وجو کن.");
  link(search,"پرتال رسمی Make it in Germany – جست‌وجوی Ausbildung","https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/find");
  link(search,"آژانس فدرال کار – جست‌وجوی موقعیت آموزشی","https://www.arbeitsagentur.de/jobsuche/");
  link(search,"IHK – اطلاعات آموزش حرفه‌ای صنعتی و بازرگانی","https://www.ihk.de/");
  link(search,"HWK – اتاق‌های صنایع دستی و فنی","https://www.handwerkskammer.de/");
  para(search,"برای شروع اوت یا سپتامبر، بهتر است حدود ۱۲ تا ۱۸ ماه جلوتر جست‌وجو را آغاز کنی. از فیلترهای شهر، تاریخ شروع، نوع Ausbildung و سطح زبان استفاده کن. درخواست‌های متعدد اما هدفمند بهتر از ارسال یک متن یکسان و بی‌ربط است.");
  const visa=card("مهاجرت به آلمان از مسیر Ausbildung؛ دو مسیر متفاوت","برای شهروندان خارج از اتحادیه اروپا معمولاً باید ویزای ملی مناسب بگیری. دو حالت را با هم اشتباه نکن:");
  const v1=add(visa,"div","ausbildung-visa-route");add(v1,"h4","","مسیر اول: قرارداد Ausbildung را از خارج آلمان می‌گیری");
  para(v1,"این مسیر معمولاً روشن‌تر است: از کشور محل اقامت درخواست می‌دهی، با شرکت مصاحبه می‌کنی، قرارداد قطعی می‌گیری و سپس برای ویزای آموزش حرفه‌ای طبق §16a AufenthG اقدام می‌کنی.");
  list(v1,["جایگاه آموزشی مشخص و قرارداد معتبر یا تأییدیه رسمی شرکت داشته باش.","زبان آلمانی معمولاً B1 لازم است؛ اگر شرکت یا مرکز آموزشی سطح زبان را ارزیابی و کفایت آن را تأیید کند، در برخی موارد ارائه مدرک رسمی ممکن است معاف شود؛ این را از مرجع ویزا تأیید کن.","هزینه زندگی باید پوشش داده شود. برای سال ۲۰۲۶ در آموزش شرکتی، مبلغ آموزشی حداقل ۱٬۰۴۸ یورو ناخالص یا ۸۲۲ یورو خالص در ماه به‌عنوان معیار تأمین هزینه زندگی ذکر شده؛ اگر کمتر باشد، ممکن است کسری با حساب مسدود یا تعهدنامه مالی تکمیل شود.","در آموزش مدرسه‌ای، معیار اعلام‌شده ۹۵۹ یورو خالص در ماه در سال ۲۰۲۶ است؛ چون غالباً حقوقی پرداخت نمی‌شود، منبع مالی جداگانه لازم است.","مدارک پاسپورت، قرارداد، برنامه آموزش، مدرک زبان، سوابق تحصیلی، بیمه و اثبات مالی را طبق چک‌لیست سفارت/پرتال آماده کن.","درخواست آنلاین از طریق پرتال خدمات کنسولی وزارت خارجه یا مسیر معرفی‌شده توسط نمایندگی آلمان انجام می‌شود؛ سپس ممکن است وقت حضوری و ارائه اصل مدارک لازم باشد."]);
  const v2=add(visa,"div","ausbildung-visa-route");add(v2,"h4","","مسیر دوم: ویزای جست‌وجوی جایگاه Ausbildung");
  para(v2,"اگر هنوز قرارداد نداری، قانون آلمان در شرایط مشخص امکان ویزای جست‌وجوی جایگاه آموزشی را فراهم کرده است؛ این ویزا برای همه افراد مناسب نیست و شرایط سخت‌تری دارد.");
  list(v2,["سن: باید زیر ۳۵ سال باشی.","مدرک مدرسه‌ای باید امکان ورود به آموزش عالی در آلمان یا کشور محل اخذ مدرک را بدهد، یا مدرک مدرسه آلمانی خارج از کشور داشته باشی.","زبان آلمانی حداقل B1 لازم است.","هزینه زندگی باید تأمین شود؛ معیار سال ۲۰۲۶ حداقل ۱٬۰۹۱ یورو در ماه از طریق حساب مسدود، بورسیه یا تعهدنامه مالی است.","اقامت برای جست‌وجو می‌تواند تا ۹ ماه باشد؛ در این مدت تا ۲۰ ساعت در هفته کار جانبی و مجموعاً تا دو هفته کار آزمایشی مجاز است.","اگر در مهلت مقرر جایگاه پیدا نکنی، معمولاً باید آلمان را ترک کنی؛ این ویزا تضمین قرارداد یا تبدیل خودکار به اقامت آموزشی نیست."]);
  const warning=add(visa,"p","ausbildung-note","مبالغ بالا ارقام رسمی منتشرشده برای سال ۲۰۲۶ هستند و ممکن است تغییر کنند. قبل از پرداخت هزینه یا ثبت درخواست، رقم جاری، نوع حساب و مدارک دقیق را در صفحه رسمی و نمایندگی مسئول بررسی کن.");
  link(visa,"اطلاعات رسمی ویزای Ausbildung (§16a)","https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training");
  link(visa,"اطلاعات رسمی ویزای جست‌وجوی جایگاه (§17)","https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/find");
  link(visa,"پرتال خدمات کنسولی وزارت خارجه آلمان","https://digital.diplo.de/");
  const costs=card("حقوق دوره و هزینه زندگی؛ قبل از تصمیم حساب کن","حقوق Ausbildung با حقوق نیروی متخصص فرق دارد. مبلغ به رشته، سال دوره، قرارداد جمعی، کارفرما و منطقه وابسته است.");
  list(costs,["در آموزش دوگانه معمولاً از ابتدا حقوق آموزشی دریافت می‌کنی و مبلغ در سال‌های بعد بیشتر می‌شود؛ عدد ناخالص را با خالص اشتباه نگیر.","در آموزش مدرسه‌ای در بسیاری از رشته‌ها حقوق وجود ندارد؛ برخی مدارس خصوصی شهریه هم دارند. حوزه سلامت می‌تواند قواعد متفاوتی داشته باشد.","اجاره، ودیعه خانه، خوراک، حمل‌ونقل، تلفن، بیمه و هزینه‌های اداری را برای همان شهر برآورد کن.","اگر حقوق کمتر از حداقل تأمین هزینه ویزا باشد، ممکن است لازم شود کسری را با مدرک مالی مجاز جبران کنی.","کار جانبی برای دارنده اقامت آموزش حرفه‌ای طبق اطلاعات رسمی تا ۲۰ ساعت در هفته ممکن است؛ اما برنامه آموزشی و خستگی را هم در نظر بگیر."]);
  const red=card("هشدارهای مهم؛ مراقب وعده‌های غیرواقعی باش","هیچ مؤسسه‌ای نمی‌تواند ویزا، قرارداد یا استخدام قطعی را تضمین کند.");
  list(red,["برای «تضمین ویزا»، «قرارداد قطعی بدون مصاحبه» یا «استخدام تضمینی بعد از دوره» پول سنگین پرداخت نکن.","پیش از پرداخت به واسطه، نام شرکت، شماره ثبت، آدرس، قرارداد خدمات، هزینه‌ها و امکان تماس مستقیم با کارفرما را بررسی کن.","هیچ‌وقت مدرک زبان، سابقه کار یا ترجمه جعلی ارائه نکن؛ اطلاعات نادرست می‌تواند به رد ویزا و مشکلات بعدی منجر شود.","قرارداد را بدون فهمیدن حقوق، ساعت کار، محل آموزش و شرایط فسخ امضا نکن.","برای اطلاعات نهایی به اداره مهاجرت، سفارت/کنسولگری، پرتال رسمی و اتاق صنفی مربوط رجوع کن."]);
  const phrases=card("عبارت‌های ضروری آلمانی برای درخواست Ausbildung","برای شنیدن هر جمله روی دکمه بزن.");
  [["Ich suche einen Ausbildungsplatz.","من دنبال جایگاه آوسبیلدونگ هستم."],["Ich interessiere mich für die Ausbildung als Mechatroniker.","به آوسبیلدونگ مکاترونیک علاقه دارم."],["Welche Deutschkenntnisse werden vorausgesetzt?","چه سطح زبانی لازم است؟"],["Welche Unterlagen soll ich einreichen?","چه مدارکی باید ارائه کنم؟"],["Wann beginnt die Ausbildung?","دوره چه زمانی شروع می‌شود؟"],["Ist ein Vorstellungsgespräch online möglich?","آیا مصاحبه آنلاین ممکن است؟"],["Wie hoch ist die Ausbildungsvergütung?","حقوق آموزشی چقدر است؟"],["Vielen Dank für Ihre Rückmeldung.","از پاسخ شما متشکرم."]].forEach(([de,fa])=>{const r=add(phrases,"div","ausbildung-phrase-row");const box=add(r,"div","");add(box,"strong","",de);add(box,"span","",fa);const b=add(r,"button","holoy-audio-action","🔊");b.type="button";b.addEventListener("click",()=>speak(de));});
  const quiz=card("آزمون سنجش درک مسیر مهاجرت","این آزمون آموزشی است و نتیجه آن ارزیابی رسمی ویزا نیست.");
  const qs=[
   ["برای ویزای معمول Ausbildung وقتی قرارداد داری، کدام عنوان قانونی مطرح است؟",["§16a","§17 جست‌وجوی Ausbildung","ویزای توریستی"],0,"§16a برای اقامت با هدف آموزش حرفه‌ای است."],
   ["سطح زبان معمول برای ویزای آموزش حرفه‌ای چیست؟",["A1","B1","C2"],1,"معمولاً B1 لازم است؛ کارفرما یا مدرسه ممکن است بیشتر بخواهد."],
   ["ویزای جست‌وجوی جایگاه آموزشی چه سقف سنی دارد؟",["زیر ۳۵ سال","زیر ۴۵ سال","محدودیت سنی ندارد"],0,"برای ویزای جست‌وجوی جایگاه، متقاضی باید زیر ۳۵ سال باشد."],
   ["آیا کمبود نیرو در یک حرفه، قرارداد و ویزا را تضمین می‌کند؟",["بله","خیر"],1,"خیر؛ باید موقعیت واقعی، شرایط شرکت و شرایط ویزا را جداگانه احراز کنی."]
  ];
  let score=0,answered=0;
  qs.forEach((q,i)=>{const item=add(quiz,"div","ausbildung-question");add(item,"strong","",(i+1)+". "+q[0]);const fb=add(item,"p","holoy-feedback","");q[1].forEach((a,j)=>{const b=add(item,"button","holoy-option",a);b.type="button";b.addEventListener("click",()=>{if(item.dataset.done)return;item.dataset.done="1";answered++;if(j===q[2])score++;item.querySelectorAll("button").forEach((x,k)=>{x.disabled=true;if(k===q[2])x.classList.add("correct");if(k===j&&j!==q[2])x.classList.add("wrong");});fb.textContent=(j===q[2]?"درست است. ":"پاسخ درست: "+q[1][q[2]]+". ")+q[3];if(answered===qs.length)quizResult.textContent="نتیجه: "+score+" از "+qs.length+" پاسخ درست.";});});});
  const quizResult=add(quiz,"p","ausbildung-result","بعد از پاسخ به همه سؤال‌ها، نتیجه اینجا نمایش داده می‌شود.");
  const sources=card("منابع رسمی برای بررسی اطلاعات به‌روز","محتوای این راهنما بر اساس منابع رسمی زیر تدوین شده است. مقررات و مبالغ ممکن است به‌روزرسانی شوند.");
  link(sources,"Make it in Germany – ویزای آموزش حرفه‌ای","https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training");
  link(sources,"Make it in Germany – شرایط ورود به Ausbildung","https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/requirements");
  link(sources,"آژانس فدرال کار – وضعیت بازار آموزش ۲۰۲۵/۲۶","https://statistik.arbeitsagentur.de/DE/Statischer-Content/Statistiken/Fachstatistiken/Ausbildungsmarkt/Online-KV/Situation-Ausbildungsmarkt.html");
  link(sources,"آژانس فدرال کار – تحلیل کمبود نیروی متخصص ۲۰۲۵","https://statistik.arbeitsagentur.de/DE/Statischer-Content/Statistiken/Themen-im-Fokus/Fachkraeftebedarf/Fachkraefteengpassanalyse/Fachkraefteengpassanalyse.html");

  const testInfo=card("آزمون ورودی و استخدام Ausbildung؛ دقیقاً چه چیزهایی ممکن است؟","آزمون سراسری و یکسانی برای همه رشته‌ها وجود ندارد. نوع ارزیابی را کارفرما، مدرسه، ایالت و حرفه تعیین می‌کنند. اینجا با شکل‌های رایج و تمرین‌های نمونه آشنا شو؛ سؤال‌های زیر تمرینی‌اند و سؤال محرمانه یا تضمینی هیچ شرکت نیستند.");
  list(testInfo,[
   "مرحله ۱ – بررسی درخواست: رزومه، مدرک تحصیلی، نمره‌ها، سطح زبان و کامل بودن مدارک بررسی می‌شود.",
   "مرحله ۲ – آزمون آنلاین یا حضوری (Einstellungstest): ممکن است ریاضی پایه، درصد و تناسب، درک متن آلمانی، املا، منطق، تمرکز، اطلاعات عمومی و درک فنی داشته باشد. زمان محدود است.",
   "مرحله ۳ – مصاحبه (Vorstellungsgespräch): معرفی خود، انگیزه انتخاب رشته و شرکت، شناخت شغل، نقاط قوت و ضعف، تجربه‌های قبلی و برنامه آینده.",
   "مرحله ۴ – Assessment-Center: بیشتر در شرکت‌های بزرگ و برخی مشاغل اداری؛ کار گروهی، حل مسئله، ارائه کوتاه، اولویت‌بندی یا ایفای نقش.",
   "مرحله ۵ – Probearbeiten / Hospitation: حضور کوتاه در محیط کار برای مشاهده تناسب عملی؛ به‌ویژه در حرفه‌های دستی، مراقبتی و خدماتی.",
   "مرحله ۶ – ارزیابی زبان یا مصاحبه تخصصی: ممکن است بخواهند یک دستورالعمل را بخوانی، درباره ایمنی حرف بزنی یا موقعیت کاری را به آلمانی توضیح بدهی."
  ]);
  para(testInfo,"نمونه ساختار آزمون: شرکت ممکن است یک آزمون ۳۰ تا ۹۰ دقیقه‌ای آنلاین بدهد، اما این زمان قانون ثابت نیست. بعضی کارفرماها فقط مصاحبه و روز آزمایشی دارند؛ بعضی‌ها چند مرحله انتخاب دارند. دعوت‌نامه و ایمیل شرکت را دقیق بخوان.");
  link(testInfo,"راهنمای رسمی آژانس کار آلمان درباره مصاحبه و آزمون‌های انتخاب","https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/bewerbungstraining/vorstellungsgespraech-und-auswahltests");
  link(testInfo,"راهنمای رسمی آزمون و گفت‌وگوی استخدامی به زبان ساده","https://web.arbeitsagentur.de/bildung/einfach-erklaert/bewerbungsgespraeche-einfach");
  link(testInfo,"نمونه روند انتخاب شهر Kassel: غربالگری، آزمون و مصاحبه","https://www.kassel.de/buerger/rathaus_und_politik/arbeit-und-ausbildung-bei-der-stadt/ausbildung/unser-bewerbungsverfahren.php");
  const bank=card("بانک تمرین آزمون؛ دسته‌بندی بر اساس رشته","هر دسته را باز کن و سؤال‌ها را جواب بده. برای هر سؤال بازخورد می‌بینی. سطح این بانک مقدماتی تا متوسط است و باید با آگهی واقعی شرکت تطبیق داده شود.");
  const banks=[
   ["مشترک همه رشته‌ها – زبان، ریاضی و منطق",[
    ["Eine Maschine produziert 12 Teile in 3 Minuten. Wie viele Teile produziert sie in 15 Minuten bei gleicher Geschwindigkeit?",["30","45","60","75"],2,"در هر دقیقه ۴ قطعه؛ در ۱۵ دقیقه ۶۰ قطعه."],
    ["Was bedeutet „pünktlich“?",["با تأخیر","وقت‌شناس","خسته","گرسنه"],1,"pünktlich یعنی به‌موقع و وقت‌شناس."],
    ["Welche Zahl passt? 2 – 4 – 8 – 16 – ?",["18","24","30","32"],3,"هر بار عدد دو برابر می‌شود؛ پاسخ ۳۲ است."]
   ]],
   ["مکانیک و تولید – Industriemechaniker / Zerspanung",[
    ["Wozu dient eine technische Zeichnung?",["برای برنامه مرخصی","برای نمایش اندازه و شکل قطعه","برای ثبت حقوق","برای سفارش غذا"],1,"نقشه فنی شکل، اندازه، تلرانس و مشخصات قطعه را نشان می‌دهد."],
    ["Was ist bei einer rotierenden Maschine besonders wichtig?",["لباس گشاد","حذف حفاظ","رعایت حفاظ و دستور ایمنی","عجله کردن"],2,"ایمنی و حفاظ دستگاه اولویت دارد؛ لباس گشاد نزدیک قطعات چرخان خطرناک است."],
    ["Ein Werkstück ist 50 mm lang. Es wird um 2 mm gekürzt. Wie lang ist es?",["48 mm","50 mm","52 mm","58 mm"],0,"۵۰ منهای ۲ برابر ۴۸ میلی‌متر است."]
   ]],
   ["برق و مکاترونیک – Elektroniker / Mechatroniker",[
    ["Welche Einheit wird für elektrische Spannung verwendet?",["Ampere","Volt","Watt","Meter"],1,"واحد اختلاف پتانسیل الکتریکی ولت (Volt) است."],
    ["Was bedeutet eine Warnleuchte an einer Maschine?",["می‌توان آن را نادیده گرفت","باید طبق دستورالعمل بررسی شود","باید سریع دستگاه را باز کرد","همیشه خطای بی‌اهمیت است"],1,"چراغ هشدار باید طبق دستورالعمل ایمنی بررسی و به مسئول مربوط گزارش شود."],
    ["Welche Aufgabe hat ein Sensor?",["اندازه‌گیری یا تشخیص وضعیت","افزایش حقوق","تمیزکردن کف","چاپ قرارداد"],0,"سنسور کمیت یا وضعیت را تشخیص می‌دهد و سیگنال می‌فرستد."]
   ]],
   ["پرستاری و مراقبت – Pflegefachfrau / Pflegefachmann",[
    ["Was ist bei der Händehygiene wichtig?",["فقط آخر شیفت","قبل و بعد از تماس طبق دستورالعمل بهداشت","فقط وقتی دست کثیف دیده شود","نیازی نیست"],1,"بهداشت دست طبق موقعیت‌های تعیین‌شده و دستورالعمل مرکز انجام می‌شود."],
    ["Ein Patient hat Schmerzen. Was tun Sie zuerst?",["نادیده گرفتن","گوش دادن، ارزیابی و اطلاع به پرستار مسئول","دادن دارو بدون اجازه","ترک اتاق"],1,"درد باید جدی گرفته، ارزیابی و در چارچوب صلاحیت به مسئول گزارش شود."],
    ["Was bedeutet Schweigepflicht?",["انتشار اطلاعات بیمار","حفظ محرمانگی اطلاعات بیمار","صحبت درباره بیمار در شبکه اجتماعی","دادن پرونده به دوستان"],1,"اطلاعات بیمار محرمانه است و فقط در چارچوب مجاز به اشتراک گذاشته می‌شود."]
   ]],
   ["فناوری اطلاعات – Fachinformatiker",[
    ["Was ist ein Betriebssystem?",["نرم‌افزار مدیریت منابع رایانه","نوعی کابل","صفحه‌کلید","چاپگر"],0,"سیستم‌عامل سخت‌افزار و منابع رایانه را مدیریت می‌کند."],
    ["Was macht ein sicheres Passwort aus?",["نام کوچک","123456","ترکیب طولانی و منحصربه‌فرد","یک رمز برای همه حساب‌ها"],2,"رمز طولانی، منحصربه‌فرد و ترجیحاً همراه با مدیریت امن رمز مناسب‌تر است."],
    ["Was bedeutet Fehleranalyse?",["حذف تصادفی فایل‌ها","بررسی منظم علت خطا","خاموش کردن همه سیستم‌ها","تغییر رمز دیگران"],1,"تحلیل خطا یعنی بررسی شواهد و یافتن علت اصلی مشکل."]
   ]],
   ["فروش و امور اداری – Einzelhandel / Büromanagement",[
    ["Ein Kunde ist unzufrieden. Wie reagieren Sie?",["بحث و جدل","گوش دادن محترمانه و بررسی راه‌حل","نادیده گرفتن","قطع مکالمه"],1,"گوش دادن فعال، آرامش و بررسی راه‌حل مطابق مقررات شرکت."],
    ["Was gehört zu einer guten E-Mail?",["موضوع روشن و لحن محترمانه","فقط حروف بزرگ","بدون سلام","اطلاعات ناقص"],0,"موضوع روشن، سلام، متن دقیق و امضای مناسب."],
    ["Ein Produkt kostet 80 Euro und hat 25 Prozent Rabatt. Wie viel kostet es?",["20 یورو","55 یورو","60 یورو","65 یورو"],2,"۲۵ درصد ۸۰ برابر ۲۰ است؛ قیمت نهایی ۶۰ یورو می‌شود."]
   ]],
   ["لجستیک و انبار – Fachlagerist / Lagerlogistik",[
    ["Was bedeutet „Bestandskontrolle“?",["کنترل موجودی کالا","تمیزکردن دفتر","مصاحبه شغلی","برنامه تعطیلات"],0,"کنترل موجودی یعنی تطبیق موجودی واقعی و ثبت‌شده."],
    ["Warum ist Ladungssicherung wichtig?",["برای زیبایی","برای جلوگیری از جابه‌جایی و حادثه","برای افزایش وزن","برای سرعت بیشتر"],1,"مهار بار از سقوط، جابه‌جایی و تصادف جلوگیری می‌کند."],
    ["Im Lager sind 120 Kartons. 35 werden versendet. Wie viele bleiben?",["75","80","85","95"],2,"۱۲۰ منهای ۳۵ برابر ۸۵ کارتن است."]
   ]],
   ["هتل، رستوران و آشپزی – Hotelfach / Koch",[
    ["Was ist bei der Arbeit mit Lebensmitteln besonders wichtig?",["بهداشت و نگهداری درست","استفاده از مواد تاریخ‌گذشته","بی‌توجهی به دما","عدم شست‌وشوی دست"],0,"بهداشت مواد غذایی، دمای مناسب و جلوگیری از آلودگی متقاطع ضروری است."],
    ["Ein Gast fragt nach einem Gericht ohne Nüsse. Was tun Sie?",["حدس زدن","بررسی مواد و خطر آلودگی و پرسش از مسئول آشپزخانه","قول قطعی بدون بررسی","نادیده گرفتن حساسیت"],1,"حساسیت غذایی جدی است؛ مواد و احتمال تماس متقاطع باید بررسی شود."],
    ["Was bedeutet Reservierung?",["صورتحساب","رزرو","شکایت","مرخصی"],1,"Reservierung یعنی رزرو میز یا اتاق."]
   ]]
  ];
  banks.forEach((group,gi)=>{const d=add(bank,"details","ausbildung-lesson");if(gi===0)d.open=true;add(d,"summary","",group[0]);group[1].forEach((q,qi)=>{const item=add(d,"div","ausbildung-question");add(item,"strong","",(qi+1)+". "+q[0]);const fb=add(item,"p","holoy-feedback","");q[1].forEach((answer,ai)=>{const b=add(item,"button","holoy-option",answer);b.type="button";b.addEventListener("click",()=>{if(item.dataset.done)return;item.dataset.done="1";item.querySelectorAll("button").forEach((x,k)=>{x.disabled=true;if(k===q[2])x.classList.add("correct");if(k===ai&&ai!==q[2])x.classList.add("wrong");});fb.textContent=(ai===q[2]?"آفرین، درست است. ":"پاسخ درست: "+q[1][q[2]]+". ")+q[3];});});});});
  const interview=card("تجربه ایرانی‌هایی که مسیر Ausbildung را طی کرده‌اند","این‌ها روایت‌ها و گزارش‌های منتشرشده توسط مراکز آموزشی، نهادهای رسمی یا رسانه‌ها هستند. همه‌شان الزاماً مهاجرت مستقیم از ایران با ویزای Ausbildung نبوده‌اند؛ مسیر هر نفر را جداگانه مشخص کرده‌ایم تا تجربه‌ها با هم اشتباه نشوند.");
  const stories=[
   ["صنعت و برق – امیر، Siemens","در روایت Einfach Zukunft، امیر ۳۳ ساله و اهل ایران معرفی شده؛ در ایران مهندسی برق خوانده و پس از ورود به آلمان در Siemens دوره Elektroniker für Betriebstechnik را گذرانده/می‌گذراند. در بخش‌های مختلف از جمله نگهداری، الکترونیک و مکاترونیک کار کرده و از تعمیر و ساخت تجهیزات و بررسی ایمنی گفته است. گزارش می‌گوید از سال ۲۰۱۴ در آلمان بوده؛ پس این نمونه مسیر مهاجرت مستقیم از بیرون آلمان با قرارداد Ausbildung را ثابت نمی‌کند.","https://www.einfachzukunft.de/en/amir/"],
   ["IT و برنامه‌نویسی – نسیم شهبازی","گزارش رسانه‌ای با همکاری IHK Rems-Murr می‌گوید نسیم شهبازی در فوریه ۲۰۲۰ از ایران وارد آلمان شد؛ در ایران کارشناسی فیزیک و کارشناسی ارشد مکانیک داشت و سابقه مهندسی داشت. پس از چالش یادگیری زبان و دشواری ورود به کار، با پشتیبانی مشاوران ادغام IHK وارد Ausbildung به‌عنوان Fachinformatikerin für Anwendungsentwicklung شد. این نمونه نشان می‌دهد تغییر مسیر حرفه‌ای ممکن است، اما زمان و پشتیبانی می‌خواهد.","https://www.bkz.de/nachrichten/wie-aus-fluechtlingen-fachkraefte-werden-175485.html"],
   ["پرستاری – شادنام کفاش و آیدا کرم‌وند","طبق گزارش رسمی Klinikum Landsberg، این دو ایرانی از اوت ۲۰۲۴ در آلمان بودند و از اول سپتامبر همان سال دوره سه‌ساله Pflegefachfrau را آغاز کردند. هر دو جداگانه به‌صورت آنلاین درخواست داده بودند و پس از ورود در همان مرکز با هم آشنا شدند. این یک نمونه مشخص از پذیرش در آموزش پرستاری است؛ جزئیات ویزا و سطح زبان در گزارش ذکر نشده است.","https://www.klinikum-landsberg.de/iran/"],
   ["دستیار دندان‌پزشکی – شانیه اشنا","مصاحبه JAzA با شانیه اشنا می‌گوید او ایرانی است، برای تحصیل به اوکراین رفته بود و پس از شروع جنگ به آلمان آمد. حدود ۹ ماه پس از ورود، Ausbildung دستیار دندان‌پزشکی (ZFA) را آغاز کرد و با نتیجه بسیار خوب به پایان رساند. این مسیر پس از ورود به آلمان بوده، نه نمونه مهاجرت مستقیم از ایران با ویزای Ausbildung.","https://www.jaza.berlin/news/artikel/stimme-aus-der-praxis-shania-ashna.html"],
   ["دستیار دندان‌پزشکی در مونیخ – نگین تخشا","وزارت اقتصاد ایالت بایرن در ویدئوی منتشرشده در ژانویه ۲۰۲۶ مسیر نگین تخشا را روایت می‌کند: او در ایران حقوق خوانده و سپس از طریق آموزش دوگانه وارد حرفه دستیار دندان‌پزشکی در مونیخ شده است. در مصاحبه از مانع زبان و نقش صبر و حمایت همکارانش می‌گوید. جزئیات دقیق نوع اقامت در این معرفی ذکر نشده است.","https://www.stmwi.bayern.de/mediathek/videos/56988-courage-for-a-new-start-negins-path-as-a-dental-assistant/"],
   ["خدمات و استخر – آرمین نصیرزاد","در مصاحبه IHK Hannover آمده آرمین نصیرزاد دو سال پیش از ایران به آلمان آمده، در ایران غواص حرفه‌ای بوده و مدرک کارشناسی داشته است. در Hann. Münden دوره Fachangestellter für Bäderbetriebe را می‌گذراند و به‌دلیل عملکرد آموزشی خوب، امکان کوتاه‌کردن دوره به میزان یک سال برایش فراهم شده؛ حمایت زبانی اختصاصی هم نقش داشته است.","https://www.ihk.de/hannover/hauptnavigation/ausbildung-und-weiterbildung/fachkraefte/welcome-business-center-ihk/nuif-regionalbotschafter-iv-6837182"],
   ["بانکداری – امیررضا چشمی","گزارش آژانس فدرال کار در فوریه ۲۰۲۶ می‌گوید امیررضا چشمی، ۲۵ ساله و اهل ایران، پس از یک دوره دو هفته‌ای آشنایی/کارآموزی در بانک VR-Bank در آگوست ۲۰۲۴ Ausbildung بانکداری (Bankkaufmann) را آغاز کرد. این تجربه اهمیت فرصت آزمایشی و نشان دادن انگیزه در محیط واقعی کار را نشان می‌دهد.","https://www.arbeitsagentur.de/faktor-a/mitarbeiter-finden/vom-praktikum-zur-ausbildung-so-funktioniert-es"],
   ["شیمی و صنعت – سومور عباسی","گزارش IHK Nord Westfalen از سومور عباسی، ۲۴ ساله از تهران، می‌گوید با علاقه به شیمی و علوم طبیعی برای فعالیت در یک شرکت تولید پوشش و رنگ صنعتی انتخاب شد. گزارش بیشتر درباره جذب نیروی متخصص و روند اداری تسریع‌شده است؛ آن را نمونه موفق مسیر Ausbildung معرفی نمی‌کنیم، بلکه نمونه ورود ایرانی متخصص به صنعت و نقش پشتیبانی IHK می‌دانیم.","https://www.ihk.de/nordwestfalen/wirtschaftsspiegel-online/im-fokus/fachkraefte-aus-der-ferne-5664430"]
  ];
  stories.forEach((s,i)=>{const d=add(interview,"details","ausbildung-lesson");if(i===0)d.open=true;add(d,"summary","",s[0]);para(d,s[1]);link(d,"خواندن مصاحبه / گزارش اصلی",s[2]);});
  para(interview,"نکته تحلیلی مشترک: زبان کاربردی، درخواست مستقیم و هدفمند، نشان دادن انگیزه، انعطاف در انتخاب شهر/رشته، دوره آزمایشی یا حمایت آموزشی و پیگیری مدارک، در چند روایت تکرار می‌شود. اما هیچ‌کدام تضمین نمی‌کند همان نتیجه برای متقاضی دیگری تکرار شود.");


  // Timed Ausbildung aptitude-test simulator
  const simulator=card("شبیه‌ساز آزمون ورودی Ausbildung","آزمون زمان‌دار تمرینی با سؤال‌های عمومی و تخصصی؛ ۱۲ سؤال، ۱۲ دقیقه و کارنامه با تحلیل پاسخ‌ها. این شبیه‌ساز رسمیِ هیچ شرکت یا نهاد آلمانی نیست.");
  const examBank=[
   {cat:"عمومی",q:"Sie kommen um 8:00 Uhr zur Arbeit. Der Arbeitsbeginn ist um 8:15 Uhr. Wie viel Zeit bleibt?",o:["۵ دقیقه","۱۵ دقیقه","۳۰ دقیقه","۴۵ دقیقه"],a:1,e:"از ۸:۰۰ تا ۸:۱۵ پانزده دقیقه فاصله است."},
   {cat:"عمومی",q:"Welche Zahl setzt die Reihe fort? 3 – 6 – 12 – 24 – …",o:["۳۰","۳۶","۴۸","۵۴"],a:2,e:"هر عدد دو برابر قبلی است؛ ۲۴ × ۲ = ۴۸."},
   {cat:"عمومی",q:"Was bedeutet „zuverlässig“?",o:["قابل اعتماد","بی‌حوصله","پرسرعت","پر سر و صدا"],a:0,e:"zuverlässig یعنی قابل اعتماد و مسئولیت‌پذیر."},
   {cat:"فنی",q:"Eine Zeichnung zeigt 4 Bohrungen mit je 5 mm Durchmesser. Was beschreibt die Angabe 5 mm?",o:["عمق قطعه","قطر هر سوراخ","طول کل قطعه","وزن قطعه"],a:1,e:"Durchmesser یعنی قطر؛ این عدد برای هر سوراخ است."},
   {cat:"فنی",q:"Welche Einheit misst elektrische Spannung?",o:["Ampere","Volt","Kilogramm","Liter"],a:1,e:"واحد اندازه‌گیری ولتاژ Volt است."},
   {cat:"فنی",q:"Eine Anlage zeigt eine Störung. Was ist der erste sinnvolle Schritt?",o:["نادیده گرفتن هشدار","بازکردن دستگاه بدون مجوز","ایمن‌سازی و گزارش طبق دستورالعمل","ادامه کار با هر شرایطی"],a:2,e:"ابتدا ایمنی را رعایت کن و طبق دستورالعمل به مسئول مربوط اطلاع بده."},
   {cat:"پرستاری",q:"Ein Patient berichtet über starke Schmerzen. Was tun Sie?",o:["گوش‌دادن، ارزیابی و اطلاع به پرستار مسئول","نادیده گرفتن","دادن دارو بدون مجوز","گفتن اینکه صبر کند"],a:0,e:"درد باید جدی گرفته و در محدوده صلاحیت به مسئول گزارش شود."},
   {cat:"پرستاری",q:"Was bedeutet Schweigepflicht im Pflegeberuf?",o:["انتشار اطلاعات بیمار","حفظ محرمانگی اطلاعات بیمار","صحبت با دوستان درباره بیمار","ارسال پرونده در پیام‌رسان شخصی"],a:1,e:"اطلاعات بیمار محرمانه است و فقط در چارچوب مجاز به اشتراک گذاشته می‌شود."},
   {cat:"IT",q:"Was ist ein Betriebssystem?",o:["مدیریت‌کننده منابع رایانه","نوعی کابل شبکه","برنامه طراحی لوگو","قطعه سخت‌افزاری"],a:0,e:"سیستم‌عامل منابع سخت‌افزاری و اجرای برنامه‌ها را مدیریت می‌کند."},
   {cat:"IT",q:"Welche Maßnahme verbessert die Kontosicherheit?",o:["استفاده از یک رمز برای همه سایت‌ها","رمز کوتاه و ساده","رمز منحصربه‌فرد و احراز هویت دومرحله‌ای","ارسال رمز برای همکار"],a:2,e:"رمز منحصربه‌فرد و احراز هویت دومرحله‌ای امنیت حساب را بهتر می‌کند."},
   {cat:"اداری",q:"Welche E-Mail ist professionell?",o:["بدون موضوع و سلام","موضوع روشن، سلام و متن محترمانه","تمام متن با حروف بزرگ","پیام مبهم و بدون امضا"],a:1,e:"ایمیل حرفه‌ای موضوع روشن، خطاب محترمانه و متن دقیق دارد."},
   {cat:"اداری",q:"Ein Kunde ist verärgert. Wie reagieren Sie am besten?",o:["قطع صحبت مشتری","بحث و جدل","گوش‌دادن آرام و بررسی راه‌حل","نادیده گرفتن درخواست"],a:2,e:"گوش‌دادن فعال و بررسی راه‌حل مطابق مقررات شرکت رویکرد حرفه‌ای است."},
   {cat:"لجستیک",q:"Im Lager liegen 150 Kartons. 48 werden versendet. Wie viele bleiben?",o:["۹۲","۱۰۲","۱۱۲","۱۲۲"],a:1,e:"۱۵۰ − ۴۸ = ۱۰۲ کارتن."},
   {cat:"لجستیک",q:"Warum wird eine Lieferung kontrolliert?",o:["برای تطبیق کالا و تعداد با اسناد","برای تغییر قیمت دلخواه","برای حذف برچسب‌ها","برای تأخیر عمدی"],a:0,e:"کنترل تحویل برای تطبیق نوع، تعداد و وضعیت کالا با اسناد است."},
   {cat:"هتلداری",q:"Ein Gast fragt nach einem Gericht ohne Nüsse. Was ist richtig?",o:["حدس‌زدن ترکیبات","بررسی مواد و احتمال تماس متقاطع با مسئول آشپزخانه","قول‌دادن بدون بررسی","نادیده گرفتن حساسیت"],a:1,e:"حساسیت غذایی جدی است؛ مواد و آلودگی متقاطع باید بررسی شود."},
   {cat:"هتلداری",q:"Was bedeutet „Reservierung“?",o:["شکایت","صورتحساب","رزرو","مرخصی"],a:2,e:"Reservierung یعنی رزرو میز، اتاق یا خدمات."}
  ];
  const controls=add(simulator,"div","ausbildung-sim-controls");
  const category=add(controls,"select","ausbildung-select");category.setAttribute("aria-label","دسته آزمون");
  ["ترکیبی","عمومی","فنی","پرستاری","IT","اداری","لجستیک","هتلداری"].forEach((v,i)=>{const op=add(category,"option","",v);op.value=i===0?"ترکیبی":v;});
  const startBtn=add(controls,"button","btn","شروع آزمون ۱۲ دقیقه‌ای");startBtn.type="button";
  const clock=add(simulator,"div","ausbildung-sim-clock","زمان باقی‌مانده: ۱۲:۰۰");
  const progressLine=add(simulator,"div","ausbildung-sim-progress","");
  const examArea=add(simulator,"div","ausbildung-sim-questions","");
  const result=add(simulator,"div","ausbildung-sim-result","");
  const history=add(simulator,"p","small","کارنامه‌های قبلی این شبیه‌ساز روی همین دستگاه ذخیره می‌شوند.");
  let active=[],answers={},seconds=720,tick=null,finished=true;
  const renderHistory=()=>{let h=[];try{h=JSON.parse(localStorage.getItem("holoyAusbildungExamHistory")||"[]");}catch(e){}history.textContent=h.length?"آخرین نتیجه‌ها: "+h.slice(-5).reverse().map(x=>x.score+"٪ ("+x.date+")").join(" · "):"هنوز آزمونی ثبت نشده است.";};
  const draw=()=>{
   examArea.innerHTML="";
   active.forEach((q,i)=>{
    const item=add(examArea,"div","ausbildung-sim-question");add(item,"strong","","سؤال "+(i+1)+" از "+active.length+" · "+q.cat);
    add(item,"p","ausbildung-sim-stem",q.q);
    const opts=add(item,"div","ausbildung-sim-options");
    q.o.forEach((v,j)=>{const b=add(opts,"button","ausbildung-sim-option",String.fromCharCode(65+j)+" ـ "+v);b.type="button";b.disabled=finished;b.classList.toggle("selected",answers[i]===j);b.addEventListener("click",()=>{if(finished)return;answers[i]=j;draw();});});
   });
   progressLine.textContent="پاسخ داده‌شده: "+Object.keys(answers).length+" از "+active.length;
  };
  const finish=(timeout=false)=>{
   if(finished)return;finished=true;if(tick)clearInterval(tick);
   let correct=0;examArea.innerHTML="";
   active.forEach((q,i)=>{const ok=answers[i]===q.a;if(ok)correct++;const item=add(examArea,"div","ausbildung-sim-question "+(ok?"sim-correct":"sim-wrong"));add(item,"strong","","سؤال "+(i+1)+" · "+(ok?"پاسخ درست":"پاسخ نادرست"));add(item,"p","ausbildung-sim-stem",q.q);add(item,"p","small","پاسخ شما: "+(answers[i]===undefined?"بدون پاسخ":q.o[answers[i]]));add(item,"p","small","پاسخ صحیح: "+q.o[q.a]);add(item,"p","ausbildung-sim-explain",q.e);});
   const score=Math.round(correct/active.length*100);const title=score>=80?"عملکرد عالی":score>=60?"نتیجه قابل قبول؛ ادامه تمرین":"نیاز به تمرین بیشتر";
   add(result,"h3","","نتیجه: "+score+" از ۱۰۰ · "+title);
   add(result,"p","","پاسخ صحیح: "+correct+" از "+active.length+" · پاسخ غلط یا بی‌پاسخ: "+(active.length-correct)+(timeout?" · زمان آزمون تمام شد.":""));
   add(result,"p","small","این نتیجه فقط عملکرد همین تمرین را نشان می‌دهد و معیار رسمی پذیرش شرکت‌ها نیست.");
   try{const h=JSON.parse(localStorage.getItem("holoyAusbildungExamHistory")||"[]");h.push({score,correct,total:active.length,date:new Date().toLocaleDateString("fa-IR")});localStorage.setItem("holoyAusbildungExamHistory",JSON.stringify(h.slice(-30)));}catch(e){}
   renderHistory();const again=add(result,"button","btn secondary","آزمون جدید");again.type="button";again.addEventListener("click",begin);
  };
  const begin=()=>{
   if(tick)clearInterval(tick);const c=category.value;
   let pool=examBank.filter(q=>c==="ترکیبی"||q.cat===c);
   if(c==="ترکیبی")pool=examBank.slice();
   active=pool.sort(()=>Math.random()-.5).slice(0,Math.min(12,pool.length));answers={};seconds=720;finished=false;result.innerHTML="";
   clock.textContent="زمان باقی‌مانده: ۱۲:۰۰";draw();
   tick=setInterval(()=>{seconds--;clock.textContent="زمان باقی‌مانده: "+Math.floor(seconds/60).toString().padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");if(seconds<=0)finish(true);},1000);
   const submit=add(simulator,"button","btn","پایان آزمون و دریافت کارنامه");submit.type="button";submit.addEventListener("click",()=>finish(false));
  };
  startBtn.addEventListener("click",begin);renderHistory();

  add(page,"p","ausbildung-disclaimer","این راهنما اطلاعات عمومی آموزشی است، نه مشاوره حقوقی یا تضمین مهاجرت. تصمیم ویزا فقط با مرجع رسمی است؛ برای هر پرونده، ملیت، محل اقامت، مدارک، تاریخ درخواست و مقررات روز باید جداگانه بررسی شود.");
  try{if(sessionStorage.getItem("holoyActivePage")==="holoyPageAusbildung")show();}catch(e){}
  return true;
}
if(!initAusbildung()){
  const start=()=>{if(initAusbildung()&&observer)observer.disconnect();};
  let observer=null;
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});
  if(typeof MutationObserver!=="undefined"){observer=new MutationObserver(start);observer.observe(document.documentElement,{childList:true,subtree:true});}
  setTimeout(()=>{if(observer)observer.disconnect();},10000);
}
})();