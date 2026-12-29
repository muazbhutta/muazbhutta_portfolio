/* Home page: papers cross the line once, then on tap. Everything is already in its final state without this file. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,AR=document.documentElement.dir==='rtl';
const flow=$('#flow'),fill=$('#fill'),pile=$('#pile'),papers=$$('#pile>div'),rows=$$('#done li'),head=$('.rpw');let w=0,pan=()=>{};
const line=()=>{w=0;pan();const r=flow.getBoundingClientRect();fill.style.transform=`scaleY(${Math.max(0,Math.min(1,(innerHeight*.62-r.top)/r.height))})`},ask=()=>{w||(w=requestAnimationFrame(line))};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);line();
document.documentElement.classList.add('js');
const cross=i=>{const p=papers[i],li=rows[i],card=p.firstElementChild;if(p.busy)return Promise.resolve();p.busy=1;p.classList.remove('ok');li.classList.add('wait');
  const a=card.getBoundingClientRect(),b=li.querySelector('svg').getBoundingClientRect(),f=flow.getBoundingClientRect(),c=p.cloneNode(true);
  for(const k of ['role','tabindex','aria-label','style'])c.removeAttribute(k);c.setAttribute('aria-hidden','true');c.className='fly';c.style.cssText=`left:${a.left-f.left}px;top:${a.top-f.top}px;width:${a.width}px;height:${a.height}px`;flow.append(c);
  const k=pile.getBoundingClientRect().width/pile.offsetWidth||1,dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
  return c.animate([{transform:`scale(${k})`,opacity:1},{transform:`translate(${dx*.45}px,${dy*.3-26}px) rotate(${AR?-5:5}deg) scale(.86)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.1)`,opacity:.15}],{duration:760,easing:'cubic-bezier(.45,.05,.3,1)'}).finished.catch(()=>{}).then(()=>{c.remove();li.classList.remove('wait');p.classList.add('ok');p.busy=0})};
if(calm)papers.forEach(p=>p.classList.add('ok'));
else{rows.forEach(r=>r.classList.add('wait'));head.classList.add('wait');
  const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io.disconnect();
    Promise.all(papers.map((_,i)=>new Promise(r=>setTimeout(()=>cross(i).then(r),450+i*480)))).then(()=>head.classList.remove('wait'))},{threshold:.45});io.observe($('#done'));
  setTimeout(()=>head.classList.remove('wait'),5000)}
let z=9;const go=i=>{papers[i].style.zIndex=++z;if(calm)return;cross(i)};
papers.forEach((p,i)=>{let s=null,moved=0;
  p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(i)}});
  p.addEventListener('click',()=>{if(moved){moved=0;return}go(i)});
  // with a mouse, a paper can be picked up and dropped over the line
  p.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;s=[e.clientX-(p.dx||0),e.clientY-(p.dy||0)];moved=0;p.setPointerCapture(e.pointerId);p.style.zIndex=++z});
  p.addEventListener('pointermove',e=>{if(!s)return;const x=e.clientX-s[0],y=e.clientY-s[1];if(Math.abs(x-(p.dx||0))+Math.abs(y-(p.dy||0))>3)moved=1;if(moved){p.dx=x;p.dy=y;p.style.translate=`${x}px ${y}px`}});
  const up=()=>{if(!s)return;s=null;if(!moved)return;const a=p.getBoundingClientRect(),m=$('.rail i').getBoundingClientRect(),over=AR?a.left<m.left:a.right>m.right;
    if(over){cross(i);p.dx=p.dy=0;p.style.translate=''}};
  p.addEventListener('pointerup',up);p.addEventListener('pointercancel',up)});
// each project once: its papers fly into the screen, the screen opens, the stamp lands
const cards=$$('.pj');
const open1=c=>{if(c.seen)return;c.seen=1;if(calm){c.classList.add('on');return}
  const d=c.querySelector('.desk'),sc=c.querySelector('.sc'),a=d.getBoundingClientRect(),b=sc.getBoundingClientRect(),o=c.getBoundingClientRect(),f=document.createElement('div');
  f.className='fly';f.setAttribute('aria-hidden','true');f.style.cssText=`left:${a.left-o.left}px;top:${a.top-o.top}px;width:${a.width}px;height:${a.height}px`;f.append(d.cloneNode(true));c.append(f);
  const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+Math.min(b.height,260)/2-a.top-a.height/2;
  setTimeout(()=>c.classList.add('on'),430);
  f.animate([{transform:'none',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(.35)`,opacity:.1}],{duration:720,easing:'cubic-bezier(.5,.05,.4,1)'}).finished.catch(()=>{}).then(()=>f.remove())};
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){open1(e.target.closest('.pj'));io2.unobserve(e.target)}}),{rootMargin:'0px 0px -26% 0px'});cards.forEach(c=>io2.observe(c.querySelector('.out')));
// on phones a tall screenshot moves inside its frame as the visitor scrolls
const pics=cards.map(c=>c.querySelector('.sc picture')).filter(Boolean);
pan=()=>{if(calm||innerWidth>640)return;for(const p of pics){const r=p.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const g=p.lastElementChild,room=g.offsetHeight-r.height;if(room<10)continue;const t=Math.max(0,Math.min(1,(innerHeight*.62-r.top)/(innerHeight*.75)));g.style.transform=`translateY(${-t*Math.min(room,r.height*.9)}px)`}};
const ta=$('#ta'),tx=$('#tx'),send=$('#go'),base=send.href;ta.addEventListener('input',()=>{const v=ta.value.trim();tx.textContent=v||'…';send.href=base+encodeURIComponent(v)});
}
