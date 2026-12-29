/* ============ SETTINGS: edit this block only ============ */
const CONFIG={
  BRAND:"HALDEN REEL",
  WHATSAPP:"919730550335",             // country code + number, digits only: form enquiries go here
  INSTAGRAM:"https://www.instagram.com/halden.reel/",                 // your agency name (logo, footer, page title)
  EMAIL:"halden.reel@gmail.com",        // where enquiries go
  BOOKING_URL:"",                      // e.g. "https://calendly.com/you/intro". Leave "" to use the form below
  FORM_ENDPOINT:"",                    // e.g. a Formspree/Basin URL. Leave "" to use the visitor's email app
  SHOW_PRICES:true                     // false = hide ranges and show "Custom quote" instead
};
/* ======================================================== */
const BRAND=CONFIG.BRAND;
document.title=document.title.replace(/\|.*$/,"| "+BRAND);
if(CONFIG.BOOKING_URL)document.querySelectorAll('a[href="#book"]:not([data-pkg])').forEach(a=>{a.href=CONFIG.BOOKING_URL;a.target="_blank";a.rel="noopener"});
if(!CONFIG.SHOW_PRICES)document.querySelectorAll(".pp").forEach(p=>p.innerHTML='Custom quote <small>/ tailored to your volume</small>');
document.getElementById("brand").textContent=BRAND;
const G="#D6B477",L="#E8D3A3",A="#F5A623",E="#2B1D17",R="#493126",C="#F7F3EC";
const bars=(n,seed)=>Array.from({length:n},(_,i)=>{const h=10+Math.abs(Math.sin(i*seed))*60;return `<rect x="${10+i*7}" y="${50-h/2}" width="4" height="${h}" rx="2" fill="${G}" opacity=".75"/>`}).join("");
const V={
clip:`<svg viewBox="0 0 400 220" role="img" aria-label="Podcast waveform with clip markers"><rect x="6" y="40" width="388" height="120" rx="8" fill="${E}" stroke="${G}" stroke-opacity=".3"/><g transform="translate(0,50)">${bars(54,.55)}</g>
<g fill="${A}" opacity=".35"><rect x="60" y="48" width="50" height="104" rx="4"/><rect x="170" y="48" width="64" height="104" rx="4"/><rect x="290" y="48" width="44" height="104" rx="4"/></g>
<g fill="${A}"><rect x="60" y="48" width="2" height="104"/><rect x="170" y="48" width="2" height="104"/><rect x="290" y="48" width="2" height="104"/></g>
<g font-family="DM Sans" font-size="10" fill="${C}"><text x="64" y="30">Clip 1</text><text x="174" y="30">Clip 2</text><text x="294" y="30">Clip 3</text></g>
<g transform="translate(40,178)"><rect width="46" height="30" rx="4" fill="${R}"/><rect x="60" width="46" height="30" rx="4" fill="${R}"/><rect x="120" width="46" height="30" rx="4" fill="${R}"/><rect x="180" width="46" height="30" rx="4" fill="${R}"/><rect x="240" width="46" height="30" rx="4" fill="${R}"/></g></svg>`,
short:`<svg viewBox="0 0 300 300" role="img" aria-label="Vertical video with captions"><rect x="95" y="14" width="110" height="272" rx="18" fill="${E}" stroke="${G}" stroke-width="2"/><rect x="103" y="26" width="94" height="248" rx="10" fill="${R}"/><circle cx="150" cy="110" r="34" fill="${A}" opacity=".9"/><circle cx="141" cy="100" r="10" fill="#fff" opacity=".45"/>
<rect x="114" y="186" width="72" height="16" rx="4" fill="${E}"/><text x="150" y="198" text-anchor="middle" font-family="DM Sans" font-size="9" font-weight="700" fill="${G}">THE HOOK</text><rect x="122" y="208" width="56" height="12" rx="3" fill="${E}" opacity=".8"/>
<rect x="111" y="258" width="78" height="3" rx="2" fill="${C}" opacity=".3"/><rect x="111" y="258" width="46" height="3" rx="2" fill="${G}"/></svg>`,
long:`<svg viewBox="0 0 400 220" role="img" aria-label="Video editing timeline"><rect x="6" y="6" width="388" height="208" rx="8" fill="${E}" stroke="${G}" stroke-opacity=".3"/><rect x="110" y="18" width="180" height="82" rx="6" fill="${R}"/><polygon points="190,42 190,76 220,59" fill="${A}"/>
<g font-family="DM Sans" font-size="9" fill="${L}"><text x="16" y="124">V1</text><text x="16" y="148">V2</text><text x="16" y="172">A1</text><text x="16" y="196">CC</text></g>
<g><rect x="36" y="114" width="150" height="14" rx="3" fill="${G}"/><rect x="190" y="114" width="90" height="14" rx="3" fill="${L}"/><rect x="284" y="114" width="100" height="14" rx="3" fill="${G}" opacity=".7"/>
<rect x="70" y="138" width="80" height="14" rx="3" fill="${A}" opacity=".8"/><rect x="220" y="138" width="110" height="14" rx="3" fill="${A}" opacity=".5"/>
<rect x="36" y="162" width="348" height="14" rx="3" fill="${R}" stroke="${G}" stroke-opacity=".4"/><rect x="36" y="186" width="40" height="12" rx="3" fill="${C}" opacity=".7"/><rect x="90" y="186" width="70" height="12" rx="3" fill="${C}" opacity=".7"/><rect x="176" y="186" width="55" height="12" rx="3" fill="${C}" opacity=".7"/><rect x="250" y="186" width="90" height="12" rx="3" fill="${C}" opacity=".7"/></g>
<rect x="196" y="106" width="2" height="100" fill="${A}"/></svg>`,
car:`<svg viewBox="0 0 400 240" role="img" aria-label="Three carousel slides"><g><rect x="14" y="40" width="112" height="140" rx="6" fill="${C}"/><text x="26" y="90" font-family="DM Sans" font-size="19" fill="${E}">Stop</text><text x="26" y="112" font-family="DM Sans" font-size="19" fill="${E}">posting</text><text x="26" y="134" font-family="DM Sans" font-size="19" fill="${E}">randomly</text><rect x="26" y="150" width="30" height="3" fill="${A}"/>
<rect x="144" y="40" width="112" height="140" rx="6" fill="${E}" stroke="${G}"/><circle cx="200" cy="90" r="24" fill="${A}"/><rect x="164" y="132" width="72" height="5" rx="2" fill="${G}"/><rect x="172" y="144" width="56" height="5" rx="2" fill="${G}" opacity=".5"/>
<rect x="274" y="40" width="112" height="140" rx="6" fill="${G}"/><text x="286" y="100" font-family="DM Sans" font-size="19" fill="${E}">Plan one</text><text x="286" y="122" font-family="DM Sans" font-size="19" fill="${E}">month.</text><text x="286" y="160" font-family="DM Sans" font-size="10" fill="${E}">Swipe</text></g>
<g fill="${G}"><circle cx="186" cy="208" r="4"/><circle cx="200" cy="208" r="4" opacity=".4"/><circle cx="214" cy="208" r="4" opacity=".4"/></g></svg>`,
feed:`<svg viewBox="0 0 300 300" role="img" aria-label="Social profile grid"><rect x="60" y="10" width="180" height="280" rx="16" fill="${E}" stroke="${G}" stroke-width="2"/><circle cx="92" cy="44" r="14" fill="${G}"/><rect x="114" y="34" width="70" height="7" rx="3" fill="${C}"/><rect x="114" y="47" width="46" height="5" rx="2" fill="${C}" opacity=".4"/>
${[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${72+(i%3)*55}" y="${74+Math.floor(i/3)*68}" width="52" height="64" rx="3" fill="${[R,G,A,L,R,E,A,R,G][i]}" ${[1,3,6,8].includes(i)?'':'opacity=".75"'}/>`).join("")}</svg>`,
cal:`<svg viewBox="0 0 400 240" role="img" aria-label="Monthly content calendar"><rect x="10" y="10" width="380" height="220" rx="8" fill="${E}" stroke="${G}" stroke-opacity=".3"/>
${Array.from({length:28},(_,i)=>{const x=22+(i%7)*52,y=36+Math.floor(i/7)*46,on={2:A,5:G,8:L,10:A,12:G,15:A,17:L,19:G,22:A,24:G,26:L}[i];return `<rect x="${x}" y="${y}" width="46" height="40" rx="4" fill="${R}" opacity=".6"/>`+(on?`<rect x="${x+6}" y="${y+20}" width="34" height="12" rx="3" fill="${on}"/>`:'')}).join("")}
<g font-family="DM Sans" font-size="9" fill="${L}">${["M","T","W","T","F","S","S"].map((d,i)=>`<text x="${40+i*52}" y="28">${d}</text>`).join("")}</g></svg>`
};



const NODES=`<svg viewBox="0 0 400 220" role="img" aria-label="Connected topic nodes"><g stroke="${G}" stroke-opacity=".5" fill="none"><path d="M200 110L90 50M200 110L320 60M200 110L100 170M200 110L310 165M90 50L100 170M320 60L310 165"/></g><g fill="${E}" stroke="${G}"><circle cx="200" cy="110" r="26"/><circle cx="90" cy="50" r="16"/><circle cx="320" cy="60" r="16"/><circle cx="100" cy="170" r="16"/><circle cx="310" cy="165" r="16"/></g><circle cx="200" cy="110" r="9" fill="${A}"/></svg>`;
const INBOX=`<svg viewBox="0 0 400 220" role="img" aria-label="Message list"><g>${[0,1,2,3].map(i=>`<rect x="${40+i*14}" y="${24+i*46}" width="270" height="38" rx="8" fill="${i==1?R:E}" stroke="${G}" stroke-opacity=".45"/><circle cx="${62+i*14}" cy="${43+i*46}" r="9" fill="${i==1?A:G}"/><rect x="${84+i*14}" y="${37+i*46}" width="120" height="6" rx="3" fill="${C}" opacity=".7"/><rect x="${84+i*14}" y="${49+i*46}" width="80" height="5" rx="2" fill="${C}" opacity=".3"/>`).join("")}</g></svg>`;
const SV=[["Video Editing","long","Long-form and short-form edits with captions and subtitles.",""],["Content Clipping","clip","Your long videos turned into short clips for social media.",""],["Content Research",NODES,"Topic ideas, competitor and trend research, hooks and scripts.",""],["Graphic Design","car","Thumbnails and graphics that match your brand.",""],["Social Media Management","cal","Scheduling, publishing, profile and bio optimisation, and performance reports.",""],["Community and Inbox Support",INBOX,"Comment replies, DM management, inbox triage, lead tracking and appointment booking or handoff.",""]];
const sv=document.getElementById("sv");
SV.forEach(([t,v,d,x])=>{const c=document.createElement("article");c.className="sc";c.tabIndex=0;c.innerHTML=`${V[v]||v}<h3>${t}</h3><p>${d}</p>${x?`<p class="dl2">${x}</p>`:""}`;
c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${((e.clientY-r.top)/r.height-.5)*-8}deg)`});c.addEventListener("pointerleave",()=>c.style.transform="");sv.appendChild(c)});
function pick(list,box,panel,items,pressed){items.forEach((it,i)=>{const b=document.createElement("button");b.className=box.cls||"";b.innerHTML=it.h;b.onclick=b.onmouseenter=()=>{[...box.el.querySelectorAll("button")].forEach(x=>x.setAttribute(pressed,x===b));panel.innerHTML=`${V[it.v]||it.v}<p>${it.d}</p>`};box.el.appendChild(b);if(i==0)b.onclick()})}
pick(0,{el:document.getElementById("steps"),cls:"st"},document.getElementById("pv"),[{h:"Long-form edit",v:"long",d:"Trimmed, audio-balanced and captioned."},{h:"Multiple short-form clips",v:"clip",d:"Moments cut into clips with hooks."},{h:"Social media graphics",v:"car",d:"Carousels and thumbnails in your brand."},{h:"Ready-to-publish content",v:"cal",d:"Scheduled against your content calendar."}],"aria-pressed");
const TL=[["You record","short","You record videos, podcasts or other raw content."],["We research",NODES,"We find topics and plan the month."],["We edit","long","We edit, clip and design."],["You approve","feed","You review and approve before anything goes live."],["We publish","cal","We schedule and publish to your agreed calendar."]];
const tl=document.getElementById("tl");pick(0,{el:tl},document.getElementById("pp"),TL.map((t,i)=>({h:t[0],v:t[1],d:t[2]})),"aria-selected");tl.querySelectorAll("button").forEach(b=>b.setAttribute("role","tab"));
document.querySelector(".mt").onclick=e=>{const m=document.getElementById("menu");e.target.setAttribute("aria-expanded",m.classList.toggle("open"))};
document.querySelectorAll("#menu a").forEach(a=>a.addEventListener("click",()=>document.getElementById("menu").classList.remove("open")));
document.querySelectorAll("[data-pkg]").forEach(a=>a.addEventListener("click",()=>{document.querySelector("#cf select").value=a.dataset.pkg}));
const EMAIL=CONFIG.EMAIL;
document.getElementById("cf").onsubmit=async e=>{e.preventDefault();const form=e.target,f=new FormData(form),st=document.getElementById("fs"),btn=form.querySelector("button[type=submit]"),
who=(f.get("c")||"").trim()||f.get("n"),subj="Discovery call: "+who,body=`Name: ${f.get("n")}\nEmail: ${f.get("e")}\nCompany: ${f.get("c")}\nPackage: ${f.get("k")}\n\n${f.get("m")}`;st.hidden=false;
if(CONFIG.FORM_ENDPOINT){btn.disabled=true;st.textContent="Sending…";
try{const r=await fetch(CONFIG.FORM_ENDPOINT,{method:"POST",headers:{Accept:"application/json"},body:f});if(!r.ok)throw 0;st.textContent="Thanks, your message was sent.";form.reset()}
catch(_){st.innerHTML=`That didn’t go through. Please email us at <a href="mailto:${EMAIL}">${EMAIL}</a>.`}
btn.disabled=false;return}
if(CONFIG.WHATSAPP){window.open(`https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent("Hi Halden Reel, I'd like to book a discovery call.\n\n"+body)}`,"_blank","noopener");st.innerHTML='Opening WhatsApp with your message… If it didn’t open, <a href="https://wa.me/'+CONFIG.WHATSAPP+'?text='+encodeURIComponent("Hi Halden Reel, I'd like to book a discovery call.\n\n"+body)+'" target="_blank" rel="noopener">tap here to send your enquiry</a>.';return}
location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
st.innerHTML=`Opening your email app… No email app? <button type="button" class="lnk" id="cp">Copy your message</button> and send it to <a href="mailto:${EMAIL}">${EMAIL}</a>.`;
document.getElementById("cp").onclick=async ev=>{try{await navigator.clipboard.writeText(`To: ${EMAIL}\nSubject: ${subj}\n\n${body}`);ev.target.textContent="Copied ✓"}catch(_){ev.target.textContent="Copy failed, please select the text manually"}}};
document.querySelectorAll(".mag").forEach(b=>b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.25}px)`}));document.querySelectorAll(".mag").forEach(b=>b.addEventListener("pointerleave",()=>b.style.transform=""));
