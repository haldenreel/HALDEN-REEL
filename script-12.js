(()=>{const $=id=>document.getElementById(id),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* hero: word by word headline */
document.querySelectorAll(".hero h1 i").forEach(i=>{i.innerHTML=i.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(" ")});
document.querySelectorAll(".hero h1 .w").forEach((w,k)=>w.style.setProperty("--k",k));
const hero=document.querySelector(".hero");if(hero){hero.insertAdjacentHTML("beforeend",'<div class="studio" aria-hidden="true"><span class="rec">REC</span><span id="hxTc">00:00:00:00</span><div class="trk"><div><i style="--l:2%;--w:30%"></i><i style="--l:35%;--w:22%"></i><i style="--l:60%;--w:36%"></i></div><div><i style="--l:10%;--w:18%"></i><i style="--l:44%;--w:26%"></i><i style="--l:76%;--w:18%"></i></div><div><i style="--l:2%;--w:94%"></i></div></div><div class="ph"></div></div>');
 const tc=$("hxTc"),t0=performance.now();setInterval(()=>{const s=(performance.now()-t0)/1000,p=n=>String(n|0).padStart(2,"0");tc.textContent=`00:${p(s/60%60)}:${p(s%60)}:${p((s%1)*24)}`},80)}
/* before / after */
const sc=k=>`<div class="sc ${k}"><div class="bg"></div><div class="pr"><b></b><u></u></div>${k=="fin"?'<div class="cap">Most creators skip <em>this one step.</em></div><div class="pb"><i></i></div><div class="rl">Edited · graded · captioned</div>':'<div class="rl">Raw · ungraded · no captions</div>'}</div>`;
$("baL").outerHTML=sc("raw");$("baR").outerHTML=sc("fin");
const ba=$("ba"),bi=ba.querySelector("input"),setP=v=>ba.style.setProperty("--p",v+"%");bi.oninput=()=>setP(bi.value);
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(rm)return;let t=0;const a=()=>{t+=.02;const v=50+Math.sin(t*Math.PI*2)*30*(1-t);setP(v);bi.value=v;if(t<1)requestAnimationFrame(a);else{setP(50);bi.value=50}};a()},{threshold:.6}).observe(ba);
/* timeline */
const lanes={V1:$("lV1"),V2:$("lV2")},clips=[];
[["V1",2,30,"Intro hook",0,0],["V1",33,22,"Story",.08,0],["V1",57,28,"Demo",.16,0],["V2",12,16,"B-roll",.2,1],["V2",42,18,"Zoom-in",.28,1],["V2",68,20,"Lower third",.36,1]].forEach((c,i)=>{const d=document.createElement("div");d.className="clip"+(c[5]?" b":"");d.style.left=c[1]+"%";d.style.width=c[2]+"%";d.textContent=c[3];lanes[c[0]].appendChild(d);clips.push([d,c[4],i%2?60:-60])});
const wv=$("wv");for(let i=0;i<90;i++)wv.appendChild(document.createElement("i"));const bars=[...wv.children];
const lcc=$("lCC"),ccs=["Most","creators","skip","this","one","step"].map((w,i)=>{const d=document.createElement("span");d.className="cc";d.textContent=w;d.style.left=6+i*14+"%";lcc.appendChild(d);return d});
const tx=[32,56].map(x=>{const d=document.createElement("span");d.className="tx";d.style.left=x+"%";lanes.V1.appendChild(d);return d});
const ph=document.createElement("div");ph.className="phd";$("tr").appendChild(ph);
const mnB=$("mnB"),mnS=$("mnS"),tw=$("hxtw"),ease=x=>1-Math.pow(1-x,3);let P=0;
const stages=[[0,"Importing raw clips"],[.2,"Cutting and arranging"],[.45,"Cleaning the audio"],[.6,"Adding captions"],[.78,"Locking transitions"],[.93,"Final cut: ready to publish"]];
function tl(){const r=tw.getBoundingClientRect(),p=rm?1:cl(-r.top/(r.height-innerHeight));P=p;
 clips.forEach(([d,dl,o])=>{const e=ease(cl((p-dl)/.3));d.style.opacity=e;d.style.transform=`translateX(${(1-e)*o}%)`});
 const ew=cl((p-.4)/.25);bars.forEach((b,i)=>b.style.height=(6+(Math.sin(i*.7)*.5+.5)*70)*ew+(ew>0?Math.sin(performance.now()/180+i)*4*(p>.93):0)+"%");
 ccs.forEach((c,i)=>{const e=cl((p-(.55+i*.04))/.06);c.style.opacity=e;c.style.transform=`scale(${.7+.3*e})`});
 tx.forEach(t=>t.style.transform=`translate(-50%,-50%) rotate(45deg) scale(${cl((p-.75)/.1)})`);
 const lane=lanes.V1.getBoundingClientRect(),W=$("tr").getBoundingClientRect();ph.style.left=(lanes.V1.offsetLeft+(4+p*92)/100*lanes.V1.offsetWidth)+"px";
 let s=stages[0][1];stages.forEach(x=>{if(p>=x[0])s=x[1]});mnB.textContent=s}
addEventListener("scroll",tl,{passive:true});addEventListener("resize",tl);tl();setInterval(()=>{if(P>.93)tl()},120);
/* typography takeover + hero camera */
const ty=[...document.querySelectorAll(".ty p")];
const fitTy=()=>{ty.forEach(p=>{const c=p.parentNode,cs=getComputedStyle(c),av=c.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);p.style.fontSize="100px";p.style.fontSize=Math.min(320,100*av/p.offsetWidth)+"px"})};addEventListener("resize",fitTy);if(document.fonts)document.fonts.ready.then(fitTy);fitTy();
function sty(){ty.forEach((p,i)=>{const r=p.getBoundingClientRect(),t=cl(1-(r.top+r.height/2)/innerHeight);const e=rm?.5:t;p.style.transform=`translateX(${(i%2?1:-1)*(1-e)*3}vw) scaleX(${.9+.1*Math.sin(e*Math.PI)})`});if(hero)hero.style.setProperty("--py",Math.min(scrollY,innerHeight)*.12+"px")}
addEventListener("scroll",sty,{passive:true});sty();
/* dashboard (demo data) */
const dd=$("dd");for(let i=0;i<28;i++){const e=document.createElement("i");if(i!=9&&i!=19)e.className="y";dd.appendChild(e)}
const dash=$("dash");new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();dash.classList.add("on");dash.querySelectorAll("b[data-n]").forEach(b=>{const n=+b.dataset.n,dec=String(b.dataset.n).includes(".")?1:0,t0=performance.now(),f=k=>{const v=n*(rm?1:ease(k));b.textContent=(b.dataset.p||"")+v.toFixed(dec)+(b.dataset.s||"");if(k<1)requestAnimationFrame(()=>f(Math.min(1,(performance.now()-t0)/1400)))};f(rm?1:0)})},{threshold:.3}).observe(dash);
/* pricing calculator. Edit RATES to match your real pricing */
const RATES={reel:45,long:180,platform:60};
const iR=$("iR"),iL=$("iL"),iP=$("iP"),iD=$("iD"),iM=$("iM"),money=n=>"$"+n.toLocaleString("en-US");
function calc(){$("oR").textContent=iR.value;$("oL").textContent=iL.value;$("oP").textContent=iP.value;
 const r=+iR.value,l=+iL.value,p=+iP.value,g=+iD.value,m=+iM.value,any=r||l||g||m;
 let pk=m?"Full Handling":(r>12||p>2||g)?"Growth":"Content Engine";
 const custom=r>32||l>4||p>3;if(custom)pk="Not sure yet";
 const range={"Content Engine":"From $1,200","Growth":"From $1,500","Full Handling":"From $2,500"}[pk];
 $("oT").textContent=!any?"$0":custom?"Custom quote":range;
 $("oK").textContent=!any?"Choose what you need to see an estimate.":custom?"This is more than our packages include, so we price it individually.":"Package that covers this: "+pk+". This is an estimate, not a quote.";
 $("oB").dataset.pk=pk;$("oB").dataset.msg=`Estimate: ${r} reels, ${l} long-form videos, ${p} platforms. ${$("oT").textContent}${custom?"":" a month"}.`}
[iR,iL,iP,iD,iM].forEach(e=>e.addEventListener("input",calc));calc();
$("oB").addEventListener("click",()=>{const f=$("cf"),s=f&&f.querySelector("select"),m=f&&f.querySelector("textarea");if(s)s.value=$("oB").dataset.pk;if(m)m.value=$("oB").dataset.msg});
if(typeof CONFIG!=="undefined"&&!CONFIG.SHOW_PRICES)$("calc").hidden=true;
})();
