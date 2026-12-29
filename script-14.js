/* star field that reacts to the cursor; only animates while something is moving */
(()=>{const c=document.getElementById("stars"),x=c.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let W,H,S=[],mx=-999,my=-999,raf=0;const R=140;
const frame=()=>{raf=0;x.clearRect(0,0,W,H);let moving=false;
if(mx>-999){const g=x.createRadialGradient(mx,my,0,mx,my,R*1.6);g.addColorStop(0,"rgba(245,166,35,.10)");g.addColorStop(1,"rgba(245,166,35,0)");x.fillStyle=g;x.fillRect(mx-R*1.6,my-R*1.6,R*3.2,R*3.2)}
for(const s of S){let tx=s.hx,ty=s.hy,near=0;const dx=s.hx-mx,dy=s.hy-my,d=Math.hypot(dx,dy);
if(d<R){near=1-d/R;const push=near*34/(d||1);tx+=dx*push;ty+=dy*push}
s.x+=(tx-s.x)*.1;s.y+=(ty-s.y)*.1;if(Math.abs(tx-s.x)+Math.abs(ty-s.y)>.2)moving=true;
if(near){x.strokeStyle=`rgba(214,180,119,${near*.35})`;x.beginPath();x.moveTo(mx,my);x.lineTo(s.x,s.y);x.stroke()}
x.fillStyle=`rgba(${s.c},${Math.min(1,s.a+near*.5)})`;x.beginPath();x.arc(s.x,s.y,s.r*(1+near),0,6.2832);x.fill()}
if(moving)kick()};
const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
const build=()=>{const q=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*q;c.height=H*q;x.setTransform(q,0,0,q,0,0);
S=Array.from({length:Math.round(W*H/3200)},()=>{const big=Math.random()>.94,hx=Math.random()*W,hy=Math.random()*H;return{hx,hy,x:hx,y:hy,r:big?1.4:.4+Math.random()*.5,a:.25+Math.random()*(big?.7:.4),c:Math.random()>.7?"245,190,90":"247,243,236"}});kick()};
addEventListener("resize",build);build();
if(still)return;
addEventListener("pointermove",e=>{if(e.buttons&&e.target.type==="range")return;mx=e.clientX;my=e.clientY;kick()},{passive:true});
const leave=()=>{mx=my=-999;kick()};
document.documentElement.addEventListener("mouseleave",leave);addEventListener("pointerup",e=>{if(e.pointerType!=="mouse")leave()});addEventListener("pointercancel",leave)})();

/* eased mouse-wheel scrolling */
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches||!matchMedia("(pointer:fine)").matches)return;
let goal=0,pos=0,raf=0;
const inner=(el,d)=>{for(;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
if(el.scrollHeight>el.clientHeight+1&&/auto|scroll/.test(getComputedStyle(el).overflowY)&&(d<0?el.scrollTop>0:el.scrollTop+el.clientHeight<el.scrollHeight-1))return true}return false};
const stop=()=>{cancelAnimationFrame(raf);raf=0};
const step=()=>{pos+=(goal-pos)*.065;const done=Math.abs(goal-pos)<.5;if(done)pos=goal;scrollTo({top:pos,behavior:"instant"});raf=done?0:requestAnimationFrame(step)};
addEventListener("wheel",e=>{
if(e.defaultPrevented||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||document.querySelector("dialog[open]")||inner(e.target,e.deltaY))return;
if(e.deltaMode===0&&Math.abs(e.deltaY)<40){stop();return}
e.preventDefault();if(!raf)goal=pos=scrollY;
const max=document.documentElement.scrollHeight-innerHeight;
goal=Math.max(0,Math.min(max,goal+e.deltaY*(e.deltaMode===1?33:1)*1.15));if(!raf)raf=requestAnimationFrame(step)},{passive:false});
addEventListener("pointerdown",stop);addEventListener("keydown",stop)})();
/* vertical motion blur that follows scroll speed */
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg"),f=document.createElementNS(NS,"filter"),g=document.createElementNS(NS,"feGaussianBlur");
svg.setAttribute("aria-hidden","true");svg.style.cssText="position:absolute;width:0;height:0";
f.id="mblur";f.setAttribute("x","0");f.setAttribute("width","100%");f.setAttribute("y","-5%");f.setAttribute("height","110%");
f.append(g);svg.append(f);document.body.append(svg);
let last=scrollY,v=0,raf=0;const on=new Set();
const clear=()=>{on.forEach(el=>el.style.filter="");on.clear()};
const tick=()=>{const y=scrollY,d=Math.abs(y-last);last=y;v+=(d-v)*.35;
const b=d>400?0:Math.min(7,Math.max(0,v-4)*.14);
if(b>.3){g.setAttribute("stdDeviation","0 "+b.toFixed(1));
document.querySelectorAll("section").forEach(el=>{const r=el.getBoundingClientRect(),vis=r.bottom>0&&r.top<innerHeight&&r.height<innerHeight*3;
if(vis){el.style.filter="url(#mblur)";on.add(el)}else if(on.has(el)){el.style.filter="";on.delete(el)}})}else clear();
raf=v>.5?requestAnimationFrame(tick):(clear(),0)};
addEventListener("scroll",()=>{if(!raf)raf=requestAnimationFrame(tick)},{passive:true})})();
