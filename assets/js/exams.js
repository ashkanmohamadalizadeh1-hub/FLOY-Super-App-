
const holoyExamAnswers = {listen:1,read:1,listen2a:2,listen2b:0,listen2c:1,read2a:1,read2b:2,read2c:0,listen3:0,read3:2};
const holoyExamKeys = Object.keys(holoyExamAnswers);
state.examAnswers = state.examAnswers || {};
state.speakingChecks = state.speakingChecks || [false,false,false,false,false];
while(state.speakingChecks.length<5)state.speakingChecks.push(false);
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
 save();renderExamProgress();renderGoetheReport();
}
function resetGoetheExam(){
 state.examAnswers={};state.examRunSaved=false;state.goetheReportSavedFor=false;state.writingScores={};state.speakingChecks=[false,false,false,false,false];state.speakingAssessmentSubmitted=false;save();
 document.querySelectorAll("#examSection .quiz-option").forEach(b=>{b.disabled=false;b.classList.remove("answer-correct","answer-wrong")});
 document.querySelectorAll("#examSection .feedback").forEach(e=>{e.textContent="";e.className="feedback"});
 document.querySelectorAll(".speaking-checklist input").forEach(b=>{b.checked=false;});
 document.querySelectorAll("#examSection textarea").forEach(t=>{t.value="";});
 renderExamProgress();renderGoetheReport();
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
 const positives=checks.filter(x=>x.endsWith("مناسب است.")||x.endsWith("شد.")||x.endsWith("شده.")||x.endsWith("ذکر شده.")||x.endsWith("دیده می‌شود."));
 const score=Math.round(25*positives.length/checks.length);
 state.writingScores=state.writingScores||{};state.writingScores[which]=score;save();
 out.className="feedback "+(score>=9?"correct":"incorrect");
 out.textContent=checks.join(" ")+" امتیاز تمرینی این متن: "+fa(score)+" از ۱۵. این ارزیابی خودکار مقدماتی است و جای تصحیح انسانی یا نمره رسمی Goethe را نمی‌گیرد.";
 renderGoetheReport();
}
function saveSpeakingCheck(i,checked){state.speakingChecks[i]=checked;save();renderGoetheReport();}
function completeSpeakingAssessment(){state.speakingAssessmentSubmitted=true;save();renderGoetheReport();const host=document.getElementById('goetheReport');if(host)host.scrollIntoView({behavior:'smooth',block:'center'});}
function renderGoetheReport(){
 const host=document.getElementById("goetheReport");if(!host)return;
 const answered=holoyExamKeys.filter(k=>Object.prototype.hasOwnProperty.call(state.examAnswers,k));
 const listenKeys=["listen","listen2a","listen2b","listen2c","listen3"],readKeys=["read","read2a","read2b","read2c","read3"];
 const moduleScore=keys=>Math.round(keys.filter(k=>Object.prototype.hasOwnProperty.call(state.examAnswers,k)&&state.examAnswers[k]===holoyExamAnswers[k]).length*5);
 const listening=moduleScore(listenKeys),reading=moduleScore(readKeys);
 const ws=state.writingScores||{},writingDone=Object.prototype.hasOwnProperty.call(ws,1)&&Object.prototype.hasOwnProperty.call(ws,2);
 const writing=writingDone?Math.round((ws[1]+ws[2])/2):null;
 const checks=state.speakingChecks||[false,false,false,false,false];
 const speakingDone=state.speakingAssessmentSubmitted===true,speaking=Math.round(checks.filter(Boolean).length/5*25);
 const completed=answered.length===holoyExamKeys.length&&writingDone&&speakingDone;
 const total=listening+reading+(writing===null?0:writing)+speaking;
 const history=state.goetheHistory||[];const previous=history.length?history[history.length-1].score:null;
 if(completed&&!state.goetheReportSavedFor){state.goetheHistory=history.concat([{score:total,date:todayKey}]).slice(-30);state.goetheReportSavedFor=true;save();}
 const trend=previous===null?"اولین کارنامه ثبت‌شده":total>previous?"▲ پیشرفت "+fa(total-previous)+" امتیاز نسبت به آزمون قبل":total<previous?"▼ افت "+fa(previous-total)+" امتیاز نسبت به آزمون قبل":"بدون تغییر نسبت به آزمون قبل";
 const rows=[["Hören · شنیدن",listening,answered.filter(k=>listenKeys.includes(k)).length,5],["Lesen · خواندن",reading,answered.filter(k=>readKeys.includes(k)).length,5],["Schreiben · نوشتن",writing,writingDone?2:Object.keys(ws).length,2],["Sprechen · گفتاری",speaking,checks.filter(Boolean).length,5]];
 host.innerHTML='<div class="report-total"><div><small>امتیاز فعلی تمرینی</small><strong>'+fa(total)+' / ۱۰۰</strong><span>'+fa(total)+'٪</span></div><div class="report-status">'+(completed?(total>=60?'حدنصاب تمرینی کسب شد':'حدنصاب تمرینی کسب نشد'):'کارنامه موقت · آزمون هنوز کامل نیست')+'</div></div><p class="report-trend">'+(completed?trend:'روند پیشرفت پس از تکمیل اولین آزمون قابل نمایش است.')+'</p>'+rows.map(r=>'<div class="report-row"><div><b>'+r[0]+'</b><span>'+(r[1]===null?'در انتظار تکمیل':fa(r[1])+' از ۲۵')+'</span></div><div class="progress"><span style="width:'+(r[1]===null?0:r[1]/25*100)+'%"></span></div><small>'+fa(r[2])+' از '+fa(r[3])+' مورد تکمیل شده</small></div>').join('')+'<p class="small">'+(completed?'نتیجه نهایی: '+fa(total)+' از ۱۰۰ · '+(total>=60?'قبولی در معیار تمرینی این اپ':'نیاز به تمرین بیشتر'):'برای کارنامه نهایی، به همه ۱۰ سؤال شنیدن/خواندن پاسخ بده، هر دو متن نوشتاری را بررسی کن و ۵ مورد گفتاری را خودارزیابی کن.')+'</p><p class="small">نکته: نمره نوشتن بر اساس چک‌لیست مقدماتی و گفتاری بر اساس خودارزیابی است؛ این کارنامه رسمی یا معادل نمره‌دهی ممتحن Goethe نیست.</p>';
}
