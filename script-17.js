/* Our Work: hover = muted looping preview, click = full video with sound */
(()=>{const vs=[...document.querySelectorAll(".ow-v video")];if(!vs.length)return;
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,LEN=6;
const all=()=>vs.forEach(x=>{if(x.dataset.full){}});
vs.forEach(v=>{const box=v.parentNode,card=box.closest(".ow-c");
const p=document.createElement("span");p.className="ow-p";p.setAttribute("aria-hidden","true");p.innerHTML="<i></i>"+(fine?"<em>Hover to preview</em>":"");box.appendChild(p);
v.controls=false;v.preload="metadata";
const stop=()=>{v.pause();v.currentTime=0;box.classList.remove("pv");v.controls=false;v.muted=true;v.loop=false};
const full=()=>{vs.forEach(o=>{if(o!==v&&(o.dataset.full||!o.paused)){o.dataset.full="";o.parentNode.classList.remove("fl");o.parentNode.classList.remove("pv");o.pause();o.currentTime=0;o.controls=false}});
v.dataset.full="1";box.classList.remove("pv");box.classList.add("fl");v.loop=false;v.muted=false;v.controls=true;v.currentTime=0;v.play().catch(()=>{})};
v.addEventListener("timeupdate",()=>{if(!v.dataset.full&&v.currentTime>LEN)v.currentTime=0});
v.addEventListener("ended",()=>{v.dataset.full="";box.classList.remove("fl");v.controls=false});
card.addEventListener("click",e=>{if(v.dataset.full)return;e.preventDefault();full()});
if(fine&&!calm){card.addEventListener("mouseenter",()=>{if(v.dataset.full)return;v.muted=true;v.loop=true;v.play().then(()=>box.classList.add("pv")).catch(()=>{})});
card.addEventListener("mouseleave",()=>{if(!v.dataset.full)stop()})}
});})();
