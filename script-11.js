(()=>{
/* wordmark: fit brand name to the left column */
const wm=document.getElementById("wm");wm.textContent=(typeof CONFIG!=="undefined"&&CONFIG.BRAND)||wm.textContent;
const fit=()=>{wm.style.fontSize="100px";const w=wm.parentNode.clientWidth;wm.style.fontSize=Math.max(32,100*w/wm.scrollWidth)+"px"};
fit();new ResizeObserver(fit).observe(wm.parentNode);if(document.fonts)document.fonts.ready.then(fit);
/* dock */
const sw=[...document.querySelectorAll(".sw button")],sel=document.querySelector("#cf select"),show=typeof CONFIG==="undefined"||CONFIG.SHOW_PRICES;
const setPkg=p=>{if(sel){sel.value=p;sel.dispatchEvent(new Event("change",{bubbles:true}))}};
sw.forEach((b,i)=>{b.onclick=()=>setPkg(b.dataset.p);b.onkeydown=e=>{const d=e.key==="ArrowRight"||e.key==="ArrowDown"?1:e.key==="ArrowLeft"||e.key==="ArrowUp"?-1:0;if(d){e.preventDefault();const n=sw[(i+d+sw.length)%sw.length];n.focus();setPkg(n.dataset.p)}}});
setPkg("Content Engine");
document.querySelectorAll("[data-pkg]").forEach(a=>a.addEventListener("click",()=>setPkg(a.dataset.pkg)));if(sel)sel.addEventListener("change",()=>setPkg(sel.value));
})();
