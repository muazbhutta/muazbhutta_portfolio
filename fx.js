/* Motion for the site. Drawn by hand, no libraries. It stops off screen and for people who prefer less motion. */
{
document.documentElement.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=innerWidth<700,DPR=Math.min(devicePixelRatio||1,small?1.5:1.75);
if(calm)document.querySelectorAll('svg.art').forEach(s=>s.pauseAnimations?.());
const loop=(el,draw)=>{let on=false,id=0;const f=t=>{if(!on)return;draw(t/1000);id=requestAnimationFrame(f)};new IntersectionObserver(([e])=>{const v=e.isIntersecting&&!calm;if(v&&!on){on=true;id=requestAnimationFrame(f)}else if(!v){on=false;cancelAnimationFrame(id)}}).observe(el);if(calm)draw(4)};
const fit=c=>{const r=c.getBoundingClientRect(),w=Math.round(r.width*DPR),h=Math.round(r.height*DPR);if(c.width!==w||c.height!==h){c.width=w;c.height=h}return[r.width,r.height]};
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(77);

/* Hero: stars, light on the water, a passing plane */
const sky=document.querySelector('.sky');
if(sky){const x=sky.getContext('2d'),stars=[...Array(small?34:80)].map(()=>[rnd(),rnd()**1.6*.3,rnd()*6.3,.5+rnd()*1.1]),gl=[...Array(small?34:80)].map(()=>[rnd(),rnd(),rnd()*6.3,rnd()]);
 let W=0,H=0;const size=()=>[W,H]=fit(sky);let safe=[];const area=()=>{const r=sky.getBoundingClientRect();safe=[...document.querySelectorAll('.who,.hero h1,.hero .lead,.hero .btns')].map(e=>e.getBoundingClientRect()).map(q=>[q.left-r.left-8,q.top-r.top-6,q.right-r.left+8,q.bottom-r.top+6])};const both=()=>{size();area()};addEventListener('resize',both);both();document.fonts?.ready.then(both);
 loop(sky,t=>{x.setTransform(DPR,0,0,DPR,0,0);x.clearRect(0,0,W,H);
  const iw=innerWidth<=640?577*1000/900*.999:Math.max(W*1.12,1560),k=innerWidth<=640?1000/1404*.9:iw/2600,hz=innerWidth<=640?1000*1010/1560:1010*k-60,sun=innerWidth<=640?W/2-641/2+641*.43:W/2-iw/2+1330*k,wh=innerWidth<=640?190:300*k;
  for(const[a,b,p,s]of stars){const X=a*W,Y=b*hz*1.2+4;if(safe.some(q=>X>q[0]&&X<q[2]&&Y>q[1]&&Y<q[3]))continue;const o=.25+.6*Math.abs(Math.sin(t*.7+p));x.fillStyle=`rgba(255,255,255,${o})`;x.beginPath();x.arc(a*W,b*hz*1.2+4,s,0,7);x.fill()}
  for(const[a,b,p,q]of gl){const y=hz+8+b*b*wh,spread=60+b*W*.26,o=Math.max(0,Math.sin(t*(1+q)+p))*.55*(1-b*.6);if(o<.03)continue;const cx=sun+(a-.5)*2*spread+Math.sin(t*.5+p)*8,l=(10+34*b)*(.6+q);const g=x.createLinearGradient(cx-l,0,cx+l,0);g.addColorStop(0,'rgba(255,214,160,0)');g.addColorStop(.5,`rgba(255,226,186,${o})`);g.addColorStop(1,'rgba(255,214,160,0)');x.fillStyle=g;x.fillRect(cx-l,y,l*2,1.4+b*1.6)}
  const f=(t%26)/26,px=-60+f*(W+120),py=hz*.2-f*hz*.07;x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(px,py,1.6,0,7);x.fill();if(t%1.2<.14){x.fillStyle='#ff8a7a';x.beginPath();x.arc(px-5,py+1,2.4,0,7);x.fill()}
 });
 /* Phones turn a little toward the pointer */
 const fan=document.querySelector('.fan');if(fan&&!calm&&matchMedia('(hover:hover)').matches){const ph=[...fan.children];document.querySelector('.hero').addEventListener('pointermove',e=>{const dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;ph.forEach((p,i)=>{const d=1-Math.abs(i-2)*.22;p.style.transition='transform .5s cubic-bezier(.2,.7,.2,1)';p.style.transform=`rotateY(${dx*16*d}deg) rotateX(${-dy*9*d}deg) translateY(${-6*d}px)`})},{passive:true})}}

/* The agents: a small 3D scene */
const orb=document.getElementById('orb');
if(orb){const x=orb.getContext('2d'),li=[...document.querySelectorAll('#ag-list li')],now=document.getElementById('ag-now');
 const biz=orb.dataset.biz.split('|'),FT=document.documentElement.lang==='ar'?'A':'T',FD=FT==='A'?'A':'D';const A=['#ffb98a','#ff8fae','#8fc0ff','#c3a2ff','#7fe0bd','#ffd879'].map((c,i)=>({n:li[i].dataset.n,c,a:[.2,2.6,3.9,.9,5.3,1.9][i],r:[.98,.92,1.04,.9,1,.94][i],tilt:[.3,1.15,-.45,-1.05,.75,-.12][i],s:.17}));
 const P=[...Array(small?150:320)].map((_,i,q)=>{const y=1-2*(i+.5)/q.length,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
 let W=0,H=0,yaw=.3,pit=-.2,vy=0,drag=null,sel=0,hold=0,pos=[];const size=()=>[W,H]=fit(orb);addEventListener('resize',size);size();
 const rot=([a,b,c],y,p)=>{const X=a*Math.cos(y)+c*Math.sin(y),Z=-a*Math.sin(y)+c*Math.cos(y);return[X,b*Math.cos(p)-Z*Math.sin(p),b*Math.sin(p)+Z*Math.cos(p)]};
 const pick=i=>{sel=i;li.forEach((l,j)=>l.classList.toggle('on',j===i));const im=li[i].dataset.im,pic=document.createElement('div'),tx=document.createElement('div'),b=document.createElement('b');pic.className='pic';if(im[0]==='#')pic.textContent=im.slice(1);else{const g=new Image();g.alt='';g.src=im;pic.append(g)}b.textContent=li[i].querySelector('h3').textContent;tx.append(b,li[i].querySelector('p').textContent,document.createElement('br'),li[i].querySelector('a').cloneNode(true));now.replaceChildren(pic,tx)};pick(0);let next=5;
 orb.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,0];const r=orb.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;let best=-1,bd=48;pos.forEach((q,i)=>{const d=Math.hypot(q[0]-mx,q[1]-my);if(d<bd){bd=d;best=i}});if(best>=0){pick(best);hold=12}});
 addEventListener('pointermove',e=>{if(!drag)return;vy=(e.clientX-drag[0])*.006;yaw+=vy;pit=Math.max(-.7,Math.min(.5,pit+(e.clientY-drag[1])*.003));drag=[e.clientX,e.clientY]});addEventListener('pointerup',()=>drag=null);addEventListener('pointercancel',()=>drag=null);
 let last=0;loop(orb,t=>{const dt=Math.min(.05,t-last||.016);last=t;if(!drag){vy*=.94;yaw+=dt*.16+vy*.4}hold=Math.max(0,hold-dt);if(!hold&&t>next){pick((sel+1)%6);next=t+4.2}else if(hold)next=t+4.2;
  x.setTransform(DPR,0,0,DPR,0,0);x.clearRect(0,0,W,H);const cx=W/2,cy=H/2,R=Math.min(W*.42,H*.42),pr=([a,b,c],s=1)=>{const z=c*s,k=3.1/(3.1-z);return[cx+a*s*R*k,cy+b*s*R*k,k,z]};
  const halo=x.createRadialGradient(cx,cy,0,cx,cy,R*1.15);halo.addColorStop(0,'rgba(255,160,130,.42)');halo.addColorStop(.35,'rgba(200,90,140,.2)');halo.addColorStop(1,'rgba(80,50,140,0)');x.fillStyle=halo;x.fillRect(0,0,W,H);
  for(const p of P){const q=pr(rot(p,yaw*.5,pit),1.13),o=.1+.42*(q[3]+1.13)/2.26;x.fillStyle=`rgba(190,184,255,${o})`;x.fillRect(q[0],q[1],1.7*q[2],1.7*q[2])}
  const ring=(g,s)=>{x.beginPath();for(let i=0;i<=72;i++){const a=i/72*6.2832,q=pr(rot([Math.cos(a)*g.r,Math.sin(a)*Math.sin(g.tilt)*g.r,Math.sin(a)*Math.cos(g.tilt)*g.r],yaw,pit));i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])}x.strokeStyle=s;x.stroke()};
  x.lineWidth=1.2;A.forEach((g,i)=>ring(g,i===sel?'rgba(255,214,180,.75)':'rgba(180,168,245,.28)'));
  const N=A.map((g,i)=>{const a=g.a+t*g.s,q=pr(rot([Math.cos(a)*g.r,Math.sin(a)*Math.sin(g.tilt)*g.r,Math.sin(a)*Math.cos(g.tilt)*g.r],yaw,pit));pos[i]=q;return{g,i,q}});
  const core=()=>{const cr=R*.27*(1+.02*Math.sin(t*2));const g=x.createRadialGradient(cx-cr*.35,cy-cr*.4,cr*.05,cx,cy,cr);g.addColorStop(0,'#fff3e2');g.addColorStop(.35,'#ffc08f');g.addColorStop(.75,'#d85f78');g.addColorStop(1,'#7a2f78');x.shadowColor='rgba(255,150,120,.9)';x.shadowBlur=34;x.fillStyle=g;x.beginPath();x.arc(cx,cy,cr,0,7);x.fill();x.shadowBlur=0;};
  const node=({g,i,q})=>{const on=i===sel,s=(on?R*.115:R*.085)*q[2],o=.55+.45*(q[3]+1)/2;x.strokeStyle=on?'rgba(255,220,190,.7)':'rgba(190,180,255,.26)';x.lineWidth=on?1.8:1;const L=Math.hypot(cx-q[0],cy-q[1])||1,e=Math.max(0,1-R*.285/L);if(e>0){x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[0]+(cx-q[0])*e,q[1]+(cy-q[1])*e);x.stroke()}
   for(let k=0;k<(on?3:1);k++){const f=((t*.55+i*.17+k/3)%1)*e,px=q[0]+(cx-q[0])*f,py=q[1]+(cy-q[1])*f;x.fillStyle=g.c;x.globalAlpha=1-f*.4;x.beginPath();x.arc(px,py,on?3.4:2.2,0,7);x.fill()}
   x.globalAlpha=o;const c=x.createRadialGradient(q[0]-s*.35,q[1]-s*.4,s*.08,q[0],q[1],s);c.addColorStop(0,'#fff');c.addColorStop(.35,g.c);c.addColorStop(1,'#2a1f5c');x.fillStyle=c;if(on){x.shadowColor=g.c;x.shadowBlur=22}x.beginPath();x.arc(q[0],q[1],s,0,7);x.fill();x.shadowBlur=0;x.globalAlpha=1};
  N.sort((a,b)=>a.q[3]-b.q[3]);/* A ball that would cross the centre passes behind it, so the words stay readable. */const rad=n=>(n.i===sel?R*.115:R*.085)*n.q[2],back=n=>n.q[3]<0||Math.hypot(n.q[0]-cx,n.q[1]-cy)<R*.29+rad(n);N.filter(back).forEach(node);core();N.filter(n=>!back(n)).forEach(node);
  x.fillStyle='#2a1038';x.textAlign='center';x.font=`600 ${Math.max(13,R*.082)}px ${FD},sans-serif`;x.fillText(biz[0],cx,cy-1);x.fillText(biz[1],cx,cy+Math.max(14,R*.09));x.globalAlpha=1;
  const used=[[cx-R*.27,cy-R*.27,cx+R*.27,cy+R*.27]],balls=N.map(n=>{const r=rad(n);return[n.q[0]-r,n.q[1]-r,n.q[0]+r,n.q[1]+r,n.i]});x.textAlign='center';x.fillStyle='#fff';
  [...N].sort((a,b)=>(b.i===sel)-(a.i===sel)||b.q[3]-a.q[3]).forEach(({g,i,q})=>{const on=i===sel,s=(on?R*.115:R*.085)*q[2];x.font=`600 ${on?18:15}px ${FT},sans-serif`;const w=x.measureText(g.n).width/2+5,X=Math.max(w,Math.min(W-w,q[0]));const hit=y=>[...used,...balls.filter(u=>u[4]!==i)].some(u=>X-w<u[2]&&X+w>u[0]&&y-15<u[3]&&y+4>u[1]),ys=[q[1]-s-9,q[1]+s+20,...(on?[q[1]-s-34,q[1]+s+46,cy-R*.27-12,cy+R*.27+24]:[])];let y=ys.find(v=>v>16&&v<H-4&&!hit(v));if(y===undefined){if(!on)return;y=ys[0]}used.push([X-w,y-15,X+w,y+4]);x.globalAlpha=on?1:.86;x.fillText(g.n,X,y);x.globalAlpha=1})})}

/* Sections rise a little as they arrive. Text is never hidden. */
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rise');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});document.querySelectorAll('.p,.s,.res li,.get li,.flow li,.case .v,.jobs>li').forEach(n=>{if(n.getBoundingClientRect().top>innerHeight)io.observe(n)})}
}
