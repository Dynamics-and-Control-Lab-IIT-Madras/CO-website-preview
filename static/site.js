const $=s=>document.querySelector(s),main=$('main'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
for(const [id,change] of [['symbol',v=>$('#logo').src=v+'.svg'],['colour',v=>document.body.style.setProperty('--nav',v)]]){
 const field=$('#'+id);if(!field)continue;if(localStorage[id])field.value=localStorage[id];change(field.value);field.onchange=()=>{localStorage[id]=field.value;change(field.value);scrollTo(0,0)}
}
const slides=[db.slides.at(-1),...db.slides.slice(0,-1)]
document.addEventListener('click',e=>{if(!e.target.closest('#people'))$('#people').open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#people').open=false})
// Slideshow: the photos and controls are created once, then only shown or hidden, so the page does not move
if($('figure')){
 $('figure').innerHTML='<button class="slide" aria-label="Next photograph">'+slides.map(s=>'<img src="'+esc(s.image)+'" alt="'+esc(s.alt)+'">').join('')+'</button><figcaption><span></span><div class="dots"><button class="play"></button>'+slides.map((s,n)=>'<button class="dot" aria-label="Show photo '+(n+1)+'"></button>').join('')+'</div></figcaption>'
 const photos=document.querySelectorAll('.slide img'),dots=document.querySelectorAll('.dot'),button=$('.play')
 let current=0, timer
 function show(n){
  current=n
  photos.forEach((p,i)=>p.classList.toggle('on',i===n))
  dots.forEach((d,i)=>d.classList.toggle('on',i===n))
  $('figcaption span').textContent=slides[n].alt
 }
 function play(on){
  clearInterval(timer)
  timer=on?setInterval(()=>show((current+1)%slides.length),5000):null
  button.textContent=on?'Pause':'Play'
 }
 $('.slide').onclick=()=>{play(false);show((current+1)%slides.length)}
 dots.forEach((d,i)=>d.onclick=()=>{play(false);show(i)})
 button.onclick=()=>play(!timer)
 show(0);play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
}
function jump(){
 const key=location.hash.slice(1)
 if(!key)return
 if(['home','research','faculty','students','alumni','publications','events','prospective','search','contact'].includes(key)&&$('figure')){
  if(key!=='home')location.replace(key+'.html')
  return
 }
 const target=document.getElementById(key)
 if(target){
  const detail=target.matches('details')?target:target.querySelector('details')
  if(detail)detail.open=true
  target.scrollIntoView({block:'center'})
 }
}
jump();window.addEventListener('hashchange',jump)

const active=[...document.querySelectorAll('nav a')].find(a=>a.pathname===location.pathname || (location.pathname.endsWith('/') && a.getAttribute('href')==='index.html'))
if(active){active.classList.add('current');active.setAttribute('aria-current','page');if(active.closest('details'))$('nav summary').classList.add('current')}
