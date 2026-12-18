{const r=document.documentElement;let l=null;try{l=localStorage.getItem('lang')}catch(e){}
if(!l)l=(navigator.language||'en').toLowerCase().startsWith('he')?'he':'en';
const set=x=>{r.dataset.lang=x;r.lang=x;r.dir=x==='he'?'rtl':'ltr';try{localStorage.setItem('lang',x)}catch(e){}
 document.querySelectorAll('.lang').forEach(b=>b.textContent=x==='he'?'English':'עברית');
 document.querySelectorAll('[data-href-he]').forEach(a=>a.href=a.dataset['href'+(x==='he'?'He':'En')]);};
set(l);document.addEventListener('click',e=>{if(e.target.closest('.lang'))set(r.dataset.lang==='he'?'en':'he')});}
