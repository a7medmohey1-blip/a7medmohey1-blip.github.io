const $=id=>document.getElementById(id),cats=['Key visuals','Social media','Editorial','Compositing'],modal=document.querySelector('dialog')
$('jobs').innerHTML=['Hive Studio|Jun 2026 — Present','Maven|May 2025 — Apr 2026','Telfaz Agency|May 2023 — Aug 2024','Buzz Integration|Mar 2022 — Jun 2023','Omar Studio|May 2021 — Jan 2022','Leo Burnett|Jan 2021 — Mar 2021'].map(x=>'<div>'+x.replace('|','<em>')+'</em></div>').join('')
const brands='OBO Mall|Almatar|B-Gate|Yalla Nesafer|Al Rajhi Bank|M|Above and Beyond|Drone||Humane World for Animals|Noug|Qrea|KONE|Algioshy Steel|Fastrack|AUX|Lucente|Scope|SerioPharm|Savola|ROSHN|Isuzu|CS Center|Neurovia AI|S-Class|Elsewedy|Savilera|Seertech|Judi|AIB|Aurora|Italiano|VRcompare|Al Behar|Fresh juice|Fajr|American International Insurance|Health awareness|Frox|Lactel'.split('|')
for(let i of [21,9,13,5,16,22,11,20,15,26,30,17,2,19,10,24,...Array.from({length:40},(_,j)=>j+1)].filter((x,i,a)=>x!==9&&a.indexOf(x)==i))$('marks').insertAdjacentHTML('beforeend','<img loading="lazy" alt="'+brands[i-1]+'" src="Mark_'+String(i).padStart(2,'0')+'.svg">')
// Keep the original grid available as a static view.
function setupClientMotion(){
  const grid=$('marks'), toggle=$('more')
  const logos=Array.from(grid.children)
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const style=document.createElement('style')
  style.textContent=`
    #marks.rolling {display:flex;flex-direction:column;align-items:stretch;gap:clamp(28px,4vw,62px);overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
    #marks .logo-belt{display:flex;width:max-content;animation:clientSlide 78s linear infinite}
    #marks .logo-belt:last-child{animation-direction:reverse}
    #marks .logo-set{display:flex;align-items:center;min-width:100vw;justify-content:space-around}
    #marks.rolling .logo-set img{display:block;width:clamp(88px,9vw,158px);height:clamp(44px,5vw,76px);margin-inline:clamp(16px,2.3vw,48px);object-fit:contain;user-select:none}
    @keyframes clientSlide{from{transform:translateX(0)}to{transform:translateX(-50%)}}
    @media(max-width:760px){#marks .logo-belt{animation-duration:64s}}
    @media(hover:hover){#marks:hover .logo-belt{animation-play-state:paused}}
    #marks.held .logo-belt{animation-play-state:paused}
  `
  document.head.append(style)
  function render(gridMode){
    grid.replaceChildren()
    grid.classList.toggle('rolling',!gridMode)
    grid.classList.toggle('all',gridMode)
    toggle.setAttribute('aria-controls','marks')
    toggle.textContent=gridMode?'Resume motion →':'Show all 39 logos +'
    if(gridMode){grid.append(...logos);return}
    for(let row=0;row<2;row++){
      const belt=document.createElement('div'),set=document.createElement('div')
      belt.className='logo-belt'
      set.className='logo-set'
      logos.forEach((logo,i)=>{
        if(i%2!==row)return
        logo.loading='eager'
        logo.draggable=false
        set.append(logo)
      })
      const repeat=set.cloneNode(true)
      repeat.setAttribute('aria-hidden','true')
      belt.append(set,repeat)
      grid.append(belt)
    }
  }
  grid.addEventListener('pointerdown',event=>{
    grid.setPointerCapture(event.pointerId)
    grid.classList.add('held')
  })
  grid.addEventListener('lostpointercapture',()=>grid.classList.remove('held'))
  toggle.onclick=()=>render(grid.classList.contains('rolling'))
  render(motion.matches)
  motion.addEventListener('change',()=>render(motion.matches))
}
setupClientMotion()
let projects,photos,pos,limit
function show(i){
 pos=(i+photos.length)%photos.length
 const [src,name]=photos[pos]
 $('art').src=''+src+'.webp';$('art').alt=name
 $('caption').textContent=name+' · '+(pos+1)+' / '+photos.length
 if(!modal.open)modal.showModal()
}
function add(){
 for(const [name,imgs,title,body] of projects.slice(limit,limit+6)){
 let a=document.createElement('article')
 a.innerHTML='<div class="row"></div><h3>'+name+' ↗</h3>'+(body?'<p>'+body+'</p>':'')
 for(let s of imgs){
 let b=document.createElement('button');b.className='image'
 b.innerHTML='<img loading="lazy" src="'+s+'.webp" alt="'+name+'">'
 b.onclick=()=>show(photos.findIndex(x=>x[0]==s));a.firstChild.append(b)
 }
 $('gallery').append(a)
 }
 limit+=6;$('next').hidden=limit>=projects.length
}
function select(k){
 projects=works.filter(w=>w[4]==k);photos=projects.flatMap(w=>w[1].map(s=>[s,w[0]]))
 $('station').textContent='0'+(3+k)+' / '+cats[k].toUpperCase()+' / '+photos.length+' IMAGES'
 Array.from($('tabs').children).forEach((b,i)=>{b.classList.toggle('active',i==k);b.setAttribute('aria-pressed',i==k)})
 $('gallery').replaceChildren();limit=0;add()
}
cats.forEach((name,i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i);$('tabs').append(b)})
document.querySelectorAll('[data-k]').forEach(a=>a.onclick=()=>select(+a.dataset.k))
$('next').onclick=add;$('prev').onclick=()=>show(pos-1);$('forward').onclick=()=>show(pos+1);$('closebtn').onclick=()=>modal.close()
modal.onkeydown=e=>{if(e.key=='ArrowLeft')show(pos-1);if(e.key=='ArrowRight')show(pos+1)}
let start;modal.ontouchstart=e=>start=e.touches[0].clientX;modal.ontouchend=e=>{let dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>55)show(pos+Math.sign(dx))}
select(0)
