/* spotlight that follows the pointer across glass surfaces */
addEventListener("pointermove",e=>{const t=e.target.closest&&e.target.closest(".sc,.pc,.pv,.card .vis");if(t){const r=t.getBoundingClientRect();t.style.setProperty("--x",e.clientX-r.left+"px");t.style.setProperty("--y",e.clientY-r.top+"px")}},{passive:true});
