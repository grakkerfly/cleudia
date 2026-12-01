'use strict';
// EDIT YOUR SOCIAL LINKS HERE. Every button and account label updates automatically.
const SITE_LINKS = {
  twitter: 'https://x.com/solcleudia',
  pumpfun: 'https://pump.fun/coin/DmNpx2GdP6GyWHPNgTuogeERLKvomVjK8s2GUXYhpump'
};

function updateSocialLinks(links = SITE_LINKS) {
  for (const [key, value] of Object.entries(links)) {
    const url = new URL(value);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      throw new Error(`Invalid ${key} URL: use https:// or http://`);
    }
    document.querySelectorAll(`[data-social="${key}"]`).forEach(link => {
      link.href = url.href;
    });
    if (key === 'twitter') {
      const username = url.pathname.split('/').filter(Boolean)[0];
      document.querySelectorAll('[data-twitter-label]').forEach(label => {
        label.textContent = username ? `${label.dataset.twitterLabel}@${username}` : 'X';
      });
    }
  }
}
updateSocialLinks();

const looks=[
{id:'fullbody',name:'Look 00',film:'Escape Velocity',detail:'THE CATWALK. THE PRICE TAG. THE WHOLE DELUSION.',position:'50% 35%'},
{id:'siren',name:'The Siren',film:'Cleudyssey',detail:'THE ROCKS. THE STARE. THE UNANSWERED DMS.',position:'43% 30%'},
{id:'ghost',name:'The Ghost',film:'Cleudyssey',detail:'WHISPERING ABSOLUTELY NOTHING.',position:'46% 40%'},
{id:'chrome',name:'Chrome',film:'Cleudyssey',detail:'THE RAVE. THE ALUMINUM FOIL.',position:'50% 35%'},
{id:'bed-projection',name:'The Holo',film:'Cleudyssey',detail:'THE 3 A.M. BEDROOM. STILL NO SIGNAL.',position:'76% 40%'},
{id:'mask',name:'The Mask',film:'Cleudyssey',detail:'THE FACE CARD HAS DECLINED.',position:'50% 35%'},
{id:'desk',name:'Desktop Diva',film:'Aero',detail:'TRAPPED IN THE MONITOR. THRIVING.',position:'50% 35%'},
{id:'airplane',name:'Out of Air',film:'Airplane Mode',detail:'NO WIFI. NO THOUGHTS. JUST ALTITUDE.',position:'50% 35%'},
{id:'bliss',name:'Touch Grass.exe',film:'Bliss',detail:'THE DEFAULT WALLPAPER. THE FINAL FORM.',position:'50% 35%'}];
const slides=document.querySelector('#slides'),pips=document.querySelector('.pips'),strip=document.querySelector('.strip');
looks.forEach((look,i)=>{const slide=document.createElement('div');slide.className='slide'+(i===3?' on':'');slide.innerHTML=`<img src="assets/${look.id}.png" alt="CLEUDIA — ${look.name}, hand-drawn parody" style="object-position:${look.position}" ${i===3?'fetchpriority="high"':'loading="lazy"'}><div class="cvbox" style="left:47%;top:19%;width:15%;height:24%"><span>a face <b>0.02</b></span></div>`;slides.append(slide);const pip=document.createElement('button');pip.type='button';pip.setAttribute('aria-label',`Show ${look.name}`);pip.className=i===3?'on':'';pip.setAttribute('aria-pressed',String(i===3));pip.addEventListener('click',()=>{show(i);restart();});pips.append(pip);const card=document.createElement('a');card.className='look';card.href=`#look-${look.id}`;card.setAttribute('role','listitem');card.innerHTML=`<span class="ph"><img src="assets/${look.id}.png" alt="CLEUDIA, ${look.name}" loading="lazy" style="object-position:${look.position}"></span><span class="lab"><b>${look.film}</b> · ${look.detail}</span><h3>${look.name}</h3>`;card.addEventListener('click',e=>{e.preventDefault();openLook(look);});strip.append(card);});
let current=3,timer,paused=false;
function show(index){current=index;slides.querySelectorAll('.slide').forEach((s,i)=>s.classList.toggle('on',i===index));pips.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('on',i===index);b.setAttribute('aria-pressed',String(i===index));});document.querySelector('[data-rd="film"]').textContent=looks[index].film.toUpperCase();document.querySelector('[data-rd="id"]').textContent=`CLEUDIA / ${looks[index].name.toUpperCase()}`;}
function restart(){clearInterval(timer);if(!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.hidden)timer=setInterval(()=>show((current+1)%looks.length),7500);}
restart();document.addEventListener('visibilitychange',restart);const pause=document.querySelector('#pause');pause.addEventListener('click',()=>{paused=!paused;pause.textContent=paused?'Play slideshow':'Pause slideshow';pause.setAttribute('aria-pressed',String(paused));restart();});
const header=document.querySelector('.site-h');const onScroll=()=>header.classList.toggle('solid',scrollY>40);addEventListener('scroll',onScroll,{passive:true});onScroll();
const menu=document.querySelector('.menu-b'),nav=document.querySelector('.nav');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}));
const dialog=document.querySelector('#look-dialog');function openLook(look){document.querySelector('#look-title').textContent=look.name;document.querySelector('#look-image').src=`assets/${look.id}.png`;document.querySelector('#look-image').alt=`CLEUDIA — ${look.name}`;document.querySelector('#look-caption').textContent=`${look.film.toUpperCase()} · ${look.detail}`;dialog.showModal();}
document.querySelector('#close-look').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});document.querySelectorAll('[data-look]').forEach(a=>a.addEventListener('click',e=>{const look=looks.find(l=>l.id===a.dataset.look);if(look){e.preventDefault();openLook(look);}}));
document.querySelector('#copy-prompt').addEventListener('click',async()=>{const text=document.querySelector('#identity-prompt').textContent,status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText(text);status.textContent='Copied.';}catch{const range=document.createRange();range.selectNodeContents(document.querySelector('#identity-prompt'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent='Text selected. Press Ctrl+C or Command+C.';}});
