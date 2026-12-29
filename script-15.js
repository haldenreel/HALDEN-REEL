(function(){var f=document.getElementById("cf"),b=document.getElementById("em");if(!f||!b)return;
b.addEventListener("click",function(){if(!f.reportValidity())return;
var d=new FormData(f),to=(typeof CONFIG!=="undefined"&&CONFIG.EMAIL)||"halden.reel@gmail.com",st=document.getElementById("fs"),
who=(d.get("c")||"").trim()||d.get("n"),subj="Discovery call: "+who,
body="Name: "+d.get("n")+"\nEmail: "+d.get("e")+"\nCompany: "+d.get("c")+"\nPackage: "+d.get("k")+"\n\n"+d.get("m");
location.href="mailto:"+to+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
st.hidden=false;st.innerHTML='Opening your email app… No email app? <button type="button" class="lnk" id="cp2">Copy your message</button> and send it to <a href="mailto:'+to+'">'+to+'</a>.';
document.getElementById("cp2").onclick=function(ev){var t="To: "+to+"\nSubject: "+subj+"\n\n"+body;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){ev.target.textContent="Copied ✓"},function(){ev.target.textContent="Copy failed, please select the text manually"})};
})})();
