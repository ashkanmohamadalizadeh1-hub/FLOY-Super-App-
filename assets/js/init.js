renderGrammarUnit();searchWords('');
renderStats();renderLessons();renderVocab();renderQuiz();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}

renderExamProgress();
renderGoetheReport();
