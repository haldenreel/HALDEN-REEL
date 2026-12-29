/* Pricing cards: smoothed tilt + lift, glare, magnetic buttons, select, price count-up */
(()=>{const cards=[...document.querySelectorAll('.pk')];if(!cards.length)return;
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const wrap=cards[0].closest('.pr'),live=document.getElementById('pkLive'),sel=document.querySelector('#cf select');
const lerp=(a,b,k)=>a+(b-a)*k;
cards.forEach(c=>{
 const host=c.parentElement; // untransformed wrapper: stable hit area + stable rect
 if(fine&&!rm){
  const cur={rx:0,ry:0,ty:0,gx:0,gy:0},tgt={rx:0,ry:0,ty:0,gx:0,gy:0};let rect=null,raf=0,on=false;
  const tick=()=>{const k=.14;let moving=false;
   for(const p in cur){cur[p]=lerp(cur[p],tgt[p],p[0]==='g'?.22:k);if(Math.abs(cur[p]-tgt[p])>.01)moving=true;else cur[p]=tgt[p]}
   c.style.setProperty('--rx',cur.rx.toFixed(3)+'deg');c.style.setProperty('--ry',cur.ry.toFixed(3)+'deg');
   c.style.setProperty('--ty',cur.ty.toFixed(2)+'px');c.style.setProperty('--gxp',cur.gx.toFixed(1)+'px');c.style.setProperty('--gyp',cur.gy.toFixed(1)+'px');
   raf=moving?requestAnimationFrame(tick):0};
  const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  const aim=e=>{const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
   tgt.ry=(x-.5)*10;tgt.rx=(.5-y)*8;tgt.gx=x*rect.width;tgt.gy=y*rect.height;kick()};
  host.addEventListener('pointerenter',e=>{rect=host.getBoundingClientRect();on=true;tgt.ty=-10;
   const x=(e.clientX-rect.left),y=(e.clientY-rect.top);if(!cur.gx&&!cur.gy){cur.gx=tgt.gx=x;cur.gy=tgt.gy=y}
   c.style.setProperty('--go',1);aim(e)});
  host.addEventListener('pointermove',e=>{if(!on)return;aim(e)});
  host.addEventListener('pointerleave',()=>{on=false;tgt.rx=tgt.ry=tgt.ty=0;c.style.setProperty('--go',0);kick()});
  addEventListener('scroll',()=>{if(on)rect=host.getBoundingClientRect()},{passive:true});
  addEventListener('resize',()=>{rect=host.getBoundingClientRect()});
  const b=c.querySelector('.pb');
  if(b){let br=null;b.addEventListener('pointerenter',()=>br=b.getBoundingClientRect());
   b.addEventListener('pointermove',e=>{if(!br)return;b.style.translate=`${((e.clientX-br.left)/br.width-.5)*8}px ${((e.clientY-br.top)/br.height-.5)*6}px`});
   b.addEventListener('pointerleave',()=>{b.style.translate='';br=null})}
 }
 const pick=()=>{const on=!c.classList.contains('sel');cards.forEach(k=>k.classList.remove('sel'));
  if(on){c.classList.add('sel');const p=c.querySelector('.pb').dataset.pkg;if(sel)sel.value=p;if(live)live.textContent=p+' selected'}
  else if(live)live.textContent='Selection cleared';
  wrap.classList.toggle('has-sel',on)};
 c.addEventListener('click',e=>{if(e.target.closest('.pb')){cards.forEach(k=>k.classList.remove('sel'));c.classList.add('sel');wrap.classList.add('has-sel');return}pick()});
 c.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();pick()}});
});
if(rm)return;
const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);
 const pp=en.target.querySelector('.pp');if(!pp||!pp.firstChild||pp.firstChild.nodeType!==3)return;
 const t=pp.firstChild,orig=t.textContent,nums=orig.match(/\d[\d,]*/g);if(!nums)return;
 const vals=nums.map(n=>+n.replace(/,/g,'')),t0=performance.now(),D=1100;
 pp.style.minWidth=pp.offsetWidth+'px';
 const step=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);let i=0;
  t.textContent=orig.replace(/\$?\d[\d,]*/g,m=>fmt(vals[i++]*e));if(k<1)requestAnimationFrame(step);else{t.textContent=orig;pp.style.minWidth=''}};
 requestAnimationFrame(step)}),{threshold:.4});
cards.forEach(c=>io.observe(c));
})();
