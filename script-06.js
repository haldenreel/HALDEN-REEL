/* light / dark toggle (remembered between visits) */
(()=>{const root=document.documentElement,btn=document.getElementById("tt"),meta=document.querySelector('meta[name="theme-color"]');
const apply=(m,fx)=>{if(fx){root.classList.add("theming");setTimeout(()=>root.classList.remove("theming"),450)}
if(m==="light")root.setAttribute("data-theme","light");else root.removeAttribute("data-theme");
btn.toggleAttribute("checked",m!=="light");btn.setAttribute("aria-checked",String(m!=="light"));btn.setAttribute("aria-label",m==="light"?"Switch to dark mode":"Switch to light mode");if(meta)meta.content=m==="light"?"#F6F1E8":"#211713"};
apply(root.getAttribute("data-theme")==="light"?"light":"dark");
btn.addEventListener("change",e=>{const n=e.detail.checked?"dark":"light";apply(n,true);try{localStorage.setItem("theme",n)}catch(_){}});
btn.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();btn.toggle&&btn.toggle()}});
})();
