(function () {
"use strict";
const nav = document.getElementById("holoySkillNav");
const pages = document.getElementById("holoyPages");
if (!nav || !pages || document.getElementById("holoyPageAusbildung")) return;

const tab = document.createElement("button");
tab.type = "button";
tab.className = "holoy-tab";
tab.textContent = "آوسبیلدونگ";
tab.dataset.page = "holoyPageAusbildung";
const page = document.createElement("section");
page.className = "holoy-page";
page.id = "holoyPageAusbildung";
page.setAttribute("aria-label", "آوسبیلدونگ از صفر");
nav.appendChild(tab);
pages.appendChild(page);

function node(tag, className, text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
}
function add(parent, tag, className, text) {
  const item = node(tag, className, text);
  parent.appendChild(item);
  return item;
}
function panel(title, description) {
  const card = add(page, "article", "holoy-panel ausbildung-panel");
  add(card, "h3", "", title);
  if (description) add(card, "p", "", description);
  return card;
}
function speakGerman(text) {
  if (typeof window.speak === "function") window.speak(text);
  else if (typeof window.speakText === "function") window.speakText(text, "de-DE");
}
function showAusbildung() {
  pages.querySelectorAll(".holoy-page").forEach(p => p.classList.toggle("active", p === page));
  nav.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === tab));
  try { sessionStorage.setItem("holoyActivePage", page.id); } catch (e) {}
  window.scrollTo({ top: 0, behavior: "auto" });
}
tab.addEventListener("click", showAusbildung);

let progress = [];
let chosenProfession = "";
try {
  progress = JSON.parse(localStorage.getItem("holoyAusbildungProgress") || "[]");
  if (!Array.isArray(progress)) progress = [];
  chosenProfession = localStorage.getItem("holoyAusbildungProfession") || "";
} catch (e) { progress = []; }

add(page, "h2", "holoy-page-title", "آوسبیلدونگ در آلمان؛ از صفر شروع کن");
add(page, "p", "holoy-page-intro", "یک مسیر آموزشی ساده برای آشنایی با آموزش حرفه‌ای در آلمان؛ حتی اگر هنوز آلمانی بلد نیستی.");

const welcome = panel("Willkommen! خوش آمدی 👋", "در این مسیر اول با مفهوم آوسبیلدونگ آشنا می‌شوی، بعد واژه‌های پایه را یاد می‌گیری و قدم‌به‌قدم برای انتخاب رشته، درخواست و مصاحبه آماده می‌شوی.");
add(welcome, "p", "ausbildung-note", "این بخش آموزشی و راهنمای عمومی است. شرایط پذیرش، سطح زبان، مدارک و زمان‌بندی بسته به رشته، کارفرما، ایالت و وضعیت متقاضی فرق می‌کند؛ پیش از اقدام باید اطلاعات رسمی همان موقعیت را بررسی کنی.");

const progressCard = panel("پیشرفت مسیر من", "درس‌ها را به‌ترتیب بخوان و پس از یادگیری هرکدام، تیک آن را ثبت کن.");
const progressLabel = add(progressCard, "strong", "ausbildung-progress-label", "");
const progressTrack = add(progressCard, "div", "ausbildung-progress-track");
const progressFill = add(progressTrack, "span", "ausbildung-progress-fill");
const steps = [
  { title: "۱. آوسبیلدونگ چیست؟", level: "شروع از صفر", text: "Ausbildung یعنی آموزش حرفه‌ای. در آن برای یادگیری یک شغل، دانش نظری و مهارت عملی را فرا می‌گیری. در مدل دوگانه معمولاً آموزش در شرکت و مدرسه حرفه‌ای با هم انجام می‌شود.", phrase: "Ich möchte eine Ausbildung machen.", meaning: "من می‌خواهم یک دوره آموزش حرفه‌ای بگذرانم.", vocab: [["die Ausbildung","آموزش حرفه‌ای"],["der Beruf","شغل"],["lernen","یاد گرفتن"],["der Betrieb","شرکت / محل کار"],["die Berufsschule","مدرسه حرفه‌ای"]] },
  { title: "۲. انواع مسیرهای آموزشی", level: "مفهوم پایه", text: "در Ausbildung دوگانه (duale Ausbildung) معمولاً آموزش عملی در شرکت و آموزش نظری در Berufsschule ترکیب می‌شوند. در برخی رشته‌ها مسیر مدرسه‌ای (schulische Ausbildung) وجود دارد. ساختار و شرایط هر رشته را جداگانه بررسی کن.", phrase: "Ich lerne im Betrieb und in der Berufsschule.", meaning: "من در شرکت و مدرسه حرفه‌ای یاد می‌گیرم.", vocab: [["dual","دوگانه"],["schulisch","مدرسه‌ای"],["die Praxis","کار عملی"],["die Theorie","نظریه"],["der Ausbildungsplatz","جایگاه آوسبیلدونگ"]] },
  { title: "۳. آشنایی با رشته‌ها و انتخاب شغل", level: "کشف علاقه‌ها", text: "رشته را فقط بر اساس اسم یا حقوق انتخاب نکن. ببین کار روزانه آن چیست، به چه مهارت‌هایی نیاز دارد، محیط کار چگونه است و آیا به علاقه و توانایی تو می‌خورد یا نه.", phrase: "Ich interessiere mich für Technik.", meaning: "من به فناوری علاقه دارم.", vocab: [["der Mechatroniker / die Mechatronikerin","متخصص مکاترونیک"],["der Elektroniker / die Elektronikerin","متخصص برق"],["der Industriemechaniker / die Industriemechanikerin","مکانیک صنعتی"],["die Pflegefachkraft","نیروی متخصص مراقبت و پرستاری"],["der Fachinformatiker / die Fachinformatikerin","متخصص فناوری اطلاعات"]] },
  { title: "۴. زبان و شرایط ورود", level: "آماده‌سازی", text: "برای هر موقعیت، آگهی رسمی را بخوان: سطح زبان مورد انتظار، مدرک تحصیلی، مدارک ترجمه‌شده، تجربه یا مهارت‌های لازم ممکن است متفاوت باشد. از همین حالا زبان عمومی A1 را تقویت کن و بعد واژگان تخصصی رشته را اضافه کن.", phrase: "Welche Deutschkenntnisse brauche ich?", meaning: "به چه سطحی از زبان آلمانی نیاز دارم؟", vocab: [["die Sprachkenntnisse","دانش زبان"],["das Zeugnis","کارنامه / گواهی تحصیلی"],["die Bewerbung","درخواست شغلی"],["die Voraussetzung","شرط / پیش‌نیاز"],["die Erfahrung","تجربه"]] },
  { title: "۵. درخواست و مدارک (Bewerbung)", level: "ورود به فرایند درخواست", text: "درخواست معمولاً می‌تواند شامل رزومه (Lebenslauf)، نامه انگیزشی (Anschreiben) و مدارک تحصیلی یا گواهی‌های مرتبط باشد. فهرست دقیق را از آگهی کارفرما بگیر و مدارک را مطابق همان آماده کن.", phrase: "Anbei sende ich meine Bewerbungsunterlagen.", meaning: "مدارک درخواست خود را پیوست ارسال می‌کنم.", vocab: [["der Lebenslauf","رزومه"],["das Anschreiben","نامه درخواست / انگیزشی"],["die Unterlagen","مدارک"],["das Vorstellungsgespräch","مصاحبه"],["die Stelle","موقعیت شغلی"]] },
  { title: "۶. آمادگی برای مصاحبه", level: "تمرین گفت‌وگو", text: "در مصاحبه معمولاً باید خودت را معرفی کنی، درباره علاقه‌ات به رشته توضیح بدهی و نشان بدهی درباره شغل تحقیق کرده‌ای. پاسخ کوتاه، روشن و صادقانه بهتر از جمله‌های پیچیده و حفظی است.", phrase: "Warum möchten Sie diese Ausbildung machen?", meaning: "چرا می‌خواهید این دوره آوسبیلدونگ را بگذرانید؟", vocab: [["die Stärke","نقطه قوت"],["die Motivation","انگیزه"],["zuverlässig","قابل اعتماد"],["teamfähig","توانمند در کار گروهی"],["die Frage","پرسش"]] }
];

const lessonList = add(page, "div", "holoy-stack ausbildung-lessons");
const checklist = [];
steps.forEach((step, index) => {
  const card = add(lessonList, "details", "ausbildung-lesson");
  if (index === 0) card.open = true;
  const summary = add(card, "summary", "", step.title);
  add(summary, "span", "ausbildung-level", step.level);
  add(card, "p", "", step.text);
  const phrase = add(card, "div", "ausbildung-phrase");
  add(phrase, "strong", "", step.phrase);
  add(phrase, "span", "", step.meaning);
  const audio = add(phrase, "button", "holoy-audio-action", "🔊 شنیدن");
  audio.type = "button";
  audio.addEventListener("click", () => speakGerman(step.phrase));
  add(card, "h4", "ausbildung-subhead", "واژگان این درس");
  const words = add(card, "div", "ausbildung-vocab");
  step.vocab.forEach(pair => {
    const row = add(words, "div", "ausbildung-word");
    add(row, "strong", "", pair[0]);
    add(row, "span", "", pair[1]);
    const play = add(row, "button", "ausbildung-word-audio", "🔊");
    play.type = "button";
    play.setAttribute("aria-label", "شنیدن " + pair[0]);
    play.addEventListener("click", () => speakGerman(pair[0]));
  });
  const label = add(card, "label", "ausbildung-complete");
  const checkbox = add(label, "input", "", "");
  checkbox.type = "checkbox";
  checkbox.checked = progress.includes(index);
  add(label, "span", "", "این درس را یاد گرفتم");
  checkbox.addEventListener("change", () => {
    progress = progress.filter(n => n !== index);
    if (checkbox.checked) progress.push(index);
    try { localStorage.setItem("holoyAusbildungProgress", JSON.stringify(progress)); } catch (e) {}
    updateProgress();
  });
  checklist.push(checkbox);
});
function updateProgress() {
  const count = progress.length;
  progressLabel.textContent = count + " از " + steps.length + " درس تکمیل شده";
  progressFill.style.width = (count / steps.length * 100) + "%";
}
updateProgress();

const choice = panel("رشته موردعلاقه من", "فعلاً فقط علاقه‌ات را ثبت کن؛ بعداً می‌توانی درباره وظایف و شرایط همان رشته بیشتر یاد بگیری.");
const select = add(choice, "select", "ausbildung-select");
select.setAttribute("aria-label", "انتخاب رشته موردعلاقه");
[
  ["","هنوز انتخاب نکرده‌ام"],
  ["Industriemechaniker/in","مکانیک صنعتی"],
  ["Mechatroniker/in","مکاترونیک"],
  ["Elektroniker/in","برق صنعتی"],
  ["Fachinformatiker/in","فناوری اطلاعات"],
  ["Pflegefachkraft","مراقبت و پرستاری"],
  ["Kaufmann/-frau","امور بازرگانی و اداری"],
  ["Andere","رشته‌ای دیگر"]
].forEach(([value,label]) => {
  const option = add(select, "option", "", label);
  option.value = value;
});
select.value = chosenProfession;
const saved = add(choice, "p", "ausbildung-note", chosenProfession ? "انتخاب ذخیره‌شده: " + chosenProfession : "هنوز رشته‌ای انتخاب نشده است.");
const saveChoice = add(choice, "button", "btn secondary", "ذخیره علاقه من");
saveChoice.type = "button";
saveChoice.addEventListener("click", () => {
  chosenProfession = select.value;
  try { localStorage.setItem("holoyAusbildungProfession", chosenProfession); } catch (e) {}
  saved.textContent = chosenProfession ? "انتخاب ذخیره شد: " + chosenProfession : "انتخاب رشته پاک شد.";
});

const phrases = panel("۱۰ عبارت ساده برای شروع", "روی دکمه بزن تا عبارت آلمانی را بشنوی. معنی فارسی زیر هر عبارت آمده است.");
[
 ["Ich heiße … .","اسم من ... است."],
 ["Ich komme aus … .","من اهل ... هستم."],
 ["Ich wohne in … .","من در ... زندگی می‌کنم."],
 ["Ich lerne Deutsch.","من آلمانی یاد می‌گیرم."],
 ["Ich suche einen Ausbildungsplatz.","من دنبال یک جایگاه آوسبیلدونگ هستم."],
 ["Ich interessiere mich für diesen Beruf.","من به این شغل علاقه دارم."],
 ["Können Sie mir bitte helfen?","ممکن است لطفاً به من کمک کنید؟"],
 ["Welche Unterlagen brauche ich?","به چه مدارکی نیاز دارم؟"],
 ["Wann beginnt die Ausbildung?","این دوره چه زمانی شروع می‌شود؟"],
 ["Vielen Dank für Ihre Zeit.","از وقتی که گذاشتید بسیار متشکرم."]
].forEach(([de,fa]) => {
  const row = add(phrases, "div", "ausbildung-phrase-row");
  const textBox = add(row, "div", "");
  add(textBox, "strong", "", de);
  add(textBox, "span", "", fa);
  const play = add(row, "button", "holoy-audio-action", "🔊");
  play.type = "button";
  play.addEventListener("click", () => speakGerman(de.replaceAll("…", " ")));
});

const quiz = panel("آزمون کوتاه پایان مسیر", "سه سؤال ساده؛ پاسخ را انتخاب کن و بازخورد را بخوان.");
const questions = [
  {q:"Ausbildung یعنی چه؟",a:["تعطیلات","آموزش حرفه‌ای","گواهینامه رانندگی"],correct:1,why:"Ausbildung به معنی آموزش حرفه‌ای است."},
  {q:"در مدل دوگانه معمولاً چه چیزی ترکیب می‌شود؟",a:["شرکت و مدرسه حرفه‌ای","فقط آموزش آنلاین","فقط کلاس زبان"],correct:0,why:"در مدل دوگانه، آموزش عملی در شرکت و آموزش نظری در مدرسه حرفه‌ای ترکیب می‌شوند."},
  {q:"Lebenslauf چیست؟",a:["رزومه","قرارداد اجاره","گواهی زبان"],correct:0,why:"Lebenslauf یعنی رزومه یا شرح سوابق."}
];
let score = 0;
questions.forEach((q,i) => {
  const item = add(quiz, "div", "ausbildung-question");
  add(item, "strong", "", (i+1) + ". " + q.q);
  const feedback = add(item, "p", "holoy-feedback", "");
  q.a.forEach((answer,j) => {
    const button = add(item, "button", "holoy-option", answer);
    button.type = "button";
    button.addEventListener("click", () => {
      if (item.dataset.answered) return;
      item.dataset.answered = "1";
      item.querySelectorAll("button").forEach((b,k) => {
        b.disabled = true;
        if (k === q.correct) b.classList.add("correct");
        if (k === j && j !== q.correct) b.classList.add("wrong");
      });
      if (j === q.correct) score++;
      feedback.textContent = (j === q.correct ? "آفرین، درست است. " : "پاسخ درست: " + q.a[q.correct] + ". ") + q.why;
      if (i === questions.length - 1) result.textContent = "نتیجه این تمرین: " + score + " از " + questions.length + " پاسخ درست.";
    });
  });
});
const result = add(quiz, "p", "ausbildung-result", "پس از پاسخ به سؤال‌ها، نتیجه اینجا نمایش داده می‌شود.");

const footer = add(page, "p", "ausbildung-disclaimer", "یادآوری: این درس‌ها راهنمای آموزشی عمومی‌اند و جایگزین بررسی آگهی رسمی، مشاوره تخصصی یا اطلاعات مراجع مسئول نیستند.");
})();