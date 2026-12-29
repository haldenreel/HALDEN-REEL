/* Custom animated cursor: trailing ring + dot, context states, spark trail, click burst */
(()=>{
if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,root=document.documentElement,dlg=document.getElementById("dlg");
const cur=document.createElement("div");cur.className="cur";cur.setAttribute("aria-hidden","true");cur.innerHTML='<i class="ring"><b></b></i><i class="dot"></i>';
const ring=cur.firstChild,lab=ring.firstChild,dot=cur.lastChild,canTop="showPopover" in HTMLElement.prototype;
if(canTop)cur.setAttribute("popover","manual");
const cv=document.createElement("canvas");cv.className="trail";cv.setAttribute("aria-hidden","true");document.body.append(cv,cur);
const cx=cv.getContext("2d");let W=0,H=0;
const size=()=>{const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0)};size();addEventListener("resize",size);
const raise=()=>{if(!canTop)return;try{cur.hidePopover()}catch(e){}try{cur.showPopover()}catch(e){}};raise();

let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,lx=mx,ly=my,seen=false,raf=0,lt=0,dirty=false,lastT=null,state="";
const sparks=[],COL=["214,180,119","245,166,35","232,211,163"];
const kind=t=>{if(!t||!t.closest)return"";
if(t.closest("input,textarea"))return"text";
const v=t.closest("[data-cursor]");if(v){lab.textContent=v.dataset.cursor;return"view"}
if(t.closest(".btn:not(.ghost)"))return"btn";
if(t.closest("a,button,select,summary,[role=tab],tg-snowglobe,.sc,label"))return"link";
const h=t.closest(".hero,.cta");if(h&&(t===h||t.tagName==="CANVAS"))return"orb";return""};
const setState=t=>{cur.classList.toggle("dk",!!(t&&t.closest&&t.closest(".hero,.cta")));const s=kind(t);if(s!==state){state=s;if(s)cur.dataset.s=s;else delete cur.dataset.s}};
const spark=(x,y,vx,vy)=>{if(still||sparks.length>140)return;const m=450+Math.random()*450;sparks.push({x,y,vx,vy,l:m,m,r:1+Math.random()*2.2,c:COL[(Math.random()*3)|0]})};
function loop(now){raf=0;const dt=Math.min(50,lt?now-lt:16.7);lt=now;const k=dt/16.67;
const f=still?1:1-Math.pow(1-.2,k),dx=mx-rx,dy=my-ry;rx+=dx*f;ry+=dy*f;
ring.style.translate=`${rx}px ${ry}px`;dot.style.translate=`${mx}px ${my}px`;
if(sparks.length||dirty){cx.clearRect(0,0,W,H);dirty=sparks.length>0;cx.globalCompositeOperation="lighter";
for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.l-=dt;if(s.l<=0){sparks.splice(i,1);continue}
s.x+=s.vx*k;s.y+=s.vy*k;s.vx*=Math.pow(.96,k);s.vy=s.vy*Math.pow(.96,k)+.03*k;const a=s.l/s.m;
cx.fillStyle=`rgba(${s.c},${(a*.85).toFixed(3)})`;cx.beginPath();cx.arc(s.x,s.y,s.r*a+.4,0,6.2832);cx.fill()}}
if(Math.abs(mx-rx)>.15||Math.abs(my-ry)>.15||sparks.length)raf=requestAnimationFrame(loop);else lt=0}
const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
const reeval=()=>requestAnimationFrame(()=>{if(!seen)return;const t=document.elementFromPoint(mx,my);lastT=t;setState(t)});
addEventListener("click",reeval);

addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;mx=e.clientX;my=e.clientY;if(e.buttons&&e.target.type==="range"){lx=mx;ly=my;kick();return}
if(!seen){seen=true;rx=lx=mx;ry=ly=my;if(!(dlg.open&&!canTop))void 0}
cur.classList.add("on");cur.classList.remove("off");
if(e.target!==lastT){lastT=e.target;setState(e.target)}
const d=Math.hypot(mx-lx,my-ly);if(d>10){const n=Math.min(3,(d/14)|0);for(let i=0;i<n;i++){const u=Math.random();spark(lx+(mx-lx)*u+(Math.random()-.5)*6,ly+(my-ly)*u+(Math.random()-.5)*6,(Math.random()-.5)*.8,(Math.random()-.5)*.8-.2)}lx=mx;ly=my}
kick()},{passive:true});
addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;cur.classList.add("down");if(!still)for(let i=0;i<16;i++){const a=Math.PI*2*i/16+Math.random()*.4,v=1.4+Math.random()*3;spark(e.clientX,e.clientY,Math.cos(a)*v,Math.sin(a)*v)}kick()});
const up=()=>cur.classList.remove("down");addEventListener("pointerup",up);addEventListener("pointercancel",up);addEventListener("blur",up);
root.addEventListener("mouseleave",()=>cur.classList.add("off"));root.addEventListener("mouseenter",()=>cur.classList.remove("off"));
let st=false;addEventListener("scroll",()=>{if(st||!seen)return;st=true;requestAnimationFrame(()=>{st=false;const t=document.elementFromPoint(mx,my);lastT=t;setState(t)})},{passive:true});

/* keep the cursor above the modal dialog (top layer); fall back to the native cursor where popover is unsupported */
new MutationObserver(()=>{if(dlg.open){if(canTop)raise();else{root.classList.remove("has-cursor");cur.classList.add("off")}}else{if(!canTop&&seen){void 0;cur.classList.remove("off")}}lastT=null;reeval()}).observe(dlg,{attributes:true,attributeFilter:["open"]});
})();
