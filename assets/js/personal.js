(()=>{'use strict';
const $=id=>document.getElementById(id);
const read=(key,fallback)=>{try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v)}catch(e){return fallback}};
const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch(e){}};
const root=document.documentElement;
const themeButton=$('holoyThemeToggle');
function setTheme(theme){const dark=theme==='dark';root.dataset.theme=dark?'dark':'light';if(themeButton){themeButton.setAttribute('aria-pressed',String(dark));themeButton.textContent=dark?'☀️ حالت روشن':'🌙 حالت تیره';}write('holoyTheme',dark?'dark':'light');}
setTheme(read('holoyTheme','light'));
themeButton?.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
const nameInput=$('holoyNameInput'), saveName=$('holoySaveName'), greeting=$('holoyGreeting');
function updateGreeting(){const name=(read('holoyUserName','')||'').trim();if(greeting)greeting.textContent=name?'سلام '+name+'! خوش اومدی 🌟':'سلام! خوش اومدی به Holoy 🌟';if(nameInput&&document.activeElement!==nameInput)nameInput.value=name;}
updateGreeting();
saveName?.addEventListener('click',()=>{const name=(nameInput?.value||'').trim().slice(0,32);write('holoyUserName',name);updateGreeting();if(saveName){saveName.textContent='ذخیره شد ✓';setTimeout(()=>saveName.textContent='ثبت اسم',1400);}});
const clock=$('holoyClock'),date=$('holoyDate');
function updateClock(){const now=new Date();if(clock)clock.textContent=new Intl.DateTimeFormat('fa-IR',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(now);if(date)date.textContent=new Intl.DateTimeFormat('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(now);}
updateClock();setInterval(updateClock,1000);
const totalEl=$('holoyStudyTotal'),sessionEl=$('holoyStudySession'),startBtn=$('holoyStudyStart'),pauseBtn=$('holoyStudyPause'),resetBtn=$('holoyStudyReset');
let total=Math.max(0,Number(read('holoyStudyTotal',0))||0);
let runningSince=Number(read('holoyStudyRunningSince',0))||0;
let sessionBase=0;
function secondsNow(){return total+(runningSince?Math.max(0,Math.floor((Date.now()-runningSince)/1000)):0);}
function fmt(seconds){seconds=Math.max(0,Math.floor(seconds));const h=Math.floor(seconds/3600),m=Math.floor(seconds%3600/60),s=seconds%60;return [h,m,s].map(n=>String(n).padStart(2,'0')).join(':');}
function paintTimer(){if(totalEl)totalEl.textContent=fmt(secondsNow());if(sessionEl)sessionEl.textContent=runningSince?'در حال محاسبه زمان مطالعه':'آماده شروع مطالعه';if(startBtn)startBtn.disabled=!!runningSince;if(pauseBtn)pauseBtn.disabled=!runningSince;}
function start(){if(runningSince)return;runningSince=Date.now();write('holoyStudyRunningSince',runningSince);paintTimer();}
function pause(){if(!runningSince)return;total=secondsNow();runningSince=0;write('holoyStudyTotal',total);write('holoyStudyRunningSince',0);paintTimer();}
startBtn?.addEventListener('click',start);pauseBtn?.addEventListener('click',pause);
resetBtn?.addEventListener('click',()=>{if(!confirm('زمان مطالعه ثبت‌شده پاک شود؟'))return;total=0;runningSince=0;write('holoyStudyTotal',0);write('holoyStudyRunningSince',0);paintTimer();});
paintTimer();setInterval(paintTimer,1000);
window.addEventListener('pagehide',()=>{if(runningSince)write('holoyStudyRunningSince',runningSince);});
})();