/* Light/dark: starts from the device setting; the sun/moon button overrides it for this visit only (kept per tab, so it survives moving between pages). Loaded in <head> so the page never flashes the wrong colours. */
{const r=document.documentElement,dark=matchMedia('(prefers-color-scheme:dark)');
const I='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const sun=I+'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const moon=I+'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const saved=()=>{try{return sessionStorage.getItem('theme')}catch(e){return null}};
const paint=()=>{const d=r.dataset.theme==='dark',he=r.lang==='he';
 const t=he?(d?'מעבר למצב בהיר':'מעבר למצב כהה'):(d?'Switch to light mode':'Switch to dark mode');
 document.querySelectorAll('.theme').forEach(b=>{b.innerHTML=d?sun:moon;b.title=t;b.setAttribute('aria-label',t)});};
const apply=()=>{r.dataset.theme=saved()||(dark.matches?'dark':'light');paint()};
apply();
dark.addEventListener('change',apply);
addEventListener('pageshow',apply);
document.addEventListener('DOMContentLoaded',paint);
new MutationObserver(paint).observe(r,{attributes:true,attributeFilter:['lang']});
document.addEventListener('click',e=>{if(!e.target.closest('.theme'))return;
 const n=r.dataset.theme==='dark'?'light':'dark';try{sessionStorage.setItem('theme',n)}catch(x){}r.dataset.theme=n;paint()});}
