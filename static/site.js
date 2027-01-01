const $=s=>document.querySelector(s),main=$('main'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
for(const [id,change] of [['symbol',v=>$('#logo').src=v+'.svg'],['colour',v=>document.body.style.setProperty('--nav',v)]]){
 const field=$('#'+id);if(!field)continue;if(localStorage[id])field.value=localStorage[id];change(field.value);field.onchange=()=>{localStorage[id]=field.value;change(field.value);scrollTo(0,0)}
}
const slides=[db.slides.at(-1),...db.slides.slice(0,-1)]
function slide(i){
 const s=slides[i];$('figure').innerHTML='<button class="slide" aria-label="Next photograph"><img src="'+s.image+'" alt="'+esc(s.alt)+'"></button><figcaption><span>'+esc(s.alt)+'</span><div class="dots">'+slides.map((a,n)=>'<button aria-label="Show photo '+(n+1)+'" class="'+(i===n?'on':'')+'"></button>').join('')+'</div></figcaption>'
}
document.addEventListener('click',e=>{if(!e.target.closest('#people'))$('#people').open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#people').open=false})
if($('figure')){
 let current=0, timer
 const button=document.createElement('button')
 button.className='play'
 function show(n){
  current=n; slide(n)
  $('.dots').prepend(button)
  $('.slide').onclick=()=>{play(false);show((n+1)%slides.length);$('.slide').focus({preventScroll:true})}
  document.querySelectorAll('.dots button:not(.play)').forEach((b,i)=>b.onclick=()=>{play(false);show(i);$('.dots .on').focus({preventScroll:true})})
 }
 function play(on){
  clearInterval(timer)
  timer=on?setInterval(()=>show((current+1)%slides.length),5000):null
  button.textContent=on?'Pause':'Play'
 }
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
