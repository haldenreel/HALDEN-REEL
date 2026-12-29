(function(){var f=document.getElementById("cf");if(!f)return;
var t=document.createElement("div");t.id="vt";t.setAttribute("role","alert");t.innerHTML='<i aria-hidden="true">!</i><span></span>';document.body.appendChild(t);
var msg=t.querySelector("span"),timer,shown=false;
function hide(){t.classList.remove("on");clearTimeout(timer)}
function place(el){var r=el.getBoundingClientRect(),w=t.offsetWidth,x=r.left+scrollX+14;
x=Math.max(16+scrollX,Math.min(x,scrollX+document.documentElement.clientWidth-w-16));
t.style.left=x+"px";t.style.top=(r.bottom+scrollY+10)+"px"}
f.addEventListener("invalid",function(e){e.preventDefault();if(shown)return;shown=true;setTimeout(function(){shown=false},0);
var el=e.target;msg.textContent=el.validationMessage||"Please fill out this field.";
try{el.focus({preventScroll:true})}catch(_){}
var r=el.getBoundingClientRect();if(r.top<80||r.bottom>innerHeight-90)el.scrollIntoView({block:"center",behavior:"smooth"});
t.style.left="0px";t.style.top="0px";
requestAnimationFrame(function(){place(el);t.classList.add("on");clearTimeout(timer);timer=setTimeout(hide,4200);
if(r.top<80||r.bottom>innerHeight-90)setTimeout(function(){place(el)},380)})},true);
f.addEventListener("input",hide);f.addEventListener("focusout",hide);addEventListener("resize",hide);
document.addEventListener("keydown",function(e){if(e.key==="Escape")hide()});
})();
