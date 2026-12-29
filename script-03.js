/* UX polish: scroll progress, scrollspy, reveal, tab keys, dialog scroll lock, footer */
(()=>{
const root=document.documentElement,$=s=>document.querySelector(s);
const b=document.getElementById("brand");if(b)$("#fb").textContent=b.textContent;$("#yr").textContent=new Date().getFullYear();

const tk=$("#tk")||document.createElement("div"),unit="";
function fillTicker(){tk.textContent=unit;const w=tk.getBoundingClientRect().width||600,n=Math.max(1,Math.ceil(innerWidth*1.05/w)),half=unit.repeat(n);tk.textContent=half+half}
fillTicker();let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(fillTicker,200)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fillTicker);
const sp=$("#sp"),map=[["top","#top"],["transform",null],["ourwork","#ourwork"],["services","#services"],["pricing","#pricing"],["process","#process"],["why",null],["about","#about"],["faq",null],["book",null]].map(([id,h])=>[document.getElementById(id),h]).filter(x=>x[0]);
const links=[...document.querySelectorAll("#menu a")];let tick=false,cur="";
function onScroll(){tick=false;const max=root.scrollHeight-innerHeight;sp.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;
let h=null;const line=innerHeight*.4;for(const [el,href] of map){if(el.getClientRects().length&&el.getBoundingClientRect().top<=line)h=href;}
if(h!==cur){cur=h;links.forEach(a=>a.getAttribute("href")===h?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current"))}}
addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener("resize",onScroll);onScroll();

if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.05,rootMargin:"0px 0px -6% 0px"});
[].forEach(el=>{const i=[...el.parentNode.children].indexOf(el);el.style.setProperty("--d",Math.min(i,5)*80+"ms");el.classList.add("rv");io.observe(el)})}

const tl=$("#tl"),tabs=[...tl.querySelectorAll("button")],pp=$("#pp");pp.setAttribute("role","tabpanel");pp.setAttribute("aria-label","Step details");
const rove=()=>tabs.forEach(t=>{t.tabIndex=t.getAttribute("aria-selected")==="true"?0:-1;t.setAttribute("aria-controls","pp")});
tabs.forEach(t=>{t.addEventListener("click",rove);t.addEventListener("mouseenter",rove)});rove();
tl.addEventListener("keydown",e=>{const i=tabs.indexOf(document.activeElement);if(i<0)return;let n=-1;
if(e.key==="ArrowRight"||e.key==="ArrowDown")n=(i+1)%tabs.length;else if(e.key==="ArrowLeft"||e.key==="ArrowUp")n=(i-1+tabs.length)%tabs.length;else if(e.key==="Home")n=0;else if(e.key==="End")n=tabs.length-1;
if(n>=0){e.preventDefault();tabs[n].focus();tabs[n].click()}});

addEventListener("keydown",e=>{if(e.key==="Escape"){const m=$("#menu");if(m.classList.contains("open")){m.classList.remove("open");$(".mt").setAttribute("aria-expanded","false");$(".mt").focus()}}});

const d=$("#dlg");new MutationObserver(()=>{root.style.overflow=d.open?"hidden":""}).observe(d,{attributes:true,attributeFilter:["open"]});
})();
