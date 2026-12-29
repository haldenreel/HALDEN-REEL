/* Blocks the right-click / long-press menu and dragging on the reels */
(()=>{const s=document.getElementById("ourwork");if(!s)return;
["contextmenu","dragstart"].forEach(t=>s.addEventListener(t,e=>{if(e.target.closest(".ow-c"))e.preventDefault()}));})();
