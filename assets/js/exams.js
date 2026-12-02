
const holoyExamAnswers = {listen:1,read:1,listen2a:2,listen2b:0,listen2c:1,read2a:1,read2b:2,read2c:0,listen3:0,read3:2};
const holoyExamKeys = Object.keys(holoyExamAnswers);
state.examAnswers = state.examAnswers || {};
state.speakingChecks = state.speakingChecks || [false,false,false];
function renderExamProgress(){
 const el=document.getElementById("examProgress"); if(!el)return;
 const answered=holoyExamKeys.filter(k=>Object.prototype.hasOwnProperty.call(state.examAnswers,k));
 const correct=answered.filter(k=>state.examAnswers[k]===holoyExamAnswers[k]).length;
 const pct=answered.length?Math.round(correct/answered.length*100):0;
 document.querySelectorAll(".speaking-checklist input").forEach((b,i)=>{b.checked=!!state.speakingChecks[i];});
 document.querySelectorAll("#examSection .quiz-option").forEach(b=>{const call=b.getAttribute("onclick")||"";if(!call.includes("examFeedback('"))return;const tail=call.split("examFeedback('")[1],key=tail.split("'")[0],choice=parseInt(tail.split(",")[1],10);if(Object.prototype.hasOwnProperty.call(state.examAnswers,key)){b.disabled=true;if(choice===holoyExamAnswers[key])b.classList.add("answer-correct");if(choice===state.examAnswers[key]&&choice!==holoyExamAnswers[key])b.classList.add("answer-wrong");}});
 el.innerHTML='<div class="exam-progress-head"><b>پیشرفت آزمون Goethe A1</b><span>'+fa(answered.length)+' از '+fa(holoyExamKeys.length)+' سؤال</span></div><div class="progress"><span style="width:'+(answered.length/holoyExamKeys.length*100)+'%"></span></div><p class="small">پاسخ درست: '+fa(correct)+' · پاسخ داده‌شده: '+fa(answered.length)+' · درصد فعلی: '+fa(pct)+'٪</p>'+(answered.length===holoyExamKeys.length?'<p class="tag">آزمون کامل شد · نتیجه: '+fa(correct)+' از '+fa(holoyExamKeys.length)+'</p>':'<p class="small">پاسخ‌ها روی همین دستگاه ذخیره می‌شوند؛ می‌توانی بعداً ادامه بدهی.</p>');
}
function examFeedback(type,n){
 const el=document.getElementById(type+"Feedback"); if(!el||!Object.prototype.hasOwnProperty.call(holoyExamAnswers,type))return;
 if(Object.prototype.hasOwnProperty.call(state.examAnswers,type)){el.textContent="این سؤال قبلاً پاسخ داده شده است. برای تلاش دوباره، آزمون را از نو شروع کن.";return;}
 state.examAnswers[type]=n;
 const ok=n===holoyExamAnswers[type],module=el.closest(".exam-module");
 const buttons=module?Array.from(module.querySelectorAll(".quiz-option")):[];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===holoyExamAnswers[type])b.classList.add("answer-correct");if(i===n&&!ok)b.classList.add("answer-wrong")});
 el.className="feedback "+(ok?"correct":"incorrect");
 el.textContent=ok?"درست است! آفرین؛ پاسخ صحیح است.":"پاسخ اشتباه است؛ گزینه سبزرنگ پاسخ صحیح را نشان می‌دهد.";
 const done=holoyExamKeys.filter(k=>Object.prototype.hasOwnProperty.call(state.examAnswers,k));
 if(done.length===holoyExamKeys.length&&!state.examRunSaved){
  const count=done.filter(k=>state.examAnswers[k]===holoyExamAnswers[k]).length,pct=Math.round(count/holoyExamKeys.length*100);
  state.quizScores.push(pct);state.quizScores=state.quizScores.slice(-30);
  state.quizHistory.push({type:"Goethe A1",label:"آزمون چهارمهارته A1",score:pct,open:0,close:pct,high:pct,low:pct,date:todayKey});
  state.quizHistory=state.quizHistory.slice(-50);state.examRunSaved=true;
  el.textContent+=" آزمون کامل شد؛ نتیجه "+fa(count)+" از "+fa(holoyExamKeys.length)+" ثبت شد.";
 }
 save();renderExamProgress();
}
function resetGoetheExam(){
 state.examAnswers={};state.examRunSaved=false;save();
 document.querySelectorAll("#examSection .quiz-option").forEach(b=>{b.disabled=false;b.classList.remove("answer-correct","answer-wrong")});
 document.querySelectorAll("#examSection .feedback").forEach(e=>{e.textContent="";e.className="feedback"});
 renderExamProgress();
}
function checkExamWriting(which){
 const id=which===1?"examWriting":"examWriting2",out=document.getElementById("examWritingFeedback"+which);
 const raw=(document.getElementById(id)?.value||"").trim();if(!out)return;
 if(!raw){out.className="feedback incorrect";out.textContent="اول متن آلمانی خودت را بنویس.";return;}
 const v=raw.toLowerCase(),checks=[];
 if(raw.length>=35)checks.push("طول پیام مناسب است.");else checks.push("پیام را کامل‌تر کن؛ حدود ۳۵ نویسه یا بیشتر بنویس.");
 if(/\b(hallo|liebe|lieber|guten tag)\b/.test(v))checks.push("شروع پیام بررسی شد.");else checks.push("یک سلام یا خطاب مثل Hallo یا Liebe/Lieber اضافه کن.");
 if(/\b(liebe grüße|viele grüße|tschüss|bis bald)\b/.test(v))checks.push("پایان‌بندی دیده شد.");else checks.push("در پایان عبارت خداحافظی یا امضا اضافه کن.");
 if(which===1){
  if(/\b(kaffee|tee|treffen|einladen)\b/.test(v))checks.push("دعوت یا قرار در متن دیده می‌شود.");else checks.push("دعوت را روشن بیان کن؛ مثلاً Kaffee trinken یا treffen.");
  if(/\b(um|uhr|morgen|samstag|sonntag|montag|dienstag|mittwoch|donnerstag|freitag)\b/.test(v))checks.push("زمان یا روز در متن دیده می‌شود.");else checks.push("روز یا ساعت قرار را مشخص کن.");
  if(/\b(im|am|bei|vor|in|park|café|cafe)\b/.test(v))checks.push("نشانه‌ای از مکان در متن دیده می‌شود.");else checks.push("مکان قرار را مشخص کن.");
 }else{
  if(/\b(samstag|sonntag|montag|dienstag|mittwoch|donnerstag|freitag)\b/.test(v))checks.push("روز قرار ذکر شده.");else checks.push("روز قرار را ذکر کن.");
  if(/\b(nicht|leider|kann)\b/.test(v))checks.push("لغو قرار یا ناتوانی بیان شده.");else checks.push("واضح بگو نمی‌توانی بیایی؛ مثلاً Ich kann leider nicht kommen.");
  if(/\b(weil|krank|arbeit|termin|muss)\b/.test(v))checks.push("دلیل در متن دیده می‌شود.");else checks.push("یک دلیل کوتاه اضافه کن.");
 }
 const positives=checks.filter(x=>x.endsWith("شد.")||x.endsWith("شده.")||x.endsWith("ذکر شده.")||x.endsWith("دیده می‌شود."));
 out.className="feedback "+(positives.length>=4?"correct":"incorrect");
 out.textContent=checks.join(" ")+" این بازبینی خودکار مقدماتی است؛ تصحیح کامل دستور زبان یا نمره رسمی Goethe نیست.";
}
function saveSpeakingCheck(i,checked){state.speakingChecks[i]=checked;save();}
