(function(){
var chev='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
var all=[];
function closeAll(except){all.forEach(function(o){if(o!==except)o.close()})}
function enhance(sel){
 if(sel.dataset.lg)return;sel.dataset.lg=1;
 var w=document.createElement('div');w.className='lgs';
 sel.parentNode.insertBefore(w,sel);w.appendChild(sel);
 sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
 var b=document.createElement('button');b.type='button';b.className='lgs-btn';b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');
 var lab=sel.getAttribute('aria-label');if(!lab&&sel.id){var l=document.querySelector('label[for="'+sel.id+'"]');if(l)lab=l.textContent}
 if(lab)b.setAttribute('aria-label',lab);
 var t=document.createElement('span');b.appendChild(t);b.insertAdjacentHTML('beforeend',chev);
 var ul=document.createElement('ul');ul.className='lgs-list';ul.setAttribute('role','listbox');
 var items=[].map.call(sel.options,function(o,i){var li=document.createElement('li');li.setAttribute('role','option');li.textContent=o.textContent;li.style.setProperty('--i',i);li.onclick=function(e){e.stopPropagation();pick(i);api.close();b.focus()};li.onmouseenter=function(){setAct(i)};ul.appendChild(li);return li});
 w.insertBefore(b,sel);w.appendChild(ul);
 var act=sel.selectedIndex;
 function sync(){t.textContent=sel.options[sel.selectedIndex]?sel.options[sel.selectedIndex].textContent:'';items.forEach(function(li,i){li.setAttribute('aria-selected',i===sel.selectedIndex)})}
 function setAct(i){act=Math.max(0,Math.min(items.length-1,i));items.forEach(function(li,j){li.classList.toggle('act',j===act)})}
 function pick(i){if(sel.selectedIndex!==i){sel.selectedIndex=i;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}))}sync()}
 var api={open:function(){closeAll(api);var r=b.getBoundingClientRect();w.classList.toggle('up',innerHeight-r.bottom<ul.scrollHeight+24&&r.top>ul.scrollHeight+24);w.classList.add('open');b.setAttribute('aria-expanded','true');setAct(sel.selectedIndex)},close:function(){w.classList.remove('open');b.setAttribute('aria-expanded','false')}};
 all.push(api);
 b.onclick=function(){w.classList.contains('open')?api.close():api.open()};
 b.onkeydown=function(e){var o=w.classList.contains('open');
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!o)api.open();else setAct(act+(e.key==='ArrowDown'?1:-1))}
  else if((e.key==='Enter'||e.key===' ')&&o){e.preventDefault();pick(act);api.close()}
  else if(e.key==='Escape'&&o){e.preventDefault();api.close()}
  else if(e.key==='Tab')api.close()};
 sel.addEventListener('change',sync);sync();
 if(sel.form)sel.form.addEventListener('reset',function(){setTimeout(sync,0)});
}
document.addEventListener('click',function(e){var lb=e.target.closest&&e.target.closest('label');if(lb&&lb.querySelector('.lgs')&&!e.target.closest('.lgs'))e.preventDefault();if(!e.target.closest||!e.target.closest('.lgs'))closeAll()});
function init(){[].forEach.call(document.querySelectorAll('select'),enhance)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
