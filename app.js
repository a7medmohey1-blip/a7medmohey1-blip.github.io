const $=id=>document.getElementById(id),cats=['Key visuals','Social media','Editorial','Compositing'],modal=document.querySelector('dialog')
$('jobs').innerHTML=['Hive Studio|Jun 2026 — Present','Maven|May 2025 — Apr 2026','Telfaz Agency|May 2023 — Aug 2024','Buzz Integration|Mar 2022 — Jun 2023','Omar Studio|May 2021 — Jan 2022','Leo Burnett|Jan 2021 — Mar 2021'].map(x=>'<div>'+x.replace('|','<em>')+'</em></div>').join('')
const brands='OBO Mall|Almatar|B-Gate|Yalla Nesafer|Al Rajhi Bank|M|Above and Beyond|Drone|Nestlé|Humane World for Animals|Noug|Qrea|KONE|Algioshy Steel|Fastrack|AUX|Lucente|Scope|SerioPharm|Savola|ROSHN|Isuzu|CS Center|Neurovia AI|S-Class|Elsewedy|Savilera|Seertech|Judi|AIB|Aurora|Italiano|VRcompare|Al Behar|Fresh juice|Fajr|American International Insurance|Health awareness|Frox|Lactel'.split('|')
for(let i of [21,9,13,5,16,22,11,20,15,26,30,17,2,19,10,24,...Array.from({length:40},(_,j)=>j+1)].filter((x,i,a)=>a.indexOf(x)==i))$('marks').insertAdjacentHTML('beforeend','<img loading="lazy" alt="'+brands[i-1]+'" src="Mark_'+String(i).padStart(2,'0')+'.svg">')
$('more').onclick=()=>$('more').textContent=$('marks').classList.toggle('all')?'Show fewer −':'Show all 40 logos +'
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
