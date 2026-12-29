/* live feedback on the estimator sliders */
(()=>{const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll(".sl").forEach(box=>{const v=box.querySelector('input[type=range]:not([id])'),i=box.querySelector("input[id]"),o=box.querySelector("output"),fit=box.querySelector(".sl-fit");if(!v||!i)return;
const min=+i.min,max=+i.max,st=+i.step||1,rail=document.createElement("div"),ticks=document.createElement("div"),bub=document.createElement("span");
rail.className="sl-rail";ticks.className="sl-ticks";bub.className="sl-bub";bub.setAttribute("aria-hidden","true");v.before(rail);rail.append(ticks,v,bub);
for(let n=min;n<=max;n+=st){const t=document.createElement("i");t.style.left=(n-min)/(max-min)*100+"%";ticks.append(t)}
let last=i.value,plan=fit.textContent;
const place=()=>{const f=(v.value-min)/(max-min);rail.style.setProperty("--p",f);bub.textContent=i.value;[...ticks.children].forEach((t,k)=>t.classList.toggle("lit",k*st<=v.value-min+.01));};
const pop=(el,s)=>{if(!still&&el.animate)el.animate([{transform:`scale(${s})`},{transform:"scale(1)"}],{duration:260,easing:"cubic-bezier(.3,1.8,.5,1)"})};
const burst=n=>{if(still)return;const f=(i.value-min)/(max-min);for(let k=0;k<n;k++){const d=document.createElement("b");d.className="sl-spark";d.style.left=`calc(14px + (100% - 28px)*${f})`;rail.append(d);
const a=Math.random()*6.283,r=22+Math.random()*26;d.animate([{transform:"none",opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(0)`,opacity:0}],{duration:450,easing:"ease-out"}).onfinish=()=>d.remove()}};
i.addEventListener("input",()=>{if(i.value===last)return;last=i.value;o.style.display="inline-block";pop(o,1.4);burst(5);
if(fit.textContent!==plan){plan=fit.textContent;pop(fit,1.35);burst(14);if(navigator.vibrate&&navigator.userActivation?.hasBeenActive)navigator.vibrate(15)}place()});
v.addEventListener("input",place);
v.addEventListener("pointerdown",()=>{box.classList.add("on");place()});
const off=()=>box.classList.remove("on");addEventListener("pointerup",off);addEventListener("pointercancel",off);
v.addEventListener("focus",()=>{if(v.matches(":focus-visible"))box.classList.add("on")});v.addEventListener("blur",off);
let raf=0;const follow=()=>{place();raf=requestAnimationFrame(follow)};
i.addEventListener("input",()=>{cancelAnimationFrame(raf);follow();setTimeout(()=>{cancelAnimationFrame(raf);place()},260)});
place()})})();
