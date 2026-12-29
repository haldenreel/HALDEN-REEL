/* count-up stats + auto-playing step tabs */
(()=>{const still=matchMedia("(prefers-reduced-motion:reduce)").matches;if(still||!("IntersectionObserver" in window))return;
document.querySelectorAll(".sx b").forEach(b=>{const n=+b.dataset.n;b.textContent="0";
new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();const t0=performance.now();
(function f(t){const k=Math.min(1,(t-t0)/1400);b.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.6}).observe(b)});
const run=(box,sel)=>{const tabs=[...box.querySelectorAll(sel)];if(tabs.length<2)return;let i=0,t=null,stop=false;
const start=()=>{if(!t&&!stop)t=setInterval(()=>{i=(i+1)%tabs.length;tabs[i].click()},3600)},end=()=>{clearInterval(t);t=null};
["pointerdown","keydown","mouseenter","focusin"].forEach(ev=>box.addEventListener(ev,()=>{stop=true;end()},{once:true,passive:true}));
new IntersectionObserver(([e])=>e.isIntersecting?start():end(),{threshold:.4}).observe(box)};
run(document.getElementById("steps"),".st");run(document.getElementById("tl"),"button");
})();
