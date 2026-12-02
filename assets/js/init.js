renderGrammarUnit();searchWords('');
renderStats();renderLessons();renderVocab();renderQuiz();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}

renderExamProgress();
renderGoetheReport();

// PWA installation prompt for supported Android browsers.
let holoyInstallPrompt=null;
const holoyInstallButton=document.getElementById('installAppBtn');
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault();holoyInstallPrompt=event;
 if(holoyInstallButton)holoyInstallButton.classList.remove('hidden');
});
if(holoyInstallButton){holoyInstallButton.addEventListener('click',async()=>{
 if(!holoyInstallPrompt){holoyInstallButton.textContent='از منوی سه‌نقطه Chrome گزینه Install app را بزن';return;}
 holoyInstallPrompt.prompt();
 try{await holoyInstallPrompt.userChoice;}catch(e){}
 holoyInstallPrompt=null;holoyInstallButton.classList.add('hidden');
});}
window.addEventListener('appinstalled',()=>{if(holoyInstallButton){holoyInstallButton.textContent='Holoy نصب شد ✓';holoyInstallButton.classList.remove('hidden');holoyInstallButton.disabled=true;}});
