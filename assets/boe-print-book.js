(()=>{const v=document.querySelector('.book-view'),m=v.querySelector('.book-model');let x=-8,y=26,p=null,paused=false,resumeAt=performance.now()+900,last=performance.now(),visible=true;
const apply=()=>m.style.transform='rotateX('+x+'deg) rotateY('+y+'deg)';
const set=(a,b)=>{x=a;y=b;apply()};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(v);
function frame(t){const dt=Math.min(50,t-last);last=t;
const rotating=!p&&!paused&&!reduced.matches&&visible&&!document.hidden&&t>=resumeAt&&!v.matches(':hover')&&!v.matches(':focus-visible');
m.classList.toggle('spinning',rotating);
if(rotating){y=(y+dt*360/18000)%360;apply()}requestAnimationFrame(frame)}
requestAnimationFrame(frame);
v.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;p={id:e.pointerId,x:e.clientX,y:e.clientY,a:x,b:y};m.classList.add('dragging');v.setPointerCapture(e.pointerId)});
v.addEventListener('pointermove',e=>{if(!p||p.id!==e.pointerId)return; x=Math.max(-48,Math.min(48,p.a+(p.y-e.clientY)*.18));y=p.b+(e.clientX-p.x)*.55;apply()});
const finish=e=>{if(p&&e.type==='pointerup'&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<4)paused=!paused;
p=null;resumeAt=performance.now()+3000;m.classList.remove('dragging')};['pointerup','pointercancel','lostpointercapture'].forEach(ev=>v.addEventListener(ev,finish));
v.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){paused=!paused;e.preventDefault();return} if(e.key==='ArrowLeft'){y-=20}else if(e.key==='ArrowRight'){y+=20}else if(e.key==='ArrowUp'){x=Math.min(48,x+12)}else if(e.key==='ArrowDown'){x=Math.max(-48,x-12)}else if(e.key==='Home'){x=-8;y=26}else{return} e.preventDefault();resumeAt=performance.now()+3000;apply()});
})();
