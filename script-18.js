/* upgraded estimator sliders: same inputs and pricing logic */
(()=>{const cfg={iR:[[12,"Content Engine"],[32,"Growth"]],iL:[[4,"All plans"]],iP:[[2,"Content Engine"],[3,"Growth"]]};
const all=[];
for(const id in cfg){const i=document.getElementById(id);if(!i)continue;const lab=i.closest("label"),o=lab.querySelector("output");
const name=[...lab.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(" ").trim();
const el=(t,c,x)=>{const e=document.createElement(t);e.className=c;if(x)e.textContent=x;return e};
const box=el("div","sl"),top=el("div","sl-top"),step=el("div","sl-step"),foot=el("div","sl-foot"),fit=el("span","sl-fit");
const btn=(txt,word,dir)=>{const b=el("button","",txt);b.type="button";b.setAttribute("aria-label",word+" "+name.toLowerCase());b.onclick=()=>{dir>0?i.stepUp():i.stepDown();i.dispatchEvent(new Event("input",{bubbles:true}))};return b};
const minus=btn("−","Fewer",-1),plus=btn("+","More",1);
/* smooth visible handle; the real stepped input stays hidden and drives the price */
const v=i.cloneNode();v.removeAttribute("id");v.step="any";v.value=i.value;v.setAttribute("aria-label",name);i.style.display="none";
let anim=0,drag=false;
const fill=()=>v.style.setProperty("--f",(v.value-v.min)/(v.max-v.min)*100+"%");
const glide=()=>{cancelAnimationFrame(anim);const from=+v.value,to=+i.value,t0=performance.now();
const tick=t=>{const k=Math.min(1,(t-t0)/180);v.value=from+(to-from)*(1-Math.pow(1-k,3));fill();if(k<1)anim=requestAnimationFrame(tick)};anim=requestAnimationFrame(tick)};
v.addEventListener("pointerdown",()=>{drag=true;cancelAnimationFrame(anim)});
v.addEventListener("input",()=>{fill();const st=+i.step||1,n=+i.min+Math.round((v.value-i.min)/st)*st;if(n!==+i.value){i.value=n;i.dispatchEvent(new Event("input",{bubbles:true}))}
/* magnet: the handle clings to the nearest tick, then jumps to the next */
if(drag){const d=(v.value-n)/st;v.value=n+Math.sign(d)*Math.pow(Math.min(1,Math.abs(d)*2),3)/2*st;fill()}});
const drop=()=>{if(drag){drag=false;glide()}};addEventListener("pointerup",drop);addEventListener("pointercancel",drop);
v.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];const end={Home:i.min,End:i.max}[e.key];if(!d&&end===undefined)return;e.preventDefault();
if(end!==undefined)i.value=end;else d>0?i.stepUp():i.stepDown();i.dispatchEvent(new Event("input",{bubbles:true}))});
i.addEventListener("input",()=>{v.setAttribute("aria-valuetext",i.value);if(!drag)glide()});
step.append(minus,o,plus);top.append(el("span","sl-name",name),step);foot.append(el("span","",i.min),fit,el("span","",i.max));
box.append(top,v,i,foot);fill();lab.replaceWith(box);
const paint=()=>{const v=+i.value;minus.disabled=v<=+i.min;plus.disabled=v>=+i.max;
const z=cfg[id].find(a=>v<=a[0]);fit.textContent=!v?"Not needed":z?(z[1]==="All plans"?"Included in all plans":"Fits "+z[1]):"Custom quote"};
i.addEventListener("input",paint);all.push(paint)}
all.forEach(f=>f())})();
