
/* ================= SITE SETTINGS (edit these) =================
   api       : your Google Apps Script web-app URL (the /exec link). It stores leads and runs the
               student, faculty and admin portal on your Google Sheet. See SETUP.md.
   whatsapp  : number with country code, digits only, e.g. "919876543210". Adds WhatsApp buttons.
   phone/email : shown on the contact page and footer when filled in.
   videoSandbox: keeps the Drive player from opening the video in a new tab. Set to false only if videos won't play. */
const CONFIG={
  siteUrl:"https://www.arivu.online/",
  udyam:"UDYAM-TN-31-0118710",
  iso:{std:"ISO 9001:2015",no:"EU/QMS/02368",body:"EU Certification Limited",issued:"28 December 2026",valid:"27 December 2029",img:"img/iso-9001-certificate.jpg"},
  gbpReview:"",
  api:"https://script.google.com/macros/s/AKfycbxP9TXBCaZ29nsffEkVsqXC7RPt471YiJ4xA1CXgVmuhunPGbVylRGGMGQjSHOFoQRm/exec",
  whatsapp:"918300094669",
  phone:"+91 83000 94669",
  email:"arivuinstituteofaianalytics@gmail.com",
  maps:"https://maps.app.goo.gl/sFYHtd7EHkZyHQGB7",
  videoSandbox:true,
  campuses:[["Villupuram branch","No. 855/306, Second Floor (Above Indian Bank, next to Municipality Higher Secondary School), East Pondy Road, Villupuram – 605602","https://maps.app.goo.gl/sFYHtd7EHkZyHQGB7"],["Puducherry campus","Full address coming soon"]]
};
const HOST=location.hostname;
const LIVE=!/claude|anthropic|^localhost$|^127\.|^$/.test(HOST)||/[?&]live\b/.test(location.search);

/* Line icons (24px grid, stroke) */
const ICONS={
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/>',
 network:'<circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="5" r="2.2"/><circle cx="12" cy="19" r="2.2"/><circle cx="19" cy="12" r="2.2"/><path d="M6.6 10.4l3.8-3.8M6.6 13.6l3.8 3.8M13.6 6.6l3.8 3.8M13.6 17.4l3.8-3.8M7.2 12h9.6"/>',
 infinity:'<path d="M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4zm0 0c2 2.7 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.3-5.5 4z"/>',
 chart:'<path d="M3 3v18h18"/><path d="M7 16v-4M11 16V8M15 16v-6M19 16V5"/>',
 database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
 truck:'<path d="M2 6h12v10H2zM14 9h4.5l3.5 3.5V16h-8"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
 megaphone:'<path d="M3 10v4h3l7 4V6L6 10z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
 chat:'<path d="M4 5h11v8H8l-4 3z"/><path d="M15 9h5v8l-3-2h-5v-2"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9.5 17h5"/>',
 briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
 monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
 mentor:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/><path d="M16 11l2 2 4-4"/>',
 wrench:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
 building:'<path d="M4 21V5l8-3v19M12 8h8v13M2 21h20M8 7v.01M8 11v.01M8 15v.01M16 12v.01M16 16v.01"/>',
 video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3"/>',
 lang:'<path d="M4 5h11v8H8l-4 3z"/><path d="M15 9h5v8l-3-2h-5v-2"/><path d="M7.5 9h4"/>',
 rocket:'<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 11l4 4M14.5 4.5C17 2 21 3 21 3s1 4-1.5 6.5L13 16l-5-5z"/><circle cx="15.5" cy="8.5" r="1.5"/>',
 activity:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
 code:'<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 pin:'<path d="M12 22s7-6.3 7-12a7 7 0 0 0-14 0c0 5.7 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.4.6 4 2.6 4 6"/>',
 star:'<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 3 1.1-6.2L3 9.7l6.2-.9z"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
 download:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
 whatsapp:'<path d="M20 12a8 8 0 0 1-11.8 7L3 20.5l1.5-5A8 8 0 1 1 20 12z"/><path d="M9 9.5c.3 2 2.2 4.2 4.7 5l1.2-1.3-1.7-.9-.8.8c-.9-.4-1.7-1.2-2.1-2.1l.8-.8-.9-1.7z"/>',
 play:'<path d="M7 4l13 8-13 8z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 bag:'<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/><path d="M9 12h6"/>',
 rupee:'<path d="M7 4h10M7 8h10M9 4c5 0 5 8 0 8H7l7 8"/>',
 book:'<path d="M4 19.5V5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h14"/>',
 flask:'<path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2.2h13.4A1.5 1.5 0 0 0 20 19l-6-10V3"/><path d="M7 15h10"/>',
 shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/>',
 calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 level:'<path d="M6 20v-5M12 20V10M18 20V4"/>',
 cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
 print:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',
 arrowR:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>'
};
const I=(n,cls="")=>`<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||""}</svg>`;

const {TRACKS,TRAINERS,COURSES,course,dur,coursePath}=ArivuCatalog;
function inr(n){return Number(n).toLocaleString("en-IN")}
function certCount(c){return c.track==="lang"?1:c.modules.length+1}
const BENEFITS=[["monitor","LMS student portal","Your own login with class recordings, notes, attendance, progress and downloadable certificates."],
  ["bag","Free Arivu bag & study kit","For the first 100 students who join. Bag, notebook and study essentials."],
  ["book","Digital notes","Downloadable notes and course material for every module, yours to keep."],
  ["rupee","Easy EMI options","Pay your course fee in easy monthly instalments. Ask our counsellor for the plan."]];
function benefitsMini(){return`<div class="bnm">${BENEFITS.map(([i,t])=>`<span>${I(i)}${t}</span>`).join("")}</div>`}
function benefitsHTML(){return`<section class="block bnx anim-on" id="benefits"><div class="wrap">
  <div class="bnx-h"><span class="eyebrow">Student benefits</span><h2 class="ch2">Every Arivu student gets more than classes</h2></div>
  <div class="bnx-g">${BENEFITS.map(([i,t,d],k)=>`<div class="bn" style="--i:${k}"><span class="bn-ic">${I(i)}</span><b>${t}</b><p>${d}</p>${k===1?`<em>First 100 students</em>`:""}</div>`).join("")}</div><div class="uae" style="margin-top:16px"><span class="uae-f" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div><b>Placement support in India &amp; UAE</b><span>Tie-ups with companies in the UAE are in progress, to open Gulf job opportunities for our students.</span></div></div></div></section>`}
function feeHTML(c,cls){
  if(!c.fee)return"";const[m,o]=c.fee,off=Math.round((1-o/m)*100);
  return`<div class="${cls||"fee"}"><span class="fee-l">${cls==="cx-fee"?"Program fee":"Fee"}</span><s aria-label="Regular fee ₹${inr(m)}">₹${inr(m)}</s><b aria-label="Offer price ₹${inr(o)}">₹${inr(o)}</b><em>${off}% off</em></div>`;
}
/* Issue-certificate form: list the selected student's program modules */
function certModOpts(){
  const f=document.querySelector('form[data-api="issueCertificate"]');if(!f)return;
  const es=f.querySelector('[name="enrollmentId"]'),ms=f.querySelector('[name="module"]');if(!es||!ms)return;
  const fill=()=>{const e=D().enrollments.find(x=>x.id===es.value),c=e&&course(e.courseId);
    const has=new Set((D().certificates||[]).filter(x=>e&&x.studentId===e.studentId&&x.courseId===e.courseId&&x.status==="issued").map(x=>String(x.module||"")));
    const opts=[["","Full program certificate"+(c?" · "+c.title:"")]].concat(c?c.modules.map((m,i)=>[m[0],`Module ${i+1}: ${m[0]}`]):[]);
    ms.innerHTML=opts.map(([v,l])=>`<option value="${esc(v)}"${has.has(v)?" disabled":""}>${esc(l)}${has.has(v)?" (issued)":""}</option>`).join("");
    const first=[...ms.options].find(o=>!o.disabled);if(first)ms.value=first.value};
  es.addEventListener("change",fill);fill();
}


/* ---------- Animated product mockups (SVG + SMIL) ---------- */
function shade(hex,a){const n=parseInt(hex.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(v+a*255)));return`rgb(${f(n>>16)},${f((n>>8)&255)},${f(n&255)})`}
const T=6;
function fw(s,e=5.5,attr="opacity"){const a=(s/T).toFixed(3),b=Math.min(.999,(s+.25)/T).toFixed(3),c=(e/T).toFixed(3),d=Math.min(1,(e+.25)/T).toFixed(3);return`<animate attributeName="${attr}" dur="${T}s" repeatCount="indefinite" keyTimes="0;${a};${b};${c};${d};1" values="0;0;1;1;0;0"/>`}
function txt(x,y,s,o={}){return`<text x="${x}" y="${y}" font-family="${o.mono?"JetBrains Mono,monospace":"Mulish,Poppins,sans-serif"}" font-size="${o.size||10}" font-weight="${o.w||700}" fill="${o.fill||"#0b1437"}" ${o.anchor?`text-anchor="${o.anchor}"`:""}>${s}</text>`}
const MOCK={
 genai(c,o){return`
  <g opacity="0"><rect x="196" y="14" width="196" height="30" rx="12" fill="${c}"/>${txt(208,33,"Summarise our 42 safety reports",{fill:"#fff",size:9.5})}${fw(.3)}</g>
  <g opacity="0"><rect x="16" y="54" width="52" height="22" rx="11" fill="#eef1f8"/>${[0,1,2].map(i=>`<circle cx="${30+i*12}" cy="65" r="3" fill="#8a94b8"><animate attributeName="opacity" values=".2;1;.2" dur="1s" begin="${i*.2}s" repeatCount="indefinite"/></circle>`).join("")}${fw(.9,1.9)}</g>
  <g opacity="0"><rect x="16" y="54" width="118" height="22" rx="8" fill="#e8f7ef"/>${txt(26,69,"✓ search_docs()",{mono:1,size:9,fill:"#13a36b"})}${fw(1.9)}</g>
  <g opacity="0"><rect x="142" y="54" width="128" height="22" rx="8" fill="#e8f7ef"/>${txt(152,69,"✓ find_repeat_issues()",{mono:1,size:9,fill:"#13a36b"})}${fw(2.4)}</g>
  <g opacity="0"><rect x="16" y="86" width="300" height="60" rx="12" fill="#eef1f8"/>${txt(28,104,"3 repeat issues found across 42 reports.",{size:9.5})}${txt(28,120,"Top: forklift near-miss in Bay 4 (7 reports).",{size:9.5,w:600,fill:"#4a5578"})}${txt(28,136,"Sources: report_12, report_27 +5",{size:8.5,w:600,fill:"#8a94b8"})}${fw(3)}</g>
  <rect x="16" y="160" width="376" height="24" rx="12" fill="#fff" stroke="#e2e7f3"/>${txt(30,176,"Ask the agent…",{size:9.5,w:600,fill:"#9aa3c7"})}<circle cx="378" cy="172" r="8" fill="${c}"/>`},
 agent(c,o){const nodes=[["Planner",30,30],["Search tool",180,10],["SQL tool",180,62],["Writer",310,36],["Reviewer",310,110],["Answer ✓",160,140]];
  return nodes.map(([n,x,y],i)=>`<g><rect x="${x}" y="${y}" width="${n.length*6.4+24}" height="30" rx="10" fill="#fff" stroke="${c}" stroke-width="1.5"><animate attributeName="fill" dur="${T}s" repeatCount="indefinite" keyTimes="0;${(i*.14).toFixed(2)};${(i*.14+.05).toFixed(2)};.95;1" values="#fff;#fff;${shade(c,.38)};${shade(c,.38)};#fff"/></rect>${txt(x+12,y+19,n,{size:10})}</g>`).join("")+
  `<path id="ap${o.k}" d="M80 45 C130 45,140 25,180 25 M80 45 C130 45,140 77,180 77 M250 25 C280 25,290 51,310 51 M245 77 C280 77,290 51,310 51 M345 66 L345 110 M330 125 C280 150,250 155,230 155" fill="none" stroke="#c9d1ea" stroke-width="1.6" stroke-dasharray="4 4"><animate attributeName="stroke-dashoffset" values="16;0" dur=".8s" repeatCount="indefinite"/></path>`},
 ds(c,o){const pts=Array.from({length:30},(_,i)=>`${212+i*6.2},${40+120*(1-Math.exp(-i/7))*.0+ (150-130*Math.exp(-i/6)-Math.sin(i)*3)}`).join(" ");
  const vpts=Array.from({length:30},(_,i)=>`${212+i*6.2},${160-110*Math.exp(-i/7)+ (i>18?(i-18)*1.2:0)-Math.cos(i)*3}`).join(" ");
  return`<rect x="10" y="10" width="186" height="176" rx="8" fill="#0f1838"/>
  ${[["import pandas as pd","#ffb38f"],["from xgboost import XGBClassifier","#ffb38f"],["df = pd.read_csv('customers.csv')","#dfe6ff"],["model = XGBClassifier(n=400)","#dfe6ff"],["model.fit(X_train, y_train)","#dfe6ff"]].map(([s,f],i)=>txt(20,32+i*18,s,{mono:1,size:8,fill:f,w:500})).join("")}
  <g opacity="0">${txt(20,130,"accuracy: 0.942 ✓",{mono:1,size:9,fill:"#7CFFB2",w:500})}${txt(20,148,"auc: 0.968",{mono:1,size:9,fill:"#7fd8ff",w:500})}${fw(3.5)}</g>
  <rect x="206" y="10" width="192" height="176" rx="8" fill="#f7f9fe"/>${txt(216,28,"Training loss",{size:9})}
  ${[0,1,2,3].map(i=>`<line x1="212" x2="392" y1="${50+i*36}" y2="${50+i*36}" stroke="#e2e7f3"/>`).join("")}
  <polyline points="${pts}" fill="none" stroke="${c}" stroke-width="2.4" stroke-dasharray="400" stroke-dashoffset="400"><animate attributeName="stroke-dashoffset" values="400;0;0" keyTimes="0;.6;1" dur="${T}s" repeatCount="indefinite"/></polyline>
  <polyline points="${vpts}" fill="none" stroke="#ff6a2b" stroke-width="2" stroke-dasharray="400" stroke-dashoffset="400"><animate attributeName="stroke-dashoffset" values="400;400;0;0" keyTimes="0;.1;.7;1" dur="${T}s" repeatCount="indefinite"/></polyline>`},
 da(c,o){const hs=[60,84,72,104,96,128,146];return`
  ${[["Revenue","₹4.8 Cr"],["Orders","12,940"],["Margin","23.6%"]].map(([k,v],i)=>`<rect x="${10+i*132}" y="10" width="124" height="46" rx="8" fill="#f7f9fe"/>${txt(20+i*132,28,k,{size:8.5,fill:"#6b7499"})}${txt(20+i*132,47,v,{size:15,w:800,fill:i==2?c:"#0b1437"})}`).join("")}
  ${hs.map((h,i)=>`<rect x="${16+i*32}" width="22" rx="4" fill="${i==6?c:"#1f4ae0"}" opacity="${i==6?1:.75}" y="186" height="0"><animate attributeName="height" values="0;${h};${h};0" keyTimes="0;${(.1+i*.04).toFixed(2)};.92;1" dur="${T}s" repeatCount="indefinite"/><animate attributeName="y" values="186;${186-h};${186-h};186" keyTimes="0;${(.1+i*.04).toFixed(2)};.92;1" dur="${T}s" repeatCount="indefinite"/></rect>`).join("")}
  <circle cx="330" cy="122" r="44" fill="none" stroke="#eef1f8" stroke-width="18"/>
  <circle cx="330" cy="122" r="44" fill="none" stroke="${c}" stroke-width="18" stroke-dasharray="0 277" transform="rotate(-90 330 122)"><animate attributeName="stroke-dasharray" values="0 277;166 277;166 277" keyTimes="0;.5;1" dur="${T}s" repeatCount="indefinite"/></circle>
  <circle cx="330" cy="122" r="44" fill="none" stroke="#1f4ae0" stroke-width="18" stroke-dasharray="0 277" transform="rotate(126 330 122)"><animate attributeName="stroke-dasharray" values="0 277;0 277;83 277;83 277" keyTimes="0;.3;.7;1" dur="${T}s" repeatCount="indefinite"/></circle>
  ${txt(330,127,"60%",{anchor:"middle",size:13,w:800})}`},
 map(c,o){const pts=[[60,60,26],[150,90,40],[250,50,18],[300,130,32],[110,150,22],[200,140,14],[350,70,20]];
  return`<rect x="10" y="10" width="388" height="176" rx="8" fill="#eef4ff"/>
  <path d="M30 120 C60 60,120 30,180 40 S300 20,360 60 S390 160,320 175 S120 190,60 170 Z" fill="#dbe6ff" stroke="#c4d3ff"/>
  ${pts.map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="0" fill="${c}" opacity=".55"><animate attributeName="r" values="0;${r};${r}" keyTimes="0;${(.1+i*.08).toFixed(2)};1" dur="${T}s" repeatCount="indefinite"/></circle><circle cx="${x}" cy="${y}" r="3" fill="${shade(c,-.2)}"/>`).join("")}
  <rect x="290" y="150" width="100" height="28" rx="8" fill="#fff"/>${txt(300,168,"Sales ₹ by region",{size:8.5})}`},
 de(c,o){const N=[["Sources","CRM · ERP"],["Ingest","Kafka"],["Transform","Spark"],["Warehouse","Redshift"]];
  return`${txt(12,22,"Airflow DAG · daily_sales_pipeline",{size:9.5})}<rect x="286" y="10" width="110" height="18" rx="9" fill="#e8f7ef"/>${txt(298,23,"● success · 4m 12s",{size:8.5,fill:"#13a36b"})}
  <path id="dp${o.k}" d="M60 98 H350" stroke="#c9d1ea" stroke-width="2" stroke-dasharray="5 5"><animate attributeName="stroke-dashoffset" values="20;0" dur=".9s" repeatCount="indefinite"/></path>
  ${[0,1,2,3,4].map(i=>`<circle r="5" fill="${c}"><animateMotion dur="2.6s" begin="${i*.52}s" repeatCount="indefinite" path="M60 98 H350"/></circle>`).join("")}
  ${N.map(([a,b],i)=>`<g><rect x="${14+i*98}" y="74" width="86" height="48" rx="10" fill="#fff" stroke="${c}" stroke-width="1.5"/>${txt(24+i*98,94,a,{size:10})}${txt(24+i*98,110,b,{size:8.5,w:600,fill:"#6b7499"})}</g>`).join("")}
  <rect x="14" y="140" width="380" height="40" rx="8" fill="#f7f9fe"/>${txt(26,158,"Rows processed today",{size:8.5,fill:"#6b7499"})}
  <text x="26" y="174" font-family="Poppins,sans-serif" font-size="13" font-weight="800" fill="#0b1437">1,284,330</text>
  <rect x="200" y="158" width="180" height="8" rx="4" fill="#e2e7f3"/><rect x="200" y="158" width="0" height="8" rx="4" fill="${c}"><animate attributeName="width" values="0;180;180" keyTimes="0;.8;1" dur="${T}s" repeatCount="indefinite"/></rect>`},
 cloud(c,o){const B=(x,y,l,s)=>`<rect x="${x}" y="${y}" width="96" height="40" rx="9" fill="#fff" stroke="#d5dcef"/><rect x="${x+8}" y="${y+10}" width="20" height="20" rx="5" fill="${c}"/>${txt(x+34,y+19,l,{size:9.5})}${txt(x+34,y+31,s,{size:8,w:600,fill:"#6b7499"})}`;
  return`<rect x="10" y="10" width="388" height="176" rx="10" fill="#f7f9fe" stroke="#d5dcef" stroke-dasharray="5 4"/>${txt(22,28,"VPC · ap-south-1 (Mumbai)",{size:9})}
  ${B(26,44,"Users","Internet")}${B(156,44,"Load balancer","ALB")}${B(286,44,"EC2 · app","Auto scaling")}${B(156,120,"Lambda","Serverless")}${B(286,120,"S3 · RDS","Storage")}
  <path d="M122 64 H156 M252 64 H286 M334 84 V120 M204 84 V120 M252 140 H286" stroke="${c}" stroke-width="2" fill="none" stroke-dasharray="4 4"><animate attributeName="stroke-dashoffset" values="16;0" dur=".8s" repeatCount="indefinite"/></path>
  <circle r="4" fill="#ff6a2b"><animateMotion dur="2.4s" repeatCount="indefinite" path="M122 64 H156 M252 64 H286"/></circle>`},
 mlops(c,o){const S=["Data","Train","Evaluate","Register","Deploy","Monitor"];
  return`${txt(12,22,"Pipeline run #214 · churn-model",{size:9.5})}<rect x="300" y="10" width="96" height="18" rx="9" fill="#efe9ff"/>${txt(310,23,"v14 → production",{size:8.5,fill:c})}
  <line x1="40" x2="370" y1="70" y2="70" stroke="#e2e7f3" stroke-width="4" stroke-linecap="round"/>
  <line x1="40" x2="40" y1="70" y2="70" stroke="${c}" stroke-width="4" stroke-linecap="round"><animate attributeName="x2" values="40;370;370" keyTimes="0;.75;1" dur="${T}s" repeatCount="indefinite"/></line>
  ${S.map((s,i)=>{const x=40+i*66,k=(.05+i*.13).toFixed(2),k2=(+k+.03).toFixed(2);return`<circle cx="${x}" cy="70" r="15" fill="#fff" stroke="#d5dcef" stroke-width="2"><animate attributeName="fill" values="#fff;#fff;${c};${c}" keyTimes="0;${k};${k2};1" dur="${T}s" repeatCount="indefinite"/><animate attributeName="stroke" values="#d5dcef;#d5dcef;${c};${c}" keyTimes="0;${k};${k2};1" dur="${T}s" repeatCount="indefinite"/></circle><text x="${x}" y="74.5" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" opacity="0">✓${fw(i*.78+.5,5.5)}</text>${txt(x,102,s,{anchor:"middle",size:9})}`}).join("")}
  <rect x="12" y="118" width="384" height="66" rx="8" fill="#f7f9fe"/>${txt(22,134,"Live monitoring",{size:9})}${txt(300,134,"latency 42 ms",{size:8.5,fill:"#6b7499"})}
  <polyline points="${Array.from({length:40},(_,i)=>`${22+i*9.3},${168-Math.sin(i*.7)*7-Math.cos(i*1.9)*4}`).join(" ")}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="6 3"><animate attributeName="stroke-dashoffset" values="0;-36" dur="1.6s" repeatCount="indefinite"/></polyline>
  <g opacity="0"><rect x="250" y="140" width="138" height="20" rx="10" fill="#e8f7ef"/>${txt(260,154,"✓ drift: low · auto-retrain off",{size:8,fill:"#13a36b"})}${fw(4.6)}</g>`},
 cicd(c,o){const S=["Build","Test","Scan","Deploy"];
  return`${txt(12,22,"main · commit 8f3a2c1 · 'add health check'",{mono:1,size:8.5,w:500})}
  ${S.map((s,i)=>{const x=14+i*98,k=(.08+i*.16).toFixed(2),k2=(+k+.12).toFixed(2);return`<rect x="${x}" y="40" width="86" height="54" rx="10" fill="#fff" stroke="#d5dcef"/>${txt(x+12,60,s,{size:10})}<rect x="${x+12}" y="72" width="62" height="8" rx="4" fill="#e2e7f3"/><rect x="${x+12}" y="72" width="0" height="8" rx="4" fill="${c}"><animate attributeName="width" values="0;0;62;62" keyTimes="0;${k};${k2};1" dur="${T}s" repeatCount="indefinite"/></rect>`}).join("")}
  <rect x="14" y="108" width="380" height="76" rx="8" fill="#0f1838"/>
  ${["$ docker build -t app:1.8 .","✓ 142 tests passed","✓ image pushed to registry","✓ deployed to cluster (3/3 pods ready)"].map((s,i)=>`<g opacity="0">${txt(24,126+i*15,s,{mono:1,size:8.5,w:500,fill:i?"#7CFFB2":"#dfe6ff"})}${fw(.6+i*1.1)}</g>`).join("")}`},
 scm(c,o){const P={chn:[330,40,"Chennai"],pdy:[300,120,"Puducherry"],vpm:[240,90,"Villupuram"],blr:[90,60,"Bengaluru"],cbe:[80,150,"Coimbatore"]};const L=[["chn","vpm"],["vpm","pdy"],["blr","vpm"],["cbe","pdy"],["blr","cbe"]];
  const path=(a,b)=>`M${P[a][0]} ${P[a][1]} Q${(P[a][0]+P[b][0])/2} ${(P[a][1]+P[b][1])/2-30} ${P[b][0]} ${P[b][1]}`;
  return`<rect x="10" y="10" width="388" height="176" rx="8" fill="#eef7f9"/>
  ${L.map(([a,b])=>`<path d="${path(a,b)}" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="5 5" opacity=".7"/>`).join("")}
  ${L.map(([a,b],i)=>`<g><rect x="-7" y="-4" width="14" height="8" rx="2" fill="#ff6a2b"/><animateMotion dur="${3+i*.4}s" repeatCount="indefinite" rotate="auto" path="${path(a,b)}"/></g>`).join("")}
  ${Object.values(P).map(([x,y,n])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="${c}" stroke-width="3"/>${txt(x+10,y-8,n,{size:8.5})}`).join("")}
  <rect x="22" y="22" width="108" height="34" rx="8" fill="#fff"/>${txt(32,36,"Fill rate",{size:8,fill:"#6b7499"})}${txt(32,50,"96.4%",{size:12,w:800,fill:c})}`},
 dm(c,o){return`<rect x="10" y="10" width="150" height="176" rx="10" fill="#fff" stroke="#e2e7f3"/>
  <circle cx="26" cy="26" r="8" fill="${c}"/>${txt(40,29,"arivu.institute",{size:8.5})}
  <rect x="18" y="40" width="134" height="96" rx="8" fill="${c}"/><rect x="18" y="40" width="134" height="96" rx="8" fill="url(#dmg${o.k})"/>
  ${txt(28,86,"Admissions",{size:14,w:800,fill:"#fff"})}${txt(28,104,"open",{size:14,w:800,fill:"#fff"})}
  ${txt(18,154,"♥ 2,418   💬 136",{size:9})}${txt(18,172,"Full-Stack AI · Oct batch",{size:8.5,w:600,fill:"#6b7499"})}
  ${[0,1,2,3].map(i=>`<text x="${120+i*8}" y="150" font-size="13" fill="${c}" opacity="0">♥<animate attributeName="opacity" values="0;1;0" dur="2.4s" begin="${i*.6}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;${i%2?6:-6} -60" dur="2.4s" begin="${i*.6}s" repeatCount="indefinite"/></text>`).join("")}
  ${[["Reach","48.2K"],["CTR","3.8%"],["Leads","312"]].map(([k,v],i)=>`<rect x="${172+i*76}" y="10" width="70" height="44" rx="8" fill="#f7f9fe"/>${txt(180+i*76,26,k,{size:8,fill:"#6b7499"})}${txt(180+i*76,45,v,{size:13,w:800})}`).join("")}
  <rect x="172" y="64" width="222" height="122" rx="8" fill="#f7f9fe"/>${txt(182,82,"Leads from ads · last 30 days",{size:8.5})}
  <polyline points="${Array.from({length:24},(_,i)=>`${184+i*8.8},${172-i*3.2-Math.sin(i)*6}`).join(" ")}" fill="none" stroke="${c}" stroke-width="2.4" stroke-dasharray="300" stroke-dashoffset="300"><animate attributeName="stroke-dashoffset" values="300;0;0" keyTimes="0;.6;1" dur="${T}s" repeatCount="indefinite"/></polyline>`},
 lang(c,o){const W=[["Hello","English"],["Bonjour","French"],["Hallo","German"],["வணக்கம்","Tamil"]];
  return`<rect x="10" y="10" width="388" height="176" rx="10" fill="#f6fbef"/>
  ${W.map(([w,l],i)=>`<g opacity="0"><text x="204" y="104" text-anchor="middle" font-family="Poppins,'Noto Sans Tamil',sans-serif" font-size="40" font-weight="800" fill="${c}">${w}</text>${txt(204,130,l,{anchor:"middle",size:11,fill:"#6b7499"})}<animate attributeName="opacity" dur="6s" repeatCount="indefinite" keyTimes="0;${(i*.25).toFixed(2)};${(i*.25+.04).toFixed(2)};${(i*.25+.21).toFixed(2)};${(i*.25+.25).toFixed(2)};1" values="0;0;1;1;0;0"/></g>`).join("")}
  <rect x="24" y="24" width="96" height="26" rx="13" fill="#fff" stroke="#dbe9c8"/>${txt(36,41,"🎙 Speaking lab",{size:9})}
  <g><rect x="290" y="146" width="96" height="26" rx="13" fill="${c}"/>${txt(302,163,"Score  8.5 / 10",{size:9,fill:"#fff"})}</g>`}
};
function mock(c,big=false){
  const k=uid++,col=tc(c.track),f=MOCK[c.mock||"genai"];
  return`<svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc((c.title||c.win||"")+" preview")}"><defs>
  <linearGradient id="bg${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${col}"/><stop offset="1" stop-color="${shade(col,-.28)}"/></linearGradient>
  <linearGradient id="dmg${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
  <filter id="sh${k}" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#0b1437" flood-opacity=".35"/></filter>
  <pattern id="dt${k}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff" opacity=".18"/></pattern></defs>
  <rect width="480" height="270" fill="url(#bg${k})"/><rect width="480" height="270" fill="url(#dt${k})"/>
  <circle cx="440" cy="20" r="110" fill="#fff" opacity=".1"><animate attributeName="r" values="100;125;100" dur="7s" repeatCount="indefinite"/></circle>
  <g transform="translate(36,30)" filter="url(#sh${k})"><rect width="408" height="222" rx="12" fill="#fff"/>
  <path d="M0 12 a12 12 0 0 1 12 -12 h384 a12 12 0 0 1 12 12 v12 h-408z" fill="#f1f4fb"/>
  <circle cx="14" cy="12" r="4" fill="#ff5f57"/><circle cx="27" cy="12" r="4" fill="#febc2e"/><circle cx="40" cy="12" r="4" fill="#28c840"/>
  ${txt(56,16,esc(c.win||""),{mono:1,size:8.5,w:500,fill:"#6b7499"})}
  <g transform="translate(0,26)">${f(col,{k})}</g></g></svg>`;
}

const REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE=matchMedia("(hover:hover) and (pointer:fine)").matches;
let uid=0;
function logoSVG(size=46){const k="lg"+(uid++);return`<svg viewBox="0 0 48 48" width="${size}" height="${size}" aria-hidden="true"><defs><linearGradient id="${k}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1a4f"/><stop offset="1" stop-color="#1f4ae0"/></linearGradient><linearGradient id="${k}b" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ff6a2b"/><stop offset="1" stop-color="#ffb703"/></linearGradient><linearGradient id="${k}c" gradientUnits="userSpaceOnUse" x1="14" y1="28" x2="34" y2="28"><stop offset="0" stop-color="#ff6a2b"/><stop offset="1" stop-color="#ffb703"/></linearGradient></defs>
<rect width="48" height="48" rx="14" fill="url(#${k}a)"/><path d="M11 37 L24 10 L37 37" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M16.5 28 H31.5" stroke="url(#${k}c)" stroke-width="3.6" stroke-linecap="round"/><circle cx="16.5" cy="28" r="2.6" fill="#7fd8ff"/><circle cx="24" cy="28" r="2.6" fill="#fff"/><circle cx="31.5" cy="28" r="2.6" fill="#7fd8ff"/>
<circle cx="24" cy="10" r="4" fill="url(#${k}b)"/><path d="M33 8l1.2 2.6 2.6 1.2-2.6 1.2L33 15.6l-1.2-2.6-2.6-1.2 2.6-1.2z" fill="#ffb703"/></svg>`}

const HS=[
 {img:"ai-analytics",tag:"Industry-led AI &amp; analytics training",h:'Learn <em>MLOps, Full-Stack AI &amp; Supply Chain</em> on real-world projects',p:"Industry-led training from working professionals. Live classes in English and Tamil, every session recorded, and placement support with 100+ partners.",course:"dsml"},
 {img:"fullstack-ai",pos:"center 25%",tag:"First in region",d:1,h:'Become a <em>Full-Stack AI Engineer</em> in 8 months',p:"Python, machine learning, LLMs, RAG, agents, APIs, deployment and monitoring. Build and ship real AI products.",course:"aie"},
 {img:"mlops",tag:"First in region",d:1,h:'<em>MLOps &amp; LLMOps</em>: ship models to production',p:"Git and DVC, MLflow, Docker, Kubernetes, CI/CD, monitoring and drift, the way AI teams run models in companies.",course:"mlops"},
 {img:"data-analytics",pos:"center 30%",tag:"Flagship",d:1,h:'Get hired as a <em>Data Analyst</em>',p:"Excel, SQL, Power BI, Tableau and Python with a portfolio of real dashboards. Beginners welcome.",course:"da"},
 {img:"supply-chain",tag:"First in region",d:1,h:'<em>Supply Chain Analytics</em> from people who run supply chains',p:"Demand planning, inventory, logistics and S&amp;OP with Excel, Power BI and Python, taught by trainers with 8+ years in industry.",course:"scm"}
];
const GALLERY=[
 {k:"g:0",t:"Computer vision & IoT projects",s:"Build vision and sensor models on real hardware",c:{track:"ds",img:"robotics-lab"}},
 {k:"g:1",t:"Multi-agent AI assistants",s:"Agentic AI · capstone",c:{track:"genai",img:"agentic-ai"}},
 {k:"g:2",t:"AI-powered business analytics",s:"Forecasting and insight dashboards",c:{track:"da",img:"ai-analytics"}},
 {k:"g:3",t:"Supply chain network optimisation",s:"Ports, warehouses and routes",c:{track:"scm",img:"supply-chain"}},
 {k:"g:4",t:"Executive sales dashboards",s:"Power BI and Tableau",c:{track:"da",img:"dashboard"}},
 {k:"g:5",t:"Generative AI for content",s:"AI for digital marketing",c:{track:"dm",img:"ai-creative",pos:"center 30%"}}
];
const state={
  route:"home",hs:0,courseId:null,track:"all",catalogPage:0,q:"",unlocked:{},photos:{},fab:false,fabCourse:null,bro:null,mega:false,
  token:null,db:null,user:null,ptab:"home",pbatch:null,pdate:null,pq:"",watch:null,certOpen:null,verifyId:""
};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hpw=c=>Math.round(c.hours/c.weeks);
const tc=t=>TRACKS[t].color;
function toast(m){let box=$("#toasts");if(!box){box=document.createElement("div");box.id="toasts";box.setAttribute("aria-live","polite");document.body.appendChild(box)}const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent=m;box.appendChild(t);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>t.remove(),3200)}
function stamp(){const n=new Date(),p=x=>String(x).padStart(2,"0");return`${n.getFullYear()}-${p(n.getMonth()+1)}-${p(n.getDate())} ${p(n.getHours())}:${p(n.getMinutes())}`}
const ARROW='<span class="arr">→</span>';

/* ---------- Batches: rolling start dates, every 4 weeks per program ---------- */
const DAY=864e5,ANCHOR=Date.UTC(2026,9,5);
// Anchor public calendar dates to Indian local days, independent of the visitor timezone.
function todayUTC(){return Math.floor((Date.now()+5.5*36e5)/DAY)*DAY}
function batches(c){
  const from=todayUTC()+2*DAY;
  return [["Weekday",0,c.o],["Weekend",5,(c.o+2)%4]].map(([kind,dow,slot])=>{
    const week=Math.max(0,Math.ceil((from-ANCHOR-dow*DAY)/(7*DAY)));
    const w=week+((slot-week%4+4)%4);
    return{kind,t:ANCHOR+w*7*DAY+dow*DAY}}).sort((a,b)=>a.t-b.t);
}
const nextB=c=>batches(c)[0];
const fmtD=(t,o={weekday:"short",day:"numeric",month:"short"})=>new Date(t).toLocaleDateString("en-IN",{...o,timeZone:"UTC"});
function sched(c,kind){const h=hpw(c);if(kind==="Weekend")return`Sat & Sun · ${h>=9?5:h>=7?4:3} hrs a day`;return h>=9?"Mon–Fri · 2 hrs a day":h>=7?"Mon–Thu · 2 hrs a day":"Mon, Wed & Fri · 2 hrs a day"}

const waLink=(text="")=>CONFIG.whatsapp?`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text||"Hi Arivu, I'd like to know more about your programs.")}`:"";

/* ---------- Routing (shareable links like #course-mlops) ---------- */
const ROUTES=["home","programs","placements","about","contact","signin","portal","verify"];
function hashFor(){return state.route==="course"?"course-"+state.courseId:state.route}
function readHash(){
  const page=COURSES.find(c=>coursePath(c)===location.pathname);
  if(page&&!location.hash)return {route:"course",courseId:page.id};
  let h;try{h=decodeURIComponent(location.hash.slice(1))}catch{return {route:"home"}}
  if(h.startsWith("course-")&&course(h.slice(7)))return{route:"course",courseId:h.slice(7)};if(/^verify-/i.test(h))return{route:"verify",verifyId:h.slice(7).toUpperCase()};return{route:ROUTES.includes(h)?h:"home"}}
function go(route,extra={}){
  Object.assign(state,{route,mega:false},extra);$("#mnav").hidden=true;$(".menu-btn").setAttribute("aria-expanded","false");render();window.scrollTo(0,0);
  const dest=(state.route==="course"?coursePath(course(state.courseId)):"/")+location.search+(state.route==="course"?"":"#"+hashFor());
  if(location.pathname+location.search+location.hash!==dest)history.pushState(null,"",dest);
}
function syncLocation(){
  if(location.hash==="#app")return;
  const r=readHash();
  if(r.route===state.route&&(r.route!=="course"||r.courseId===state.courseId)&&
     (r.route!=="verify"||r.verifyId===state.verifyId))return;
  closeLayer();state.fab=false;renderFab();
  Object.assign(state,{mega:false,verifyId:""},r);
  $("#mnav").hidden=true;$(".menu-btn").setAttribute("aria-expanded","false");
  render();window.scrollTo(0,0);
}
addEventListener("popstate",syncLocation);
addEventListener("hashchange",syncLocation);
document.querySelector(".skip").addEventListener("click",e=>{
  e.preventDefault();$("#app").focus();$("#app").scrollIntoView();
});

/* ===================== ARIVU PORTAL CORE =====================
   One copy of the business rules, shared by:
   - the Google Apps Script backend (your Google Sheet is the database)
   - the website's preview/demo mode
   Plain ES2019 so it runs on Apps Script V8 and in every browser. */
var ARIVU_SCHEMA={
  Users:["id","role","name","email","phone","passHash","salt","status","studentCode","createdAt","lastLogin"],
  Sessions:["token","userId","expires","createdAt"],
  Batches:["id","name","courseId","facultyId","kind","days","startTime","endTime","startDate","endDate","mode","meetingLink","meetingInfo","status","createdAt"],
  Enrollments:["id","studentId","batchId","courseId","status","progress","remark","enrolledAt","updatedAt"],
  Attendance:["id","batchId","date","studentId","status","markedBy","markedAt"],
  Topics:["id","batchId","date","module","topic","notes","facultyId","createdAt"],
  Recordings:["id","batchId","title","date","module","url","addedBy","createdAt"],
  Notes:["id","batchId","title","url","kind","date","addedBy","createdAt"],
  Events:["id","type","title","date","endDate","batchId","details","createdBy","createdAt"],
  Leaves:["id","userId","from","to","reason","status","decidedBy","decidedAt","createdAt"],
  Certificates:["id","certNo","studentId","courseId","batchId","issueDate","grade","status","issuedBy","createdAt","module"],
  Leads:["Received","Name","Email","WhatsApp","Program","Source","Message","Page","Status"]
};

/* Table access over a "grid" (a Google Sheet tab, or an in-memory array in demo mode) */
function arivuDB(open,schema){
  var cache={};
  function load(name){
    if(cache[name])return cache[name];
    var want=schema[name],g=open(name,want),v=g.values();
    var head=(v[0]||[]).map(function(x){return String(x).trim()});
    if(!head.length||head.every(function(h){return !h})){head=want.slice();g.setHeader(head)}
    var miss=want.filter(function(h){return head.indexOf(h)<0});
    if(miss.length){head=head.concat(miss);g.setHeader(head)}
    var rows=[];
    for(var i=1;i<v.length;i++){
      var r=v[i];if(r.every(function(x){return x===""||x===null||x===undefined}))continue;
      var o={_row:i+1};head.forEach(function(h,j){if(h)o[h]=r[j]===undefined||r[j]===null?"":String(r[j])});rows.push(o);
    }
    return cache[name]={g:g,head:head,rows:rows};
  }
  function toArr(t,o){return t.head.map(function(h){return o[h]===undefined||o[h]===null?"":String(o[h])})}
  return{
    all:function(name){return load(name).rows},
    insert:function(name,o){var t=load(name),r=t.g.appendRows([toArr(t,o)]),x=Object.assign({},o,{_row:r});t.rows.push(x);return x},
    insertMany:function(name,list){if(!list.length)return;var t=load(name),r=t.g.appendRows(list.map(function(o){return toArr(t,o)}));list.forEach(function(o,i){t.rows.push(Object.assign({},o,{_row:r+i}))})},
    update:function(name,row,patch){var t=load(name),x=t.rows.find(function(r){return r._row===row._row});if(!x)throw new Error("Row not found in "+name);Object.assign(x,patch);t.g.setRow(x._row,toArr(t,x));return x},
    remove:function(name,row){var t=load(name);t.g.deleteRow(row._row);t.rows=t.rows.filter(function(r){return r._row!==row._row});t.rows.forEach(function(r){if(r._row>row._row)r._row--})}
  };
}

function arivuCore(db,env){
  var SAFE=["id","role","name","email","phone","status","studentCode","createdAt","lastLogin"];
  var DAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  var PW_ROUNDS=300,SESSION_DAYS=7;
  function err(m){var e=new Error(m);e.user=true;return e}
  function S(v,max){return String(v===undefined||v===null?"":v).trim().slice(0,max||200)}
  var isDate=function(s){return /^\d{4}-\d{2}-\d{2}$/.test(s)};
  var isTime=function(s){return /^([01]\d|2[0-3]):[0-5]\d$/.test(s)};
  var isUrl=function(s){return /^https?:\/\/[^\s<>"]+$/i.test(s)};
  var okEmail=function(s){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)};
  function strip(r){var o={};for(var k in r)if(k!=="_row")o[k]=r[k];return o}
  function safeUser(u){var o={};SAFE.forEach(function(k){o[k]=u[k]===undefined?"":u[k]});return o}
  function byId(t,id){return db.all(t).find(function(r){return String(r.id)===String(id)})}
  function nextId(t,prefix){var max=0;db.all(t).forEach(function(r){var n=parseInt(String(r.id).replace(/\D/g,""),10);if(n>max)max=n});return prefix+String(max+1).padStart(4,"0")}
  function hashPw(pw,salt){var h=env.hash(salt+":"+pw);for(var i=0;i<PW_ROUNDS;i++)h=env.hash(h+salt);return h}
  function checkPw(pw){if(String(pw||"").length<6)throw err("The password needs at least 6 characters.")}
  function batchOf(id){var b=byId("Batches",id);if(!b)throw err("Batch not found.");return b}
  function ownBatch(u,batchId){var b=batchOf(batchId);if(u.role==="faculty"&&b.facultyId!==u.id)throw err("This batch isn't assigned to you.");return b}
  function needDate(d,label){if(!isDate(d))throw err("Choose a valid "+(label||"date")+".");return d}
  function link(u,label,required){u=S(u,500);if(!u&&!required)return "";if(!isUrl(u))throw err("Enter a full "+(label||"link")+" starting with https://");return u}

  /* ---------- Sessions ---------- */
  function sessionUser(token){
    if(!token)throw err("Please log in again.");
    var s=db.all("Sessions").find(function(r){return r.token===token});
    if(!s||s.expires<env.now())throw err("Your session has expired. Please log in again.");
    var u=byId("Users",s.userId);
    if(!u||u.status!=="active")throw err("This account is not active. Please log in again.");
    return u;
  }
  function dropSessions(userId){db.all("Sessions").filter(function(s){return s.userId===userId}).slice().forEach(function(s){db.remove("Sessions",s)})}
  function pruneSessions(){var now=env.now();db.all("Sessions").filter(function(s){return s.expires<now}).slice(0,25).forEach(function(s){db.remove("Sessions",s)})}

  /* ---------- What each role can see ---------- */
  function boot(u){
    var users=db.all("Users"),batches=db.all("Batches"),enr=db.all("Enrollments").filter(function(e){return e.status!=="removed"});
    var att=db.all("Attendance"),topics=db.all("Topics"),recs=db.all("Recordings"),notes=db.all("Notes"),events=db.all("Events"),leaves=db.all("Leaves"),certs=db.all("Certificates");
    var nameOf=function(id){var x=users.find(function(r){return r.id===id});return x?x.name:""};
    var inB=function(ids){return function(r){return ids.indexOf(r.batchId)>=0}};
    var base={me:safeUser(u),serverToday:env.today()};
    if(u.role==="admin"){
      return Object.assign(base,{users:users.map(safeUser),batches:batches.map(strip),enrollments:enr.map(strip),attendance:att.map(strip),topics:topics.map(strip),
        recordings:recs.map(strip),notes:notes.map(strip),events:events.map(strip),leaves:leaves.map(strip),certificates:certs.map(strip),
        leads:db.all("Leads").slice(-400).reverse().map(function(r){return Object.assign(strip(r),{id:r._row})})});
    }
    if(u.role==="faculty"){
      var my=batches.filter(function(b){return b.facultyId===u.id}),ids=my.map(function(b){return b.id});
      var en=enr.filter(inB(ids)),sIds=en.map(function(e){return e.studentId});
      return Object.assign(base,{batches:my.map(strip),enrollments:en.map(strip),
        users:[safeUser(u)].concat(users.filter(function(x){return sIds.indexOf(x.id)>=0}).map(function(x){return{id:x.id,role:x.role,name:x.name,studentCode:x.studentCode,phone:x.phone,email:x.email,status:x.status}})),
        attendance:att.filter(inB(ids)).map(strip),topics:topics.filter(inB(ids)).map(strip),recordings:recs.filter(inB(ids)).map(strip),notes:notes.filter(inB(ids)).map(strip),
        events:events.filter(function(e){return !e.batchId||ids.indexOf(e.batchId)>=0}).map(strip),
        leaves:leaves.filter(function(l){return l.userId===u.id}).map(strip)});
    }
    var mine=enr.filter(function(e){return e.studentId===u.id}),bIds=mine.map(function(e){return e.batchId});
    var myB=batches.filter(function(b){return bIds.indexOf(b.id)>=0}).map(function(b){return Object.assign(strip(b),{facultyName:nameOf(b.facultyId)})});
    var fac=myB.map(function(b){return b.facultyId});
    return Object.assign(base,{enrollments:mine.map(strip),batches:myB,
      attendance:att.filter(function(a){return a.studentId===u.id}).map(strip),
      topics:topics.filter(inB(bIds)).map(strip),recordings:recs.filter(inB(bIds)).map(strip),notes:notes.filter(inB(bIds)).map(strip),
      events:events.filter(function(e){return !e.batchId||bIds.indexOf(e.batchId)>=0}).map(strip),
      leaves:leaves.filter(function(l){return l.status==="approved"&&fac.indexOf(l.userId)>=0}).map(function(l){return{id:l.id,userId:l.userId,from:l.from,to:l.to,status:"approved",facultyName:nameOf(l.userId)}}),
      certificates:certs.filter(function(c){return c.studentId===u.id&&c.status==="issued"}).map(strip)});
  }

  /* ---------- Actions ---------- */
  var A={},P={};
  function def(name,perm,fn){A[name]=fn;P[name]=perm}
  var ALL=["admin","faculty","student"],STAFF=["admin","faculty"],ADMIN=["admin"];

  def("lead",{pub:1,write:1},function(q){
    db.insert("Leads",{Received:env.now(),Name:S(q.name,80),Email:S(q.email,120),WhatsApp:q.phone?"+91 "+S(q.phone,15):"",Program:S(q.program||q.course,120),Source:S(q.src,80),Message:S(q.message,1000),Page:S(q.page,300),Status:"new"});
    return{noBoot:1};
  });
  def("verify",{pub:1},function(q){
    var no=S(q.certNo,40).toUpperCase();if(!no)throw err("Enter a certificate number.");
    var c=db.all("Certificates").find(function(r){return String(r.certNo).toUpperCase()===no});
    if(!c)return{found:false};
    var u=byId("Users",c.studentId);
    return{found:true,cert:{certNo:c.certNo,name:u?u.name:"",courseId:c.courseId,issueDate:c.issueDate,grade:c.grade,status:c.status,module:c.module||""}};
  });
  def("login",{pub:1,write:1},function(q){
    var email=S(q.email,120).toLowerCase(),key="fail:"+email,fails=+(env.cacheGet(key)||0);
    if(fails>=5)throw err("Too many wrong attempts. Try again in 15 minutes.");
    var u=db.all("Users").find(function(r){return String(r.email).toLowerCase()===email});
    if(!u||u.status!=="active"||hashPw(String(q.password||""),u.salt)!==u.passHash){env.cachePut(key,String(fails+1),900);throw err("Email or password is incorrect.")}
    var token=env.uuid().replace(/-/g,"")+env.uuid().replace(/-/g,"");
    db.insert("Sessions",{token:token,userId:u.id,expires:env.nowPlus(SESSION_DAYS),createdAt:env.now()});
    db.update("Users",u,{lastLogin:env.now()});
    pruneSessions();
    return{token:token,data:boot(u)};
  });
  def("logout",{roles:ALL,write:1},function(q){var s=db.all("Sessions").find(function(r){return r.token===q.token});if(s)db.remove("Sessions",s);return{noBoot:1}});
  def("bootstrap",{roles:ALL},function(){return{}});
  def("changePassword",{roles:ALL,write:1},function(q,u){
    if(hashPw(String(q.oldPassword||""),u.salt)!==u.passHash)throw err("Your current password is incorrect.");
    checkPw(q.newPassword);var salt=env.uuid();db.update("Users",u,{salt:salt,passHash:hashPw(String(q.newPassword),salt)});return{};
  });

  /* Accounts (admin) */
  function nextCode(){var y=env.today().slice(0,4),n=db.all("Users").filter(function(r){return String(r.studentCode).indexOf("ARV-"+y)===0}).length+1;return "ARV-"+y+"-"+String(n).padStart(4,"0")}
  function enrollStudent(studentId,batchId){
    var b=batchOf(batchId),ex=db.all("Enrollments").find(function(e){return e.studentId===studentId&&e.batchId===batchId});
    if(ex){if(ex.status==="removed")db.update("Enrollments",ex,{status:"active",updatedAt:env.now()});else throw err("This student is already in that batch.");return}
    db.insert("Enrollments",{id:nextId("Enrollments","E"),studentId:studentId,batchId:batchId,courseId:b.courseId,status:"active",progress:"0",remark:"",enrolledAt:env.now(),updatedAt:env.now()});
  }
  def("saveUser",{roles:ADMIN,write:1},function(q){
    var role=S(q.role),name=S(q.name,80),email=S(q.email,120).toLowerCase(),phone=S(q.phone,15).replace(/\D/g,"");
    if(["faculty","student"].indexOf(role)<0)throw err("Choose student or faculty.");
    if(name.length<2)throw err("Enter the full name.");
    if(!okEmail(email))throw err("Enter a valid email address.");
    if(phone&&!/^\d{10}$/.test(phone))throw err("Enter a 10-digit mobile number.");
    var clash=db.all("Users").find(function(r){return String(r.email).toLowerCase()===email&&r.id!==q.id});
    if(clash)throw err("Another account already uses this email.");
    if(q.id){
      var x=byId("Users",q.id);if(!x||x.role==="admin")throw err("Account not found.");
      var patch={name:name,email:email,phone:phone};
      if(q.password){checkPw(q.password);patch.salt=env.uuid();patch.passHash=hashPw(String(q.password),patch.salt)}
      db.update("Users",x,patch);return{};
    }
    checkPw(q.password);var salt=env.uuid(),id=nextId("Users","U");
    db.insert("Users",{id:id,role:role,name:name,email:email,phone:phone,salt:salt,passHash:hashPw(String(q.password),salt),status:"active",studentCode:role==="student"?nextCode():"",createdAt:env.now(),lastLogin:""});
    if(role==="student"&&q.batchId)enrollStudent(id,S(q.batchId));
    return{newId:id};
  });
  def("setUserStatus",{roles:ADMIN,write:1},function(q){
    var x=byId("Users",q.id);if(!x||x.role==="admin")throw err("Account not found.");
    var st=q.status==="active"?"active":"removed";db.update("Users",x,{status:st});if(st!=="active")dropSessions(x.id);return{};
  });

  /* Batches (admin) */
  def("saveBatch",{roles:ADMIN,write:1},function(q){
    var courseId=S(q.courseId,30);if(!courseId)throw err("Choose a program.");
    var facultyId=S(q.facultyId,20);
    if(facultyId){var f=byId("Users",facultyId);if(!f||f.role!=="faculty"||f.status!=="active")throw err("Choose an active faculty member.")}
    var days=S(q.days,60).split(",").map(function(d){return d.trim()}).filter(function(d){return DAYS.indexOf(d)>=0});
    if(!days.length)throw err("Choose the class days.");
    var st=S(q.startTime,5),et=S(q.endTime,5);if(!isTime(st)||!isTime(et)||et<=st)throw err("Enter a valid class start and end time.");
    var sd=needDate(S(q.startDate,10),"start date"),ed=S(q.endDate,10);if(ed&&(!isDate(ed)||ed<sd))throw err("The end date must be after the start date.");
    var rec={courseId:courseId,facultyId:facultyId,kind:S(q.kind,20)||"Weekday",days:days.join(","),startTime:st,endTime:et,startDate:sd,endDate:ed,mode:S(q.mode,60)||"Classroom & online",
      meetingLink:link(q.meetingLink,"meeting link"),meetingInfo:S(q.meetingInfo,300),status:["upcoming","active","completed"].indexOf(q.status)>=0?q.status:"active"};
    var mon=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+sd.slice(5,7)-1];
    rec.name=S(q.name,60)||(courseId.toUpperCase()+"-"+mon+sd.slice(2,4)+"-"+(rec.kind==="Weekend"?"WE":"WD"));
    if(q.id){var b=batchOf(q.id);db.update("Batches",b,rec);
      if(b.courseId!==courseId)db.all("Enrollments").filter(function(e){return e.batchId===b.id}).forEach(function(e){db.update("Enrollments",e,{courseId:courseId})});return{}}
    rec.id=nextId("Batches","B");rec.createdAt=env.now();db.insert("Batches",rec);return{newId:rec.id};
  });
  def("deleteBatch",{roles:ADMIN,write:1},function(q){
    var b=batchOf(q.id);
    if(db.all("Enrollments").some(function(e){return e.batchId===b.id&&e.status!=="removed"}))throw err("This batch still has students. Remove them first, or mark the batch completed.");
    db.remove("Batches",b);return{};
  });
  def("enroll",{roles:ADMIN,write:1},function(q){var s=byId("Users",q.studentId);if(!s||s.role!=="student")throw err("Student not found.");enrollStudent(s.id,S(q.batchId));return{}});
  def("saveEnrollment",{roles:ADMIN,write:1},function(q){
    var e=byId("Enrollments",q.id);if(!e)throw err("Enrollment not found.");
    var st=["active","completed","dropped","removed"].indexOf(q.status)>=0?q.status:e.status,p=Math.max(0,Math.min(100,parseInt(q.progress===undefined?e.progress:q.progress,10)||0));
    db.update("Enrollments",e,{status:st,progress:String(p),remark:q.remark===undefined?e.remark:S(q.remark,300),updatedAt:env.now()});return{};
  });

  /* Teaching (faculty for own batches, admin for all) */
  def("markAttendance",{roles:STAFF,write:1},function(q,u){
    var b=ownBatch(u,q.batchId),date=needDate(S(q.date,10));
    if(date>env.today())throw err("You can't mark attendance for a future date.");
    var roster=db.all("Enrollments").filter(function(e){return e.batchId===b.id&&e.status!=="removed"}).map(function(e){return e.studentId});
    var existing=db.all("Attendance").filter(function(a){return a.batchId===b.id&&a.date===date}),add=[],n=0;
    var nid=parseInt(nextId("Attendance","A").slice(1),10);
    (q.records||[]).forEach(function(r){
      var sid=S(r.studentId,20),st=["P","A","L"].indexOf(r.status)>=0?r.status:"";if(!st||roster.indexOf(sid)<0)return;
      var ex=existing.find(function(a){return a.studentId===sid});
      if(ex){if(ex.status!==st)db.update("Attendance",ex,{status:st,markedBy:u.id,markedAt:env.now()})}
      else add.push({id:"A"+String(nid++).padStart(4,"0"),batchId:b.id,date:date,studentId:sid,status:st,markedBy:u.id,markedAt:env.now()});
      n++;
    });
    if(!n)throw err("Mark at least one student.");
    db.insertMany("Attendance",add);return{saved:n};
  });
  def("saveTopic",{roles:STAFF,write:1},function(q,u){
    var b=ownBatch(u,q.batchId),topic=S(q.topic,300);if(topic.length<3)throw err("Describe the topic covered.");
    var rec={batchId:b.id,date:needDate(S(q.date,10)),module:S(q.module,4),topic:topic,notes:S(q.notes,600)};
    if(q.id){var t=byId("Topics",q.id);if(!t||(u.role==="faculty"&&t.facultyId!==u.id))throw err("Topic not found.");db.update("Topics",t,rec);return{}}
    rec.id=nextId("Topics","T");rec.facultyId=u.id;rec.createdAt=env.now();db.insert("Topics",rec);return{};
  });
  def("deleteTopic",{roles:STAFF,write:1},function(q,u){var t=byId("Topics",q.id);if(!t||(u.role==="faculty"&&t.facultyId!==u.id))throw err("Topic not found.");db.remove("Topics",t);return{}});
  def("setProgress",{roles:STAFF,write:1},function(q,u){
    var n=0;(q.items||[]).forEach(function(it){
      var e=byId("Enrollments",it.enrollmentId);if(!e)return;ownBatch(u,e.batchId);
      var p=Math.max(0,Math.min(100,parseInt(it.progress,10)||0)),patch={progress:String(p),remark:S(it.remark,300),updatedAt:env.now()};
      if(u.role==="admin"&&["active","completed","dropped"].indexOf(it.status)>=0)patch.status=it.status;
      db.update("Enrollments",e,patch);n++;
    });
    if(!n)throw err("Nothing to save.");return{saved:n};
  });
  def("saveEvent",{roles:STAFF,write:1},function(q,u){
    var type=["holiday","announcement","class-off","extra-class","exam"].indexOf(q.type)>=0?q.type:"announcement";
    var batchId=S(q.batchId,20);
    if(u.role==="faculty"){if(!batchId)throw err("Choose one of your batches.");ownBatch(u,batchId);if(type==="holiday")throw err("Only the admin can declare holidays.")}
    else if(batchId)batchOf(batchId);
    var title=S(q.title,120);if(title.length<3)throw err("Enter a title.");
    var d=needDate(S(q.date,10)),ed=S(q.endDate,10);if(ed&&(!isDate(ed)||ed<d))throw err("The end date must be on or after the start date.");
    var rec={type:type,title:title,date:d,endDate:ed,batchId:batchId,details:S(q.details,600)};
    if(q.id){var ev=byId("Events",q.id);if(!ev||(u.role==="faculty"&&ev.createdBy!==u.id))throw err("Notice not found.");db.update("Events",ev,rec);return{}}
    rec.id=nextId("Events","N");rec.createdBy=u.id;rec.createdAt=env.now();db.insert("Events",rec);return{};
  });
  def("deleteEvent",{roles:STAFF,write:1},function(q,u){var ev=byId("Events",q.id);if(!ev||(u.role==="faculty"&&ev.createdBy!==u.id))throw err("Notice not found.");db.remove("Events",ev);return{}});

  /* Leave (faculty applies, admin decides) */
  def("applyLeave",{roles:["faculty"],write:1},function(q,u){
    var f=needDate(S(q.from,10),"from date"),t=needDate(S(q.to,10)||f,"to date");if(t<f)throw err("The 'to' date must be on or after the 'from' date.");
    var reason=S(q.reason,300);if(reason.length<3)throw err("Enter a reason.");
    db.insert("Leaves",{id:nextId("Leaves","L"),userId:u.id,from:f,to:t,reason:reason,status:"pending",decidedBy:"",decidedAt:"",createdAt:env.now()});return{};
  });
  def("cancelLeave",{roles:["faculty"],write:1},function(q,u){var l=byId("Leaves",q.id);if(!l||l.userId!==u.id||l.status!=="pending")throw err("Only pending requests can be withdrawn.");db.remove("Leaves",l);return{}});
  def("decideLeave",{roles:ADMIN,write:1},function(q,u){var l=byId("Leaves",q.id);if(!l)throw err("Request not found.");db.update("Leaves",l,{status:q.status==="approved"?"approved":"rejected",decidedBy:u.id,decidedAt:env.now()});return{}});

  /* Class content (admin) */
  def("saveRecording",{roles:ADMIN,write:1},function(q,u){
    var b=batchOf(q.batchId),title=S(q.title,150);if(title.length<3)throw err("Enter a title.");
    var rec={batchId:b.id,title:title,date:needDate(S(q.date,10)),module:S(q.module,4),url:link(q.url,"video link",true)};
    if(q.id){var r=byId("Recordings",q.id);if(!r)throw err("Recording not found.");db.update("Recordings",r,rec);return{}}
    rec.id=nextId("Recordings","R");rec.addedBy=u.id;rec.createdAt=env.now();db.insert("Recordings",rec);return{};
  });
  def("deleteRecording",{roles:ADMIN,write:1},function(q){var r=byId("Recordings",q.id);if(!r)throw err("Recording not found.");db.remove("Recordings",r);return{}});
  def("saveNote",{roles:ADMIN,write:1},function(q,u){
    var b=batchOf(q.batchId),title=S(q.title,150);if(title.length<3)throw err("Enter a title.");
    var rec={batchId:b.id,title:title,url:link(q.url,"file link",true),kind:S(q.kind,30)||"Notes",date:S(q.date,10)||env.today()};
    if(q.id){var r=byId("Notes",q.id);if(!r)throw err("Note not found.");db.update("Notes",r,rec);return{}}
    rec.id=nextId("Notes","M");rec.addedBy=u.id;rec.createdAt=env.now();db.insert("Notes",rec);return{};
  });
  def("deleteNote",{roles:ADMIN,write:1},function(q){var r=byId("Notes",q.id);if(!r)throw err("Note not found.");db.remove("Notes",r);return{}});

  /* Certificates (admin issues; student downloads; anyone can verify) */
  def("issueCertificate",{roles:ADMIN,write:1},function(q,u){
    var e=byId("Enrollments",q.enrollmentId);if(!e)throw err("Choose a student enrolment.");
    var mod=S(q.module,150);
    var dup=db.all("Certificates").find(function(c){return c.studentId===e.studentId&&c.courseId===e.courseId&&String(c.module||"")===mod&&c.status==="issued"});
    if(dup)throw err("This student already has "+(mod?"a certificate for "+mod:"the program certificate")+" ("+dup.certNo+").");
    var d=needDate(S(q.issueDate,10)||env.today(),"issue date"),yy=d.slice(2,4);
    var code=String(e.courseId).toUpperCase().replace(/[^A-Z]/g,"").slice(0,4)||"ARV";
    var seq=db.all("Certificates").filter(function(c){return String(c.certNo).indexOf("ARV-"+yy+"-")===0}).length+1;
    var certNo="ARV-"+yy+"-"+code+"-"+String(seq).padStart(4,"0");
    db.insert("Certificates",{id:nextId("Certificates","C"),certNo:certNo,studentId:e.studentId,courseId:e.courseId,batchId:e.batchId,issueDate:d,grade:S(q.grade,30),status:"issued",issuedBy:u.id,createdAt:env.now(),module:mod});
    if(!mod)db.update("Enrollments",e,{status:"completed",progress:"100",updatedAt:env.now()});
    return{certNo:certNo};
  });
  def("setCertificateStatus",{roles:ADMIN,write:1},function(q){var c=byId("Certificates",q.id);if(!c)throw err("Certificate not found.");db.update("Certificates",c,{status:q.status==="issued"?"issued":"revoked"});return{}});

  /* Leads (admin) */
  def("updateLead",{roles:ADMIN,write:1},function(q){var row=parseInt(q.id,10),l=db.all("Leads").find(function(r){return r._row===row});if(!l)throw err("Lead not found.");db.update("Leads",l,{Status:S(q.status,30)});return{}});

  function handle(q){
    q=q||{};
    try{
      var fn=A[q.action],perm=P[q.action];if(!fn)throw err("Unknown request.");
      var run=function(){
        var u=null;
        if(!perm.pub){u=sessionUser(q.token);if(perm.roles.indexOf(u.role)<0)throw err("Your account doesn't have access to this.")}
        var r=fn(q,u)||{};
        if(u&&!r.noBoot&&!r.data)r.data=boot(byId("Users",u.id));
        delete r.noBoot;return Object.assign({ok:true},r);
      };
      return perm.write?env.lock(run):run();
    }catch(e){return{ok:false,error:e&&e.user?e.message:"Something went wrong on the server. Please try again."+(e&&e.message?" ("+e.message+")":"")}}
  }
  /* First-time setup: creates every tab with headers, and the first admin account */
  function setup(admin){
    Object.keys(ARIVU_SCHEMA).forEach(function(t){db.all(t)});
    var has=db.all("Users").some(function(u){return u.role==="admin"&&u.status==="active"});
    if(has)return "Sheets are ready. An admin account already exists.";
    var email=S(admin.email,120).toLowerCase();if(!okEmail(email))throw new Error("Set a valid ADMIN_EMAIL first.");checkPw(admin.password);
    var salt=env.uuid();
    db.insert("Users",{id:nextId("Users","U"),role:"admin",name:S(admin.name,80)||"Admin",email:email,phone:"",salt:salt,passHash:hashPw(String(admin.password),salt),status:"active",studentCode:"",createdAt:env.now(),lastLogin:""});
    return "Sheets are ready. Admin account created for "+email+". Log in on the website and change the password.";
  }
  return{handle:handle,setup:setup,_internal:{hashPw:hashPw,nextId:nextId,enrollStudent:enrollStudent}};
}

/* Sample data for the preview (demo mode) and for automated tests. Never used on the live site. */
function seedDemo(app,today){
  var day=function(n){var d=new Date(today+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
  var DOW=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  var call=function(action,q,token){var r=app.handle(Object.assign({action:action,token:token},q||{}));if(!r.ok)throw new Error(action+": "+r.error);return r};
  app.setup({name:"Admin",email:"admin@arivu.in",password:"admin123"});
  var A=call("login",{email:"admin@arivu.in",password:"admin123"}).token;
  var fac=[["Demo Faculty","faculty@arivu.in","9000000001"],["Demo Faculty 2","faculty2@arivu.in","9000000002"]].map(function(f){return call("saveUser",{role:"faculty",name:f[0],email:f[1],phone:f[2],password:"faculty123"},A).newId});
  var batches=[
    {courseId:"aie",facultyId:fac[0],kind:"Weekend",days:"Sat,Sun",startTime:"10:00",endTime:"15:00",startDate:day(-30),mode:"Classroom (Puducherry) & online",meetingLink:"https://zoom.us/j/1234567890",meetingInfo:"Meeting ID 123 456 7890 · Passcode ARIVU"},
    {courseId:"pbi",facultyId:fac[1],kind:"Weekday",days:"Mon,Tue,Wed,Thu",startTime:"19:00",endTime:"21:00",startDate:day(-24),mode:"Online",meetingLink:"https://meet.google.com/abc-defg-hij",meetingInfo:"Google Meet · join 5 minutes early"},
    {courseId:"dsml",facultyId:fac[0],kind:"Weekday",days:"Mon,Tue,Wed,Thu,Fri",startTime:"07:00",endTime:"09:00",startDate:day(-16),mode:"Classroom (Villupuram) & online",meetingLink:"https://zoom.us/j/9876543210",meetingInfo:"Meeting ID 987 654 3210 · Passcode DS2026"},
    {courseId:"tab",facultyId:fac[1],kind:"Weekend",days:"Sat,Sun",startTime:"10:00",endTime:"13:00",startDate:day(-80),endDate:day(-45),mode:"Online",meetingLink:"",meetingInfo:"",status:"completed"}
  ].map(function(b){return call("saveBatch",b,A).newId});
  var st=[["Priya Raman","priya@example.com","9876543210",[0,1,3]],["Karthik S","karthik@example.com","9443012345",[2,0]],["Divya M","divya.m@example.com","9600112233",[1]],["Arun Kumar","arunk@example.com","9789001122",[2]],["Fathima B","fathima.b@example.com","9940556677",[1]]]
    .map(function(s){var id=call("saveUser",{role:"student",name:s[0],email:s[1],phone:s[2],password:"student123"},A).newId;s[3].forEach(function(b){call("enroll",{studentId:id,batchId:batches[b]},A)});return id});
  /* Attendance for past class days */
  var boot=call("bootstrap",{},A).data,pat=["P","P","P","A","P","P","L","P","P","P","P","A"];
  boot.batches.forEach(function(b,bi){
    var roster=boot.enrollments.filter(function(e){return e.batchId===b.id}).map(function(e){return e.studentId});
    for(var n=-35,k=0;n<=-1;n++){var d=day(n);if(d<b.startDate||(b.endDate&&d>b.endDate)||b.days.indexOf(DOW[new Date(d+"T00:00:00Z").getUTCDay()])<0)continue;
      call("markAttendance",{batchId:b.id,date:d,records:roster.map(function(s,i){return{studentId:s,status:pat[(k+i*5+bi)%pat.length]}})},A);k++}
  });
  var T=function(b,n,m,t,notes){call("saveTopic",{batchId:batches[b],date:day(n),module:String(m),topic:t,notes:notes||""},A)};
  T(0,-29,0,"Python setup, variables, data types and control flow","Practice set 1 shared in Notes");T(0,-23,0,"Functions, comprehensions and error handling");T(0,-16,1,"SQL joins and aggregations on the retail database");T(0,-9,1,"Window functions and pandas merges");T(0,-2,2,"Descriptive statistics and distributions","Bring the churn dataset next class");
  T(1,-24,0,"Power BI tour and Power Query basics");T(1,-21,0,"Merging and appending sales files");T(1,-17,1,"Star schema and relationships");T(1,-10,2,"DAX: SUM, DIVIDE, SUMX and CALCULATE");T(1,-3,3,"Time intelligence: YTD and same period last year");
  T(2,-16,0,"Python setup and data types");T(2,-9,0,"OOP basics and file handling");T(2,-2,1,"NumPy arrays and vectorised operations");
  var demo="https://drive.google.com/file/d/DEMO_RECORDING/view";
  [[0,-23,0,"Python for AI engineering · Day 2"],[0,-16,1,"SQL joins in practice"],[0,-9,1,"Window functions and pandas merges"],[1,-21,0,"Power Query: merging sources"],[1,-17,1,"Building a star schema"],[1,-10,2,"CALCULATE and filter context"],[2,-9,0,"OOP and file handling"]]
    .forEach(function(r){call("saveRecording",{batchId:batches[r[0]],date:day(r[1]),module:String(r[2]),title:r[3],url:demo},A)});
  [[0,"Python practice set 1","Assignment"],[0,"SQL cheat sheet","Notes"],[1,"DAX formula reference","Notes"],[1,"Sales dataset (Excel)","Dataset"],[2,"NumPy and pandas notes","Notes"]]
    .forEach(function(n){call("saveNote",{batchId:batches[n[0]],title:n[1],kind:n[2],url:"https://drive.google.com/file/d/DEMO_NOTES/view",date:day(-5)},A)});
  call("saveEvent",{type:"holiday",title:"Institute holiday",date:day(9),details:"No classes for any batch. Sample holiday added by the admin."},A);
  call("saveEvent",{type:"announcement",title:"Mock interview week",date:day(4),endDate:day(8),details:"Book your slot with your mentor. Resume reviews run all week."},A);
  call("saveEvent",{type:"extra-class",title:"Doubt-clearing session",date:day(2),batchId:batches[0],details:"Optional extra session on statistics, 6:00 to 7:30 PM, same meeting link."},A);
  var F=call("login",{email:"faculty@arivu.in",password:"faculty123"}).token;
  call("applyLeave",{from:day(3),to:day(3),reason:"Conducting a corporate workshop"},F);
  call("applyLeave",{from:day(15),to:day(16),reason:"Personal work"},F);
  boot=call("bootstrap",{},A).data;
  var lv=boot.leaves.find(function(l){return l.from===day(3)});call("decideLeave",{id:lv.id,status:"approved"},A);
  call("setProgress",{items:boot.enrollments.filter(function(e){return e.batchId!==batches[3]}).map(function(e,i){return{enrollmentId:e.id,progress:String([42,35,18,40,22,30,15,36][i%8]),remark:i%3===0?"Good pace. Keep practising SQL.":""}})},A);
  var done=boot.enrollments.find(function(e){return e.batchId===batches[3]});
  var dc=course(done.courseId);if(dc)dc.modules.slice(0,3).forEach(function(m,i){call("issueCertificate",{enrollmentId:done.id,module:m[0],grade:"Distinction",issueDate:day(-90+i*14)},A)});
  call("issueCertificate",{enrollmentId:done.id,grade:"Distinction",issueDate:day(-40)},A);
  [["Divya M","divya.m@example.com","9600112233","MLOps & LLMOps","Brochure"],["Arun Kumar","arunk@example.com","9789001122","Supply Chain Analytics & Management","Free demo · Weekend · classroom"],["Fathima B","fathima.b@example.com","9940556677","Digital Marketing Professional","Contact · Villupuram · Weekday"]]
    .forEach(function(l){call("lead",{name:l[0],email:l[1],phone:l[2],program:l[3],src:l[4],page:"demo"})});
  call("logout",{},F);call("logout",{},A);
}

/* ---------- Certificate: one layout used for the on-page preview (SVG) and the download (canvas → PDF/PNG) ---------- */
const SITE_HOST=CONFIG.siteUrl.replace(/^https?:\/\//,"").replace(/\/$/,"");
function certData(c,o={}){
  const tr=c.trainer&&TRAINERS[c.trainer],lang=c.track==="lang";
  return{name:o.name||"Your Name",title:c.title,detail:`${c.hours} hours of live training · ${c.modules.length} ${lang?"units":"hands-on labs"} · ${lang?"final assessment":"capstone project"}${o.grade?" · Grade: "+o.grade:""}`,
    sign:tr?tr.name:"Lead Trainer",signRole:tr?"Program Trainer":"Arivu Faculty",
    foot:o.certNo?`No. ${o.certNo} · Issued ${fmtShort(o.issueDate)} · Verify at ${SITE_HOST}/#verify`:`No. ARV-XX-${c.id.toUpperCase().slice(0,4)}-XXXX · SAMPLE · Verify at ${SITE_HOST}/#verify`,sample:!o.certNo};
}
const fmtShort=iso=>iso?new Date(iso.slice(0,10)+"T00:00:00Z").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}):"";
const fmtLong=iso=>iso?new Date(iso.slice(0,10)+"T00:00:00Z").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}):"";
function certSVG(c,o={}){
  const k="ct"+(uid++),d=certData(c,o),fs=d.title.length>40?22:d.title.length>30?25:28;
  return`<svg class="cert-svg" viewBox="0 0 800 560" role="img" aria-label="${d.sample?"Sample certificate":"Certificate"} for ${esc(c.title)}"><defs>
  <linearGradient id="${k}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1a4f"/><stop offset="1" stop-color="#1f4ae0"/></linearGradient>
  <linearGradient id="${k}o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".5" stop-color="#ffb703"/><stop offset="1" stop-color="#ff6a2b"/></linearGradient>
  <pattern id="${k}p" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#1f4ae0" opacity=".07"/></pattern></defs>
  <rect width="800" height="560" rx="18" fill="#fff"/><rect width="800" height="560" rx="18" fill="url(#${k}p)"/>
  <path d="M0 18 A18 18 0 0 1 18 0 H170 L0 150 Z" fill="url(#${k}g)"/><path d="M0 150 L170 0 H198 L0 175Z" fill="#ffb703" opacity=".9"/>
  <path d="M800 542 A18 18 0 0 1 782 560 H660 L800 440 Z" fill="url(#${k}g)"/><path d="M800 440 L660 560 H632 L800 416Z" fill="#ff6a2b" opacity=".9"/>
  <rect x="22" y="22" width="756" height="516" rx="10" fill="none" stroke="#c9d3f5" stroke-width="1.2"/>
  <g transform="translate(376,36)">${logoSVG(48)}</g>
  <text x="400" y="112" text-anchor="middle" font-family="Poppins,sans-serif" font-size="13" font-weight="800" letter-spacing="3" fill="#0b1a4f">ARIVU INSTITUTE OF AI &amp; ANALYTICS</text>
  <text x="400" y="129" text-anchor="middle" font-family="Mulish,sans-serif" font-size="11.5" font-weight="700" fill="#c2410c">In collaboration with SRM Infotech, Pondicherry</text>${CONFIG.iso?`<text x="400" y="144" text-anchor="middle" font-family="Mulish,sans-serif" font-size="10" font-weight="800" letter-spacing=".6" fill="#1f4ae0">AN ${CONFIG.iso.std} CERTIFIED INSTITUTE · CERT. NO. ${CONFIG.iso.no}</text>`:""}
  <text x="400" y="178" text-anchor="middle" font-family="Poppins,sans-serif" font-size="36" font-weight="800" fill="#0b1a4f">Certificate of Completion</text>
  <text x="400" y="212" text-anchor="middle" font-family="Mulish,sans-serif" font-size="15" fill="#5a6488">This is to certify that</text>
  <text x="400" y="264" text-anchor="middle" font-family="Poppins,sans-serif" font-size="34" font-weight="700" fill="#1f4ae0">${esc(d.name)}</text>
  <line x1="220" x2="580" y1="282" y2="282" stroke="#ffb703" stroke-width="2"/>
  <text x="400" y="314" text-anchor="middle" font-family="Mulish,sans-serif" font-size="15" fill="#5a6488">has successfully completed the program</text>
  <text x="400" y="354" text-anchor="middle" font-family="Poppins,sans-serif" font-size="${fs}" font-weight="800" fill="#0b1a4f">${esc(d.title)}</text>
  <text x="400" y="386" text-anchor="middle" font-family="Mulish,sans-serif" font-size="13.5" font-weight="700" fill="#5a6488">${esc(d.detail)}</text>
  <line x1="140" x2="320" y1="466" y2="466" stroke="#0b1a4f"/><text x="230" y="486" text-anchor="middle" font-family="Poppins,sans-serif" font-size="14" font-weight="700" fill="#0b1a4f">${esc(d.sign)}</text><text x="230" y="503" text-anchor="middle" font-family="Mulish,sans-serif" font-size="12" fill="#5a6488">${esc(d.signRole)}</text>
  <line x1="480" x2="660" y1="466" y2="466" stroke="#0b1a4f"/><text x="570" y="486" text-anchor="middle" font-family="Poppins,sans-serif" font-size="14" font-weight="700" fill="#0b1a4f">Director</text><text x="570" y="503" text-anchor="middle" font-family="Mulish,sans-serif" font-size="12" fill="#5a6488">Arivu Institute of AI &amp; Analytics</text>
  <g transform="translate(400,462)"><circle r="44" fill="url(#${k}o)"/><circle r="36" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/><text y="-4" text-anchor="middle" font-family="Poppins,sans-serif" font-size="11" font-weight="800" letter-spacing="1.5" fill="#fff">ARIVU</text><text y="14" text-anchor="middle" font-family="Poppins,sans-serif" font-size="10" font-weight="700" fill="#fff">CERTIFIED</text></g>
  <text x="400" y="532" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" fill="#8a94b8">${esc(d.foot)}</text>
  ${d.sample?`<text x="400" y="300" text-anchor="middle" font-family="Poppins,sans-serif" font-size="110" font-weight="800" fill="#1f4ae0" opacity=".05" transform="rotate(-18 400 300)">SAMPLE</text>`:""}</svg>`;
}
async function certCanvas(c,o={}){
  try{await document.fonts.ready}catch(e){}
  const d=certData(c,o),SC=2.5,cv=document.createElement("canvas");cv.width=800*SC;cv.height=560*SC;
  const x=cv.getContext("2d");x.scale(SC,SC);
  const grad=(a,b)=>{const g=x.createLinearGradient(0,0,800,560);g.addColorStop(0,a);g.addColorStop(1,b);return g};
  const poly=(pts,fill)=>{x.beginPath();pts.forEach(([px,py],i)=>i?x.lineTo(px,py):x.moveTo(px,py));x.closePath();x.fillStyle=fill;x.fill()};
  const T=(s,y,font,color,ls=0,cx=400)=>{x.font=font;x.fillStyle=color;x.textAlign="center";x.textBaseline="alphabetic";if(ls&&"letterSpacing" in x){x.letterSpacing=ls+"px";x.fillText(s,cx+ls/2,y);x.letterSpacing="0px"}else x.fillText(s,cx,y)};
  x.fillStyle="#fff";x.fillRect(0,0,800,560);x.save();x.beginPath();x.rect(0,0,800,560);x.clip();
  x.fillStyle="rgba(31,74,224,.07)";for(let i=0;i<45;i++)for(let j=0;j<32;j++){x.beginPath();x.arc(2+i*18,2+j*18,1,0,7);x.fill()}
  const navy=grad("#0b1a4f","#1f4ae0");
  poly([[0,0],[170,0],[0,150]],navy);poly([[0,150],[170,0],[198,0],[0,175]],"rgba(255,183,3,.9)");
  poly([[800,560],[660,560],[800,440]],navy);poly([[800,440],[660,560],[632,560],[800,416]],"rgba(255,106,43,.9)");
  x.restore();
  x.strokeStyle="#c9d3f5";x.lineWidth=1.2;x.beginPath();x.roundRect?x.roundRect(22,22,756,516,10):x.rect(22,22,756,516);x.stroke();
  await new Promise(res=>{const im=new Image();im.onload=()=>{x.drawImage(im,376,36,48,48);res()};im.onerror=res;im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(logoSVG(48).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))});
  const P="Poppins, 'Segoe UI', sans-serif",M="Mulish, 'Segoe UI', sans-serif";
  T("ARIVU INSTITUTE OF AI & ANALYTICS",112,`800 13px ${P}`,"#0b1a4f",3);
  T("In collaboration with SRM Infotech, Pondicherry",129,`700 11.5px ${M}`,"#c2410c");
  if(CONFIG.iso)T("AN "+CONFIG.iso.std+" CERTIFIED INSTITUTE · CERT. NO. "+CONFIG.iso.no,144,`800 10px ${M}`,"#1f4ae0",.6);
  T("Certificate of Completion",178,`800 36px ${P}`,"#0b1a4f");
  T("This is to certify that",212,`400 15px ${M}`,"#5a6488");
  let ns=34;x.font=`700 ${ns}px ${P}`;while(x.measureText(d.name).width>560&&ns>20){ns--;x.font=`700 ${ns}px ${P}`}
  T(d.name,264,`700 ${ns}px ${P}`,"#1f4ae0");
  x.strokeStyle="#ffb703";x.lineWidth=2;x.beginPath();x.moveTo(220,282);x.lineTo(580,282);x.stroke();
  T("has successfully completed the program",314,`400 15px ${M}`,"#5a6488");
  let ts=d.title.length>40?22:d.title.length>30?25:28;x.font=`800 ${ts}px ${P}`;while(x.measureText(d.title).width>700&&ts>16){ts--;x.font=`800 ${ts}px ${P}`}
  T(d.title,354,`800 ${ts}px ${P}`,"#0b1a4f");
  T(d.detail,386,`700 13.5px ${M}`,"#5a6488");
  x.strokeStyle="#0b1a4f";x.lineWidth=1;[[140,320],[480,660]].forEach(([a,b])=>{x.beginPath();x.moveTo(a,466);x.lineTo(b,466);x.stroke()});
  T(d.sign,486,`700 14px ${P}`,"#0b1a4f",0,230);T(d.signRole,503,`400 12px ${M}`,"#5a6488",0,230);
  T("Director",486,`700 14px ${P}`,"#0b1a4f",0,570);T("Arivu Institute of AI & Analytics",503,`400 12px ${M}`,"#5a6488",0,570);
  const sg=x.createLinearGradient(356,418,444,506);sg.addColorStop(0,"#ffe08a");sg.addColorStop(.5,"#ffb703");sg.addColorStop(1,"#ff6a2b");
  x.fillStyle=sg;x.beginPath();x.arc(400,462,44,0,7);x.fill();
  x.setLineDash([3,3]);x.strokeStyle="#fff";x.lineWidth=1.5;x.beginPath();x.arc(400,462,36,0,7);x.stroke();x.setLineDash([]);
  T("ARIVU",458,`800 11px ${P}`,"#fff",1.5);T("CERTIFIED",476,`700 10px ${P}`,"#fff");
  T(d.foot,532,`500 9.5px 'JetBrains Mono', ui-monospace, monospace`,"#8a94b8");
  if(d.sample){x.save();x.translate(400,300);x.rotate(-18*Math.PI/180);x.globalAlpha=.05;T("SAMPLE",0,`800 110px ${P}`,"#1f4ae0",0,0);x.restore()}
  return cv;
}
/* Tiny PDF writer: one page with the certificate as a JPEG. No external library needed. */
function canvasToPDF(cv){
  const jpg=atob(cv.toDataURL("image/jpeg",.92).split(",")[1]),img=new Uint8Array(jpg.length);for(let i=0;i<jpg.length;i++)img[i]=jpg.charCodeAt(i);
  const W=842,H=Math.round(842*cv.height/cv.width),enc=s=>new TextEncoder().encode(s),parts=[],offs=[];let len=0;
  const add=p=>{const b=typeof p==="string"?enc(p):p;parts.push(b);len+=b.length};
  const obj=(n,body)=>{offs[n]=len;add(`${n} 0 obj\n`);(Array.isArray(body)?body:[body]).forEach(add);add("\nendobj\n")};
  add("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
  obj(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  obj(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  obj(4,[`<< /Type /XObject /Subtype /Image /Width ${cv.width} /Height ${cv.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`,img,"\nendstream"]);
  const cs=`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;obj(5,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
  const x=len;add(`xref\n0 6\n0000000000 65535 f \n${[1,2,3,4,5].map(n=>String(offs[n]).padStart(10,"0")+" 00000 n \n").join("")}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`);
  return new Blob(parts,{type:"application/pdf"});
}
function saveBlob(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
async function downloadCert(c,o,kind){
  try{
    const cv=await certCanvas(c,o),base=`Arivu-Certificate-${(o.certNo||"Sample-"+c.id+(o.module?"-"+o.module:"")).replace(/[^\w-]/g,"")}`;
    if(kind==="png")cv.toBlob(b=>saveBlob(b,base+".png"),"image/png");else saveBlob(canvasToPDF(cv),base+".pdf");
    toast(LIVE?"Certificate downloaded":"Certificate ready. Downloads may be blocked in this preview; they work on your live site.");
  }catch(e){toast("Couldn't create the certificate file: "+e.message)}
}
function openCertModal(c,o){
  $("#layer").innerHTML=`<div class="backdrop" data-close><div class="modal bro" role="dialog" aria-modal="true" aria-labelledby="cmh">
    <div class="bro-head"><h2 id="cmh" style="font-size:22px">${o.certNo?(D&&state.db&&state.db.me.role!=="student"?"Certificate":"Your certificate"):"Sample certificate"}</h2><button class="xbtn" data-close-btn aria-label="Close">✕</button></div>
    <div>${certSVG(c,o)}</div>
    <p style="margin:0;color:var(--muted);font-size:14px">${o.certNo?`Certificate No. <b>${esc(o.certNo)}</b>. Anyone can check it on the <a href="#verify-${esc(o.certNo)}" data-close-btn>verification page</a>.`:"Your name, grade, certificate number and issue date are added when you complete the program."}</p>
    <div class="row"><button class="btn btn-flame" data-certdl="pdf">${I("download")} Download PDF</button><button class="btn btn-line" data-certdl="png">${I("download")} Download image</button></div>
  </div></div>`;
  state.certOpen={c,o};
}

async function paintCerts(){for(const im of $$("img[data-cert]")){if(im.dataset.done)continue;im.dataset.done="1";const c=course(im.dataset.cert);if(!c)continue;try{const cv=await certCanvas(c,{});if(im.isConnected)im.src=cv.toDataURL("image/jpeg",.88)}catch(e){}}}

const pic=(key,c)=>state.photos[key]?`<img src="${state.photos[key]}" alt="${esc(c.title||"")}">`:c.img?`<img src="/img/${c.img}.webp" alt="${esc(c.title||"")}" style="object-position:${c.pos||"center"}" loading="lazy">`:mock(c);
const NOPIC=new Set();
const flagHTML=c=>c.flag?`<span class="flag ${c.flag==="First in region"?"first":""}">${c.flag==="First in region"?I("trophy")+" First in region":c.flag}</span>`:"";

/* ---------- Shared ---------- */
const NAV=[["home","Home"],["programs","Programs"],["placements","Placements"],["about","About"],["contact","Contact"]];
function renderNav(){
  const u=state.user,cur=state.route==="course"?"programs":state.route;
  $("#nav").innerHTML=NAV.map(([k,v])=>k==="programs"?`<button class="link" data-act="mega" aria-expanded="${state.mega}" aria-current="${cur===k?"page":"false"}">Programs <span aria-hidden="true">▾</span></button>`:`<button class="link" data-go="${k}" aria-current="${cur===k?"page":"false"}">${v}</button>`).join("")+
    `<button class="btn btn-flame btn-sm navdemo" data-act="enq">Free demo</button>`+
    (u?`<button class="btn btn-navy btn-sm" data-go="portal">${{admin:"Admin panel",faculty:"Faculty portal",student:"My learning"}[u.role]}</button><button class="link" data-act="logout">Log out</button>`:`<button class="btn btn-navy btn-sm" data-go="signin">Log in</button>`);
  $("#mnav").innerHTML=`<button type="button" data-guide aria-haspopup="dialog">Ask Arivu</button>`+NAV.map(([k,v])=>`<button data-go="${k}">${v}</button>`).join("")+`<button data-act="enq">Book a free demo</button>`+(u?`<button data-go="portal">${{admin:"Admin panel",faculty:"Faculty portal",student:"My learning"}[u.role]}</button><button data-act="logout">Log out</button>`:`<button data-go="signin">Log in</button>`);
  $("#megaHost").innerHTML=state.mega?`<div class="mega"><div class="wrap">${Object.entries(TRACKS).map(([k,t])=>`<div><h4 style="--c:${t.color}"><i></i>${t.name}</h4>${COURSES.filter(c=>c.track===k).map(c=>`<button data-course="${c.id}">${esc(c.title)}${c.flag==="First in region"?I("trophy","tiny"):""}<small>${dur(c)}</small></button>`).join("")}</div>`).join("")}</div></div>`:"";
}
function renderFab(){
  const o=state.fab,sel=state.fabCourse||state.courseId;
  $("#fab").innerHTML=`${o?`<form class="fab-panel" id="enqForm" novalidate>
    <div style="display:flex;justify-content:space-between;align-items:center"><h3 style="font-size:21px;color:var(--ink)">Book a free demo</h3><button type="button" class="xbtn" data-act="enq" aria-label="Close">✕</button></div>
    <p style="margin:0;color:var(--muted);font-size:14px">Sit in on a live class and meet the trainer. A counsellor replies on WhatsApp within one working day.</p>
    <div class="field"><label for="eq-c">Interested in</label><select id="eq-c">${COURSES.map(c=>`<option value="${c.id}" ${c.id===sel?"selected":""}>${esc(c.title)}</option>`).join("")}</select></div>
    <div class="field" id="ef-name"><label for="eq-n">Name</label><input id="eq-n" autocomplete="name"><span class="msg"></span></div>
    <div class="field" id="ef-phone"><label for="eq-p">WhatsApp number</label><div class="phone"><span>+91</span><input id="eq-p" inputmode="numeric" maxlength="10" autocomplete="tel-national"></div><span class="msg"></span></div>
    <div class="field" id="ef-email"><label for="eq-e">Email</label><input id="eq-e" type="email" autocomplete="email"><span class="msg"></span></div>
    <div class="field"><label for="eq-m">Preferred batch</label><select id="eq-m"><option>Weekday · classroom</option><option>Weekend · classroom</option><option>Weekday · online</option><option>Weekend · online</option></select></div>
    <button class="btn btn-flame" type="submit">Book my free demo ${ARROW}</button>
    ${waLink()?`<a class="btn btn-line" href="${waLink()}" target="_blank" rel="noopener">${I("whatsapp")} Chat on WhatsApp</a>`:""}</form>`:""}
    <button class="fab-btn" data-act="enq" aria-expanded="${o}"><span class="pulse"></span><span class="lbl">${o?"Close":"Free demo class"}</span><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v10H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>`;
}
function renderFooter(){
  $("#logo1").innerHTML=logoSVG(46);$("#logo2").innerHTML=logoSVG(42);
  $("#ftracks").innerHTML=Object.entries(TRACKS).map(([k,t])=>`<button data-track="${k}">${t.name}</button>`).join("");
  $("#fflag").innerHTML=COURSES.filter(c=>c.flag==="Flagship"||c.flag==="First in region").map(c=>`<button data-course="${c.id}">${esc(c.title)}</button>`).join("");
  $("#fcontact").innerHTML=CONFIG.campuses.map(([n,a,m])=>`<div class="fc">${I("pin")}<span><b>${esc(n)}</b>${esc(a)}${m?`<br><a href="${m}" target="_blank" rel="noopener">Open in Google Maps →</a>`:""}</span></div>`).join("")+
    (CONFIG.phone?`<div class="fc">${I("phone")}<a href="tel:${esc(CONFIG.phone.replace(/\s/g,""))}">${esc(CONFIG.phone)}</a></div>`:"")+
    (CONFIG.email?`<div class="fc">${I("mail")}<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></div>`:"")+
    (waLink()?`<div class="fc">${I("whatsapp")}<a href="${waLink()}" target="_blank" rel="noopener">Chat on WhatsApp</a></div>`:"")+
    `<div class="fc">${I("star")}<span><a href="${CONFIG.maps}" target="_blank" rel="noopener">Find us on Google</a>${CONFIG.gbpReview?` · <a href="${CONFIG.gbpReview}" target="_blank" rel="noopener">Write a Google review</a>`:""}</span></div>`+
    (CONFIG.udyam?`<div class="fc">${I("shield")}<span><b>MSME (Udyam) registered</b>${esc(CONFIG.udyam)}</span></div>`:"")+
    (CONFIG.iso?`<div class="fc">${I("award")}<span><b>${esc(CONFIG.iso.std)} certified</b>Cert. No. ${esc(CONFIG.iso.no)} · <a href="#" data-iso="1">View certificate</a></span></div>`:"");

  // Keep all footer links accessible, with native disclosure controls on phones.
  const narrow=matchMedia("(max-width:640px)");
  const headings=$$("footer .fgrid h4");
  function layoutFooter(){
    headings.forEach(title=>{
      if(narrow.matches){
        const panel=document.createElement("details"),summary=document.createElement("summary");
        summary.append(...title.childNodes);
        title.replaceWith(panel);
        panel.append(summary);
        while(panel.nextSibling)panel.append(panel.nextSibling);
        title._panel=panel;
      }else if(title._panel){
        const panel=title._panel;
        title.append(...panel.firstChild.childNodes);
        panel.firstChild.remove();
        panel.replaceWith(title,...panel.childNodes);
        delete title._panel;
      }
    });
  }
  layoutFooter();
  narrow.addEventListener("change",layoutFooter);
}
function card(c){
  const t=TRACKS[c.track],tr=c.trainer&&TRAINERS[c.trainer],nb=nextB(c);
  return `<article class="card" style="--c:${t.color}">
    <div class="banner" data-course="${c.id}" role="button" tabindex="0" aria-label="Open ${esc(c.title)}">${pic("c:"+c.id,c)}${flagHTML(c)}</div>
    <div class="card-body">
      <span class="trk">${t.name}</span>
      <h3><a class="program-title" href="${coursePath(c)}">${esc(c.title)}</a></h3>
      <div class="facts-row"><span>${I("calendar")}${dur(c)}</span><span>${I("clock")}${c.hours} live hrs</span><span>${I("flask")}${c.modules.length} ${c.track==="lang"?"units":"labs"}</span></div>
      <div class="perks"><span>Internship</span><span>1:1 mentor</span><span>Online &amp; offline</span></div>
      <div class="next"><span>Estimated start <b>${fmtD(nb.t)}</b> · ${nb.kind.toLowerCase()}</span>${tr?`<span>Trainer <b>${tr.name}</b></span>`:""}</div>
    </div>
    <div class="card-foot"><button class="b1" data-brochure="${c.id}">Brochure</button><button class="b2" data-course="${c.id}">View course</button></div>
  </article>`;
}
function filtered(){const q=state.q.trim().toLowerCase();return COURSES.filter(c=>(state.track==="all"||c.track===state.track)&&(!q||(c.title+" "+c.blurb+" "+c.tools.join(" ")+" "+c.modules.map(m=>m[0]+" "+m[2].join(" ")).join(" ")+" "+TRACKS[c.track].out).toLowerCase().includes(q)))}
function catalogHTML(){
  const matches=filtered(),size=6;
  const page=state.catalogPage,pages=Math.ceil(matches.length/size);
  const list=matches.slice(page*size,(page+1)*size);
  const pager=pages>1?`<nav class="catalog-pages" aria-label="Course pages">
    ${Array.from({length:pages},(_,i)=>`<button data-catalog-page="${i}" aria-label="Page ${i+1}" ${page===i?'aria-current="page"':''}>${i+1}</button>`).join("")}
  </nav>`:"";
  return `<div class="ttabs" role="group" aria-label="Filter by track"><button class="ttab" data-track="all" aria-pressed="${state.track==="all"}">All programs</button>${Object.entries(TRACKS).map(([k,t])=>`<button class="ttab" data-track="${k}" aria-pressed="${state.track===k}" style="--c:${t.color}"><i></i>${t.name}</button>`).join("")}</div>
  <div class="catalog-header"><span aria-live="polite">${matches.length?`${page*size+1}–${page*size+list.length} / ${matches.length}`:"0"} <span>programs</span></span>${pager}</div>
  ${list.length?`<div class="grid" tabindex="-1">${list.map(card).join("")}</div>${pager}`:`<div class="empty">No program matches “${esc(state.q)}”. Try “MLOps”, “Power BI”, “SEO” or “Supply chain”.</div>`}`;
}
function batchTable(list,limit){
  const rows=list.map(c=>({c,b:nextB(c)})).sort((a,b)=>a.b.t-b.b.t).slice(0,limit||list.length);
  return `<div class="box tablewrap btable"><table><thead><tr><th>Program</th><th>Starts</th><th>Batch</th><th>Duration</th><th><span class="sr">Action</span></th></tr></thead><tbody>
  ${rows.map(({c,b})=>`<tr><td><button class="tlink" data-course="${c.id}"><i style="background:${tc(c.track)}"></i>${esc(c.title)}</button></td><td data-l="Starts"><b>${fmtD(b.t)}</b></td><td>${b.kind} · ${sched(c,b.kind)}</td><td data-l="Duration">${dur(c)} · ${c.hours} hrs</td><td><button class="btn btn-line btn-sm" data-enq="${c.id}">Enquire</button></td></tr>`).join("")}</tbody></table></div>`;
}
function trainerCard(k,full){
  const t=TRAINERS[k],ph=state.photos["t:"+k];
  return `<article class="tr reveal" style="--c:${t.c}">
    <div class="pic">${ph?`<img src="${ph}" alt="${esc(t.name)}">`:`<div class="avatar"><span>${t.init}</span></div>${NOPIC.has(k)?"":`<img src="/img/trainer-${k}.jpg" alt="${esc(t.name)}" loading="lazy" onerror="NOPIC.add('${k}');this.remove()">`}`}${k==="vv"?`<span class="badge">Senior trainer</span>`:""}</div>
    <div class="body"><span class="role">${esc(t.role)}</span><h3>${esc(t.name)}</h3>
      ${t.stats.length?`<div class="tstats">${t.stats.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>`:""}
      <p>${esc(full?t.bio:t.bio.split(". ")[0]+".")}</p>
      ${full?`<div class="skills">${t.skills.map(s=>`<span>${esc(s)}</span>`).join("")}</div><div class="skills">${COURSES.filter(c=>c.trainer===k).map(c=>`<button class="ttab" data-course="${c.id}" style="padding:6px 12px;font-size:13px">${esc(c.title)} →</button>`).join("")}</div>`:""}
    </div></article>`;
}
const salRows=[["Data Analyst","Fresher (0–2 yrs)",3.5,5,"a"],["Data Analyst","Mid (3–6 yrs)",6,10,"a"],["Data Analyst","Senior (7+ yrs)",15,20,"a"],["Data Scientist","Fresher (0–2 yrs)",6,10,"s"],["Data Scientist","Mid (3–7 yrs)",10,22,"s"],["Data Scientist","Senior (8+ yrs)",30,55,"s"]];
function salarySVG(){
  const W=660,rH=36,top=26,left=220,right=72,max=60,H=top+salRows.length*rH+30,x=v=>left+(v/max)*(W-left-right);
  let s=`<svg class="salsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Salary ranges in lakh per annum">`;
  for(let t=0;t<=max;t+=10)s+=`<line class="gl" x1="${x(t)}" y1="${top-8}" x2="${x(t)}" y2="${H-24}"/><text x="${x(t)}" y="${H-6}" text-anchor="middle">${t}</text>`;
  salRows.forEach((r,i)=>{const y=top+i*rH,col=r[4]==="a"?"#ff6a2b":"#1f4ae0";
    s+=`<text class="lbl" x="0" y="${y+15}">${r[0]}</text><text x="${r[0]==="Data Analyst"?98:110}" y="${y+15}">${r[1]}</text><rect class="bar" x="${x(r[2])}" y="${y+3}" width="${Math.max(6,x(r[3])-x(r[2]))}" height="16" rx="8" fill="${col}" style="animation-delay:${i*.08}s"/><text x="${x(r[3])+8}" y="${y+15}" style="fill:#0b1437;font-weight:800">₹${r[2]}–${r[3]}${i===2||i===5?"+":""} L</text>`});
  return s+`<text x="${W-right}" y="${top-12}" text-anchor="end">Lakh per annum</text></svg>`;
}
const STATS=`<div class="stats5">
  <div class="stat reveal" style="--c:#1f4ae0"><b data-count="10000" data-suf="+">10,000+</b><span>Students &amp; professionals trained</span></div>
  <div class="stat reveal" style="--c:#13a36b"><b data-count="100" data-suf="+">100+</b><span>Students placed</span></div>
  <div class="stat reveal" style="--c:#ffb703"><b data-count="4.8" data-dec="1" data-suf=" ★">4.8 ★</b><span>Average learner rating</span></div>
  <div class="stat reveal" style="--c:#ff6a2b"><b data-count="100" data-suf="+">100+</b><span>Placement partners</span></div>
  <div class="stat reveal" style="--c:#7c4dff"><b data-count="9" data-suf="+ yrs">9+ yrs</b><span>Industry experience</span></div></div>`;
const FIRST=`<div class="firstband reveal">
  <div class="fb-grid">
    <div>
      <span class="tag">${I("trophy")} First in Pondicherry &amp; Villupuram</span>
      <h2>We introduced MLOps, Full-Stack AI &amp; Supply Chain Analytics to the region</h2>
      <p>Most courses stop at theory or a notebook. Our first-in-region programs take you all the way to production systems and real business decisions, the way teams work in companies.</p>
      <ul class="fb-ticks"><li>100% placement support</li><li>Online &amp; offline sessions</li><li>One-to-one mentor</li><li>Internship with real projects</li></ul>
    </div>
    <div class="fb-cards">
      ${["aie","mlops","scm"].map((id,i)=>{const c=course(id),d={aie:"Data → models → LLM apps → deploy",mlops:"CI/CD, serving, monitoring, drift",scm:"Forecasting, inventory, logistics, S&OP"}[id];return`<button class="fbc" data-course="${id}" style="--d:${i*.12}s"><img src="/img/${c.img}.webp" alt=""><span><small>${I("trophy")} First in region · ${dur(c)}</small><b>${esc(c.short==="MLOps Engineer"?"MLOps & LLMOps":c.id==="scm"?"Supply Chain Analytics":c.short)}</b><em>${d}</em></span><span class="go" aria-hidden="true">→</span></button>`}).join("")}
    </div>
  </div>
  <div class="flow">
    <div><i>${I("database")}</i><b>Data</b><span>SQL · pipelines</span></div>
    <div><i>${I("network")}</i><b>Model</b><span>ML · deep learning</span></div>
    <div><i>${I("spark")}</i><b>LLM app</b><span>RAG · agents</span></div>
    <div><i>${I("layers")}</i><b>API &amp; UI</b><span>FastAPI · React</span></div>
    <div><i>${I("rocket")}</i><b>Deploy</b><span>Docker · AWS</span></div>
    <div><i>${I("activity")}</i><b>Monitor</b><span>MLOps · drift</span></div>
  </div>
</div>`;
const FEATURES=[
 ["briefcase","100% placement support","Resume building, mock interviews and referrals to 100+ hiring partners until you're placed.","#13a36b"],
 ["monitor","Online & offline sessions","Join classroom batches in Puducherry and Villupuram, or attend the same live class online.","#1f4ae0"],
 ["mentor","One-to-one mentor","A personal mentor for doubts, project reviews and career guidance throughout the course.","#7c4dff"],
 ["wrench","Real-world projects","Labs and capstones built on live industry problems in AI, data, supply chain and marketing.","#ff6a2b"],
 ["award","Globally recognised certificate","Earn a certificate on completion that you can add to your resume and LinkedIn.","#0b8fa6"],
 ["building","Training with internship","Put your skills to work in an internship program on real projects before you graduate.","#e0337a"],
 ["video","Every session recorded","Missed a class? Every live session is in your dashboard the same day.","#e39400"],
 ["lang","English & Tamil","Concepts explained in the language you think in, with interview practice in English.","#5a9e1a"]
];
const FEAT=(head=true)=>`${head?`<div class="sechead reveal center"><div><span class="eyebrow">Every program includes</span><h2>Everything you need to get hired</h2><p>Whichever program you choose, you get the full Arivu experience.</p></div></div>`:""}
  <div class="feats">${FEATURES.map(([i,t,d,c],k)=>`<div class="feat reveal" style="--c:${c};--d:${k*.35}s"><span class="fi">${I(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`;
const PARTNERS=()=>{const sec="IT Services,Manufacturing,BFSI,Healthcare,Logistics,Retail,FinTech,E-commerce,Automotive,Digital Agencies".split(",");return`<div class="partners">
  <div class="pc reveal"><span class="mk" style="background:linear-gradient(135deg,#1f4ae0,#0b8fa6)">SRM</span><small>Collaboration partner</small><h3>SRM Infotech, Pondicherry</h3><p>Working together on technology training and industry-ready programs.</p></div>
  <div class="pc reveal"><span class="mk" style="background:linear-gradient(135deg,#ff6a2b,#e0337a)">JK</span><small>Degree programs</small><h3>JK Education</h3><p>Pair your Arivu certification with a recognised degree program through JK Education.</p></div>
  <div class="pc big reveal"><small style="color:#ffcf8a">Placement network</small><span class="n" data-count="100" data-suf="+">100+</span><h3>Placement partners</h3><p>Companies across IT services, manufacturing, BFSI, logistics and digital agencies hire our learners. 100+ students placed so far.</p></div>
</div><div class="sectors"><div class="t">${[...sec,...sec].map(s=>`<span>${s}</span>`).join("")}</div></div>`};
const MARKET=`<div class="mkt">
  <div class="reveal"><b data-count="1.25" data-dec="2" data-suf=" lakh">1.25 lakh</b><span>new tech roles in India in 2026</span><small>Adecco India</small></div>
  <div class="reveal"><b data-count="51" data-pre="+" data-suf="%">+51%</b><span>demand for AI, data &amp; cyber roles</span><small>Adecco India</small></div>
  <div class="reveal"><b data-count="78" data-pre="+" data-suf="M">+78M</b><span>net new jobs worldwide by 2030</span><small>World Economic Forum</small></div>
</div><p class="srcs">Sources: <a href="https://ianslive.in/tech-jobs-in-india-to-grow-12-15-pc-in-2026-add-125-lakh-new-roles--20260117114037" target="_blank" rel="noopener">Adecco India via IANS, Jan 2026</a> · <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/" target="_blank" rel="noopener">WEF Future of Jobs Report 2025</a></p>`;
const CTA=`<section class="block" style="padding-top:20px"><div class="wrap"><div class="cta reveal">
  <div><h2>Start with one free class</h2><p>Sit in on a live session, meet the trainer and get a learning plan for your background. Classes in Puducherry, Villupuram and online.</p></div>
  <div class="ctas"><button class="btn btn-white" data-act="enq">Book a free demo ${ARROW}</button><button class="btn btn-ghost" data-go="programs">Browse programs</button></div></div></div></section>`;
const HOME_FAQ=[
 ["Who can join Arivu's programs?","Freshers, final-year students and working professionals. Most programs start from the basics, and every program page lists exactly who it's for and what you need before you join."],
 ["Are classes online or in the classroom?","Both. Join a classroom batch in Puducherry or Villupuram, or attend the same live class online. You can switch between the two during the program."],
 ["How long are the programs?","Between 5 weeks and 8 months, depending on the program. Choose a weekday batch or a weekend batch to fit around college or work."],
 ["What if I miss a class?","Every live session is recorded and added to your student dashboard the same day, and your mentor helps you catch up."],
 ["What does 100% placement support include?","Resume and LinkedIn reviews, mock technical and HR interviews, and referrals to our 100+ placement partners until you're placed. Offers depend on how you perform in interviews."],
 ["Will I get a certificate?","Yes. You receive a course completion certificate after the assessments and final project, and an internship certificate when you complete the internship program."],
 ["Can I attend a class before I join?","Yes. Book a free demo class, sit in on a live session and meet the trainer before you decide."]
];
const faqHTML=list=>`<div class="faq">${list.map(([q,a],i)=>`<details class="fq"${i===0?" open":""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>`;
function courseFAQ(c){const lang=c.track==="lang";return[
 ["Who is this program for?",c.who.join(". ")+"."],
 ["Do I need any prior experience?",c.pre],
 ...(c.fee?[["What is the fee?",`The program fee is ₹${inr(c.fee[0])}. The current offer price is ₹${inr(c.fee[1])}. Call ${CONFIG.phone} to confirm the offer for your batch and the payment options.`]]:[["What is the fee?",`Call ${CONFIG.phone} or book a free demo, and our counsellor will share the fee and any current offer.`]]),
 ["How long is it and how are classes scheduled?",`${dur(c)}, with ${c.hours} hours of live training. Choose a weekday batch (${sched(c,"Weekday")}) or a weekend batch (${sched(c,"Weekend")}), in the classroom at Puducherry or Villupuram, or live online.`],
 ["What will I build?",`${c.modules.length} ${lang?"practice tasks":"hands-on labs"}, one in every module, plus ${c.projects.length} portfolio projects: ${c.projects.map(p=>p[0]).join(", ")}.`],
 ["What if I miss a class?",HOME_FAQ[3][1]],
 ["Do I get a certificate and placement support?",`Yes. You receive the Arivu certificate for ${c.title} after the assessments and ${lang?"final test":"capstone"}, plus ${lang?"interview and career support":"an internship certificate and 100% placement support: resume reviews, mock interviews and referrals to 100+ partners"}.`]
]}
function phead(e,t,s){return`<section class="phead"><div class="wrap"><span class="eyebrow">${e}</span><h1>${t}</h1><p>${s}</p></div></section>`}

/* =====================================================================
   PORTAL: student, faculty and admin logins on the Google Sheet backend
   ===================================================================== */
const API_URL=(()=>{if(/^(localhost|127\.0\.0\.1)$/.test(HOST)){const m=location.search.match(/[?&]api=([^&]+)/);if(m)return decodeURIComponent(m[1])}return LIVE?CONFIG.api:""})();
const DEMO=!API_URL&&!LIVE,PORTAL_OFF=!API_URL&&LIVE;
const TOKEN_KEY="arivu.portal.token";
const tokenStore={get(){try{return DEMO?null:localStorage.getItem(TOKEN_KEY)}catch(e){return null}},set(v){try{if(!DEMO)v?localStorage.setItem(TOKEN_KEY,v):localStorage.removeItem(TOKEN_KEY)}catch(e){}}};

/* ---- Demo backend: the same core rules running in the browser on sample data ---- */
function sha256(ascii){
  const rr=(v,a)=>(v>>>a)|(v<<(32-a));let i,j,result="";const words=[],asciiBitLength=ascii.length*8;
  const hash=sha256.h=sha256.h||[],k=sha256.k=sha256.k||[];let primeCounter=k.length;const isComposite={};
  for(let candidate=2;primeCounter<64;candidate++){if(!isComposite[candidate]){for(i=0;i<313;i+=candidate)isComposite[i]=candidate;hash[primeCounter]=(Math.pow(candidate,.5)*4294967296)|0;k[primeCounter++]=(Math.pow(candidate,1/3)*4294967296)|0}}
  let h=hash.slice(0,8);ascii+="\x80";while(ascii.length%64-56)ascii+="\x00";
  for(i=0;i<ascii.length;i++){j=ascii.charCodeAt(i);words[i>>2]|=j<<((3-i)%4)*8}
  words[words.length]=((asciiBitLength/Math.pow(2,32))|0);words[words.length]=asciiBitLength;
  for(j=0;j<words.length;){const w=words.slice(j,j+=16),oldHash=h;h=h.slice(0,8);
    for(i=0;i<64;i++){const w15=w[i-15],w2=w[i-2],a=h[0],e=h[4];
      const temp1=h[7]+(rr(e,6)^rr(e,11)^rr(e,25))+((e&h[5])^((~e)&h[6]))+k[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0);
      const temp2=(rr(a,2)^rr(a,13)^rr(a,22))+((a&h[1])^(a&h[2])^(h[1]&h[2]));
      h=[(temp1+temp2)|0].concat(h);h[4]=(h[4]+temp1)|0}
    for(i=0;i<8;i++)h[i]=(h[i]+oldHash[i])|0}
  for(i=0;i<8;i++)for(j=3;j+1;j--){const b=(h[i]>>(j*8))&255;result+=((b<16)?0:"")+b.toString(16)}
  return result;
}
const localISO=(off=0)=>{const d=new Date(Date.now()+off*864e5),p=n=>String(n).padStart(2,"0");return`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};
const localNow=(off=0)=>{const d=new Date(Date.now()+off*864e5),p=n=>String(n).padStart(2,"0");return`${localISO(off)} ${p(d.getHours())}:${p(d.getMinutes())}`};
let demoInst=null;
function demoApp(){
  if(demoInst)return demoInst;
  const store={},cache={};
  const grid=(name)=>{const a=store[name]||(store[name]=[]);return{values:()=>a.map(r=>r.slice()),setHeader:h=>{a[0]=h.slice()},appendRows:rows=>{const s=a.length+1;rows.forEach(r=>a.push(r.slice()));return s},setRow:(r,arr)=>{a[r-1]=arr.slice()},deleteRow:r=>{a.splice(r-1,1)}}};
  const env={now:()=>localNow(),today:()=>localISO(),nowPlus:d=>localNow(d),hash:s=>sha256(unescape(encodeURIComponent(s))),
    uuid:()=>([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)),
    cacheGet:k=>cache[k]&&cache[k].exp>Date.now()?cache[k].v:null,cachePut:(k,v,s)=>{cache[k]={v,exp:Date.now()+s*1000}},lock:fn=>fn()};
  const app=arivuCore(arivuDB(grid,ARIVU_SCHEMA),env);
  demoInst={handle:q=>app.handle(JSON.parse(JSON.stringify(q))),setup:a=>app.setup(a)};
  seedDemo(demoInst,localISO());
  return demoInst;
}

/* ---- API ---- */
async function api(action,data){
  const body=Object.assign({action,token:state.token||""},data||{});let res;
  if(API_URL){
    let r;try{r=await fetch(API_URL,{method:"POST",body:JSON.stringify(body)})}catch(e){throw new Error("Couldn't reach the server. Check your internet connection and try again.")}
    try{res=await r.json()}catch(e){throw new Error("The server sent an unexpected reply. Please try again in a minute.")}
  }else if(DEMO){await new Promise(r=>setTimeout(r,140));res=demoApp().handle(body)}
  else throw new Error("The student portal isn't connected yet.");
  if(!res.ok){if(action!=="login"&&/log in again|expired|not active/i.test(res.error))endSession(true);throw new Error(res.error)}
  if(res.data){state.db=res.data;state.user=res.data.me}
  return res;
}
function sendLead(l){if(!API_URL&&!DEMO)return;api("lead",{name:l.name,email:l.email,phone:l.phone,program:course(l.course)?.title||l.course,src:l.src,message:l.message||"",page:location.href}).catch(()=>{})}
function endSession(expired){state.token=null;state.db=null;state.user=null;tokenStore.set(null);if(expired&&state.route==="portal"){toast("Please log in again.");go("signin")}}
async function restoreSession(){
  const t=tokenStore.get();if(!t||!API_URL)return;
  state.token=t;try{await api("bootstrap");renderNav();if(["portal","signin"].includes(state.route))render()}catch(e){endSession(false)}
}
let busyN=0;
function busy(on){busyN=Math.max(0,busyN+(on?1:-1));let b=$("#busy");if(!b){b=document.createElement("div");b.id="busy";b.setAttribute("role","status");document.body.appendChild(b)}b.className=busyN?"on":"";b.textContent=busyN?"Working…":""}
async function run(action,data,okMsg){busy(true);try{const r=await api(action,data);if(okMsg)toast(okMsg);rerender();return r}finally{busy(false)}}
function rerender(){if(state.route!=="portal")return;const y=scrollY;render();window.scrollTo(0,y)}

/* ---- Helpers ---- */
const D=()=>state.db;
const today=()=>localISO();
const uBy=id=>(D().users||[]).find(u=>u.id===id);
const bBy=id=>(D().batches||[]).find(b=>b.id===id);
const cTitle=id=>course(id)?course(id).title:id;
const fDate=iso=>iso?new Date(iso.slice(0,10)+"T00:00:00Z").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}):"";
const fDay=iso=>iso?new Date(iso.slice(0,10)+"T00:00:00Z").toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}):"";
const t12=hm=>{if(!hm)return"";let[h,m]=hm.split(":").map(Number);const ap=h>=12?"PM":"AM";h=h%12||12;return`${h}:${String(m).padStart(2,"0")} ${ap}`};
const DOW=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const dowOf=iso=>DOW[new Date(iso+"T00:00:00Z").getUTCDay()];
const addDays=(iso,n)=>{const d=new Date(iso+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const daysLabel=s=>{const d=(s||"").split(",");return d.join(",")==="Mon,Tue,Wed,Thu,Fri"?"Mon–Fri":d.join(",")==="Sat,Sun"?"Sat & Sun":d.join(", ")};
const timeLabel=b=>`${t12(b.startTime)} – ${t12(b.endTime)}`;
const enrolled=bid=>(D().enrollments||[]).filter(e=>e.batchId===bid&&e.status!=="removed");
const initials=n=>String(n||"?").split(/\s+/).filter(Boolean).slice(0,2).map(s=>s[0].replace(/\W/,"")).join("").toUpperCase()||"?";
const pill=(t,cls="")=>`<span class="pill ${cls}">${esc(t)}</span>`;
const jarg=o=>esc(JSON.stringify(o));
const EVT={holiday:["Holiday","warn"],"class-off":["No class","bad"],"extra-class":["Extra class","ok"],announcement:["Notice","info"],exam:["Assessment","info"]};
function offReason(b,iso){
  const ev=(D().events||[]).find(e=>(e.type==="holiday"||e.type==="class-off")&&(!e.batchId||e.batchId===b.id)&&iso>=e.date&&iso<=(e.endDate||e.date));
  if(ev)return ev.title;
  const lv=(D().leaves||[]).find(l=>(l.status||"approved")==="approved"&&l.userId===b.facultyId&&iso>=l.from&&iso<=(l.to||l.from));
  return lv?"Faculty on leave":"";
}
function classDays(b,from,count){
  const out=[],days=(b.days||"").split(",");let d=from<b.startDate?b.startDate:from;
  for(let i=0;i<200&&out.length<count;i++,d=addDays(d,1)){if(b.endDate&&d>b.endDate)break;if(days.includes(dowOf(d)))out.push({date:d,off:offReason(b,d)})}
  return out;
}
function nextClass(b){
  if(b.status==="completed")return null;const now=localNow().slice(11);
  return classDays(b,today(),12).find(c=>!c.off&&(c.date>today()||now<b.endTime))||null;
}
function liveNow(b,c){if(!c||c.date!==today())return false;const now=localNow().slice(11),[h,m]=b.startTime.split(":").map(Number),early=`${String(h-(m<15?1:0)).padStart(2,"0")}:${String((m+45)%60).padStart(2,"0")}`;return now>=early&&now<b.endTime}
const when=iso=>iso===today()?"Today":iso===addDays(today(),1)?"Tomorrow":fDay(iso);
function attStats(list){const s={P:0,A:0,L:0};list.forEach(a=>{if(s[a.status]!==undefined)s[a.status]++});s.total=s.P+s.A+s.L;s.pct=s.total?Math.round(s.P/s.total*100):0;return s}
function ring(p,label){const R=35,C=2*Math.PI*R;return`<svg class="ring" viewBox="0 0 86 86" role="img" aria-label="${label||p+"%"}"><circle class="bgc" cx="43" cy="43" r="${R}"/><circle class="fgc" cx="43" cy="43" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-Math.min(100,p)/100)}" transform="rotate(-90 43 43)"/><text x="43" y="49" text-anchor="middle">${p}%</text></svg>`}
const bar=p=>`<div class="prog"><i style="width:${Math.min(100,+p||0)}%"></i></div>`;
const empty=(t,ic="spark")=>`<div class="empty">${I(ic)}<span>${t}</span></div>`;
const head=(eyebrow,title,right="")=>`<div class="ptop"><div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1></div>${right}</div>`;
function notices(limit=6){
  const t=today(),list=[];
  (D().events||[]).forEach(e=>{if((e.endDate||e.date)>=addDays(t,-3))list.push({date:e.date,end:e.endDate,type:e.type,title:e.title,details:e.details,batch:e.batchId?bBy(e.batchId):null,id:e.id,createdBy:e.createdBy})});
  if(D().me.role==="student")(D().leaves||[]).forEach(l=>{if((l.to||l.from)>=t)(D().batches||[]).filter(b=>b.facultyId===l.userId).forEach(b=>list.push({date:l.from,end:l.to!==l.from?l.to:"",type:"class-off",title:`No ${cTitle(b.courseId)} class`,details:`${l.facultyName||"Your trainer"} is on leave.`,batch:b}))});
  return list.sort((a,b)=>a.date<b.date?-1:1).slice(0,limit);
}
function noticeList(list,canDelete){
  if(!list.length)return empty("No notices right now.","megaphone");
  return`<ul class="nlist">${list.map(n=>{const[lab,cls]=EVT[n.type]||EVT.announcement;return`<li><div class="ndate"><b>${new Date(n.date+"T00:00:00Z").getUTCDate()}</b><span>${new Date(n.date+"T00:00:00Z").toLocaleDateString("en-IN",{month:"short",timeZone:"UTC"})}</span></div>
    <div class="nbody"><div class="nrow">${pill(lab,cls)}<b>${esc(n.title)}</b></div><small>${n.end?fDate(n.date)+" to "+fDate(n.end):fDay(n.date)}${n.batch?" · "+esc(n.batch.name):" · All batches"}</small>${n.details?`<p>${esc(n.details)}</p>`:""}</div>
    ${canDelete&&n.id&&canDelete(n)?`<button class="btn btn-line btn-sm" data-call="deleteEvent" data-args="${jarg({id:n.id})}" data-confirm="Delete?" data-ok="Notice deleted">Delete</button>`:""}</li>`}).join("")}</ul>`;
}

/* ---- Generic forms ---- */
function F(fields,vals={}){
  return fields.map(f=>{
    const v=vals[f.n]!==undefined&&vals[f.n]!==null?vals[f.n]:(f.v!==undefined?f.v:""),id="pf_"+f.n+"_"+(uid++);
    if(f.t==="hidden")return`<input type="hidden" name="${f.n}" value="${esc(v)}">`;
    let ctl;
    if(f.t==="select")ctl=`<select id="${id}" name="${f.n}">${f.o.map(([ov,ol])=>`<option value="${esc(ov)}" ${String(ov)===String(v)?"selected":""}>${esc(ol)}</option>`).join("")}</select>`;
    else if(f.t==="textarea")ctl=`<textarea id="${id}" name="${f.n}" rows="3" placeholder="${esc(f.ph||"")}">${esc(v)}</textarea>`;
    else if(f.t==="days")ctl=`<div class="daypick" id="${id}">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(d=>`<label><input type="checkbox" name="days" value="${d}" ${String(v).split(",").includes(d)?"checked":""}><span>${d}</span></label>`).join("")}</div>`;
    else ctl=`<input id="${id}" name="${f.n}" type="${f.t||"text"}" value="${esc(v)}" placeholder="${esc(f.ph||"")}" ${f.t==="tel"?'inputmode="numeric" maxlength="10"':""} ${f.max?`max="${f.max}"`:""} ${f.min!==undefined?`min="${f.min}"`:""} ${f.ac?`autocomplete="${f.ac}"`:""}>`;
    return`<div class="field${f.full?" full":""}"><label for="${id}">${esc(f.l)}</label>${ctl}${f.help?`<small class="help">${f.help}</small>`:""}</div>`;
  }).join("");
}
function apiForm(action,fields,vals,submit,o={}){
  return`<form class="pform" data-api="${action}" data-ok="${esc(o.ok||"Saved")}"${o.close?' data-closeok="1"':""}${o.reset?' data-reset="1"':""} novalidate><div class="pgrid">${F(fields,vals)}</div><div class="formerr" role="alert" hidden></div><div class="pf-actions"><button class="btn btn-flame" type="submit">${submit}</button>${o.close?`<button type="button" class="btn btn-line" data-close-btn>Cancel</button>`:""}</div></form>`;
}
function modal(title,inner,wide){
  $("#layer").innerHTML=`<div class="backdrop" data-close><div class="modal pmodal${wide?" wide":""}" role="dialog" aria-modal="true" aria-labelledby="pmh"><div class="bro-head"><h2 id="pmh" style="font-size:22px">${title}</h2><button class="xbtn" data-close-btn aria-label="Close">✕</button></div>${inner}</div></div>`;
  setTimeout(()=>$("#layer input:not([type=hidden]),#layer select,#layer textarea")?.focus(),0);
}
async function submitApiForm(f){
  const action=f.dataset.api,data={},er=f.querySelector(".formerr"),btn=f.querySelector("[type=submit]");
  for(const[k,v]of new FormData(f).entries()){if(k==="days")data.days=(data.days?data.days+",":"")+v;else if(!/^(st_|pg_|rk_|ss_)/.test(k))data[k]=v}
  if(action==="markAttendance")data.records=[...f.querySelectorAll("input[type=radio]:checked")].map(r=>({studentId:r.name.slice(3),status:r.value}));
  if(action==="setProgress")data.items=[...f.querySelectorAll("[data-enr]")].map(r=>({enrollmentId:r.dataset.enr,progress:r.querySelector("[name^=pg_]").value,remark:r.querySelector("[name^=rk_]").value,status:r.querySelector("[name^=ss_]")?.value}));
  if(action==="saveRecording"&&data.module!=="")data.module=String(Math.max(0,(parseInt(data.module,10)||1)-1));
  if(action==="changePassword"&&data.newPassword!==data.confirm){er.hidden=false;er.textContent="The new passwords don't match.";return}
  if(action==="login"){data.email=(data.email||"").trim()}
  er.hidden=true;btn.disabled=true;busy(true);
  try{
    const r=await api(action,data);
    if(action==="login"){state.token=r.token;tokenStore.set(r.token);state.ptab=null;state.pbatch=null;toast(`Welcome, ${r.data.me.name.split(" ")[0]}`);renderNav();return go("portal")}
    if(f.dataset.closeok)closeLayer();
    toast(action==="issueCertificate"?`Certificate ${r.certNo} issued`:f.dataset.ok||"Saved");
    if(f.dataset.reset)f.reset();
    rerender();
  }catch(e){er.hidden=false;er.textContent=e.message}
  finally{btn.disabled=false;busy(false)}
}
async function callAction(el){
  if(el.dataset.confirm&&!el.classList.contains("armed")){el.classList.add("armed");el.dataset.label=el.innerHTML;el.textContent=el.dataset.confirm;setTimeout(()=>{if(el.isConnected&&el.classList.contains("armed")){el.classList.remove("armed");el.innerHTML=el.dataset.label}},3500);return}
  el.disabled=true;
  try{await run(el.dataset.call,JSON.parse(el.dataset.args||"{}"),el.dataset.ok||"Done")}catch(e){toast(e.message)}finally{if(el.isConnected)el.disabled=false}
}

/* ---- Video player (Google Drive / YouTube / Vimeo) ---- */
function embedOf(u){
  let m=String(u).match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{10,})/);if(m)return{kind:"Google Drive",src:`https://drive.google.com/file/d/${m[1]}/preview`,demo:/DEMO/.test(m[1])};
  m=String(u).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/live\/)([\w-]{11})/);if(m)return{kind:"YouTube",src:`https://www.youtube-nocookie.com/embed/${m[1]}?rel=0&modestbranding=1`};
  m=String(u).match(/vimeo\.com\/(?:video\/)?(\d+)/);if(m)return{kind:"Vimeo",src:`https://player.vimeo.com/video/${m[1]}`};
  return{kind:"Link",src:u};
}
function player(r){
  const e=embedOf(r.url),me=D().me,mark=`${me.name} · ${me.studentCode||me.email}`;
  return`<div class="vplayer" oncontextmenu="return false">
    ${e.demo?`<div class="vdemo">${I("play")}<b>${esc(r.title)}</b><span>Sample recording. On your live site the Google Drive video streams here.</span></div>`:
      e.kind==="Link"?`<div class="vdemo">${I("video")}<b>${esc(r.title)}</b><a class="btn btn-white btn-sm" href="${esc(r.url)}" target="_blank" rel="noopener">Open recording</a></div>`:
      `<iframe src="${esc(e.src)}" title="${esc(r.title)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" ${CONFIG.videoSandbox===false?"":'sandbox="allow-scripts allow-same-origin allow-presentation"'} loading="lazy"></iframe><div class="vshield" aria-hidden="true"></div>`}
    <div class="vmark" aria-hidden="true">${esc(mark)}</div>
  </div>
  <div class="vmeta"><div><b>${esc(r.title)}</b><small>${fDay(r.date)}${r.module!==""&&course(bBy(r.batchId)?.courseId)?" · Module "+(+r.module+1)+": "+esc(course(bBy(r.batchId).courseId).modules[+r.module]?.[0]||""):""}</small></div><button class="btn btn-line btn-sm" data-pset="watch" data-val="">Close player</button></div>`;
}

/* ---- Shared staff components ---- */
function batchPick(list,label="Batch"){
  if(!list.length)return"";
  if(!list.some(b=>b.id===state.pbatch))state.pbatch=(list.find(b=>b.status!=="completed")||list[0]).id;
  return`<label class="picker"><span>${label}</span><select data-pf="pbatch">${list.map(b=>`<option value="${b.id}" ${b.id===state.pbatch?"selected":""}>${esc(b.name)} · ${esc(cTitle(b.courseId))}${b.status==="completed"?" (completed)":""}</option>`).join("")}</select></label>`;
}
function rosterForm(b){
  const d=state.pdate&&state.pdate<=today()?state.pdate:today(),en=enrolled(b.id),recs=(D().attendance||[]).filter(a=>a.batchId===b.id&&a.date===d),marked=recs.length>0,off=offReason(b,d),regular=(b.days||"").split(",").includes(dowOf(d));
  return`<div class="ptools">${batchPick(D().batches)}<label class="picker"><span>Date</span><input type="date" data-pf="pdate" value="${d}" max="${today()}"></label></div>
  ${off?`<div class="notice"><b>${esc(off)}</b> on ${fDay(d)}. Mark attendance only if the class still happened.</div>`:!regular?`<div class="notice">${fDay(d)} isn't a regular class day for this batch (${daysLabel(b.days)}). You can still mark attendance for an extra class.</div>`:""}
  <form class="pform box" data-api="markAttendance" data-ok="Attendance saved"><input type="hidden" name="batchId" value="${b.id}"><input type="hidden" name="date" value="${d}">
    <div class="roster-head"><div><b>${esc(b.name)}</b> · ${fDay(d)} · ${timeLabel(b)}<small>${en.length} students · ${marked?`marked (${attStats(recs).P} present)`:"not marked yet"}</small></div>${en.length?`<button type="button" class="btn btn-line btn-sm" data-act="allP">Mark all present</button>`:""}</div>
    ${en.length?en.map(e=>{const s=uBy(e.studentId)||{},cur=(recs.find(r=>r.studentId===e.studentId)||{}).status||"P";return`<div class="rrow"><span class="av">${initials(s.name)}</span><div class="rname"><b>${esc(s.name||e.studentId)}</b><small>${esc(s.studentCode||"")}</small></div>
      <div class="seg" role="radiogroup" aria-label="Attendance for ${esc(s.name||"")}">${[["P","Present"],["A","Absent"],["L","Leave"]].map(([v,l])=>`<label class="s${v}"><input type="radio" name="st_${e.studentId}" value="${v}" ${cur===v?"checked":""}><span>${l}</span></label>`).join("")}</div></div>`}).join(""):empty("No students in this batch yet.","users")}
    <div class="formerr" role="alert" hidden></div>${en.length?`<div class="pf-actions"><button class="btn btn-flame" type="submit">${marked?"Update attendance":"Save attendance"}</button></div>`:""}
  </form>
  ${attSummary(b)}`;
}
function attSummary(b){
  const en=enrolled(b.id),all=(D().attendance||[]).filter(a=>a.batchId===b.id),dates=[...new Set(all.map(a=>a.date))].sort().reverse();
  if(!dates.length)return"";
  return`<div class="pcols"><div class="box tablewrap"><h3 class="bh">Student attendance</h3><table><thead><tr><th>Student</th><th>Present</th><th>Absent</th><th>Leave</th><th>Attendance</th></tr></thead><tbody>
    ${en.map(e=>{const s=attStats(all.filter(a=>a.studentId===e.studentId));return`<tr><td>${esc(uBy(e.studentId)?.name||e.studentId)}</td><td>${s.P}</td><td>${s.A}</td><td>${s.L}</td><td><span class="pill ${s.pct>=75?"ok":s.pct>=60?"warn":"bad"}">${s.pct}%</span></td></tr>`}).join("")}</tbody></table></div>
    <div class="box tablewrap"><h3 class="bh">Recent classes</h3><table><thead><tr><th>Date</th><th>Present</th><th>Absent</th><th>Leave</th></tr></thead><tbody>
    ${dates.slice(0,10).map(d=>{const s=attStats(all.filter(a=>a.date===d));return`<tr><td><button class="tlink" data-pset="pdate" data-val="${d}">${fDay(d)}</button></td><td>${s.P}</td><td>${s.A}</td><td>${s.L}</td></tr>`}).join("")}</tbody></table></div></div>`;
}
function moduleOpts(b){const c=course(b.courseId);return[["","General / revision"]].concat((c?c.modules:[]).map((m,i)=>[String(i),`M${String(i+1).padStart(2,"0")} · ${m[0]}`]))}
function topicsBlock(b,canAdd){
  const c=course(b.courseId),list=(D().topics||[]).filter(t=>t.batchId===b.id).sort((a,x)=>a.date<x.date?1:-1),me=D().me;
  return`${canAdd?`<div class="box"><h3 class="bh">Add today's topic</h3>${apiForm("saveTopic",[{n:"batchId",t:"hidden",v:b.id},{n:"date",l:"Class date",t:"date",v:today(),max:today()},{n:"module",l:"Module",t:"select",o:moduleOpts(b)},{n:"topic",l:"Topic covered",ph:"e.g. DAX CALCULATE and filter context",full:1},{n:"notes",l:"Notes for students (optional)",t:"textarea",ph:"Homework, practice set, what to bring next class",full:1}],{},"Add topic",{ok:"Topic added",reset:1})}</div>`:""}
  <div class="box"><h3 class="bh">Topics covered · ${list.length}</h3>${list.length?`<ol class="tline">${list.map(t=>`<li><span class="tdot"></span><div><small>${fDay(t.date)}${t.module!==""&&c?` · M${String(+t.module+1).padStart(2,"0")} ${esc(c.modules[+t.module]?.[0]||"")}`:""}</small><b>${esc(t.topic)}</b>${t.notes?`<p>${esc(t.notes)}</p>`:""}</div>${canAdd&&(me.role==="admin"||t.facultyId===me.id)?`<button class="btn btn-line btn-sm" data-call="deleteTopic" data-args="${jarg({id:t.id})}" data-confirm="Delete?" data-ok="Topic deleted">Delete</button>`:""}</li>`).join("")}</ol>`:empty("No topics recorded yet.","book")}</div>`;
}
function syllabusBlock(b){
  const c=course(b.courseId);if(!c)return"";const tp=(D().topics||[]).filter(t=>t.batchId===b.id),covered=new Set(tp.map(t=>t.module).filter(m=>m!==""));
  return`<div class="box"><div class="ehead"><h3>${esc(c.title)}</h3><span class="mono">${covered.size} of ${c.modules.length} modules started</span></div>${bar(covered.size/c.modules.length*100)}
    <div class="syl">${c.modules.map((m,i)=>`<details class="module${covered.has(String(i))?" done":""}"><summary><span class="n">${covered.has(String(i))?"✓":String(i+1).padStart(2,"0")}</span><span class="mt">${esc(m[0])}</span><span class="hrs">${m[1]} hrs</span></summary><div class="mbody"><ul>${m[2].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${m[3]?`<div class="lab">${I("flask")}<span><b>${c.track==="lang"?"Practice":"Lab"}:</b> ${esc(m[3])}</span></div>`:""}</div></details>`).join("")}</div></div>`;
}
function progressForm(b,admin){
  const en=enrolled(b.id),att=(D().attendance||[]).filter(a=>a.batchId===b.id);
  if(!en.length)return empty("No students in this batch yet.","users");
  return`<form class="pform box tablewrap" data-api="setProgress" data-ok="Progress saved"><table class="ptable"><thead><tr><th>Student</th><th>Attendance</th><th>Progress %</th>${admin?"<th>Status</th>":""}<th>Remark for student</th></tr></thead><tbody>
    ${en.map(e=>{const s=uBy(e.studentId)||{},a=attStats(att.filter(x=>x.studentId===e.studentId));return`<tr data-enr="${e.id}"><td><b>${esc(s.name||e.studentId)}</b><small class="db">${esc(s.studentCode||"")}</small></td><td>${a.total?a.pct+"%":"–"}</td>
      <td><input class="numin" type="number" min="0" max="100" name="pg_${e.id}" value="${+e.progress||0}" aria-label="Progress for ${esc(s.name||"")}"></td>
      ${admin?`<td><select name="ss_${e.id}" aria-label="Status">${["active","completed","dropped"].map(x=>`<option ${e.status===x?"selected":""}>${x}</option>`).join("")}</select></td>`:""}
      <td><input type="text" name="rk_${e.id}" value="${esc(e.remark||"")}" placeholder="Optional" maxlength="300" aria-label="Remark for ${esc(s.name||"")}"></td></tr>`}).join("")}
  </tbody></table><div class="formerr" role="alert" hidden></div><div class="pf-actions"><button class="btn btn-flame" type="submit">Save progress</button></div></form>`;
}
const profileView=()=>{const m=D().me;return`${head("Profile","Your account")}
  <div class="box fg2"><div class="field"><label>Name</label><input value="${esc(m.name)}" disabled></div><div class="field"><label>Email (login)</label><input value="${esc(m.email)}" disabled></div>
  <div class="field"><label>Mobile</label><input value="${m.phone?"+91 "+esc(m.phone):"–"}" disabled></div><div class="field"><label>${m.role==="student"?"Student ID":"Role"}</label><input value="${esc(m.studentCode||m.role)}" disabled></div></div>
  <div class="box"><h3 class="bh">Change password</h3>${apiForm("changePassword",[{n:"oldPassword",l:"Current password",t:"password",ac:"current-password"},{n:"newPassword",l:"New password (min 6 characters)",t:"password",ac:"new-password"},{n:"confirm",l:"Confirm new password",t:"password",ac:"new-password"}],{},"Update password",{ok:"Password updated",reset:1})}</div>
  <p class="srcs">To change your name, email or mobile number, contact the institute office.</p>`};

/* ---- STUDENT ---- */
function vStudent(t){
  const db=D(),me=db.me,en=db.enrollments.filter(e=>e.status!=="removed"),rows=en.map(e=>({e,b:bBy(e.batchId),c:course(e.courseId)})).filter(x=>x.b&&x.c);
  const att=attStats(db.attendance);
  if(t==="home"){
    const nx=rows.map(x=>Object.assign({n:nextClass(x.b)},x)).filter(x=>x.n).sort((a,b)=>(a.n.date+a.b.startTime)<(b.n.date+b.b.startTime)?-1:1)[0];
    const avg=rows.length?Math.round(rows.reduce((s,x)=>s+(+x.e.progress||0),0)/rows.length):0;
    return`${head("Student dashboard",`Welcome back, ${esc(me.name.split(" ")[0])}`,pill(me.studentCode||"Student","info"))}
    ${nx?nextCard(nx):`<div class="box">${empty("No upcoming classes scheduled. Check notices for updates.","calendar")}</div>`}
    <div class="kpis"><div><b>${att.total?att.pct+"%":"–"}</b><span>attendance</span></div><div><b>${avg}%</b><span>course progress</span></div><div><b>${att.P}</b><span>classes attended</span></div><div><b>${db.recordings.length}</b><span>recordings</span></div><div><b>${db.certificates.length}</b><span>certificates</span></div></div>
    <div class="pcols"><div class="box"><h3 class="bh">My programs</h3>${rows.length?rows.map(x=>`<div class="enrollcard">${ring(+x.e.progress||0,"Progress")}<div><div class="ehead"><h3>${esc(x.c.title)}</h3>${x.e.status==="completed"?pill("Completed","ok"):""}</div><small class="db">${esc(x.b.name)} · ${daysLabel(x.b.days)} · ${timeLabel(x.b)}</small>${x.e.remark?`<p class="remark">${I("mentor")} ${esc(x.e.remark)}</p>`:""}</div></div>`).join(""):empty("You're not enrolled in a program yet.","book")}</div>
    <div class="box"><h3 class="bh">Notices</h3>${noticeList(notices(6))}</div></div>`;
  }
  if(t==="classes")return`${head("Classes","Timings & meeting links")}${rows.length?rows.map(x=>{const n=nextClass(x.b),up=classDays(x.b,today(),8);return`<div class="box">
      <div class="ehead"><div><h3>${esc(x.c.title)}</h3><small class="db">${esc(x.b.name)} · ${esc(x.b.kind)} batch · ${esc(x.b.mode)}</small></div>${x.b.status==="completed"?pill("Completed","ok"):pill("Active","info")}</div>
      <div class="facts"><div>${I("calendar")}<span><small>Days</small>${daysLabel(x.b.days)}</span></div><div>${I("clock")}<span><small>Time</small>${timeLabel(x.b)}</span></div><div>${I("mentor")}<span><small>Trainer</small>${esc(x.b.facultyName||"To be announced")}</span></div><div>${I("flask")}<span><small>Started</small>${fDate(x.b.startDate)}${x.b.endDate?" · ends "+fDate(x.b.endDate):""}</span></div></div>
      ${x.b.meetingLink?`<div class="meet"><div>${I("video")}<span><b>Online class link</b><small>${esc(x.b.meetingInfo||"Join a few minutes before class starts.")}</small></span></div><a class="btn ${liveNow(x.b,n)?"btn-flame":"btn-navy"}" href="${esc(x.b.meetingLink)}" target="_blank" rel="noopener">${liveNow(x.b,n)?"Join now · class is live":"Open meeting link"}</a></div>`:""}
      ${up.length?`<h4 class="sub">Upcoming classes</h4><div class="chips">${up.map(c=>`<span class="dchip${c.off?" off":""}${c.date===today()?" now":""}"><b>${when(c.date)}</b><small>${c.off?esc(c.off):timeLabel(x.b)}</small></span>`).join("")}</div>`:""}
    </div>`}).join(""):empty("You're not enrolled in a program yet.","book")}`;
  if(t==="attendance"){
    const bsel=rows.length>1?state.pbatch&&rows.some(x=>x.b.id===state.pbatch)?state.pbatch:"all":"all";
    const list=db.attendance.filter(a=>bsel==="all"||a.batchId===bsel).sort((a,b)=>a.date<b.date?1:-1),s=attStats(list);
    const months=[...new Set(list.map(a=>a.date.slice(0,7)))].slice(0,3);
    return`${head("Attendance",`${s.total?s.pct+"%":"No classes marked yet"}`,rows.length>1?`<label class="picker"><span>Program</span><select data-pf="pbatch"><option value="all">All programs</option>${rows.map(x=>`<option value="${x.b.id}" ${bsel===x.b.id?"selected":""}>${esc(x.c.title)}</option>`).join("")}</select></label>`:"")}
    <div class="kpis"><div><b>${s.P}</b><span>present</span></div><div><b>${s.A}</b><span>absent</span></div><div><b>${s.L}</b><span>leave</span></div><div><b>${s.pct}%</b><span>attendance</span></div></div>
    ${s.total&&s.pct<75?`<div class="notice"><b>Your attendance is below 75%.</b> Watch the recordings for missed classes and talk to your mentor.</div>`:""}
    <div class="cals">${months.map(m=>calMonth(m,list)).join("")}</div>
    ${list.length?`<div class="box tablewrap"><table><thead><tr><th>Date</th><th>Program</th><th>Status</th></tr></thead><tbody>${list.map(a=>`<tr><td>${fDay(a.date)}</td><td>${esc(cTitle(bBy(a.batchId)?.courseId))}</td><td>${pill({P:"Present",A:"Absent",L:"Leave"}[a.status],{P:"ok",A:"bad",L:"warn"}[a.status])}</td></tr>`).join("")}</tbody></table></div>`:empty("Attendance appears here once your trainer marks it.","calendar")}`;
  }
  if(t==="recordings"){
    const w=db.recordings.find(r=>r.id===state.watch);
    return`${head("Class recordings",`${db.recordings.length} recordings`)}${w?`<div class="box vbox">${player(w)}</div>`:""}
    <p class="srcs">Recordings stream here for enrolled students only. Please don't share or record them.</p>
    ${rows.map(x=>{const list=db.recordings.filter(r=>r.batchId===x.b.id).sort((a,b)=>a.date<b.date?1:-1);return`<div class="box"><div class="ehead"><h3>${esc(x.c.title)}</h3><span class="mono">${list.length} sessions</span></div>
      ${list.length?list.map(r=>`<div class="rec"><div class="thumb">${pic("c:"+x.c.id,x.c)}<b>${I("play")}</b></div><div><h4>${esc(r.title)}</h4><span class="mono" style="color:var(--muted)">${fDay(r.date)}${r.module!==""?" · Module "+(+r.module+1):""}</span></div><button class="btn ${r.id===state.watch?"btn-flame":"btn-line"} btn-sm" data-pset="watch" data-val="${r.id}">${r.id===state.watch?"Playing":"Watch"}</button></div>`).join(""):`<p class="srcs">Recordings appear here after each live class.</p>`}</div>`}).join("")||empty("No recordings yet.","video")}`;
  }
  if(t==="notes")return`${head("Notes & materials","Study materials")}${rows.map(x=>{const list=db.notes.filter(n=>n.batchId===x.b.id);return`<div class="box"><div class="ehead"><h3>${esc(x.c.title)}</h3><span class="mono">${list.length} files</span></div>
      ${list.length?`<ul class="files">${list.map(n=>`<li>${I("book")}<div><b>${esc(n.title)}</b><small>${esc(n.kind)} · ${fDate(n.date)}</small></div><a class="btn btn-line btn-sm" href="${esc(n.url)}" target="_blank" rel="noopener">Open</a></li>`).join("")}</ul>`:`<p class="srcs">Your trainer's notes and assignments appear here.</p>`}</div>`}).join("")||empty("No notes yet.","book")}`;
  if(t==="progress")return`${head("Topics & progress","What's been covered")}${rows.map(x=>`<div class="box"><div class="ehead"><h3>${esc(x.c.title)}</h3><span class="mono">${+x.e.progress||0}% complete</span></div>${bar(x.e.progress)}${x.e.remark?`<p class="remark">${I("mentor")} <b>Trainer's note:</b> ${esc(x.e.remark)}</p>`:""}</div>${topicsBlock(x.b,false)}${syllabusBlock(x.b)}`).join("")||empty("You're not enrolled in a program yet.","book")}`;
  if(t==="certificates")return`${head("Certificates","Your certificates")}${db.certificates.length?`<div class="certs">${db.certificates.map(cf=>{const c=course(cf.courseId);return c?`<div class="box certcard"><div class="cthumb">${certSVG(c,{name:me.name,certNo:cf.certNo,issueDate:cf.issueDate,grade:cf.grade,module:cf.module||""})}</div><div><h3>${esc(cf.module||c.title)}</h3>${cf.module?`<small class="db">Part of ${esc(c.title)}</small>`:""}<small class="db">No. ${esc(cf.certNo)} · Issued ${fDate(cf.issueDate)}${cf.grade?" · "+esc(cf.grade):""}</small>
      <div class="row" style="justify-content:flex-start;margin-top:12px"><button class="btn btn-flame btn-sm" data-mycert="${cf.id}" data-kind="pdf">${I("download")} PDF</button><button class="btn btn-line btn-sm" data-mycert="${cf.id}" data-kind="png">${I("download")} Image</button><button class="btn btn-line btn-sm" data-mycert="${cf.id}" data-kind="view">View</button></div></div></div>`:""}).join("")}</div>`:
      `<div class="box">${empty("Your certificate appears here once the institute issues it after you complete the program. It also carries the SRM Infotech collaboration.","award")}</div>`}`;
  return profileView();
}
function nextCard(x){
  const live=liveNow(x.b,x.n);
  return`<div class="nextcard${live?" live":""}"><div class="nc-l"><span class="eyebrow" style="color:#ffcf8a">${live?"Live now":"Next class"}</span><h2>${esc(x.c.title)}</h2>
    <p>${when(x.n.date)} · ${timeLabel(x.b)} · ${esc(x.b.facultyName||"Arivu faculty")}</p><small>${esc(x.b.name)} · ${esc(x.b.mode)}</small></div>
    <div class="nc-r">${x.b.meetingLink?`<a class="btn ${live?"btn-flame":"btn-white"}" href="${esc(x.b.meetingLink)}" target="_blank" rel="noopener">${I("video")} ${live?"Join class now":"Meeting link"}</a>`:""}${x.b.meetingInfo?`<small>${esc(x.b.meetingInfo)}</small>`:""}</div></div>`;
}
function calMonth(ym,list){
  const[y,m]=ym.split("-").map(Number),first=new Date(Date.UTC(y,m-1,1)),days=new Date(Date.UTC(y,m,0)).getUTCDate(),lead=(first.getUTCDay()+6)%7,by={};
  list.forEach(a=>{if(a.date.startsWith(ym))by[+a.date.slice(8)]=a.status});
  const hol=new Set();(D().events||[]).filter(e=>e.type==="holiday").forEach(e=>{for(let d=e.date;d<=(e.endDate||e.date);d=addDays(d,1))if(d.startsWith(ym))hol.add(+d.slice(8))});
  let cells="";for(let i=0;i<lead;i++)cells+="<i></i>";
  for(let d=1;d<=days;d++){const s=by[d],h=hol.has(d);cells+=`<span class="${s?"c"+s:h?"cH":""}" title="${s?{P:"Present",A:"Absent",L:"Leave"}[s]:h?"Holiday":""}">${d}</span>`}
  return`<div class="cal box"><b>${first.toLocaleDateString("en-IN",{month:"long",year:"numeric",timeZone:"UTC"})}</b><div class="cgrid">${["M","T","W","T","F","S","S"].map(x=>`<em>${x}</em>`).join("")}${cells}</div><div class="clegend"><span class="cP">Present</span><span class="cA">Absent</span><span class="cL">Leave</span><span class="cH">Holiday</span></div></div>`;
}

/* ---- FACULTY ---- */
function vFaculty(t){
  const db=D(),me=db.me,mine=db.batches,b=()=>bBy(state.pbatch)||mine[0];
  if(!mine.length&&!["leave","profile","home"].includes(t))return`${head("Faculty","No batches yet")}<div class="box">${empty("No batches are assigned to you yet. The admin assigns batches.","users")}</div>`;
  if(t==="home"){
    const todays=mine.filter(x=>x.status!=="completed"&&(x.days||"").split(",").includes(dowOf(today()))&&today()>=x.startDate&&(!x.endDate||today()<=x.endDate));
    const students=new Set(db.enrollments.map(e=>e.studentId)).size,pend=db.leaves.filter(l=>l.status==="pending").length;
    return`${head("Faculty dashboard",`Hello, ${esc(me.name.split(" ")[0])}`)}
    <div class="kpis"><div><b>${mine.filter(x=>x.status!=="completed").length}</b><span>active batches</span></div><div><b>${students}</b><span>students</span></div><div><b>${todays.length}</b><span>classes today</span></div><div><b>${pend}</b><span>leave requests pending</span></div></div>
    <div class="box"><h3 class="bh">Today's classes · ${fDay(today())}</h3>${todays.length?todays.map(x=>{const off=offReason(x,today()),marked=db.attendance.some(a=>a.batchId===x.id&&a.date===today());return`<div class="trow2"><div><b>${esc(x.name)} · ${esc(cTitle(x.courseId))}</b><small>${timeLabel(x)} · ${enrolled(x.id).length} students${off?" · "+esc(off):""}</small></div><div class="row">${x.meetingLink?`<a class="btn btn-line btn-sm" href="${esc(x.meetingLink)}" target="_blank" rel="noopener">Meeting link</a>`:""}<button class="btn ${marked?"btn-line":"btn-flame"} btn-sm" data-goto="attendance" data-batch="${x.id}">${marked?"Attendance marked ✓":"Mark attendance"}</button></div></div>`}).join(""):empty("No classes scheduled for you today.","calendar")}</div>
    <div class="pcols"><div class="box"><h3 class="bh">My batches</h3>${mine.map(x=>`<div class="trow2"><div><b>${esc(x.name)}</b><small>${esc(cTitle(x.courseId))} · ${daysLabel(x.days)} · ${timeLabel(x)}</small></div>${pill(x.status,x.status==="completed"?"ok":"info")}</div>`).join("")||empty("No batches yet.")}</div><div class="box"><h3 class="bh">Notices</h3>${noticeList(notices(5))}</div></div>`;
  }
  if(t==="attendance")return`${head("Attendance","Mark attendance")}${rosterForm(b())}`;
  if(t==="topics")return`${head("Topics","Topics covered")}<div class="ptools">${batchPick(mine)}</div>${topicsBlock(b(),true)}`;
  if(t==="progress")return`${head("Progress","Student progress")}<div class="ptools">${batchPick(mine)}</div><p class="srcs">Set each student's course progress and leave a short remark. Students see both in their portal.</p>${progressForm(b(),false)}`;
  if(t==="syllabus")return`${head("Syllabus","Course syllabus")}<div class="ptools">${batchPick(mine)}</div>${syllabusBlock(b())}`;
  if(t==="notices")return`${head("Notices","Batch notices")}<div class="box"><h3 class="bh">Post a notice to your batch</h3>${apiForm("saveEvent",[{n:"batchId",l:"Batch",t:"select",o:mine.map(x=>[x.id,x.name+" · "+cTitle(x.courseId)])},{n:"type",l:"Type",t:"select",o:[["announcement","Notice"],["class-off","Class cancelled"],["extra-class","Extra class"],["exam","Assessment"]]},{n:"title",l:"Title",ph:"e.g. Class moved to Saturday",full:1},{n:"date",l:"Date",t:"date",v:today()},{n:"endDate",l:"End date (optional)",t:"date"},{n:"details",l:"Details",t:"textarea",full:1}],{},"Post notice",{ok:"Notice posted",reset:1})}</div>
    <div class="box"><h3 class="bh">Current notices</h3>${noticeList(notices(30),n=>n.createdBy===me.id)}</div>`;
  if(t==="leave")return`${head("Leave","Apply for leave")}<div class="box"><h3 class="bh">New leave request</h3>${apiForm("applyLeave",[{n:"from",l:"From",t:"date",v:today()},{n:"to",l:"To",t:"date",v:today()},{n:"reason",l:"Reason",t:"textarea",full:1}],{},"Send request",{ok:"Leave request sent to admin",reset:1})}<p class="srcs">Once the admin approves, your students see "No class" for those dates.</p></div>
    <div class="box tablewrap"><h3 class="bh">My requests</h3>${db.leaves.length?`<table><thead><tr><th>Dates</th><th>Reason</th><th>Status</th><th></th></tr></thead><tbody>${db.leaves.slice().sort((a,b)=>a.from<b.from?1:-1).map(l=>`<tr><td>${fDate(l.from)}${l.to!==l.from?" – "+fDate(l.to):""}</td><td class="wrapcell">${esc(l.reason)}</td><td>${pill(l.status,{approved:"ok",rejected:"bad",pending:"warn"}[l.status])}</td><td>${l.status==="pending"?`<button class="btn btn-line btn-sm" data-call="cancelLeave" data-args="${jarg({id:l.id})}" data-confirm="Withdraw?" data-ok="Request withdrawn">Withdraw</button>`:""}</td></tr>`).join("")}</tbody></table>`:empty("No leave requests yet.","calendar")}</div>`;
  return profileView();
}

/* ---- ADMIN ---- */
function vAdmin(t){
  const db=D(),users=db.users.filter(u=>u.role!=="admin"),studs=users.filter(u=>u.role==="student"),facs=users.filter(u=>u.role==="faculty");
  const b=()=>bBy(state.pbatch)||db.batches[0],q=(state.pq||"").toLowerCase(),match=s=>!q||s.toLowerCase().includes(q);
  const search=ph=>`<label class="picker grow"><span>Search</span><input type="search" data-pq value="${esc(state.pq||"")}" placeholder="${ph}"></label>`;
  const statusPill=u=>u.status==="active"?pill("Active","ok"):pill("Removed","bad");
  if(t==="home"){
    const todays=db.batches.filter(x=>x.status!=="completed"&&(x.days||"").split(",").includes(dowOf(today()))&&today()>=x.startDate),pend=db.leaves.filter(l=>l.status==="pending");
    return`${head("Admin","Institute overview")}
    <div class="kpis"><div><b>${studs.filter(u=>u.status==="active").length}</b><span>active students</span></div><div><b>${facs.filter(u=>u.status==="active").length}</b><span>faculty</span></div><div><b>${db.batches.filter(x=>x.status!=="completed").length}</b><span>running batches</span></div><div><b>${db.leads.filter(l=>(l.Status||"new")==="new").length}</b><span>new leads</span></div><div><b>${pend.length}</b><span>leave requests</span></div><div><b>${db.certificates.filter(c=>c.status==="issued").length}</b><span>certificates</span></div></div>
    ${pend.length?`<div class="box"><h3 class="bh">Leave requests waiting for you</h3>${pend.map(l=>leaveRow(l)).join("")}</div>`:""}
    <div class="pcols"><div class="box"><h3 class="bh">Today's classes</h3>${todays.length?todays.map(x=>{const marked=db.attendance.some(a=>a.batchId===x.id&&a.date===today()),off=offReason(x,today());return`<div class="trow2"><div><b>${esc(x.name)}</b><small>${esc(cTitle(x.courseId))} · ${timeLabel(x)} · ${esc(uBy(x.facultyId)?.name||"No faculty")}${off?" · "+esc(off):""}</small></div>${marked?pill("Marked","ok"):pill("Not marked","warn")}</div>`}).join(""):empty("No classes today.","calendar")}</div>
    <div class="box"><h3 class="bh">Latest leads</h3>${db.leads.slice(0,5).map(l=>`<div class="trow2"><div><b>${esc(l.Name)}</b><small>${esc(l.Program)} · ${esc(l.Source)}</small></div><small>${esc(String(l.Received).slice(0,16))}</small></div>`).join("")||empty("No leads yet.","megaphone")}<button class="btn btn-line btn-sm" data-goto="leads" style="margin-top:10px">All leads</button></div></div>`;
  }
  if(t==="leads"){const list=db.leads.filter(l=>match([l.Name,l.Email,l.WhatsApp,l.Program,l.Source].join(" ")));return`${head("Leads",`${db.leads.length} enquiries`)}<div class="ptools">${search("Name, phone, program…")}</div>
    <div class="box tablewrap"><table><thead><tr><th>Received</th><th>Name</th><th>Program</th><th>Source</th><th>WhatsApp</th><th>Email</th><th>Status</th></tr></thead><tbody>
    ${list.map(l=>`<tr><td class="mono">${esc(String(l.Received).slice(0,16))}</td><td><b>${esc(l.Name)}</b>${l.Message?`<small class="db wrapcell">${esc(l.Message)}</small>`:""}</td><td>${esc(l.Program)}</td><td>${esc(l.Source)}</td><td class="mono">${esc(l.WhatsApp)}</td><td>${esc(l.Email)}</td>
      <td><select data-leadst="${l.id}" aria-label="Status for ${esc(l.Name)}">${["new","called","demo booked","enrolled","not interested"].map(s=>`<option ${(l.Status||"new")===s?"selected":""}>${s}</option>`).join("")}</select></td></tr>`).join("")||`<tr><td colspan="7">No leads match.</td></tr>`}</tbody></table></div>`}
  if(t==="students"){const list=studs.filter(u=>match([u.name,u.email,u.phone,u.studentCode].join(" ")));return`${head("Students",`${studs.filter(u=>u.status==="active").length} active students`,`<button class="btn btn-flame" data-modal="user" data-role="student">${I("plus")} Add student</button>`)}
    <div class="ptools">${search("Name, email, phone or ID…")}</div>
    <div class="box tablewrap"><table><thead><tr><th>Student</th><th>Contact</th><th>Programs</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${list.map(u=>`<tr><td><b>${esc(u.name)}</b><small class="db mono">${esc(u.studentCode)}</small></td><td>${esc(u.email)}<small class="db">${u.phone?"+91 "+esc(u.phone):""}</small></td>
      <td class="wrapcell">${db.enrollments.filter(e=>e.studentId===u.id).map(e=>`<span class="tag">${esc(bBy(e.batchId)?.name||e.batchId)}${e.status==="completed"?" ✓":""}</span>`).join(" ")||"–"}</td><td>${statusPill(u)}</td>
      <td class="acts"><button class="btn btn-line btn-sm" data-modal="user" data-id="${u.id}">Edit</button><button class="btn btn-line btn-sm" data-modal="enroll" data-id="${u.id}">Enrol</button>
      ${u.status==="active"?`<button class="btn btn-line btn-sm" data-call="setUserStatus" data-args="${jarg({id:u.id,status:"removed"})}" data-confirm="Remove access?" data-ok="Access removed">Remove</button>`:`<button class="btn btn-line btn-sm" data-call="setUserStatus" data-args="${jarg({id:u.id,status:"active"})}" data-ok="Access restored">Restore</button>`}</td></tr>`).join("")||`<tr><td colspan="5">No students yet.</td></tr>`}</tbody></table></div>`}
  if(t==="faculty"){const list=facs.filter(u=>match([u.name,u.email,u.phone].join(" ")));return`${head("Faculty",`${facs.filter(u=>u.status==="active").length} faculty members`,`<button class="btn btn-flame" data-modal="user" data-role="faculty">${I("plus")} Add faculty</button>`)}
    <div class="ptools">${search("Name, email or phone…")}</div>
    <div class="box tablewrap"><table><thead><tr><th>Faculty</th><th>Contact</th><th>Batches</th><th>Last login</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${list.map(u=>`<tr><td><b>${esc(u.name)}</b></td><td>${esc(u.email)}<small class="db">${u.phone?"+91 "+esc(u.phone):""}</small></td><td class="wrapcell">${db.batches.filter(x=>x.facultyId===u.id).map(x=>`<span class="tag">${esc(x.name)}</span>`).join(" ")||"–"}</td><td class="mono">${esc(u.lastLogin||"–")}</td><td>${statusPill(u)}</td>
      <td class="acts"><button class="btn btn-line btn-sm" data-modal="user" data-id="${u.id}">Edit</button>${u.status==="active"?`<button class="btn btn-line btn-sm" data-call="setUserStatus" data-args="${jarg({id:u.id,status:"removed"})}" data-confirm="Remove access?" data-ok="Access removed">Remove</button>`:`<button class="btn btn-line btn-sm" data-call="setUserStatus" data-args="${jarg({id:u.id,status:"active"})}" data-ok="Access restored">Restore</button>`}</td></tr>`).join("")||`<tr><td colspan="6">No faculty yet.</td></tr>`}</tbody></table></div>`}
  if(t==="batches")return`${head("Batches",`${db.batches.length} batches`,`<button class="btn btn-flame" data-modal="batch">${I("plus")} New batch</button>`)}
    <div class="box tablewrap"><table><thead><tr><th>Batch</th><th>Faculty</th><th>Schedule</th><th>Students</th><th>Meeting</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${db.batches.map(x=>`<tr><td><b>${esc(x.name)}</b><small class="db">${esc(cTitle(x.courseId))}</small></td><td>${esc(uBy(x.facultyId)?.name||"–")}</td><td>${daysLabel(x.days)}<small class="db">${timeLabel(x)} · from ${fDate(x.startDate)}</small></td><td>${enrolled(x.id).length}</td><td>${x.meetingLink?`<a href="${esc(x.meetingLink)}" target="_blank" rel="noopener">Link</a>`:"–"}</td><td>${pill(x.status,x.status==="completed"?"ok":x.status==="upcoming"?"warn":"info")}</td>
      <td class="acts"><button class="btn btn-line btn-sm" data-modal="batch" data-id="${x.id}">Edit</button><button class="btn btn-line btn-sm" data-modal="roster" data-id="${x.id}">Students</button></td></tr>`).join("")||`<tr><td colspan="7">No batches yet. Create one, then add students.</td></tr>`}</tbody></table></div>`;
  if(t==="content"){
    const list=db.batches,sel=state.pbatch||"all",ok=r=>sel==="all"||r.batchId===sel;
    return`${head("Recordings & notes","Class content")}<div class="ptools"><label class="picker"><span>Batch</span><select data-pf="pbatch"><option value="all">All batches</option>${list.map(x=>`<option value="${x.id}" ${sel===x.id?"selected":""}>${esc(x.name)} · ${esc(cTitle(x.courseId))}</option>`).join("")}</select></label><button class="btn btn-flame" data-modal="recording">${I("plus")} Add recording</button><button class="btn btn-line" data-modal="note">${I("plus")} Add notes</button></div>
    <div class="notice"><b>Google Drive videos:</b> upload the class video to Drive, set sharing to <b>"Anyone with the link · Viewer"</b>, turn off <b>"Viewers can download"</b> in the sharing settings, then paste the link here. Students watch it inside the portal with their name shown on the video.</div>
    <div class="box tablewrap"><h3 class="bh">Recordings</h3><table><thead><tr><th>Date</th><th>Title</th><th>Batch</th><th>Source</th><th>Actions</th></tr></thead><tbody>${db.recordings.filter(ok).sort((a,b)=>a.date<b.date?1:-1).map(r=>`<tr><td>${fDate(r.date)}</td><td class="wrapcell"><b>${esc(r.title)}</b></td><td>${esc(bBy(r.batchId)?.name||"")}</td><td>${embedOf(r.url).kind}</td><td class="acts"><a class="btn btn-line btn-sm" href="${esc(r.url)}" target="_blank" rel="noopener">Open</a><button class="btn btn-line btn-sm" data-modal="recording" data-id="${r.id}">Edit</button><button class="btn btn-line btn-sm" data-call="deleteRecording" data-args="${jarg({id:r.id})}" data-confirm="Delete?" data-ok="Recording removed">Delete</button></td></tr>`).join("")||`<tr><td colspan="5">No recordings yet.</td></tr>`}</tbody></table></div>
    <div class="box tablewrap"><h3 class="bh">Notes & materials</h3><table><thead><tr><th>Date</th><th>Title</th><th>Type</th><th>Batch</th><th>Actions</th></tr></thead><tbody>${db.notes.filter(ok).map(n=>`<tr><td>${fDate(n.date)}</td><td class="wrapcell"><b>${esc(n.title)}</b></td><td>${esc(n.kind)}</td><td>${esc(bBy(n.batchId)?.name||"")}</td><td class="acts"><a class="btn btn-line btn-sm" href="${esc(n.url)}" target="_blank" rel="noopener">Open</a><button class="btn btn-line btn-sm" data-modal="note" data-id="${n.id}">Edit</button><button class="btn btn-line btn-sm" data-call="deleteNote" data-args="${jarg({id:n.id})}" data-confirm="Delete?" data-ok="Note removed">Delete</button></td></tr>`).join("")||`<tr><td colspan="5">No notes yet.</td></tr>`}</tbody></table></div>`;
  }
  if(!db.batches.length&&["attendance","progress"].includes(t))return`${head(t==="attendance"?"Attendance":"Progress","No batches yet")}<div class="box">${empty("Create a batch first.","users")}</div>`;
  if(t==="attendance")return`${head("Attendance","Attendance register")}${rosterForm(b())}`;
  if(t==="progress")return`${head("Progress","Progress & topics")}<div class="ptools">${batchPick(db.batches)}</div>${progressForm(b(),true)}${topicsBlock(b(),true)}`;
  if(t==="notices")return`${head("Calendar","Holidays & notices",`<button class="btn btn-flame" data-modal="event">${I("plus")} Add holiday or notice</button>`)}
    <div class="box"><h3 class="bh">Upcoming and recent</h3>${noticeList(notices(40),()=>true)}</div>`;
  if(t==="leave")return`${head("Leave","Faculty leave requests")}<div class="box">${db.leaves.length?db.leaves.slice().sort((a,b)=>(a.status==="pending"?0:1)-(b.status==="pending"?0:1)||(a.from<b.from?1:-1)).map(l=>leaveRow(l)).join(""):empty("No leave requests yet.","calendar")}</div>`;
  if(t==="certificates"){const list=db.certificates.slice().reverse().filter(c=>match([c.certNo,uBy(c.studentId)?.name,cTitle(c.courseId),c.module].join(" ")));return`${head("Certificates",`${db.certificates.filter(c=>c.status==="issued").length} issued`,`<button class="btn btn-flame" data-modal="cert">${I("award")} Issue certificate</button>`)}
    <div class="ptools">${search("Certificate number, student or program…")}<a class="btn btn-line" href="#verify">Public verification page</a></div>
    <div class="box tablewrap"><table><thead><tr><th>Certificate No.</th><th>Student</th><th>Program</th><th>Issued</th><th>Grade</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${list.map(c=>`<tr><td class="mono">${esc(c.certNo)}</td><td>${esc(uBy(c.studentId)?.name||"")}</td><td class="wrapcell">${c.module?`<b>${esc(c.module)}</b><small class="db">${esc(cTitle(c.courseId))}</small>`:`<b>Program certificate</b><small class="db">${esc(cTitle(c.courseId))}</small>`}</td><td>${fDate(c.issueDate)}</td><td>${esc(c.grade||"–")}</td><td>${c.status==="issued"?pill("Issued","ok"):pill("Revoked","bad")}</td>
      <td class="acts"><button class="btn btn-line btn-sm" data-mycert="${c.id}" data-kind="view">View</button><button class="btn btn-line btn-sm" data-mycert="${c.id}" data-kind="pdf">PDF</button>${c.status==="issued"?`<button class="btn btn-line btn-sm" data-call="setCertificateStatus" data-args="${jarg({id:c.id,status:"revoked"})}" data-confirm="Revoke?" data-ok="Certificate revoked">Revoke</button>`:`<button class="btn btn-line btn-sm" data-call="setCertificateStatus" data-args="${jarg({id:c.id,status:"issued"})}" data-ok="Certificate restored">Restore</button>`}</td></tr>`).join("")||`<tr><td colspan="7">No certificates yet.</td></tr>`}</tbody></table></div>`}
  if(t==="photos")return photosView();
  return profileView();
}
function leaveRow(l){
  const u=uBy(l.userId);
  return`<div class="trow2"><div><b>${esc(u?.name||l.userId)}</b> · ${fDate(l.from)}${l.to!==l.from?" – "+fDate(l.to):""}<small>${esc(l.reason)}${l.status!=="pending"?" · "+l.status+(l.decidedAt?" on "+esc(String(l.decidedAt).slice(0,10)):""):""}</small></div>
    <div class="row">${l.status==="pending"?`<button class="btn btn-flame btn-sm" data-call="decideLeave" data-args="${jarg({id:l.id,status:"approved"})}" data-ok="Leave approved">Approve</button><button class="btn btn-line btn-sm" data-call="decideLeave" data-args="${jarg({id:l.id,status:"rejected"})}" data-ok="Leave rejected">Reject</button>`:pill(l.status,l.status==="approved"?"ok":"bad")}</div></div>`;
}
function photosView(){
  const slot=(key,label,c)=>`<div class="slot"><div class="thumb">${state.photos[key]?`<img src="${state.photos[key]}" alt="">`:c?pic(key,c):`<div style="position:absolute;inset:0;display:grid;place-items:center;color:var(--muted);font-weight:700">No photo yet</div>`}</div><div class="sb"><b>${esc(label)}</b><label class="up">${state.photos[key]?"Replace photo":"Try a photo"}<input type="file" accept="image/*" data-photo="${key}"></label>${state.photos[key]?`<button class="btn btn-line btn-sm" data-unphoto="${key}">Remove</button>`:""}</div></div>`;
  return`${head("Site photos","Preview photos")}<p class="srcs">Try photos here before you publish them. A preview lasts until the page reloads; to make a photo permanent, add it to the img folder on GitHub (see SETUP.md).</p>
    <div class="box"><h3 class="bh">Home hero</h3><div class="slots">${HS.map((h,i)=>slot("h:"+i,"Hero slide "+(i+1),{...h,track:"genai",title:""})).join("")}</div></div>
    
    <div class="box"><h3 class="bh">Program images</h3><div class="slots">${COURSES.map(c=>slot("c:"+c.id,c.title,c)).join("")}</div></div>`;
}
/* Admin modals */
const courseOpts=()=>COURSES.map(c=>[c.id,c.title]);
const batchOpts=(all)=>(all?[["","All batches"]]:[]).concat(D().batches.filter(b=>all||b.status!=="completed").map(b=>[b.id,`${b.name} · ${cTitle(b.courseId)}`]));
function openPModal(kind,id,role){
  const db=D();
  if(kind==="user"){const u=id?uBy(id):{role},isS=(u.role||role)==="student",pw="arivu"+Math.floor(1000+Math.random()*9000);
    return modal(id?`Edit ${esc(u.name)}`:`Add ${isS?"student":"faculty"}`,apiForm("saveUser",[{n:"id",t:"hidden",v:id||""},{n:"role",t:"hidden",v:u.role||role},{n:"name",l:"Full name"},{n:"email",l:"Email (used to log in)",t:"email"},{n:"phone",l:"WhatsApp number",t:"tel"},
      {n:"password",l:id?"New password (leave blank to keep)":"Temporary password",v:id?"":pw,help:id?"":"Share it with them on WhatsApp. They can change it after logging in."},...(isS&&!id?[{n:"batchId",l:"Enrol in batch (optional)",t:"select",o:[["","Later"]].concat(batchOpts())}]:[])],u,id?"Save changes":"Create account",{ok:id?"Account updated":"Account created",close:1}))}
  if(kind==="enroll"){const u=uBy(id),have=db.enrollments.filter(e=>e.studentId===id).map(e=>e.batchId),opts=batchOpts().filter(o=>!have.includes(o[0]));
    return modal(`Enrol ${esc(u.name)}`,opts.length?apiForm("enroll",[{n:"studentId",t:"hidden",v:id},{n:"batchId",l:"Batch",t:"select",o:opts,full:1}],{},"Enrol student",{ok:"Student enrolled",close:1}):empty("This student is already in every open batch. Create a new batch first.","users"))}
  if(kind==="batch"){const x=id?bBy(id):{};
    return modal(id?`Edit ${esc(x.name)}`:"New batch",apiForm("saveBatch",[{n:"id",t:"hidden",v:id||""},{n:"courseId",l:"Program",t:"select",o:courseOpts(),full:1},{n:"facultyId",l:"Faculty",t:"select",o:[["","Assign later"]].concat(db.users.filter(u=>u.role==="faculty"&&u.status==="active").map(u=>[u.id,u.name]))},{n:"kind",l:"Batch type",t:"select",o:[["Weekday","Weekday"],["Weekend","Weekend"],["Fast-track","Fast-track"]]},
      {n:"days",l:"Class days",t:"days",v:"Mon,Tue,Wed,Thu,Fri",full:1},{n:"startTime",l:"Start time",t:"time",v:"19:00"},{n:"endTime",l:"End time",t:"time",v:"21:00"},{n:"startDate",l:"Start date",t:"date",v:today()},{n:"endDate",l:"End date (optional)",t:"date"},
      {n:"mode",l:"Mode",t:"select",o:[["Classroom (Puducherry) & online","Classroom (Puducherry) & online"],["Classroom (Villupuram) & online","Classroom (Villupuram) & online"],["Classroom (Puducherry)","Classroom (Puducherry)"],["Classroom (Villupuram)","Classroom (Villupuram)"],["Online","Online"]]},{n:"status",l:"Status",t:"select",o:[["active","Active"],["upcoming","Upcoming"],["completed","Completed"]]},
      {n:"meetingLink",l:"Meeting link (Zoom / Google Meet)",t:"url",ph:"https://zoom.us/j/…",full:1},{n:"meetingInfo",l:"Meeting ID / passcode / note",ph:"Meeting ID 123 456 7890 · Passcode ARIVU",full:1},{n:"name",l:"Batch name (optional)",ph:"Auto, e.g. MLOPS-Oct26-WD"}],x,id?"Save batch":"Create batch",{ok:id?"Batch updated":"Batch created",close:1}),true)}
  if(kind==="roster"){const x=bBy(id),en=enrolled(id),others=db.users.filter(u=>u.role==="student"&&u.status==="active"&&!en.some(e=>e.studentId===u.id));
    return modal(`${esc(x.name)} · students`,`<div class="box" style="box-shadow:none">${en.length?en.map(e=>`<div class="trow2"><div><b>${esc(uBy(e.studentId)?.name||e.studentId)}</b><small>${esc(uBy(e.studentId)?.studentCode||"")} · ${+e.progress||0}% · ${e.status}</small></div><button class="btn btn-line btn-sm" data-call="saveEnrollment" data-args="${jarg({id:e.id,status:"removed"})}" data-confirm="Remove from batch?" data-ok="Removed from batch">Remove</button></div>`).join(""):empty("No students yet.","users")}</div>
      ${others.length?apiForm("enroll",[{n:"batchId",t:"hidden",v:id},{n:"studentId",l:"Add a student",t:"select",o:others.map(u=>[u.id,`${u.name} · ${u.studentCode}`]),full:1}],{},"Add to batch",{ok:"Student added"}):`<p class="srcs">Add new students from the Students tab.</p>`}`,true)}
  if(kind==="recording"){const r=id?db.recordings.find(x=>x.id===id):{};
    return modal(id?"Edit recording":"Add class recording",apiForm("saveRecording",[{n:"id",t:"hidden",v:id||""},{n:"batchId",l:"Batch",t:"select",o:batchOpts(),full:1},{n:"title",l:"Title",ph:"e.g. Power Query: merging sources",full:1},{n:"date",l:"Class date",t:"date",v:today()},{n:"module",l:"Module number (optional)",t:"number",min:1,ph:"e.g. 3"},
      {n:"url",l:"Google Drive / YouTube (unlisted) link",t:"url",ph:"https://drive.google.com/file/d/…/view",full:1,help:"Drive: share as Anyone with the link (Viewer) and turn off downloads for viewers."}],Object.assign({},r,{module:r.module!==undefined&&r.module!==""?+r.module+1:""}),id?"Save":"Add recording",{ok:"Recording saved",close:1}))}
  if(kind==="note"){const n=id?db.notes.find(x=>x.id===id):{};
    return modal(id?"Edit notes":"Add notes or materials",apiForm("saveNote",[{n:"id",t:"hidden",v:id||""},{n:"batchId",l:"Batch",t:"select",o:batchOpts(),full:1},{n:"title",l:"Title",full:1},{n:"kind",l:"Type",t:"select",o:[["Notes","Notes"],["Assignment","Assignment"],["Dataset","Dataset"],["Slides","Slides"],["Reference","Reference"]]},{n:"date",l:"Date",t:"date",v:today()},{n:"url",l:"Google Drive link",t:"url",full:1}],n,id?"Save":"Add",{ok:"Notes saved",close:1}))}
  if(kind==="event")return modal("Add holiday or notice",apiForm("saveEvent",[{n:"type",l:"Type",t:"select",o:[["holiday","Holiday (no classes)"],["announcement","Notice"],["class-off","Class cancelled"],["extra-class","Extra class"],["exam","Assessment"]]},{n:"batchId",l:"Applies to",t:"select",o:batchOpts(true)},{n:"title",l:"Title",ph:"e.g. Pongal holiday",full:1},{n:"date",l:"Date",t:"date",v:today()},{n:"endDate",l:"End date (optional)",t:"date"},{n:"details",l:"Details",t:"textarea",full:1}],{},"Publish",{ok:"Published",close:1}));
  if(kind==="cert"){const opts=db.enrollments.filter(e=>e.status!=="removed").map(e=>[e.id,`${uBy(e.studentId)?.name||e.studentId} · ${cTitle(e.courseId)} · ${bBy(e.batchId)?.name||""}${e.status==="completed"?" ✓":""}`]);
    setTimeout(certModOpts,0);return modal("Issue certificate",opts.length?apiForm("issueCertificate",[{n:"enrollmentId",l:"Student & program",t:"select",o:opts,full:1},{n:"module",l:"Certificate for",t:"select",o:[["","Full program certificate"]],full:1},{n:"grade",l:"Grade",t:"select",o:[["Distinction","Distinction"],["First class","First class"],["Merit","Merit"],["Pass","Pass"],["","No grade"]]},{n:"issueDate",l:"Issue date",t:"date",v:today()}],{},"Issue certificate",{close:1})+`<p class="srcs">Choose the full program certificate, or a certificate for one completed module (course) of the program. Each gets its own number. Issuing the full program certificate marks the enrolment as completed. The student can download it right away, and anyone can verify the number on the website.</p>`:empty("No enrolled students yet.","award"))}
}

/* ---- Pages ---- */
const TABS={
  student:[["home","Dashboard","spark"],["classes","Classes & timings","calendar"],["attendance","Attendance","check"],["recordings","Recordings","video"],["notes","Notes","book"],["progress","Topics & progress","chart"],["certificates","Certificates","award"],["profile","Profile","mentor"]],
  faculty:[["home","Dashboard","spark"],["attendance","Mark attendance","check"],["topics","Topics covered","book"],["progress","Student progress","chart"],["syllabus","Syllabus","layers"],["notices","Notices","megaphone"],["leave","Leave","calendar"],["profile","Profile","mentor"]],
  admin:[["home","Overview","spark"],["leads","Leads","megaphone"],["students","Students","users"],["faculty","Faculty","mentor"],["batches","Batches","calendar"],["content","Recordings & notes","video"],["attendance","Attendance","check"],["progress","Progress & topics","chart"],["notices","Holidays & notices","pin"],["leave","Leave requests","briefcase"],["certificates","Certificates","award"],["photos","Site photos","monitor"],["profile","Profile","shield"]]
};
function pagePortal(){
  if(PORTAL_OFF)return pageSignin();
  if(!state.db)return pageSignin();
  const me=state.db.me,tabs=TABS[me.role],t=tabs.some(x=>x[0]===state.ptab)?state.ptab:"home";state.ptab=t;
  const body=me.role==="admin"?vAdmin(t):me.role==="faculty"?vFaculty(t):vStudent(t);
  return`<main class="pm"><div class="wrap portal"><nav class="tabs" aria-label="${me.role} menu">
    <div class="ucard"><span class="av">${initials(me.name)}</span><div><b>${esc(me.name)}</b><small>${{admin:"Administrator",faculty:"Faculty",student:"Student"}[me.role]}${me.studentCode?" · "+esc(me.studentCode):""}</small></div></div>
    ${tabs.map(([k,v,ic])=>`<button data-tab="${k}" aria-current="${t===k}">${I(ic)}<span>${v}</span></button>`).join("")}
    <button data-act="logout" class="tlogout">${I("arrowR")}<span>Log out</span></button></nav>
  <section class="panel">${DEMO?`<div class="demo-banner">${I("spark")}<span><b>Preview mode.</b> This portal runs on sample data here. On your live site it reads and writes your Google Sheet.</span></div>`:""}${body}</section></div></main>`;
}
function pageSignin(){
  return`<div class="wrap"><div class="authwrap">
    <div class="auth-art">${logoSVG(58)}<span class="eyebrow" style="color:#ffb38f">Arivu portal</span><h2>One login for students, faculty and admin</h2>
      <ul class="auth-list"><li>${I("calendar")}Class timings and meeting links</li><li>${I("check")}Attendance and progress</li><li>${I("video")}Class recordings and notes</li><li>${I("award")}Download your certificate</li></ul><p>Accounts are created by the institute. There's no public sign-up.</p></div>
    <form class="auth pform" data-api="login" novalidate>
      <h1 style="font-size:32px;color:var(--ink)">Log in</h1>
      ${PORTAL_OFF?`<div class="notice"><b>The portal is being set up.</b> Please check back soon, or contact the institute.</div>`:""}
      <div class="field"><label for="se">Email</label><input id="se" name="email" type="email" autocomplete="username" ${DEMO?'value="priya@example.com"':""}></div>
      <div class="field"><label for="sp">Password</label><input id="sp" name="password" type="password" autocomplete="current-password" ${DEMO?'value="student123"':""}></div>
      <div class="formerr" role="alert" hidden></div>
      <button class="btn btn-flame" type="submit" ${PORTAL_OFF?"disabled":""}>Log in ${ARROW}</button>
      <div class="notice"><b>Forgot your password?</b> Ask the institute office to reset it.</div>
      ${DEMO?`<div class="notice"><b>Preview logins</b> (sample data)<div class="demo-logins">${[["Student","priya@example.com","student123"],["Faculty","faculty@arivu.in","faculty123"],["Admin","admin@arivu.in","admin123"]].map(([r,e,p])=>`<button type="button" class="btn btn-line btn-sm" data-demo="${e}|${p}">${r}</button>`).join("")}</div></div>`:""}
    </form></div></div>`;
}
function pageVerify(){
  const id=state.verifyId||"";
  return phead("Certificate verification","Verify an Arivu certificate","Enter the certificate number printed at the bottom of the certificate.")+
  `<section class="block soft" style="padding-top:48px"><div class="wrap" style="max-width:760px">
    <form class="form" id="verifyForm" novalidate><div class="field"><label for="vf">Certificate number</label><input id="vf" value="${esc(id)}" placeholder="ARV-26-PBI-0001" autocomplete="off"></div><button class="btn btn-flame" type="submit" style="justify-self:start">Verify ${ARROW}</button></form>
    <div id="vres" aria-live="polite"></div>
  </div></section>`;
}
async function doVerify(no){
  const box=$("#vres");if(!box)return;no=String(no||"").trim();if(!no)return;
  box.innerHTML=`<div class="box" style="margin-top:16px">Checking…</div>`;
  try{
    if(PORTAL_OFF)throw new Error("Verification will be available once the portal is connected.");
    const r=await api("verify",{certNo:no}),c=r.cert,cr=c&&course(c.courseId);
    box.innerHTML=!r.found?`<div class="box vres bad">${I("shield")}<div><b>No certificate found</b><p>Check the number and try again. Contact the institute if you think this is a mistake.</p></div></div>`:
      `<div class="box vres ${c.status==="issued"?"good":"bad"}">${I(c.status==="issued"?"check":"shield")}<div><b>${c.status==="issued"?"Valid certificate":"This certificate has been revoked"}</b>
      <dl><dt>Name</dt><dd>${esc(c.name)}</dd>${c.module?`<dt>Course</dt><dd>${esc(c.module)}</dd>`:""}<dt>Program</dt><dd>${esc(cr?cr.title:c.courseId)}</dd><dt>Issued</dt><dd>${fDate(c.issueDate)}</dd>${c.grade?`<dt>Grade</dt><dd>${esc(c.grade)}</dd>`:""}<dt>Certificate No.</dt><dd class="mono">${esc(c.certNo)}</dd></dl>
      <p>Issued by Arivu Institute of AI &amp; Analytics in collaboration with SRM Infotech, Pondicherry.</p></div></div>`;
  }catch(e){box.innerHTML=`<div class="box vres bad">${I("shield")}<div><b>Couldn't check right now</b><p>${esc(e.message)}</p></div></div>`}
}

/* ---------- Pages ---------- */
let discovery;
let localizeCatalog=()=>{};
function pageHome(){
  return `
  <section class="academy" aria-labelledby="academy-title">
    <div class="wrap academy-grid">
      <div class="academy-copy">
        <div class="academy-location">Pondicherry &amp; Villupuram</div>
        ${isoChip()}
        <h1 id="academy-title">Build a career in <span>AI &amp; Data Science</span></h1>
        <p>Learn in English or Tamil, online or in class. Build real projects with industry mentors and get support for your first interview.</p>
        <div class="academy-actions">
          <button data-go="programs">Explore courses ${ARROW}</button>
          <button data-act="enq">Book a free demo</button>
        </div>
        <button class="academy-quiz" data-qz="1">${I("target")} <span>Find my course in 5 questions</span> →</button>
      </div>
      <div class="spotlight" role="group" aria-label="Featured programs">
        <canvas id="network-view" tabindex="0" role="img" aria-label="Interactive 3D network. Drag or use arrow keys to rotate."></canvas>
        <div class="net-settings"><button id="net-play" hidden>Pause</button><button id="net-view">3D view</button></div>
        <div class="spot-content" aria-live="polite" aria-atomic="true">${spotlightContent()}</div>
        <div class="spot-controls">
          <button data-hs="prev" aria-label="Previous program">←</button>
          <button data-hs="next" aria-label="Next program">→</button>
        </div>
      </div>
    </div>
  </section>
  <div class="wrap paths">
    ${discovery.actions()}
    <div class="path-head"><h2>Explore career paths</h2><button data-go="programs">All programs →</button></div>
    <div class="become">
      ${["aie","da","mlops","scm"].map(id=>{const c=course(id);return `<button class="bcard" data-course="${id}"><img src="/img/${c.img}.webp" alt=""><span><small>${dur(c)}</small><b>${esc(c.short)}</b></span><span class="go" aria-hidden="true">→</span></button>`}).join("")}
    </div>
  </div>
  ${employerWall()}
  ${discovery.showcase()}
  <section class="block home-answers"><div class="wrap faqgrid">
    <div class="home-help">
      <h2>Frequently asked questions</h2>
      <p>Need help choosing a course? Talk to a counsellor or try a class for free.</p>
      <button class="btn btn-navy" data-act="enq">Book a free demo ${ARROW}</button>
      <nav aria-label="Student resources">
        <button data-go="placements">Placement support</button>
        <button data-track="lang">Languages &amp; IELTS</button>
        <a href="/guides/">Free guides</a>
      </nav>
    </div>
    ${faqHTML(HOME_FAQ)}
  </div></section>`;
}
function pagePrograms(){
  return phead("Programs",`${COURSES.length} programs for the jobs that are hiring`,"From MLOps and Full-Stack AI to data, supply chain, digital marketing and languages. Every program runs 5 weeks to 8 months, with live classes, recordings, hands-on labs and a downloadable brochure.")+
  `<section class="block soft" style="padding-top:48px"><div class="wrap">
    ${discovery.actions()}
    <form class="search" id="psearch" role="search"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><input id="q" type="search" placeholder="Search a program, tool or topic" value="${esc(state.q)}" aria-label="Search programs"></form>
    <div id="catalog">${catalogHTML()}</div>
  </div></section>
  <div class="wrap schedule-list"><details>
    <summary>Programs and estimated starts</summary>
    <p>Weekday and weekend batches run online and in class. Confirm your start date with admissions.</p>
    ${batchTable(COURSES)}
  </details></div>${CTA}`;
}
function pageTrainers(){
  return phead("Our trainers","Working professionals who teach what they do","Every Arivu trainer works in the field they teach and brings real industry projects into class.")+
  `<section class="block soft" style="padding-top:56px"><div class="wrap"><div class="trs full">${Object.keys(TRAINERS).map(k=>trainerCard(k,true)).join("")}</div></div></section>${CTA}`;
}
function pagePlacements(){
  return phead("Placements","100% placement support. 100+ students placed.","We stay with you from your first class to your first offer, with interview preparation and referrals to our placement network.")+
  `<section class="block" style="padding-block:56px 40px"><div class="wrap">${STATS}<div class="uae" style="margin-top:22px"><span class="uae-f" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div><b>Placement support in India &amp; UAE</b><span>Tie-ups with companies in the UAE are in progress, to open Gulf job opportunities for our students.</span></div></div></div></section>
  <section class="block soft"><div class="wrap"><div class="sechead reveal"><div><span class="eyebrow">Partners</span><h2>Who we work with</h2></div></div>${PARTNERS()}</div></section>
  <section class="block"><div class="wrap">
    <div class="sechead reveal"><div><span class="eyebrow">Placement process</span><h2>How we get you hired</h2></div></div>
    <div class="steps">
      <div class="step reveal"><span class="n">01</span><h3>Resume &amp; profile</h3><p>One-to-one resume, LinkedIn and GitHub or portfolio reviews.</p></div>
      <div class="step reveal"><span class="n">02</span><h3>Mock interviews</h3><p>Technical rounds with trainers and HR rounds with feedback.</p></div>
      <div class="step reveal"><span class="n">03</span><h3>Referrals</h3><p>Introductions to roles at our 100+ placement partners.</p></div>
      <div class="step reveal"><span class="n">04</span><h3>After you're hired</h3><p>Support continues for your first months on the job.</p></div>
    </div></div></section>
  ${employerWall()}
  <section class="block soft"><div class="wrap">
    <div class="sechead reveal"><div><span class="eyebrow">Jobs &amp; salaries</span><h2>Where these skills take you</h2></div></div>
    <div class="bento">
      <div class="tile t-a reveal"><h3>Fastest-growing jobs to 2030</h3>
        <ol class="rank">
          <li><span class="n">1</span><div><b>Big Data Specialists</b><small>Data Engineering with Spark, Databricks &amp; AWS</small></div></li>
          <li><span class="n">2</span><div><b>FinTech Engineers</b><small>Data Science &amp; ML · Data Engineering</small></div></li>
          <li><span class="n">3</span><div><b>AI &amp; Machine Learning Specialists</b><small>Full-Stack AI · GenAI · Agentic AI · MLOps</small></div></li>
          <li><span class="n">4</span><div><b>Software &amp; Application Developers</b><small>DevOps on AWS · GenAI Developer</small></div></li>
          <li><span class="n">5</span><div><b>Security Management Specialists</b><small>AWS Cloud Architect (IAM &amp; security)</small></div></li>
        </ol>
        <div class="src">Ranking: <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/" target="_blank" rel="noopener">WEF Future of Jobs Report 2025</a>. Course mapping is ours.</div></div>
      <div class="tile t-b reveal"><h3>What data roles pay in India</h3><p style="margin:0;color:var(--muted)">Typical salary ranges by experience, 2026</p>${salarySVG()}
        <div class="legend"><span><i style="background:#ff6a2b"></i>Data Analyst</span><span><i style="background:#1f4ae0"></i>Data Scientist</span></div>
        <div class="src">Sources: <a href="https://futurense.com/blog/data-analytics-salary-in-india" target="_blank" rel="noopener">Futurense</a> · <a href="https://www.analytixlabs.co.in/data-scientist-salary/" target="_blank" rel="noopener">AnalytixLabs</a>. Pay varies by city, company and skills.</div></div>
    </div>${MARKET}</div></section>${CTA}`;
}
function pageAbout(){
  return phead("About Arivu","Knowledge that turns into careers","Arivu is a Puducherry and Villupuram training institute run by working professionals, and the first in the region to introduce MLOps, Full-Stack AI and Supply Chain Analytics with real-world projects.")+
  `<section class="block"><div class="wrap about-grid">
    <div class="reveal"><div class="tamilbig">அறிவு</div><p style="color:var(--muted);font-size:18px;margin-top:16px">Arivu means knowledge in Tamil. Our team has taught 10,000+ students and working professionals in AI, data and analytics, and 100+ have been placed in jobs.</p></div>
    <div class="reveal values">
      <div class="wc"><div class="ic">${I("wrench")}</div><h3>Real over theory</h3><p>Every concept is taught through a real industry problem, with a hands-on lab in every module.</p></div>
      <div class="wc"><div class="ic">${I("lang")}</div><h3>Teach in your language</h3><p>English and Tamil in class, English for interviews.</p></div>
      <div class="wc"><div class="ic">${I("briefcase")}</div><h3>Stay till you're hired</h3><p>Placement support doesn't end with the last class.</p></div>
    </div>
  </div></section>
  ${isoSection()}
  <section class="block" style="padding-top:0"><div class="wrap">${FIRST}</div></section>
  <section class="block soft"><div class="wrap">
    <div class="sechead reveal"><div><span class="eyebrow">Real-world projects</span><h2>Projects you'll build with us</h2></div></div>
    <div class="gallery">${GALLERY.map((g,i)=>`<figure class="gi g${i} reveal">${pic(g.k,{...g.c,title:g.t})}<figcaption>${esc(g.t)}<small>${esc(g.s)}</small></figcaption></figure>`).join("")}</div>
  </div></section><section class="block"><div class="wrap">${FEAT()}</div></section>${CTA}`;
}
function pageContact(){
  const cards=[...CONFIG.campuses.map(([n,a,m])=>["pin",n,esc(a)+(m?`<br><a class="maplink" href="${m}" target="_blank" rel="noopener">${I("pin")} Get directions on Google Maps</a>`:"")]),["monitor","Learn online","Every program runs live online, with recordings in your dashboard."]];
  if(CONFIG.phone)cards.push(["phone","Call us",`<a href="tel:${esc(CONFIG.phone.replace(/\s/g,""))}">${esc(CONFIG.phone)}</a>`]);
  if(CONFIG.email)cards.push(["mail","Email",`<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`]);
  cards.push(["star","Google",`<a href="${CONFIG.maps}" target="_blank" rel="noopener">See us on Google Maps</a>${CONFIG.gbpReview?`<br><a href="${CONFIG.gbpReview}" target="_blank" rel="noopener">Write a Google review</a>`:""}`]);
  if(CONFIG.udyam)cards.push(["shield","MSME registered",`Udyam Registration No. <b>${esc(CONFIG.udyam)}</b>, Government of India MSME portal`]);
  if(CONFIG.iso)cards.push(["award",CONFIG.iso.std+" certified",`Quality Management System, Cert. No. <b>${esc(CONFIG.iso.no)}</b><br><a href="#" data-iso="1">View our ISO certificate</a>`]);
  if(waLink())cards.push(["whatsapp","WhatsApp",`<a href="${waLink()}" target="_blank" rel="noopener">Chat with a counsellor</a>`]);
  return phead("Contact","Let's plan your next step","Tell us what you want to learn. A counsellor will reply within one working day with batch timings and a free demo slot.")+
  `<section class="block soft" style="padding-top:56px"><div class="wrap contact">
    <form class="form reveal" id="contactForm" novalidate>
      <h2 style="font-size:28px;color:var(--ink)">Send us a message</h2>
      <div class="fg2"><div class="field" id="cf-name"><label for="cf-n">Full name</label><input id="cf-n" autocomplete="name"><span class="msg"></span></div>
      <div class="field" id="cf-phone"><label for="cf-p">WhatsApp number</label><div class="phone"><span>+91</span><input id="cf-p" inputmode="numeric" maxlength="10" autocomplete="tel-national"></div><span class="msg"></span></div></div>
      <div class="fg2"><div class="field" id="cf-email"><label for="cf-e">Email</label><input id="cf-e" type="email" autocomplete="email"><span class="msg"></span></div>
      <div class="field"><label for="cf-c">Program</label><select id="cf-c">${COURSES.map(c=>`<option value="${c.id}">${esc(c.title)}</option>`).join("")}</select></div></div>
      <div class="fg2"><div class="field"><label for="cf-loc">Preferred campus</label><select id="cf-loc"><option>Villupuram</option><option>Puducherry</option><option>Online</option></select></div>
      <div class="field"><label for="cf-b">Preferred batch</label><select id="cf-b"><option>Weekday</option><option>Weekend</option></select></div></div>
      <div class="field"><label for="cf-m">Message</label><textarea id="cf-m" placeholder="Your background, preferred timing, any questions"></textarea></div>
      <button class="btn btn-flame" type="submit" style="justify-self:start">Send message ${ARROW}</button>
    </form>
    <div class="values">${cards.map(([ic,h,p])=>`<div class="wc reveal"><div class="ic">${I(ic)}</div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
  </div></section>`;
}
function pageCourse(){
  const c=course(state.courseId),t=TRACKS[c.track],un=state.unlocked[c.id],sal=["ds","da"].includes(c.track)||c.id==="aie",tr=c.trainer&&TRAINERS[c.trainer],bs=batches(c),nb=bs[0],lang=c.track==="lang";
  const secs=[["ov","Overview"],["cur","Curriculum"],["proj","Projects"],["cert","Certificate"],["bat","Batches"],["faq","FAQ"]];
  const related=[...COURSES.filter(x=>x.track===c.track&&x.id!==c.id),...COURSES.filter(x=>x.flag&&x.track!==c.track&&x.id!==c.id)].slice(0,3);
  return `<section class="dhero"><div class="wrap">
    <div><button class="crumb" data-go="programs">← All programs</button><span class="eyebrow" style="color:#ffcf8a">${c.flag==="First in region"?I("trophy")+" First in Pondicherry &amp; Villupuram · ":""}${t.name}</span>
      <h1>${esc(c.title)}</h1><p class="lede">${esc(c.blurb)}</p>
      <div class="dfacts"><div><span>Duration</span><b>${dur(c)}</b></div><div><span>Live hours</span><b>${c.hours} hrs</b></div><div><span>Level</span><b>${c.level==="Beginner to advanced"?"Beginner+":esc(c.level)}</b></div><div><span>Next batch</span><b>${fmtD(nb.t,{day:"numeric",month:"short"})}</b></div></div>
      <div class="ctas" style="margin-top:24px"><button class="btn btn-flame" data-brochure="${c.id}">${I("download")} Download brochure</button><button class="btn btn-ghost" data-enq="${c.id}">Book a free demo</button></div></div>
    <div class="dbanner">${pic("c:"+c.id,c)}${c.img&&!state.photos["c:"+c.id]?`<div class="mini-mock">${mock(c)}</div>`:""}</div>
  </div></section>
  <nav class="subnav" aria-label="On this page"><div class="wrap">${secs.map(([id,l],i)=>`<button data-jump="${id}" aria-current="${i===0}">${l}</button>`).join("")}<button class="btn btn-flame btn-sm sn-cta" data-brochure="${c.id}">${I("download")} Brochure</button></div></nav>
  <div class="wrap detail">
    <div style="min-width:0">
      <section class="csec" id="sec-ov">
        <span class="eyebrow">Overview</span><h2 class="ch2">What you'll be able to do</h2>
        <div class="gain">${c.gain.map(g=>`<div>${I("check")}<span>${esc(g)}</span></div>`).join("")}</div>
        <div class="whogrid">
          <div class="box"><h3>${I("users")} Who this is for</h3><ul class="incl">${c.who.map(w=>`<li>${esc(w)}</li>`).join("")}</ul></div>
          <div class="box"><h3>${I("target")} Before you join</h3><p>${esc(c.pre)}</p><h3 style="margin-top:18px">${I("briefcase")} ${lang?"Helps you with":"Roles this leads to"}</h3><p class="roles">${t.out}</p></div>
        </div>
        <h3 class="ch3">${lang?"What you'll practise":"Tools and technologies"}</h3><div class="tools">${c.tools.map(x=>`<span>${esc(x)}</span>`).join("")}</div>
        ${sal?`<div class="tile"><h3>Salary outlook in India</h3>${salarySVG()}<div class="src">Sources: Futurense and AnalytixLabs, 2026. Pay varies by city and company.</div></div>`:""}
      </section>
      <section class="csec" id="sec-cur">
        <span class="eyebrow">Curriculum</span><div class="curhead"><h2 class="ch2">${c.modules.length} modules · ${c.hours} live hours</h2><button class="btn btn-line btn-sm" data-act="expand">Expand all</button></div>
        <div class="cstats"><div><b>${dur(c)}</b><span>program length</span></div><div><b>${c.hours}</b><span>live hours</span></div><div><b>${c.modules.length}</b><span>${lang?"practice tasks":"hands-on labs"}</span></div><div><b>${c.projects.length}</b><span>portfolio projects</span></div></div>
        ${c.modules.map((m,i)=>`<details class="module"${i===0?" open":""}><summary><span class="n">${String(i+1).padStart(2,"0")}</span><span class="mt">${esc(m[0])}</span><span class="hrs">${m[1]} hrs</span></summary><div class="mbody"><ul>${m[2].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${m[3]?`<div class="lab">${I("flask")}<span><b>${lang?"Practice":"Hands-on lab"}:</b> ${esc(m[3])}</span></div>`:""}</div></details>`).join("")}
      </section>
      <section class="csec" id="sec-proj">
        <span class="eyebrow">Projects</span><h2 class="ch2">Projects for your portfolio</h2>
        <div class="projs">${c.projects.map((p,i)=>`<div class="pj" style="--c:${t.color}"><span class="n">PROJECT ${String(i+1).padStart(2,"0")}</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>`).join("")}</div>
      </section>
      <section class="csec" id="sec-cert">
        <span class="eyebrow">Certificate</span><h2 class="ch2">Earn your Arivu certificate</h2>
        <div class="certwrap"><div><button class="certimg" data-pa="sampleCert" data-id="${c.id}" aria-label="Open the sample certificate"><img data-cert="${c.id}" alt="Sample Arivu certificate for ${esc(c.title)}, in collaboration with SRM Infotech" width="2000" height="1414"></button><div class="row" style="justify-content:flex-start;margin-top:12px"><button class="btn btn-flame btn-sm" data-pa="sampleCert" data-id="${c.id}">${I("download")} View &amp; download sample</button><button class="btn btn-line btn-sm" data-go="verify">${I("shield")} Verify a certificate</button></div><p class="certnote">Sample certificate. Your name, certificate number and issue date are added when the institute issues yours.</p></div>
          <ul class="incl"><li>In collaboration with SRM Infotech, Pondicherry</li>${CONFIG.iso?`<li>Issued by an ${CONFIG.iso.std} certified institute</li>`:""}<li>Unique certificate number employers can verify online</li><li>Download it as a PDF from your student portal</li><li>${lang?"Level-wise progress report":"Internship certificate"} as well</li><li>Awarded after assessments and the ${lang?"final test":"capstone"}, with 75% attendance</li></ul></div>
      </section>
      <section class="csec" id="sec-bat">
        <span class="eyebrow">Batches</span><h2 class="ch2">Upcoming batches</h2>
        <div class="box tablewrap btable"><table><thead><tr><th>Starts</th><th>Batch</th><th>Schedule</th><th><span class="sr">Action</span></th></tr></thead><tbody>
          ${bs.map(b=>`<tr><td data-l="Starts"><b>${fmtD(b.t,{weekday:"short",day:"numeric",month:"short",year:"numeric"})}</b></td><td>${b.kind} batch</td><td>${sched(c,b.kind)}</td><td><button class="btn btn-line btn-sm" data-enq="${c.id}">Request a demo</button></td></tr>`).join("")}
        </tbody></table></div>
        <p class="srcs">Every batch runs in the classroom at Puducherry and Villupuram and live online. New batches start every month; weekday batches have morning and evening slots.</p>
      </section>
      <section class="csec" id="sec-faq">
        <span class="eyebrow">FAQ</span><h2 class="ch2">Questions about this program</h2>
        ${faqHTML(courseFAQ(c))}
      </section>
    </div>
    <aside class="side">
      <span class="eyebrow">Next batch</span>
      <h3 style="font-size:22px;color:var(--ink)">${fmtD(nb.t,{weekday:"long",day:"numeric",month:"long"})}</h3>
      <p style="margin:-8px 0 0;color:var(--muted);font-size:14px">${nb.kind} batch · ${sched(c,nb.kind)}</p>
      ${tr?`<div class="trow" style="--c:${tr.c}"><span class="mini">${state.photos["t:"+c.trainer]?`<img src="${state.photos["t:"+c.trainer]}" alt="">`:`${tr.init}${NOPIC.has(c.trainer)?"":`<img src="/img/trainer-${c.trainer}.jpg" alt="" onerror="NOPIC.add('${c.trainer}');this.remove()">`}`}</span><div><b>${esc(tr.name)}</b><div style="font-size:13px;color:var(--muted)">${esc(tr.role)}</div></div></div>`:""}
      <ul class="incl">${["Online & offline sessions","One-to-one mentor","Real-world industry projects","Training with internship","Globally recognised certificate","100% placement support","Every session recorded"].map(x=>`<li>${x}</li>`).join("")}</ul>
      ${un?`<div class="unlocked"><b>Brochure unlocked.</b> Our counsellor will also share it on WhatsApp +91 ${esc(un.phone)}.</div><button class="btn btn-line" data-brochure="${c.id}">View brochure again</button>`:`<button class="btn btn-flame" data-brochure="${c.id}">${I("download")} Download brochure</button>`}
      <button class="btn btn-navy" data-enq="${c.id}">Book a free demo class</button>
    </aside>
  </div>
  <section class="block soft"><div class="wrap">
    <div class="sechead reveal"><div><span class="eyebrow">Keep exploring</span><h2>Related programs</h2></div><button class="btn btn-line" data-go="programs">All programs ${ARROW}</button></div>
    <div class="grid">${related.map(card).join("")}</div>
  </div></section>`;
}
function leadModal(c){
  return `<div class="backdrop" data-close><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mh">
    <div class="mart">${pic("c:"+c.id,c)}</div>
    <h2 id="mh">Get the ${esc(c.title)} brochure</h2>
    <p style="margin:0;color:var(--muted)">Full syllabus with ${c.modules.length} modules, ${c.hours} live hours, labs, projects and batch dates. It opens right away, and a counsellor will share a copy on WhatsApp.</p>
    <form id="leadForm" novalidate class="panel" style="gap:12px">
      <div class="field" id="f-name"><label for="ln">Full name</label><input id="ln" autocomplete="name"><span class="msg"></span></div>
      <div class="field" id="f-email"><label for="le">Email</label><input id="le" type="email" autocomplete="email"><span class="msg"></span></div>
      <div class="field" id="f-phone"><label for="lp">WhatsApp number</label><div class="phone"><span>+91</span><input id="lp" inputmode="numeric" maxlength="10" autocomplete="tel-national"></div><span class="msg"></span></div>
      <div class="row"><button type="button" class="btn btn-line" data-close-btn>Cancel</button><button class="btn btn-flame" type="submit">Get brochure ${ARROW}</button></div>
    </form></div></div>`;
}
function brochure(c){
  const bs=batches(c),lang=c.track==="lang",site=CONFIG.siteUrl.replace(/^https?:\/\//,"").replace(/\/$/,"");
  return `<div class="backdrop" data-close><div class="modal bro" role="dialog" aria-modal="true" aria-labelledby="sh">
    <div class="bro-head"><span class="bro-logo">${logoSVG(40)}<span><b>Arivu Institute of AI &amp; Analytics</b><small>Program brochure</small></span></span><button class="xbtn noprint" data-close-btn aria-label="Close">✕</button></div>
    <div class="mart">${pic("c:"+c.id,c)}</div>
    <h2 id="sh">${esc(c.title)}</h2>
    <div class="bro-facts"><span>${I("calendar")}${dur(c)}</span><span>${I("clock")}${c.hours} live hours</span><span>${I("level")}${esc(c.level)}</span><span>${I("monitor")}Classroom &amp; online</span>${c.track!=="lang"?`<span>${I("award")}${certCount(c)} certificates</span>`:""}</div>${feeHTML(c,"bro-fee")}
    <p>${esc(c.blurb)}</p>
    <div class="bro-2"><div><h4>Who it's for</h4><ul>${c.who.map(w=>`<li>${esc(w)}</li>`).join("")}</ul></div><div><h4>Before you join</h4><p>${esc(c.pre)}</p><h4 style="margin-top:12px">${lang?"Helps you with":"Career roles"}</h4><p>${TRACKS[c.track].out}</p></div></div>
    <h4>What you'll be able to do</h4><ul class="bro-gain">${c.gain.map(g=>`<li>${esc(g)}</li>`).join("")}</ul>
    <h4>Curriculum · ${c.modules.length} modules · ${c.hours} hours</h4>
    ${c.modules.map((m,i)=>`<div class="bm"><b>Module ${i+1}: ${esc(m[0])}</b><span class="h">${m[1]} hrs</span><p>${m[2].map(esc).join(" · ")}</p>${m[3]?`<p class="bl"><b>${lang?"Practice":"Lab"}:</b> ${esc(m[3])}</p>`:""}</div>`).join("")}
    <h4>Portfolio projects</h4><ul>${c.projects.map(p=>`<li><b>${esc(p[0])}</b>: ${esc(p[1])}</li>`).join("")}</ul>
    <h4>${lang?"Skills practised":"Tools and technologies"}</h4><p>${c.tools.map(esc).join(" · ")}</p>
    <h4>Upcoming batches</h4><ul>${bs.map(b=>`<li>${fmtD(b.t,{weekday:"long",day:"numeric",month:"long",year:"numeric"})} · ${b.kind} batch · ${sched(c,b.kind)}</li>`).join("")}</ul>
    <h4>Every program includes</h4><p>${FEATURES.map(f=>f[1]).join(" · ")}</p>
    <p class="bro-foot">Puducherry · Villupuram · Online${CONFIG.phone?" · "+esc(CONFIG.phone):""}${CONFIG.email?" · "+esc(CONFIG.email):""} · ${esc(site)}${CONFIG.udyam?" · MSME Udyam "+esc(CONFIG.udyam):""}${CONFIG.iso?" · "+CONFIG.iso.std+" certified":""}</p>
    ${LIVE?"":`<p class="notice noprint">On the live site a Download PDF button appears here. Downloads are turned off in this preview.</p>`}
    <div class="row noprint">${LIVE?`<button class="btn btn-flame" data-act="print">${I("download")} Download PDF</button>`:""}${waLink()?`<a class="btn btn-line" href="${waLink("Hi Arivu, please share the "+c.title+" brochure and batch details.")}" target="_blank" rel="noopener">${I("whatsapp")} WhatsApp us</a>`:""}<button class="btn btn-navy" data-close-btn>Close</button></div>
  </div></div>`;
}

/* ---------- Effects ---------- */
function countUps(){
  if(REDUCED||!("IntersectionObserver" in window))return;
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.unobserve(en.target);const el=en.target,end=+el.dataset.count,dec=+(el.dataset.dec||0),pre=el.dataset.pre||"",suf=el.dataset.suf||"",t0=performance.now();
    (function step(t){const k=Math.min(1,(t-t0)/1600),v=end*(1-Math.pow(1-k,3));el.textContent=pre+(dec?v.toFixed(dec):Math.round(v).toLocaleString("en-IN"))+suf;if(k<1)requestAnimationFrame(step)})(t0)}),{threshold:.4});
  $$("[data-count]").forEach(e=>io.observe(e));
}
let spy=null;
function scrollSpy(){
  if(spy){spy.disconnect();spy=null}
  if(state.route!=="course"||!("IntersectionObserver" in window))return;
  spy=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const id=en.target.id.slice(4);$$(".subnav [data-jump]").forEach(b=>b.setAttribute("aria-current",String(b.dataset.jump===id)))}),{rootMargin:"-150px 0px -60% 0px"});
  $$(".csec").forEach(s=>spy.observe(s));
}
function pauseSvg(){if(REDUCED)$$("svg").forEach(s=>s.pauseAnimations&&s.pauseAnimations())}
let cdTimer=null;
function countdown(){
  const OPEN=Date.UTC(2026,11,14)-5.5*36e5,p=n=>String(n).padStart(2,"0"),cd=$("#cd");if(!cd||Date.now()>OPEN)return;
  const tick=()=>{let s=Math.floor((OPEN-Date.now())/1000);if(s<=0){$("#gobar").innerHTML="<b>Now open</b> · Our Villupuram branch is open on East Pondy Road"+(CONFIG.iso?" · <b>"+CONFIG.iso.std+" certified institute</b>":"");clearInterval(cdTimer);return}
    const d=Math.floor(s/86400);s%=86400;cd.textContent=`${d}d ${p(Math.floor(s/3600))}h ${p(Math.floor(s%3600/60))}m ${p(s%60)}s`};
  clearInterval(cdTimer);tick();cdTimer=setInterval(tick,1000);
}
addEventListener("scroll",()=>{const h=document.documentElement,m=h.scrollHeight-h.clientHeight;$("#progress").style.transform=`scaleX(${m>0?h.scrollTop/m:0})`;$("#topbar").classList.toggle("scrolled",scrollY>20)},{passive:true});
// Keep the photo keys used by the admin portal independent of display order.
function featuredSlides(){
  const slides=HS.map((h,key)=>({...h,key}));
  const first=slides.find(h=>h.course==="da");
  return first?[first,...slides.filter(h=>h!==first)]:slides;
}
function spotlightContent(){
  const h=featuredSlides()[state.hs], c=course(h.course), tamil=document.documentElement.lang==="ta";
  return `<img class="spot-image" src="${esc(state.photos["h:"+h.key]||"/img/"+h.img+".webp")}" alt="" fetchpriority="high">
    <span class="spot-label"><span>${tamil?"சிறப்புப் படிப்பு":"Featured program"}</span> · ${state.hs+1} / ${HS.length}</span>
    <div class="spot-info">
      <button data-course="${c.id}">${esc(c.title)} <span aria-hidden="true">→</span></button>
      <div>${dur(c)} · <button data-brochure="${c.id}">${tamil?"கையேடு பதிவிறக்கம்":"Download brochure"}</button></div>
    </div>`;
}
function setHS(i){
  state.hs=(i+HS.length)%HS.length;
  $(".spot-content").innerHTML=spotlightContent();
}
function afterRender(){countUps();pauseSvg();scrollSpy();if(state.route==="course")paintCerts();if(state.route==="verify"&&state.verifyId)doVerify(state.verifyId);
  const c=state.route==="course"&&course(state.courseId),T={programs:"Programs",trainers:"Trainers",placements:"Placements",about:"About",contact:"Contact",signin:"Portal log in",portal:"Portal",verify:"Verify a certificate",colleges:"For colleges & schools",uae:"Careers in the UAE",guides:"Free guides"}[state.route];
  document.title=c?`${c.title} (${dur(c)}) · Arivu Institute of AI & Analytics`:T?`${T} · Arivu Institute of AI & Analytics`:"Arivu Institute of AI & Analytics | AI, Data Science, MLOps & Supply Chain courses in Puducherry & Villupuram";
}

/* ---------- Render + events ---------- */
function render(){
  if(state.route==="course"&&!course(state.courseId))state.route="home";
  renderNav();const app=$("#app"),r=state.route;
  if(r==="course")app.innerHTML=pageCourse();
  else if(r==="programs")app.innerHTML=pagePrograms();
  else if(r==="trainers")app.innerHTML=pageTrainers();
  else if(r==="placements")app.innerHTML=pagePlacements();
  else if(r==="about")app.innerHTML=pageAbout();
  else if(r==="contact")app.innerHTML=pageContact();
  else if(r==="signin")app.innerHTML=pageSignin();
  else if(r==="portal")app.innerHTML=pagePortal();
  else if(r==="verify")app.innerHTML=pageVerify();
  else app.innerHTML=pageHome();
  if(r==="signin"&&state.db)return go("portal");
  afterRender();
}
function closeLayer(){$("#layer").innerHTML=""}
function openBrochure(id){const c=course(id);state.bro=id;$("#layer").innerHTML=state.unlocked[id]?brochure(c):leadModal(c);setTimeout(()=>($("#ln")||$("#layer .xbtn"))?.focus(),0)}
function openEnq(id){state.fab=true;state.fabCourse=id||null;renderFab();setTimeout(()=>$("#eq-n")?.focus(),0)}
document.addEventListener("click",e=>{
  const g=e.target.closest("[data-go]");if(g){
    if(g.dataset.go==="programs"&&state.route!=="course")Object.assign(state,{catalogPage:0,track:"all",q:""});
    closeLayer();state.fab=false;renderFab();return go(g.dataset.go)
  }
  const br=e.target.closest("[data-brochure]");if(br)return openBrochure(br.dataset.brochure);
  const en=e.target.closest("[data-enq]");if(en){closeLayer();return openEnq(en.dataset.enq)}
  const j=e.target.closest("[data-jump]");if(j){const s=$("#sec-"+j.dataset.jump);if(s)s.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"start"});$$(".subnav [data-jump]").forEach(b=>b.setAttribute("aria-current",String(b===j)));return}
  const c=e.target.closest("[data-course]");if(c){closeLayer();return go("course",{courseId:c.dataset.course})}
  const pg=e.target.closest("[data-catalog-page]");
  if(pg){
    state.catalogPage=Number(pg.dataset.catalogPage);
    $("#catalog").innerHTML=catalogHTML();
    localizeCatalog();
    const grid=$("#catalog .grid");
    grid.focus({preventScroll:true});
    grid.scrollIntoView({block:"start",behavior:REDUCED?"instant":"smooth"});
    return;
  }
  const tr=e.target.closest("[data-track]");
  if(tr){
    Object.assign(state,{track:tr.dataset.track,q:"",catalogPage:0});
    if(state.route!=="programs")go("programs");
    else{
      $("#q").value="";
      $("#catalog").innerHTML=catalogHTML();
      afterRender();
      const active=$(".ttab[aria-pressed=true]");
      active.focus({preventScroll:true});
      if(!tr.classList.contains("ttab"))active.scrollIntoView({block:"center"});
    }
    return;
  }
  const hb=e.target.closest("[data-hs]");if(hb){const v=hb.dataset.hs;return setHS(v==="prev"?state.hs-1:v==="next"?state.hs+1:+v)}
  const tab=e.target.closest("[data-tab]");if(tab){state.ptab=tab.dataset.tab;state.watch=null;state.pq="";render();window.scrollTo(0,0);return}
  const gt=e.target.closest("[data-goto]");if(gt){state.ptab=gt.dataset.goto;if(gt.dataset.batch)state.pbatch=gt.dataset.batch;state.pq="";render();window.scrollTo(0,0);return}
  const ps=e.target.closest("[data-pset]");if(ps){state[ps.dataset.pset]=ps.dataset.val||null;rerender();if(ps.dataset.pset==="watch"&&ps.dataset.val)$(".vbox")?.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"center"});return}
  const pm=e.target.closest("[data-modal]");if(pm)return openPModal(pm.dataset.modal,pm.dataset.id,pm.dataset.role);
  const ca=e.target.closest("[data-call]");if(ca){e.preventDefault();return callAction(ca)}
  const mc=e.target.closest("[data-mycert]");if(mc){const cf=(D().certificates||[]).find(x=>x.id===mc.dataset.mycert),c=cf&&course(cf.courseId);if(!c)return;const o={name:D().me.role==="student"?D().me.name:(uBy(cf.studentId)?.name||""),certNo:cf.certNo,issueDate:cf.issueDate,grade:cf.grade,module:cf.module||""};return mc.dataset.kind==="view"?openCertModal(c,o):downloadCert(c,o,mc.dataset.kind)}
  const cd=e.target.closest("[data-certdl]");if(cd&&state.certOpen)return downloadCert(state.certOpen.c,state.certOpen.o,cd.dataset.certdl);
  const pa=e.target.closest("[data-pa='sampleCert']");if(pa){const c=course(pa.dataset.id);if(c)openCertModal(c,pa.dataset.mod!==undefined&&c.modules[+pa.dataset.mod]?{module:c.modules[+pa.dataset.mod][0]}:{});return}
  const dm=e.target.closest("[data-demo]");if(dm){const[em,pw]=dm.dataset.demo.split("|"),f=dm.closest("form");f.email.value=em;f.password.value=pw;f.requestSubmit();return}
  const up=e.target.closest("[data-unphoto]");if(up){delete state.photos[up.dataset.unphoto];toast("Photo removed");return render()}
  const a=e.target.closest("[data-act]");
  if(a){const act=a.dataset.act;
    if(act==="logout"){api("logout").catch(()=>{});endSession(false);renderNav();toast("Logged out");return go("home")}
    if(act==="allP"){a.closest("form").querySelectorAll("input[type=radio][value=P]").forEach(r=>r.checked=true);return}
    if(act==="enq"){if(state.fab){state.fab=false;renderFab()}else openEnq(null);return}
    if(act==="mega"){state.mega=!state.mega;return renderNav()}
    if(act==="menu"){const m=$("#mnav");m.hidden=!m.hidden;a.setAttribute("aria-expanded",String(!m.hidden));return}
    if(act==="expand"){const ds=$$("#sec-cur details"),open=!ds.every(d=>d.open);ds.forEach(d=>d.open=open);a.textContent=open?"Collapse all":"Expand all";return}
    if(act==="print"){window.print();return}
  }
  if(state.mega&&!e.target.closest(".mega")){state.mega=false;renderNav()}
  if(e.target.matches("[data-close]")||e.target.closest("[data-close-btn]"))closeLayer();
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){closeLayer();if(state.mega){state.mega=false;renderNav()}if(state.fab){state.fab=false;renderFab()}}
  if((e.key==="Enter"||e.key===" ")&&e.target.matches(".banner[data-course]")){e.preventDefault();go("course",{courseId:e.target.dataset.course})}
});
document.addEventListener("input",e=>{
  if(e.target.id==="q"){state.q=e.target.value;state.catalogPage=0;$("#catalog").innerHTML=catalogHTML();localizeCatalog()}
  if(e.target.matches("[data-pq]")){state.pq=e.target.value;rerender();const el=$("[data-pq]");if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}}
});
document.addEventListener("change",e=>{
  const el=e.target;
  if(el.dataset.pf){state[el.dataset.pf]=el.value;state.watch=null;rerender();return}
  if(el.dataset.leadst){busy(true);api("updateLead",{id:el.dataset.leadst,status:el.value}).then(()=>toast("Lead updated")).catch(x=>toast(x.message)).finally(()=>busy(false));return}
  if(el.dataset.photo&&el.files&&el.files[0]){const key=el.dataset.photo,f=el.files[0];if(!f.type.startsWith("image/"))return toast("Choose an image file (JPG or PNG)");const r=new FileReader();r.onload=()=>{state.photos[key]=r.result;toast("Photo added. It now shows on the site.");render()};r.readAsDataURL(f)}
});
function vfield(id,msg){const f=$("#"+id);if(!f)return!!msg;f.classList.toggle("err",!!msg);f.querySelector(".msg").textContent=msg;return !!msg}
const okEmail=s=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s),okPhone=s=>/^[6-9]\d{9}$/.test(s);
function addLead(l){sendLead(l)}
document.addEventListener("submit",e=>{
  e.preventDefault();const f=e.target;
  if(f.id==="psearch")return;
  if(f.id==="leadForm"){
    const name=$("#ln").value.trim(),email=$("#le").value.trim(),phone=$("#lp").value.replace(/\D/g,"");
    const bad=[vfield("f-name",name.length<2?"Enter your name.":""),vfield("f-email",okEmail(email)?"":"Enter a valid email address."),vfield("f-phone",okPhone(phone)?"":"Enter a 10-digit Indian mobile number.")].some(Boolean);
    if(bad)return;const id=state.bro,c=course(id);
    addLead({name,email,phone,course:id,at:stamp(),status:"new",src:"Brochure"});state.unlocked[id]={email,phone};
    if(state.route==="course"){const y=scrollY;render();window.scrollTo(0,y)}$("#layer").innerHTML=brochure(c);toast("Brochure unlocked");return;
  }
  if(f.id==="enqForm"){
    const name=$("#eq-n").value.trim(),phone=$("#eq-p").value.replace(/\D/g,""),email=$("#eq-e").value.trim();
    const bad=[vfield("ef-name",name.length<2?"Enter your name.":""),vfield("ef-phone",okPhone(phone)?"":"Enter a 10-digit Indian mobile number."),vfield("ef-email",okEmail(email)?"":"Enter a valid email address.")].some(Boolean);
    if(bad)return;addLead({name,email,phone,course:$("#eq-c").value,at:stamp(),status:"demo booked",src:"Free demo · "+$("#eq-m").value});
    state.fab=false;renderFab();toast("Demo request received. We'll WhatsApp you within one working day.");return;
  }
  if(f.id==="contactForm"){
    const name=$("#cf-n").value.trim(),phone=$("#cf-p").value.replace(/\D/g,""),email=$("#cf-e").value.trim();
    const bad=[vfield("cf-name",name.length<2?"Enter your name.":""),vfield("cf-phone",okPhone(phone)?"":"Enter a 10-digit Indian mobile number."),vfield("cf-email",okEmail(email)?"":"Enter a valid email address.")].some(Boolean);
    if(bad)return;addLead({name,email,phone,course:$("#cf-c").value,at:stamp(),status:"new",src:`Contact · ${$("#cf-loc").value} · ${$("#cf-b").value}`,message:$("#cf-m").value.trim()});f.reset();toast("Message sent. A counsellor will reply within one working day.");return;
  }
  if(f.id==="verifyForm"){const no=$("#vf").value.trim().toUpperCase();if(!no)return;state.verifyId=no;try{history.replaceState(null,"","#verify-"+no)}catch(x){}doVerify(no);return}
  if(f.dataset.api)return submitApiForm(f);
});
countdown();

/* ===== v13: new course cards, course page (tabs + learning path), certificate, orbit hero, mobile dock ===== */
/* ---------- Certificate (drawn on canvas; previews and downloads share one drawing) ---------- */
certCanvas=async function(c,o={}){
  const P="Poppins, 'Segoe UI', sans-serif",M="Mulish, 'Segoe UI', sans-serif",PF="'Playfair Display', Georgia, serif",TA="'Noto Sans Tamil', sans-serif";
  try{await Promise.all([document.fonts.load(`italic 700 80px ${PF}`),document.fonts.load(`800 40px ${P}`),document.fonts.load(`700 20px ${M}`),document.fonts.load(`700 60px ${TA}`,"அறிவு"),document.fonts.ready])}catch(e){}
  const d=certData(c,o),W=1600,H=1131,B=430,cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");
  const T=(s,cx,y,font,color,ls=0,align="center")=>{x.font=font;x.fillStyle=color;x.textAlign=align;x.textBaseline="alphabetic";if("letterSpacing" in x)x.letterSpacing=ls+"px";x.fillText(s,cx+(align==="center"?ls/2:0),y);if("letterSpacing" in x)x.letterSpacing="0px"};
  const fit=(s,font,max,size,min)=>{let z=size;x.font=font(z);while(x.measureText(s).width>max&&z>min){z-=2;x.font=font(z)}return z};
  const gold=(x0,y0,x1,y1)=>{const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,"#f9e7a6");g.addColorStop(.35,"#d9a938");g.addColorStop(.6,"#fff3c4");g.addColorStop(1,"#b8821c");return g};
  /* paper */
  x.fillStyle="#fbf8f0";x.fillRect(0,0,W,H);
  x.save();x.beginPath();x.rect(B,0,W-B,H);x.clip();x.lineWidth=1;
  for(let k=0;k<34;k++){x.strokeStyle=`rgba(18,110,150,${k%2?.05:.035})`;x.beginPath();for(let px=B;px<=W;px+=8){const y=H*.5+Math.sin(px/170+k*.19)*(60+k*13)+Math.cos(px/90+k*.4)*14;px===B?x.moveTo(px,y):x.lineTo(px,y)}x.stroke()}
  const rg=x.createRadialGradient(1022,520,80,1022,520,760);rg.addColorStop(0,"rgba(251,248,240,.92)");rg.addColorStop(1,"rgba(251,248,240,0)");x.fillStyle=rg;x.fillRect(B,0,W-B,H);x.restore();
  /* night band */
  const bg=x.createLinearGradient(0,0,B,H);bg.addColorStop(0,"#030d24");bg.addColorStop(.55,"#07304f");bg.addColorStop(1,"#0a6a68");x.fillStyle=bg;x.fillRect(0,0,B,H);
  x.save();x.beginPath();x.rect(0,0,B,H);x.clip();x.globalCompositeOperation="lighter";
  let sd=c.id.split("").reduce((a,ch)=>a*31+ch.charCodeAt(0),7)>>>0;const rnd=()=>(sd=(sd*1664525+1013904223)>>>0)/4294967296;
  for(let i=0;i<70;i++){const px=rnd()*B,py=rnd()*H,r=3+rnd()*16,col=["53,231,255","39,245,194","157,123,255","255,95,210"][i%4],g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(${col},${.25+rnd()*.5})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(px-r,py-r,r*2,r*2)}
  for(let i=0;i<16;i++){const x0=15+i*27+rnd()*10,len=160+rnd()*420,g=x.createLinearGradient(0,0,0,len);g.addColorStop(0,"rgba(53,231,255,0)");g.addColorStop(1,`rgba(${i%3?"53,231,255":"157,123,255"},.5)`);x.strokeStyle=g;x.lineWidth=1.5;x.beginPath();x.moveTo(x0,0);x.bezierCurveTo(x0+18,len*.3,x0-18,len*.7,x0+6,len);x.stroke()}
  x.restore();
  x.fillStyle=gold(B,0,B,H);x.fillRect(B,0,6,H);x.fillRect(B+14,0,1.5,H);
  await new Promise(res=>{const im=new Image();im.onload=()=>{x.drawImage(im,B/2-62,470,124,124);res()};im.onerror=res;im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(logoSVG(48).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))});
  T("ARIVU",B/2,660,`800 54px ${P}`,"#fff",12);
  T("INSTITUTE OF AI & ANALYTICS",B/2,694,`700 14.5px ${P}`,"#bfe9ff",3.2);
  x.fillStyle=gold(120,0,310,0);x.font=`700 46px ${TA}`;x.textAlign="center";x.fillText("அறிவு",B/2,760);
  T("knowledge",B/2,790,`italic 700 19px ${PF}`,"#9fd8ee",1);
  x.strokeStyle="rgba(255,255,255,.25)";x.lineWidth=1;x.beginPath();x.moveTo(90,880);x.lineTo(B-90,880);x.stroke();
  T("IN COLLABORATION WITH",B/2,925,`700 13px ${P}`,"#9fd8ee",3);
  T("SRM INFOTECH",B/2,968,`800 30px ${P}`,"#fff",3);
  T("Pondicherry",B/2,998,`600 18px ${M}`,"#bfe9ff");
  T("www.arivu.online",B/2,1062,`700 19px ${P}`,"#ffffff",1.5);if(CONFIG.udyam)T("MSME Udyam Reg. "+CONFIG.udyam,B/2,1092,`600 13.5px ${M}`,"#9fd8ee",.5);
  /* seal overlapping the band edge */
  const sx=B+8,sy=215;x.save();x.translate(sx,sy);
  x.fillStyle="#b3261e";[[-58,60,-18,190],[58,60,18,190]].forEach(([a,b,c2,e])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c2-30,e);x.lineTo(c2,e-28);x.lineTo(c2+30,e);x.lineTo(-a*.2,b);x.closePath();x.fill()});
  x.fillStyle=gold(-120,-120,120,120);x.beginPath();for(let i=0;i<72;i++){const a=i/72*Math.PI*2,r=i%2?104:118;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();
  x.fillStyle=gold(90,90,-90,-90);x.beginPath();x.arc(0,0,92,0,7);x.fill();
  x.strokeStyle="rgba(120,80,10,.55)";x.lineWidth=1.5;x.beginPath();x.arc(0,0,82,0,7);x.stroke();x.setLineDash([3,5]);x.beginPath();x.arc(0,0,74,0,7);x.stroke();x.setLineDash([]);
  T("ARIVU",0,-22,`800 21px ${P}`,"#5a3a06",5);T("CERTIFIED",0,10,`800 25px ${P}`,"#5a3a06",2.5);T("★ ★ ★",0,42,`700 16px ${P}`,"#5a3a06",4);
  x.restore();
  /* right side */
  const cx=(B+W)/2+10,L=B+90,R=W-70;
  x.strokeStyle=gold(0,0,60,60);x.lineWidth=3;[[L,60,1,1],[R,60,-1,1],[L,H-60,1,-1],[R,H-60,-1,-1]].forEach(([px,py,dx,dy])=>{x.beginPath();x.moveTo(px+dx*70,py);x.lineTo(px,py);x.lineTo(px,py+dy*70);x.stroke()});
  T("CERTIFICATE",cx,196,`800 82px ${P}`,"#081a4a",16);
  T("OF COMPLETION",cx,246,`700 23px ${P}`,"#0c8f8a",12);
  x.strokeStyle="#d9a938";x.lineWidth=1.5;x.beginPath();x.moveTo(cx-230,286);x.lineTo(cx-18,286);x.moveTo(cx+18,286);x.lineTo(cx+230,286);x.stroke();x.fillStyle="#d9a938";x.beginPath();x.moveTo(cx,276);x.lineTo(cx+10,286);x.lineTo(cx,296);x.lineTo(cx-10,286);x.closePath();x.fill();
  T("This is to certify that",cx,358,`500 24px ${M}`,"#4b587a");
  const ns=fit(d.name,z=>`italic 700 ${z}px ${PF}`,960,92,40);
  const ng=x.createLinearGradient(cx-400,0,cx+400,0);ng.addColorStop(0,"#0b2f7a");ng.addColorStop(.5,"#0c8f8a");ng.addColorStop(1,"#5b3fd0");T(d.name,cx,468,`italic 700 ${ns}px ${PF}`,ng);
  x.fillStyle=gold(cx-380,0,cx+380,0);x.fillRect(cx-380,496,760,3);
  const MOD=o.module||"",mi=MOD?c.modules.findIndex(m=>m[0]===MOD):-1,TT=MOD||d.title;
  T(MOD?"has successfully completed the course":"has successfully completed the program",cx,556,`500 24px ${M}`,"#4b587a");
  const ts=fit(TT,z=>`800 ${z}px ${P}`,1020,50,26);T(TT,cx,MOD?616:628,`800 ${ts}px ${P}`,"#081a4a");
  if(MOD){const ps="Part of the "+d.title,pz=fit(ps,z=>`700 ${z}px ${M}`,1000,22,14);T(ps,cx,656,`700 ${pz}px ${M}`,"#0c8f8a")}
  const plates=MOD?[["MODULE",mi>=0?`${mi+1} of ${c.modules.length}`:"Course"],["LIVE TRAINING",(mi>=0?c.modules[mi][1]:"–")+" hours"],["HANDS-ON LAB","Completed"],o.grade?["GRADE",o.grade]:["ISSUED",o.issueDate?fmtShort(o.issueDate):"On completion"]]:[["DURATION",dur(c)],["LIVE TRAINING",c.hours+" hours"],[c.track==="lang"?"PRACTICE UNITS":"HANDS-ON LABS",String(c.modules.length)],o.grade?["GRADE",o.grade]:["ISSUED",o.issueDate?fmtShort(o.issueDate):"On completion"]];
  const pw=236,gap=18,px0=cx-(pw*4+gap*3)/2;
  plates.forEach(([k,v],i)=>{const px=px0+i*(pw+gap);x.fillStyle="rgba(255,255,255,.8)";x.strokeStyle="rgba(12,60,110,.22)";x.lineWidth=1.2;x.beginPath();x.roundRect?x.roundRect(px,690,pw,92,14):x.rect(px,690,pw,92);x.fill();x.stroke();x.fillStyle="#0c8f8a";x.fillRect(px+20,690,46,4);
    T(k,px+20,728,`800 12.5px ${P}`,"#6b7a99",2.2,"left");const vs=fit(v,z=>`800 ${z}px ${P}`,pw-40,25,14);T(v,px+20,764,`800 ${vs}px ${P}`,"#081a4a",0,"left")});
  x.strokeStyle="#081a4a";x.lineWidth=1.3;[cx-290,cx+290].forEach(px=>{x.beginPath();x.moveTo(px-150,930);x.lineTo(px+150,930);x.stroke()});
  T(d.sign,cx-290,962,`700 22px ${P}`,"#081a4a");T(d.signRole,cx-290,990,`500 17px ${M}`,"#4b587a");
  T("Director",cx+290,962,`700 22px ${P}`,"#081a4a");T("Arivu Institute of AI & Analytics",cx+290,990,`500 17px ${M}`,"#4b587a");
  if(CONFIG.iso){T("AN "+CONFIG.iso.std+" CERTIFIED INSTITUTE  ·  CERT. NO. "+CONFIG.iso.no,cx,852,`800 15px ${P}`,"#0c8f8a",1.6);
    x.save();x.translate(cx,950);x.fillStyle=gold(-46,-46,46,46);x.beginPath();x.arc(0,0,46,0,7);x.fill();x.strokeStyle="rgba(90,58,6,.6)";x.lineWidth=1.4;x.setLineDash([3,4]);x.beginPath();x.arc(0,0,38,0,7);x.stroke();x.setLineDash([]);
    T("ISO",0,-2,`900 22px ${P}`,"#5a3a06",1.5);T("9001:2015",0,20,`800 12.5px ${P}`,"#5a3a06",.5);x.restore()}
  T(d.foot,cx,1066,`500 15px 'JetBrains Mono', ui-monospace, monospace`,"#7b88a8");
  if(d.sample){x.save();x.translate(cx,600);x.rotate(-.3);x.globalAlpha=.06;T("SAMPLE",0,0,`800 230px ${P}`,"#0b2f7a",10);x.restore()}
  return cv;
};
certSVG=function(c,o={}){return`<img class="cert-svg" alt="${o.certNo?"Certificate":"Sample certificate"} for ${esc(o.module?o.module+", part of "+c.title:c.title)}, in collaboration with SRM Infotech" width="1600" height="1131" data-certo="${esc(JSON.stringify({id:c.id,o}))}">`};
async function paintCertImgs(){for(const im of $$("img[data-certo]:not([data-done])")){im.dataset.done="1";try{const j=JSON.parse(im.dataset.certo),cv=await certCanvas(course(j.id),j.o||{});if(im.isConnected)im.src=cv.toDataURL("image/jpeg",.9)}catch(e){}}}
new MutationObserver(()=>{if($("img[data-certo]:not([data-done])"))paintCertImgs()}).observe(document.body,{childList:true,subtree:true});

/* ---------- Program card ---------- */
card=function(c){
  const t=TRACKS[c.track],tr=c.trainer&&TRAINERS[c.trainer],nb=nextB(c),lang=c.track==="lang";
  return`<article class="card xc" style="--c:${t.color}">
    <div class="banner xc-img" data-course="${c.id}" role="button" tabindex="0" aria-label="Open ${esc(c.title)}">${pic("c:"+c.id,c)}${flagHTML(c)}<span class="xc-dur">${I("clock")}${dur(c)}</span></div>
    <div class="xc-body">
      <span class="trk">${t.name}</span>
      <h3 data-course="${c.id}">${esc(c.title)}</h3>
      <div class="xc-facts"><span><b>${c.hours}</b>live hrs</span><span><b>${c.modules.length}</b>${lang?"units":"labs"}</span><span><b>${certCount(c)}</b>${certCount(c)>1?"certificates":"certificate"}</span></div>${feeHTML(c,"xc-fee")}
      <div class="xc-meter" aria-hidden="true">${c.modules.map(m=>`<i style="flex:${m[1]}"></i>`).join("")}</div>
      <div class="next"><span>Estimated start <b>${fmtD(nb.t)}</b> · ${nb.kind.toLowerCase()}</span>${tr?`<span>with <b>${tr.name}</b></span>`:""}</div>
      <div class="xc-act"><button class="btn btn-line btn-sm" data-brochure="${c.id}">${I("download")} Syllabus</button><button class="btn btn-navy btn-sm" data-course="${c.id}">Explore ${ARROW}</button></div>
      <button class="ad-card" data-compare="${c.id}" aria-label="Compare ${esc(c.title)}">Compare courses</button>
    </div></article>`;
};

/* ---------- Course page ---------- */
pageCourse=function(){
  const c=course(state.courseId),t=TRACKS[c.track],tr=c.trainer&&TRAINERS[c.trainer],bs=batches(c),nb=bs[0],lang=c.track==="lang",sal=["ds","da"].includes(c.track)||c.id==="aie";
  if(state.ctabFor!==c.id){state.ctabFor=c.id;state.ctab="ov"}
  const tabs=[["ov","Overview","spark"],["cur",lang?"Course plan":"Syllabus","layers"],["proj","Projects","rocket"],["cert","Certificate","award"],["bat","Batches","calendar"],["faq","FAQ","chat"]];if(!lang)tabs.splice(4,0,["car","Careers","briefcase"]);
  const gauge=(v,max,big,lab)=>`<div class="gz" style="--p:${Math.min(100,Math.round(v/max*100))}"><div class="gz-r"><b>${big}</b></div><span>${lab}</span></div>`;
  let acc=0;const wk=c.modules.map(m=>{const a=acc/c.hours*c.weeks;acc+=m[1];const b=acc/c.hours*c.weeks;const s=Math.floor(a)+1,e=Math.max(s,Math.ceil(b-.001));return s===e?`Week ${s}`:`Weeks ${s}–${e}`});
  const maxH=Math.max(...c.modules.map(m=>m[1]));
  const related=[...COURSES.filter(x=>x.track===c.track&&x.id!==c.id),...COURSES.filter(x=>x.flag&&x.track!==c.track&&x.id!==c.id)].slice(0,3);
  const P=(id,html)=>`<section class="cpanel" id="sec-${id}" role="tabpanel" ${state.ctab===id?"":"hidden"}>${html}</section>`;
  return`<section class="cx-hero" style="--c:${t.color}"><div class="wrap">
    <div class="cx-l"><button class="crumb" data-go="programs">← All programs</button>
      <div class="cx-tags"><span class="cx-tag">${I(t.ic)}${t.name}</span>${c.flag?`<span class="cx-tag hot">${c.flag==="First in region"?I("trophy")+"First in Pondicherry &amp; Villupuram":esc(c.flag)}</span>`:""}<span class="cx-tag">${esc(c.level)}</span></div>
      <h1>${esc(c.title)}</h1><p class="lede">${esc(c.blurb)}</p>
      <div class="gzs">${gauge(c.weeks,16,dur(c).replace(/ (months|weeks)/,""),dur(c).split(" ").pop())}${gauge(c.hours,160,c.hours,"live hours")}${gauge(c.modules.length,14,c.modules.length,lang?"units":"hands-on labs")}${gauge(c.projects.length,4,c.projects.length,"projects")}</div>
      ${feeHTML(c,"cx-fee")}${typeof benefitsMini==="function"?benefitsMini():""}
      <div class="ctas"><button class="btn btn-flame" data-brochure="${c.id}">${I("download")} Download brochure</button><button class="btn btn-ghost" data-enq="${c.id}">Book a free demo</button></div>
      <div class="ad-links"><button data-compare="${c.id}">Compare courses</button><button data-plan="${c.id}">Learning roadmap</button><button data-calendar="${c.id}">Batch calendar</button></div>
      ${tr?`<div class="cx-tr"><span class="av">${tr.init}</span><span><small>Your trainer</small><b>${esc(tr.name)}</b> · ${esc(tr.role)}</span></div>`:""}
    </div>
    <div class="cx-r"><div class="cx-frame">${pic("c:"+c.id,c)}<i class="scan"></i></div>
      <div class="cx-next"><small>Estimated start</small><b>${fmtD(nb.t,{weekday:"short",day:"numeric",month:"short"})}</b><span>${nb.kind} · ${sched(c,nb.kind)}</span></div></div>
  </div></section>
  <div class="ctabs-wrap"><div class="wrap"><div class="ctabs" role="tablist" aria-label="Program sections">${tabs.map(([id,l,ic])=>`<button role="tab" data-ctab="${id}" aria-selected="${state.ctab===id}">${I(ic)}<span>${l}</span></button>`).join("")}</div></div></div>
  <div class="wrap cx-body">
  ${P("ov",`
    <div class="cgrid2"><div><span class="eyebrow">Outcomes</span><h2 class="ch2">What you'll be able to do</h2>
      <ol class="outs">${c.gain.map((g,i)=>`<li><span>${String(i+1).padStart(2,"0")}</span>${esc(g)}</li>`).join("")}</ol></div>
      <div class="cside"><div class="box"><h3>${I("users")} Who this is for</h3><ul class="incl">${c.who.map(w=>`<li>${esc(w)}</li>`).join("")}</ul></div>
        <div class="box"><h3>${I("target")} Before you join</h3><p>${esc(c.pre)}</p><h3 style="margin-top:16px">${I("briefcase")} ${lang?"Helps you with":"Roles this leads to"}</h3><p class="roles">${t.out}</p></div></div></div>
    ${toolsGrid(c)}
    <span class="eyebrow">Included</span><h2 class="ch2">Every seat comes with</h2>
    <div class="incl6">${FEATURES.slice(0,6).map(([ic,h])=>`<div>${I(ic)}<b>${h}</b></div>`).join("")}</div>
    `)}
  ${P("cur",`
    <div class="curhead"><div><span class="eyebrow">${lang?"Course plan":"Learning path"}</span><h2 class="ch2">${c.modules.length} modules · ${c.hours} live hours · ${dur(c)}</h2></div><button class="btn btn-line btn-sm" data-act="expand">Expand all</button></div>
    <div class="pathbar" role="group" aria-label="Jump to a module">${c.modules.map((m,i)=>`<button data-mod="${i}" style="flex:${m[1]}" title="${esc(m[0])} · ${m[1]} hrs"><b>${i+1}</b><span class="sr">${esc(m[0])}</span></button>`).join("")}</div>
    <p class="srcs" style="margin:8px 0 26px">Each block is one module, sized by its hours. Tap a block to jump to it.</p>
    <div class="path">${c.modules.map((m,i)=>`<div class="mod" id="mod-${i}"><div class="mod-node"><span>${String(i+1).padStart(2,"0")}</span></div>
      <details class="mod-card"${i===0?" open":""}><summary><div class="mod-h"><small>${wk[i]} · ${m[1]} hours</small><h3>${esc(m[0])}</h3></div><span class="mod-bar"><i style="width:${Math.round(m[1]/maxH*100)}%"></i></span></summary>
        <ul class="mod-topics">${m[2].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
        ${m[3]?`<div class="mission">${I("flask")}<span><small>${lang?"Practice":"Hands-on lab"}</small>${esc(m[3])}</span></div>`:""}</details></div>`).join("")}
      <div class="mod end"><div class="mod-node fin">${I("award")}</div><div class="mod-fin"><b>Certificate &amp; placement support</b><span>Assessments cleared, ${lang?"final test":"capstone"} presented, interviews begin.</span></div></div></div>`)}
  ${P("proj",`<span class="eyebrow">Portfolio</span><h2 class="ch2">Projects you'll ship</h2>
    ${["genai","ds","ops","da","scm","de","dm"].includes(c.track)?`<div class="ad-links" style="margin-bottom:22px"><button data-lab="${({genai:"chat",ds:"estimate",ops:"monitor",da:"sales",scm:"stock",de:"sales",dm:"segments"})[c.track]}">Try a project with sample data →</button></div>`:""}
    <div class="projx">${c.projects.map((p,i)=>`<div class="px" style="--c:${t.color}"><span class="px-n">${String(i+1).padStart(2,"0")}</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>`).join("")}</div>`)}
  ${P("cert",`<span class="eyebrow">Certificates</span><h2 class="ch2">${lang?"Earn your Arivu certificate":`Earn ${certCount(c)} certificates in one program`}</h2>
    ${lang?"":`<p class="certlede">A separate certificate for every course you complete in this program, plus the <b>${esc(c.title)}</b> certificate when you finish. Each one has its own number that anyone can verify at www.arivu.online.</p>`}
    <div class="certwrap"><div><button class="certimg" data-pa="sampleCert" data-id="${c.id}" aria-label="Open the sample certificate">${certSVG(c,{})}</button>
      <div class="row" style="justify-content:flex-start;margin-top:14px"><button class="btn btn-flame btn-sm" data-pa="sampleCert" data-id="${c.id}">${I("download")} View &amp; download sample</button><button class="btn btn-line btn-sm" data-go="verify">${I("shield")} Verify a certificate</button></div></div>
      <ul class="incl"><li>In collaboration with SRM Infotech, Pondicherry</li>${CONFIG.iso?`<li>Issued by an ${CONFIG.iso.std} certified institute (Cert. No. ${CONFIG.iso.no})</li>`:""}${CONFIG.udyam?`<li>Issued by an MSME (Udyam) registered institute: ${CONFIG.udyam}</li>`:""}<li>Unique certificate number employers can verify online</li><li>Download every certificate as a PDF from your student portal</li><li>${lang?"Level-wise progress report":"Internship certificate"} as well</li><li>Awarded after assessments and the ${lang?"final test":"capstone"}, with 75% attendance</li></ul></div>
    ${lang?"":`<h3 class="mch">${I("award")} Course certificates in this program</h3><div class="mcerts">${c.modules.map((m,i)=>`<button class="mcert" data-pa="sampleCert" data-id="${c.id}" data-mod="${i}" style="--i:${i}"><span class="mc-n">${String(i+1).padStart(2,"0")}</span><span class="mc-t"><small>Certificate of completion</small><b>${esc(m[0])}</b><em>${m[1]} hours · tap to preview</em></span><span class="mc-seal" aria-hidden="true">${I("award")}</span></button>`).join("")}<div class="mcert master"><span class="mc-n">★</span><span class="mc-t"><small>Program certificate</small><b>${esc(c.title)}</b><em>On completing all ${c.modules.length} courses</em></span></div></div>`}`)}
  ${P("bat",`<span class="eyebrow">Batches</span><h2 class="ch2">Pick your batch</h2><p>Projected dates follow our regular schedule. Confirm times and availability with admissions.</p>
    <div class="tickets">${bs.map(b=>{const dt=new Date(b.t);return`<div class="ticket"><div class="tk-date"><small>${fmtD(b.t,{weekday:"long"})}</small><b>${dt.getUTCDate()}</b><span>${fmtD(b.t,{month:"short",year:"numeric"})}</span></div>
      <div class="tk-body"><small>${b.kind} batch</small><h3>${sched(c,b.kind)}</h3><p>${I("pin")} Puducherry · Villupuram &nbsp; ${I("monitor")} Live online</p></div>
      <button class="btn btn-flame btn-sm" data-enq="${c.id}">Request a demo</button></div>`}).join("")}</div>
    <p class="srcs">New batches start every month. Weekday batches have morning and evening slots.${CONFIG.phone?` Call ${esc(CONFIG.phone)} for exact timings.`:""}</p>`)}
  ${lang?"":P("car",careersHTML(c))}
  ${P("faq",`<span class="eyebrow">FAQ</span><h2 class="ch2">Questions about this program</h2>${faqHTML(courseFAQ(c))}`)}
  </div>
  <section class="block soft"><div class="wrap">
    <div class="sechead reveal"><div><span class="eyebrow">Keep exploring</span><h2>Related programs</h2></div><button class="btn btn-line" data-go="programs">All programs ${ARROW}</button></div>
    <div class="grid">${related.map(card).join("")}</div></div></section>`;
};
function setCtab(id,scroll){
  state.ctab=id;$$(".cpanel").forEach(p=>p.hidden=p.id!=="sec-"+id);$$("[data-ctab]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.ctab===id)));
  const on=$(`[data-ctab="${id}"]`);if(on)on.scrollIntoView({block:"nearest",inline:"center"});
  if(scroll){const w=$(".ctabs-wrap");if(w&&w.getBoundingClientRect().top<140)window.scrollTo({top:w.offsetTop-110})}
}
document.addEventListener("click",e=>{
  const tb=e.target.closest("[data-ctab]");if(tb)return setCtab(tb.dataset.ctab,true);
  const md=e.target.closest("[data-mod]");if(md){const m=$("#mod-"+md.dataset.mod);if(m){m.querySelector("details").open=true;m.scrollIntoView({behavior:REDUCED?"auto":"smooth",block:"center"});m.classList.add("ping");setTimeout(()=>m.classList.remove("ping"),1400)}}
});
document.addEventListener("keydown",e=>{if((e.key==="ArrowRight"||e.key==="ArrowLeft")&&e.target.matches("[data-ctab]")){const all=$$("[data-ctab]"),i=all.indexOf(e.target),n=all[(i+(e.key==="ArrowRight"?1:-1)+all.length)%all.length];setCtab(n.dataset.ctab);n.focus()}});

/* ---------- Home hero orbit + mobile dock ---------- */
function orbitHTML(){
  const ks=Object.entries(TRACKS),ring=(list,r,dur,rev)=>`<div class="orb-ring" style="--r:${r}px;--t:${dur}s;${rev?"animation-direction:reverse;--dir:normal":"--dir:reverse"}">${list.map(([k,t],i)=>`<div class="orb-n" style="--a:${Math.round(i/list.length*360)}deg"><span><button data-track="${k}" style="--c:${t.color}" aria-label="${esc(t.name)}: ${COURSES.filter(c=>c.track===k).length} programs">${I(t.ic)}<em>${esc(t.name)}</em></button></span></div>`).join("")}</div>`;
  return`<div class="orb-core"><b>அறிவு</b><small>${COURSES.length} programs</small></div>${ring(ks.slice(0,3),118,48,false)}${ring(ks.slice(3),200,80,true)}`;
}
function v13After(){
  
  const d=$("#dock");if(d){const r=state.route==="course"?"programs":state.route;d.querySelectorAll("[data-go]").forEach(b=>b.setAttribute("aria-current",String(b.dataset.go===r||(b.dataset.go==="signin"&&r==="portal"))))}
}
(function(){
  const d=document.createElement("nav");d.id="dock";d.setAttribute("aria-label","Quick links");
  d.innerHTML=`<button data-go="home">${I("spark")}<span>Home</span></button><button data-go="programs">${I("layers")}<span>Programs</span></button><button class="dk-main" data-act="enq">${I("play")}<span>Free demo</span></button>${CONFIG.phone?`<a href="tel:${CONFIG.phone.replace(/\s/g,"")}">${I("phone")}<span>Call</span></a>`:`<button data-go="contact">${I("mail")}<span>Contact</span></button>`}<button data-go="signin">${I("mentor")}<span>Log in</span></button>`;
  document.body.appendChild(d);
  const prev=afterRender;afterRender=function(){prev();v13After()};v13After();
})();

/* ===== Arivu Bot: a guide robot that watches the pointer, reacts to scrolling and clicks, and helps visitors act ===== */
(function(){
  const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const smallScreen=matchMedia("(max-width:960px)");
  const bot=document.createElement("div");bot.id="bot";
  bot.innerHTML=`
  <div class="bot-say" aria-hidden="true"><span></span></div>
  <div class="bot-panel" role="dialog" aria-label="Arivu guide" hidden></div>
  <button class="bot-btn" aria-label="Open the Arivu guide robot" aria-expanded="false">
    <svg class="bot-ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" class="br0"/><circle cx="60" cy="60" r="56" class="br1" pathLength="100"/></svg>
    <svg class="bot-svg" viewBox="0 0 120 150" aria-hidden="true">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#cfeeff"/><stop offset="1" stop-color="#7fb7e6"/></linearGradient>
        <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a2a55"/><stop offset="1" stop-color="#020a1c"/></linearGradient>
        <linearGradient id="bg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#35e7ff"/><stop offset=".5" stop-color="#9d7bff"/><stop offset="1" stop-color="#ff5fd2" stop-opacity="0"/></linearGradient>
        <radialGradient id="bg4"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#35e7ff"/><stop offset="1" stop-color="#35e7ff" stop-opacity="0"/></radialGradient>
        <filter id="bgl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <g class="b-all">
        <ellipse class="b-flame" cx="60" cy="126" rx="13" ry="20" fill="url(#bg3)"/>
        <g class="b-armL"><path d="M27 92 q-14 4 -13 18" fill="none" stroke="url(#bg1)" stroke-width="7" stroke-linecap="round"/><circle cx="14" cy="112" r="7" fill="url(#bg1)"/></g>
        <g class="b-armR"><path d="M93 92 q14 4 13 18" fill="none" stroke="url(#bg1)" stroke-width="7" stroke-linecap="round"/><circle cx="106" cy="112" r="7" fill="url(#bg1)"/></g>
        <path class="b-body" d="M36 84 h48 a10 10 0 0 1 10 10 v8 a22 22 0 0 1 -22 22 h-24 a22 22 0 0 1 -22 -22 v-8 a10 10 0 0 1 10 -10z" fill="url(#bg1)"/>
        <circle class="b-core" cx="60" cy="103" r="8" fill="url(#bg4)"/>
        <g class="b-head">
          <line x1="60" y1="20" x2="60" y2="8" stroke="#cfeeff" stroke-width="3" stroke-linecap="round"/>
          <circle class="b-ant" cx="60" cy="7" r="5" fill="url(#bg4)" filter="url(#bgl)"/>
          <rect x="6" y="40" width="10" height="20" rx="5" fill="#7fb7e6"/><rect x="104" y="40" width="10" height="20" rx="5" fill="#7fb7e6"/>
          <rect x="12" y="18" width="96" height="64" rx="30" fill="url(#bg1)"/>
          <rect x="22" y="28" width="76" height="44" rx="21" fill="url(#bg2)"/>
          <path d="M30 36 q18 -8 40 -3" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none" stroke-linecap="round"/>
          <g class="b-eyes" filter="url(#bgl)">
            <ellipse class="b-eye" cx="44" cy="50" rx="7" ry="9" fill="#35e7ff"/><ellipse class="b-eye" cx="76" cy="50" rx="7" ry="9" fill="#35e7ff"/>
            <path class="b-smile" d="M37 52 q7 -9 14 0 M69 52 q7 -9 14 0" fill="none" stroke="#35e7ff" stroke-width="4" stroke-linecap="round"/>
            <path class="b-mouth" d="M54 63 q6 4 12 0" fill="none" stroke="#35e7ff" stroke-width="2.5" stroke-linecap="round"/>
          </g>
        </g>
      </g>
    </svg>
  </button>`;
  document.body.appendChild(bot);
  const $b=s=>bot.querySelector(s),btn=$b(".bot-btn"),say=$b(".bot-say"),sayT=$b(".bot-say span"),panel=$b(".bot-panel"),
    head=$b(".b-head"),eyes=$b(".b-eyes"),all=$b(".b-all"),flame=$b(".b-flame"),ring=$b(".br1"),eyeEls=bot.querySelectorAll(".b-eye");
  /* ---- speech ---- */
  let sayTimer=null,typeTimer=null,lastSay=0;const seen=new Set();
  function speak(text,o={}){
    if(!panel.hidden&&!o.force)return;const now=Date.now();if(!o.force&&now-lastSay<3500)return;lastSay=now;
    clearTimeout(sayTimer);clearInterval(typeTimer);say.classList.add("on");bot.classList.add("talk");
    if(RM){sayT.textContent=text}else{let i=0;sayT.textContent="";typeTimer=setInterval(()=>{sayT.textContent=text.slice(0,++i);if(i>=text.length){clearInterval(typeTimer);bot.classList.remove("talk")}},18)}
    sayTimer=setTimeout(()=>{say.classList.remove("on");bot.classList.remove("talk")},o.ms||Math.max(4200,text.length*75));
  }
  const once=(key,text,o)=>{if(seen.has(key))return;seen.add(key);speak(text,o)};
  function mood(m,ms=1400){bot.classList.add(m);setTimeout(()=>bot.classList.remove(m),ms)}
  /* ---- eyes, head, body follow the pointer and the scroll ---- */
  let px=innerWidth/2,py=innerHeight/2,ex=0,ey=0,hr=0,tilt=0,lastY=scrollY,vel=0,fl=1;
  addEventListener("pointermove",e=>{px=e.clientX;py=e.clientY},{passive:true});
  function loop(){
    if((smallScreen.matches||bot.classList.contains("over-intro"))&&panel.hidden){requestAnimationFrame(loop);return}
    const r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.35,dx=px-cx,dy=py-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/260);
    ex+=((dx/d)*7*k-ex)*.14;ey+=((dy/d)*5*k-ey)*.14;hr+=(Math.max(-10,Math.min(10,dx/50))-hr)*.08;
    const v=scrollY-lastY;lastY=scrollY;vel+=(v-vel)*.2;tilt+=(Math.max(-16,Math.min(16,vel*.9))-tilt)*.12;fl+=((1+Math.min(1.6,Math.abs(vel)/14))-fl)*.15;
    eyes.setAttribute("transform",`translate(${ex.toFixed(2)} ${(ey+Math.max(-4,Math.min(4,vel*.25))).toFixed(2)})`);
    head.setAttribute("transform",`rotate(${hr.toFixed(2)} 60 82)`);
    all.setAttribute("transform",`rotate(${tilt.toFixed(2)} 60 100)`);
    flame.setAttribute("transform",`translate(0 ${(126-126*fl).toFixed(1)}) scale(1 ${fl.toFixed(2)})`);
    requestAnimationFrame(loop);
  }
  if(!RM)requestAnimationFrame(loop);
  function blink(){eyeEls.forEach(e=>e.setAttribute("ry","1"));setTimeout(()=>eyeEls.forEach(e=>e.setAttribute("ry","9")),130)}
  if(!RM)(function sched(){setTimeout(()=>{blink();if(Math.random()<.25)setTimeout(blink,260);sched()},2200+Math.random()*3800)})();
  /* scroll: progress ring, direction reactions, arrival at the end */
  let atEnd=false,scT,routeAt=0;
  addEventListener("scroll",()=>{
    const h=document.documentElement,m=h.scrollHeight-h.clientHeight,p=m>0?h.scrollTop/m:0;ring.style.strokeDashoffset=String(100-p*100);
    bot.classList.add("fly");clearTimeout(scT);scT=setTimeout(()=>bot.classList.remove("fly"),220);
    if(p>.985&&!atEnd&&m>600&&scrollY>500&&Date.now()-routeAt>1500){atEnd=true;mood("flip",900);speak("That's the whole page! Shall I book your free demo class?",{force:true})}
    if(p<.9)atEnd=false;
  },{passive:true});
  /* ---- section-aware tips ---- */
  const TIPS=[[".feats","tip-feats","Every program includes all eight of these."],[".firstband","tip-first","We were the first here to teach MLOps and Full-Stack AI."],["#catalog","tip-cat",COURSES.length+" programs here. Tap me and I'll find the right one for you."],
    [".btable","tip-bat","New batches start every month, weekday or weekend."],[".tracks","tip-trk","Eight career paths. Which one is yours?"],[".trs","tip-trs","Our trainers work in industry and teach what they do."],
    [".partners","tip-par","100+ companies hire from our placement network."],[".gallery","tip-gal","You'll build projects like these."],[".faqgrid","tip-faq","Still have questions? Tap me and call us."],
    [".bento","tip-sal","These are real salary ranges for data roles in India."],[".contact","tip-con","Send a message, or tap me to call right now."],[".tamilbig","tip-tam","அறிவு means knowledge. That's my name too!"]];
  let io=null;
  function watch(){
    if(io)io.disconnect();if(!("IntersectionObserver" in window))return;
    io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&en.target._tip){once(en.target._tip[0],en.target._tip[1]);mood("look",900)}}),{threshold:.35});
    TIPS.forEach(([sel,key,text])=>{const el=document.querySelector(sel);if(el){el._tip=[key,text];io.observe(el)}});
  }
  const ROUTE={programs:"Search by tool or job role. I can also suggest a program.",placements:"Here's how we get you hired.",about:"A little about us.",contact:"We reply within one working day.",signin:"Students, faculty and admin all log in here.",verify:"Type the certificate number to check it.",portal:"Welcome back! Your classes and progress are here."};
  const CTAB={ov:"Here's what you'll be able to do after this program.",cur:"Tap a numbered block to jump to that module.",proj:"These go straight into your portfolio.",cert:"Tap the certificate to see it full size.",bat:"Pick a batch and reserve your seat.",car:"Real salary figures, with the source linked.",faq:"Anything else? Tap me and call us."};
  let lastRoute=null;
  function context(){
    watch();const key=state.route+(state.route==="course"?state.courseId:"");if(key===lastRoute)return;const first=lastRoute===null;lastRoute=key;routeAt=Date.now();atEnd=false;
    if(first)return;mood("spin",800);
    if(state.route==="course"){const c=course(state.courseId);if(c)speak(`${c.short}: ${dur(c)}, ${c.hours} live hours. Want the syllabus?`,{force:true})}
    else if(ROUTE[state.route])speak(ROUTE[state.route],{force:true});
  }
  document.addEventListener("click",e=>{
    const t=e.target.closest("[data-ctab]");if(t&&CTAB[t.dataset.ctab]){speak(CTAB[t.dataset.ctab],{force:true});mood("look",900)}
    if(e.target.closest("[data-brochure]")){mood("happy");speak("Good choice. Fill this in and the full syllabus opens.",{force:true})}
    if(!panel.hidden&&!e.composedPath().includes(bot))close();
  });
  document.addEventListener("submit",()=>setTimeout(()=>{if(document.querySelector(".toast")){mood("happy",2000);mood("wave",2000)}},300),true);
  /* ---- guide panel ---- */
  const FIND={ai:["AI & GenAI",{new:"aie",pro:"agentic"}],data:["Data science & analytics",{new:"da",pro:"dsml"}],cloud:["Cloud, DevOps & MLOps",{new:"aws",pro:"mlops"}],de:["Data engineering",{new:"de",pro:"de"}],scm:["Supply chain",{new:"scm",pro:"scm"}],dm:["Digital marketing",{new:"dmp",pro:"aimkt"}],lang:["Languages",{new:"eng",pro:"ger"}]};
  const ic=n=>typeof I==="function"?I(n):"";
  function view(v,arg){
    const top=t=>`<div class="bp-head"><b>${t}</b><button class="bp-x" data-bot="close" aria-label="Close guide">✕</button></div>`;
    if(v==="menu"){const c=state.route==="course"&&course(state.courseId);
      panel.innerHTML=top("Hi, I'm Arivu Bot. How can I help?")+`<div class="bp-list">
        <button data-bot="find">${ic("target")}<span><b>Find my course</b><small>Two quick questions</small></span></button>
        ${c?`<button data-bot="go" data-brochure="${c.id}">${ic("download")}<span><b>Get this syllabus</b><small>${esc(c.short)}</small></span></button>`:""}
        <button data-bot="go" data-act="enq">${ic("play")}<span><b>Book a free demo class</b><small>Sit in on a live session</small></span></button>
        ${CONFIG.phone?`<a href="tel:${CONFIG.phone.replace(/\s/g,"")}">${ic("phone")}<span><b>Call ${esc(CONFIG.phone)}</b><small>Talk to a counsellor</small></span></a>`:""}
        ${typeof waLink==="function"&&waLink()?`<a href="${waLink()}" target="_blank" rel="noopener">${ic("whatsapp")}<span><b>Chat on WhatsApp</b><small>Usually replies the same day</small></span></a>`:""}
        <button data-bot="go" data-go="programs">${ic("layers")}<span><b>See all ${COURSES.length} programs</b><small>5 weeks to 8 months</small></span></button>
        <button data-bot="top">${ic("rocket")}<span><b>Fly me to the top</b><small>Back to the start of the page</small></span></button></div>`}
    if(v==="find")panel.innerHTML=top("What do you want to work in?")+`<div class="bp-chips">${Object.entries(FIND).map(([k,[l]])=>`<button data-bot="lvl" data-k="${k}">${l}</button>`).join("")}</div><button class="bp-back" data-bot="menu">← Back</button>`;
    if(v==="lvl")panel.innerHTML=top("And where are you now?")+`<div class="bp-chips"><button data-bot="rec" data-k="${arg}" data-l="new">Student or fresher</button><button data-bot="rec" data-k="${arg}" data-l="new">Changing career</button><button data-bot="rec" data-k="${arg}" data-l="pro">Working in this field</button></div><button class="bp-back" data-bot="find">← Back</button>`;
    if(v==="rec"){const c=course(FIND[arg[0]][1][arg[1]]),t=TRACKS[c.track];
      panel.innerHTML=top("I'd start you here")+`<div class="bp-rec" style="--c:${t.color}"><small>${t.name}</small><b>${esc(c.title)}</b><span>${dur(c)} · ${c.hours} live hours · ${c.modules.length} ${c.track==="lang"?"units":"labs"}</span><p>${esc(c.blurb.split(". ")[0].replace(/\.$/,""))}.</p>
        <div class="bp-row"><button class="btn btn-flame btn-sm" data-bot="go" data-course="${c.id}">Open program</button><button class="btn btn-line btn-sm" data-bot="go" data-brochure="${c.id}">Syllabus</button></div></div><button class="bp-back" data-bot="find">← Try again</button>`;mood("happy",1600)}
    const f=panel.querySelector("button:not(.bp-x),a");if(f)setTimeout(()=>f.focus(),30);
  }
  function open(){panel.hidden=false;btn.setAttribute("aria-expanded","true");say.classList.remove("on");bot.classList.add("in","open");view("menu");mood("wave",1500)}
  function close(){panel.hidden=true;btn.setAttribute("aria-expanded","false");bot.classList.remove("open");if(smallScreen.matches&&panel.contains(document.activeElement))$(".menu-btn").focus({preventScroll:true})}
  btn.addEventListener("click",()=>{panel.hidden?open():close()});
  $("#mnav").addEventListener("click",e=>{
    if(!e.target.closest("[data-guide]"))return;
    e.stopPropagation();
    $("#mnav").hidden=true;
    $(".menu-btn").setAttribute("aria-expanded","false");
    state.fab=false;renderFab();
    open();
    $b(".bp-x").focus();
  });
  panel.addEventListener("click",e=>{const a=e.target.closest("[data-bot],a");if(!a)return;const k=a.dataset.bot;
    if(k==="find"||k==="menu")return view(k);if(k==="lvl")return view("lvl",a.dataset.k);if(k==="rec")return view("rec",[a.dataset.k,a.dataset.l]);
    if(k==="top"){close();mood("flip",900);return window.scrollTo({top:0,behavior:RM?"auto":"smooth"})}
    close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){close();if(!smallScreen.matches)btn.focus()}});
  /* hover and long idle */
  btn.addEventListener("pointerenter",()=>{mood("happy",900);if(panel.hidden)once("hover","Tap me! I can find your course or book a demo.")});
  let idleT;const idle=()=>{clearTimeout(idleT);idleT=setTimeout(()=>{mood("wave",1600);speak("Still deciding? Tell me your goal and I'll suggest a program.")},45000)};
  ["pointermove","scroll","keydown"].forEach(ev=>addEventListener(ev,idle,{passive:true}));idle();
  /* render hook + greeting */
  const observer=new IntersectionObserver(entries=>{
    bot.classList.toggle("over-intro",entries.some(e=>e.boundingClientRect.bottom>0&&e.target.isConnected));
  });
  const prev=afterRender;afterRender=function(){
    prev();context();observer.disconnect();
    const intro=document.querySelector(".paths");
    bot.classList.toggle("over-intro",!!intro);
    if(intro)observer.observe(intro);
  };context();
  setTimeout(()=>{bot.classList.add("in");setTimeout(()=>{mood("wave",1800);speak("Vanakkam! I'm Arivu Bot, your guide. Tap me anytime.",{force:true})},RM?0:900)},600);
})();

/* ===== Admission bar with two animated mascots (Nila the owl, Kutti the elephant),
   Course tools, employer directory and salary cards ===== */
/* Data lives inside functions: this file is concatenated after v13.js, whose first render() runs before
   these lines execute, so only hoisted function declarations are safe to use from pageCourse. */
function demandFor(c){
  const FUT="Futurense, 2026",IITK="E&ICT Academy, IIT Kanpur, 2026";
  const D={
    genai:{role:"AI / GenAI Engineer",lo:[5,8],avg:[11,11],hi:[25,50],src:[IITK,"https://eicta.iitk.ac.in/knowledge-hub/artificial-intelligence/ai-engineer-salary-india-2026"],avgNote:"average (Glassdoor)"},
    ds:{role:"Data Scientist",lo:[6,9],avg:[11,12],hi:[20,35],src:[FUT,"https://futurense.com/blog/data-scientist-salary-in-india"]},
    ops:{role:"MLOps Engineer",lo:[6,10],avg:[12,16],hi:[20,35],src:[FUT,"https://futurense.com/blog/mlops-engineer-salary-in-india"]},
    devops:{role:"DevOps Engineer",lo:[3.5,9],avg:[8,10],hi:[18,35],src:["Codegnan, 2026","https://codegnan.com/blogs/devops-engineer-salary/"],hiLab:"Senior · 6–10 yrs"},
    aws:{role:"Cloud / DevOps Engineer",lo:[3.5,9],avg:[8,10],hi:[18,35],src:["Codegnan, 2026 (cloud roles pay in a similar band to DevOps)","https://codegnan.com/blogs/devops-engineer-salary/"],hiLab:"Senior · 6–10 yrs"},
    da:{role:"Data Analyst",lo:[3.5,5],avg:[6.5,7],hi:[12,20],src:[FUT,"https://futurense.com/blog/data-analytics-salary-in-india"]},
    de:{role:"Data Engineer",lo:[4,7],avg:[11.6,12.9],hi:[21,23.2],src:["DataVidhya, citing AmbitionBox, 2026","https://datavidhya.com/blog/data-engineer-salary/"]},
    scm:{role:"Supply Chain Analyst",lo:[3,6],avg:null,hi:[12,20],src:[IITK,"https://eicta.iitk.ac.in/knowledge-hub/supply-chain/supply-chain-management-salary-india-2026"]},
    dm:{role:"Digital Marketer",lo:[2.5,2.8],avg:[3.3,3.7],hi:[9.3,10.3],src:["Kraftshala, 2026","https://www.kraftshala.com/blog/digital-marketing-salary-in-india/"],loLab:"Executive · fresher",hiLab:"Manager · 6–9 yrs"}
  };
  if(c.track==="lang")return null;
  const d=D[c.id]||D[c.track];if(!d)return null;
  if(c.id==="mle")return{...D.ds,role:"Data Scientist / ML Engineer"};
  return d;
}
function companiesFor(track){
  const IT=["TCS","Infosys","Wipro","HCLTech","Accenture","Cognizant","Capgemini","Tech Mahindra","LTIMindtree","IBM","Oracle","Zoho","Freshworks"];
  const BIG4=["Deloitte","EY","PwC","KPMG"],PROD=["Amazon","Microsoft","Google","Walmart Global Tech","Flipkart","Swiggy","PayPal"],
    AN=["Fractal","Mu Sigma","Tiger Analytics","LatentView","Tredence"],BFSI=["Goldman Sachs","JPMorgan Chase","American Express","HDFC Bank","ICICI Bank"];
  const L={
    genai:[...PROD,...IT.slice(0,8),"Fractal","Tiger Analytics",...BIG4.slice(0,2)],
    ds:[...AN,...PROD.slice(0,5),...BFSI.slice(0,3),...IT.slice(0,6),...BIG4.slice(0,2)],
    ops:[...PROD.slice(0,5),...IT,"Fractal","Tiger Analytics"],
    da:[...BIG4,...AN.slice(0,4),...BFSI,...IT.slice(0,6),"Amazon","Flipkart"],
    de:[...PROD.slice(0,5),...IT.slice(0,8),"Tiger Analytics","LatentView",...BIG4.slice(0,2)],
    scm:["Amazon","Flipkart","DHL","Maersk","Blue Dart","Delhivery","Hyundai","Ashok Leyland","TVS Motor","Hindustan Unilever","ITC","Asian Paints","Reliance Retail","Tata Steel","Saint-Gobain","Accenture","Deloitte","Cognizant"],
    dm:["Zoho","Freshworks","Dentsu","GroupM","Ogilvy","Swiggy","Zomato","Nykaa","Myntra","Amazon","Flipkart","Accenture","WPP","Publicis","Infosys","TCS","Wipro","Reliance Retail"]
  };
  return L[track]||L.ds;
}
function mono(n){const w=n.replace(/[^A-Za-z0-9 ]/g," ").split(/\s+/).filter(Boolean);return(w.length>1?w[0][0]+w[1][0]:w[0].slice(0,2)).toUpperCase()}
function hueOf(n){let h=0;for(const ch of n)h=(h*31+ch.charCodeAt(0))%360;return h}

/* ---------- Tools covered ---------- */
function toolsGrid(c){
  const lang=c.track==="lang";
  return`<div class="toolsx anim-on"><div class="toolsx-h"><span class="eyebrow">${lang?"Skills":"Tools covered"}</span><h2 class="ch2">${lang?"What you'll practise":"Tools you'll work with"}</h2><span class="toolsx-n"><b>${c.tools.length}</b>${lang?"skills":"tools"}</span></div>
    <div class="tlg">${c.tools.map((x,i)=>`<div class="tl" style="--h:${hueOf(x)};--i:${i}"><span class="tl-m">${esc(mono(x))}</span><b>${esc(x)}</b></div>`).join("")}</div></div>`;
}

// Company marks are served from the site. See company-logos/SOURCES.md.
const employerAssets={
  "Accenture": "accenture.svg",
  "Amazon": "amazon.svg",
  "American Express": "americanexpress.svg",
  "Ashok Leyland": "ashokleyland.svg",
  "Asian Paints": "asianpaints.svg",
  "Blue Dart": "bluedart.svg",
  "Capgemini": "capgemini.svg",
  "Cognizant": "cognizant.svg",
  "DHL": "dhl.svg",
  "Delhivery": "delhivery.svg",
  "Deloitte": "deloitte.svg",
  "Dentsu": "dentsu.svg",
  "EY": "ey.svg",
  "Flipkart": "flipkart.png",
  "Fractal": "fractal.png",
  "Freshworks": "freshworks.svg",
  "Goldman Sachs": "goldmansachs.svg",
  "Google": "google.svg",
  "GroupM": "groupm.png",
  "HCLTech": "hcltech.svg",
  "HDFC Bank": "hdfcbank.svg",
  "Hindustan Unilever": "hindustanunilever.svg",
  "Hyundai": "hyundai.svg",
  "IBM": "ibm.svg",
  "ICICI Bank": "icicibank.svg",
  "ITC": "itc.svg",
  "Infosys": "infosys.svg",
  "JPMorgan Chase": "jpmorganchase.svg",
  "KPMG": "kpmg.svg",
  "LTIMindtree": "ltimindtree.svg",
  "LatentView": "latentview.svg",
  "Maersk": "maersk.svg",
  "Microsoft": "microsoft.svg",
  "Mu Sigma": "musigma.webp",
  "Myntra": "myntra.svg",
  "Nykaa": "nykaa.svg",
  "Ogilvy": "ogilvy.svg",
  "Oracle": "oracle.svg",
  "PayPal": "paypal.svg",
  "Publicis": "publicis.svg",
  "PwC": "pwc.svg",
  "Reliance Retail": "relianceretail.svg",
  "Saint-Gobain": "saintgobain.svg",
  "Swiggy": "swiggy.svg",
  "TCS": "tcs.svg",
  "TVS Motor": "tvsmotor.svg",
  "Tata Steel": "tatasteel.svg",
  "Tech Mahindra": "techmahindra.svg",
  "Tiger Analytics": "tigeranalytics.svg",
  "Tredence": "tredence.png",
  "WPP": "wpp.svg",
  "Walmart Global Tech": "walmartglobaltech.svg",
  "Wipro": "wipro.svg",
  "Zoho": "zoho.svg",
  "Zomato": "zomato.png"
};
const employerTracks=['genai','ds','ops','da','de','scm','dm'];
const employerNames=[...new Set(employerTracks.flatMap(companiesFor))].sort((a,b)=>a.localeCompare(b,'en'));
const featuredEmployers=['Google','Microsoft','Infosys','Amazon','Accenture','Zoho','TCS','IBM','Deloitte','Capgemini'];
const listEmployers=key=>key==='all'?employerNames:companiesFor(key);
function employerOptions(key){
  return ['all',...employerTracks].map(id=>`<option value="${id}" ${id===key?'selected':''}>${id==='all'?'All career tracks':esc(TRACKS[id].name)}</option>`).join('');
}
const employerTitles={
  'GroupM':'WPP Media (formerly GroupM)',
  'LTIMindtree':'LTM (formerly LTIMindtree)',
  'Accenture':'Accenture (including Accenture Song)'
};
function employerMark(name,caption=false){
  const title=employerTitles[name]||name;
  const file=employerAssets[name];
  const image=file?`<img src="/company-logos/${file}" alt="${caption?'':esc(title)}" loading="lazy" decoding="async">`:'';
  return `<li class="employer-mark" title="${esc(title)}" data-logo="${file?.split('.')[0]||''}">${image}<span ${image&&!caption?'hidden':''}>${esc(title)}</span></li>`;
}
document.addEventListener('error',e=>{
  if(!e.target.matches?.('.employer-mark img'))return;
  e.target.nextElementSibling.hidden=false;
  e.target.remove();
},true);
function employerGrid(key){
  const names=key==='all'?featuredEmployers:companiesFor(key).slice(0,10);
  return names.map(n=>employerMark(n)).join('');
}
function employerWall(track='all'){
  const isCourse=track!=='all';
  return `<section class="employers ${isCourse?'course-employers':'homewall'}" aria-label="Industry examples" data-employers="${track}">
    <div class="${isCourse?'':'wrap'}">
      <div class="employer-heading">
        <div><span class="employer-label">Explore careers</span>
          <h2>${isCourse?'Companies to explore':'Where your skills can take you'}</h2>
        </div>
        ${isCourse?'':`<label class="employer-filter"><span class="sr">Filter companies by track</span><select data-employer-track>${employerOptions(track)}</select></label>`}
      </div>
      <ul class="employer-grid" aria-label="Company logos" aria-live="polite">${employerGrid(track)}</ul>
      <div class="employer-foot">
        <p>These companies are industry examples. Listings do not imply open roles or a placement partnership.</p>
        <button type="button" data-directory><span>View all companies</span> <span aria-hidden="true">→</span></button>
      </div>
    </div>
  </section>`;
}
function showEmployerDirectory(key){
  const ta=document.documentElement.lang==='ta';
  const dlg=document.createElement('dialog');
  dlg.className='discovery-modal employer-directory';
  dlg.setAttribute('aria-labelledby','employer-title');
  dlg.innerHTML=`<header><h2 id="employer-title">${ta?'நிறுவனங்கள்':'Explore companies'}</h2>
    <button class="ad-close" aria-label="Close" type="button">×</button></header>
    <div class="directory-tools">
      <input type="search" aria-label="Search by company name" placeholder="${ta?'நிறுவனத்தைத் தேடுங்கள்':'Search by company name'}">
      <select aria-label="Filter companies by track">${employerOptions(key)}</select>
    </div><p class="directory-count" aria-live="polite"></p>
    <div class="ad-body" tabindex="0"><ul class="employer-grid"></ul>
      <p class="ad-note">${ta?'இவை துறை சார்ந்த உதாரணங்கள் மட்டுமே.':'These examples do not indicate a current opening or a partnership with Arivu.'}</p>
    </div>`;
  const search=dlg.querySelector('input'),filter=dlg.querySelector('select'),results=dlg.querySelector('ul');
  function refresh(){
    const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
    const term=clean(search.value),hits=listEmployers(filter.value).filter(n=>clean(employerTitles[n]||n).includes(term));
    results.innerHTML=hits.map(n=>employerMark(n,true)).join('');
    dlg.querySelector('.directory-count').textContent=hits.length?(ta?hits.length+' நிறுவனங்கள்':hits.length+(hits.length===1?' company':' companies')):(ta?'வேறு பெயரை முயற்சிக்கவும்.':'No matches. Try another name or select all career tracks.');
    dlg.querySelector('.ad-body').scrollTop=0;
  }
  if(ta){
    filter.options[0].textContent='எல்லா துறைகளும்';
    dlg.querySelector('.ad-close').setAttribute('aria-label','மூடு');
    search.setAttribute('aria-label',search.placeholder);
    filter.setAttribute('aria-label','துறையைத் தேர்வு செய்யவும்');
  }
  const close=()=>dlg.close();
  dlg.querySelector('.ad-close').onclick=close;
  dlg.onclick=e=>{if(e.target===dlg)close()};
  search.oninput=filter.onchange=refresh;
  dlg.onclose=()=>{dlg.remove();removeEventListener('popstate',close)};
  addEventListener('popstate',close);
  search.autofocus=matchMedia("(pointer:fine) and (min-width:681px)").matches;
  document.body.append(dlg);refresh();dlg.showModal();
}
document.addEventListener('change',e=>{
  if(!e.target.matches('[data-employer-track]'))return;
  const region=e.target.closest('[data-employers]');
  region.dataset.employers=e.target.value;
  region.querySelector('ul').innerHTML=employerGrid(e.target.value);
});
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-directory]');
  if(button)showEmployerDirectory(button.closest('[data-employers]').dataset.employers);
});

/* ---------- Demand & salary ---------- */
function _mid(a){return a?(a[0]+a[1])/2:null}
function _rng(a){return a?(a[0]===a[1]?`₹${a[0]}L`:`₹${a[0]}–${a[1]}L`):""}
function salaryCurve(d){
  const v=[_mid(d.lo),d.avg?_mid(d.avg):(_mid(d.lo)+_mid(d.hi))/2,_mid(d.hi)],mx=v[2]*1.08,X=[34,160,286],Y=v.map(x=>150-x/mx*112);
  const line=`M${X[0]},${Y[0]} C${X[0]+60},${Y[0]} ${X[1]-62},${Y[1]} ${X[1]},${Y[1]} S${X[2]-56},${Y[2]} ${X[2]},${Y[2]}`;
  const labs=[[_rng(d.lo),d.loLab||"Fresher"],[d.avg?_rng(d.avg):"",d.avg?(d.avgNote||"Average"):"Mid-career"],[_rng(d.hi),d.hiLab||"Senior"]];
  return`<svg class="sal" viewBox="0 0 320 178" role="img" aria-label="Salary for ${esc(d.role)}: fresher ${labs[0][0]}, ${d.avg?"average "+labs[1][0]+", ":""}senior ${labs[2][0]} per year">
    <defs><linearGradient id="salF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27f5c2" stop-opacity=".55"/><stop offset="1" stop-color="#27f5c2" stop-opacity="0"/></linearGradient>
      <linearGradient id="salS" x1="0" x2="1"><stop offset="0" stop-color="#35e7ff"/><stop offset="1" stop-color="#27f5c2"/></linearGradient></defs>
    ${[40,75,110,145].map(y=>`<line x1="20" x2="300" y1="${y}" y2="${y}" class="sal-g"/>`).join("")}
    <path class="sal-a" d="${line} L${X[2]},152 L${X[0]},152Z" fill="url(#salF)"/>
    <path class="sal-l" d="${line}" stroke="url(#salS)" pathLength="1"/>
    ${X.map((x,i)=>`<g class="sal-p" style="--i:${i}"><line x1="${x}" x2="${x}" y1="${Y[i]+8}" y2="152" class="sal-v"/><circle cx="${x}" cy="${Y[i]}" r="6"/>${labs[i][0]?`<text x="${x}" y="${Y[i]-14}" text-anchor="middle" class="sal-n">${labs[i][0]}</text>`:""}<text x="${x}" y="170" text-anchor="middle" class="sal-t">${esc(labs[i][1].split(" · ")[0].replace(" (Glassdoor)",""))}</text></g>`).join("")}
  </svg>`;
}
function careersHTML(c){
  const d=demandFor(c);if(!d)return"";
  const t=TRACKS[c.track];
  const lad=[[d.loLab||"Fresher · 0–2 yrs",d.lo],[d.avg?(d.avgNote?"Average pay":"Average · mid-level"):"",d.avg],[d.hiLab||"Senior",d.hi]].filter(r=>r[1]);
  const mx=d.hi[1];
  return`<span class="eyebrow">Demand &amp; salary</span><h2 class="ch2">What a ${esc(d.role)} earns in India</h2>
  <div class="dmx anim-on">
    <div class="dm-card"><div class="dm-h"><span class="dm-ic">${I("chart")}</span><div><b>Annual salary</b><small>${esc(d.role)} · ₹ lakh per year</small></div></div>${salaryCurve(d)}</div>
    <div class="dm-card"><div class="dm-h"><span class="dm-ic">${I("level")}</span><div><b>Career ladder</b><small>Pay grows with experience</small></div></div>
      <div class="dm-lad">${lad.map((r,i)=>`<div class="dl" style="--w:${Math.max(14,Math.round(r[1][1]/mx*100))}%;--i:${i}"><div><span>${esc(r[0])}</span><b>${_rng(r[1])}</b></div><i><em></em></i></div>`).join("")}</div>
      <p class="dm-roles">${I("briefcase")} ${t.out}</p></div>
  </div>
  <p class="srcs">Source: <a href="${d.src[1]}" target="_blank" rel="noopener">${esc(d.src[0])}</a>. Market figures for India; pay varies by city, company and skills. These are not placement or salary guarantees.</p>
  ${employerWall(c.track)}`;
}

/* ---------- Mascots ---------- */
function owlSVG(){return`<svg class="m-svg" viewBox="0 0 120 140" aria-hidden="true">
  <defs><linearGradient id="owB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46f0bf"/><stop offset="1" stop-color="#0d8a74"/></linearGradient>
    <radialGradient id="owE" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#f3fffb"/><stop offset="1" stop-color="#c4f5e3"/></radialGradient></defs>
  <ellipse class="m-sh" cx="60" cy="135" rx="30" ry="4"/>
  <g class="m-body">
    <g class="m-wl"><path d="M24 66 C8 80 8 104 24 114 C30 98 32 80 24 66Z" fill="#0f977c"/></g>
    <g class="m-wr"><path d="M96 66 C112 80 112 104 96 114 C90 98 88 80 96 66Z" fill="#0f977c"/></g>
    <path d="M60 20 C88 20 100 44 100 74 C100 108 84 128 60 128 C36 128 20 108 20 74 C20 44 32 20 60 20Z" fill="url(#owB)"/>
    <path d="M60 64 C78 64 86 82 86 100 C86 116 76 124 60 124 C44 124 34 116 34 100 C34 82 42 64 60 64Z" fill="url(#owE)"/>
    <path d="M44 86q4 4 8 0q4 4 8 0q4 4 8 0M40 96q4 4 8 0q4 4 8 0q4 4 8 0q4 4 8 0" stroke="#86dcc0" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="44" cy="52" rx="17" ry="16" fill="url(#owE)"/><ellipse cx="76" cy="52" rx="17" ry="16" fill="url(#owE)"/>
    <g class="m-eye"><circle cx="44" cy="52" r="10" fill="#fff"/><g class="m-pup"><circle cx="44" cy="53" r="5.6" fill="#1a1440"/><circle cx="46.2" cy="50.6" r="1.9" fill="#fff"/></g></g>
    <g class="m-eye"><circle cx="76" cy="52" r="10" fill="#fff"/><g class="m-pup"><circle cx="76" cy="53" r="5.6" fill="#1a1440"/><circle cx="78.2" cy="50.6" r="1.9" fill="#fff"/></g></g>
    <g fill="rgba(170,235,255,.16)" stroke="#241a5e" stroke-width="3"><circle cx="44" cy="52" r="13"/><circle cx="76" cy="52" r="13"/></g>
    <path d="M57 51q3-4 6 0M31 49l-9-3M89 49l9-3" stroke="#241a5e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M55 62h10l-5 10z" fill="#ffb703"/>
    <ellipse cx="34" cy="68" rx="5" ry="3" fill="#ff8fc8" opacity=".55"/><ellipse cx="86" cy="68" rx="5" ry="3" fill="#ff8fc8" opacity=".55"/>
    <g class="m-cap"><path d="M60 6 L94 18 L60 30 L26 18Z" fill="#241a5e"/><path d="M42 23v8c10 5 26 5 36 0v-8L60 30z" fill="#1a1440"/>
      <g class="m-tas"><path d="M60 18 L88 24 L88 36" stroke="#ffd36b" stroke-width="2" fill="none"/><circle cx="88" cy="38" r="3.4" fill="#ffd36b"/></g></g>
    <path d="M50 127c-2 4 8 4 6 0M64 127c-2 4 8 4 6 0" fill="#ffb703" stroke="#e08f00" stroke-width="1.5"/>
    <g class="m-book"><path d="M33 100 L60 106 L87 100 L87 123 L60 128 L33 123Z" fill="#ff5fd2"/>
      <path d="M36 99 L60 104 L60 125 L36 120Z" fill="#fff"/><path d="M84 99 L60 104 L60 125 L84 120Z" fill="#f3f0ff"/>
      <path d="M40 106l15 3M40 111l15 3M40 116l11 2M65 109l15-3M65 114l15-3" stroke="#9d7bff" stroke-width="1.4" stroke-linecap="round"/>
      <path class="m-page" d="M84 99 L60 104 L60 125 L84 120Z" fill="#fff" stroke="#e5dcff" stroke-width=".8"/></g>
  </g></svg>`}
function eleSVG(){return`<svg class="m-svg" viewBox="0 0 140 140" aria-hidden="true">
  <defs><linearGradient id="elB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c3ff"/><stop offset="1" stop-color="#6a73f2"/></linearGradient></defs>
  <ellipse class="m-sh" cx="70" cy="135" rx="38" ry="4"/>
  <g class="m-body">
    <g class="m-code" aria-hidden="true"><text x="34" y="96">&lt;/&gt;</text><text x="98" y="92">AI</text><text x="64" y="90">{ }</text></g>
    <g class="m-el"><path d="M44 38 C10 26 2 70 18 90 C28 102 46 94 50 80Z" fill="url(#elB)"/><path d="M40 46 C18 40 14 70 24 82 C31 90 42 84 44 76Z" fill="#ffc2e0" opacity=".85"/></g>
    <g class="m-er"><path d="M96 38 C130 26 138 70 122 90 C112 102 94 94 90 80Z" fill="url(#elB)"/><path d="M100 46 C122 40 126 70 116 82 C109 90 98 84 96 76Z" fill="#ffc2e0" opacity=".85"/></g>
    <ellipse cx="70" cy="114" rx="30" ry="18" fill="#7480f3"/>
    <ellipse cx="70" cy="60" rx="34" ry="32" fill="url(#elB)"/>
    <path d="M58 30q12-8 24 0" stroke="#c9d8ff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <g class="m-eye"><circle cx="56" cy="58" r="7.5" fill="#fff"/><g class="m-pup"><circle cx="56" cy="59" r="4.2" fill="#1a1440"/><circle cx="57.6" cy="57.2" r="1.5" fill="#fff"/></g></g>
    <g class="m-eye"><circle cx="84" cy="58" r="7.5" fill="#fff"/><g class="m-pup"><circle cx="84" cy="59" r="4.2" fill="#1a1440"/><circle cx="85.6" cy="57.2" r="1.5" fill="#fff"/></g></g>
    <ellipse cx="47" cy="72" rx="6" ry="3.5" fill="#ff8fc8" opacity=".6"/><ellipse cx="93" cy="72" rx="6" ry="3.5" fill="#ff8fc8" opacity=".6"/>
    <path d="M36 54 C36 14 104 14 104 54" stroke="#241a5e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="29" y="46" width="12" height="20" rx="5" fill="#ff5fd2"/><rect x="99" y="46" width="12" height="20" rx="5" fill="#ff5fd2"/>
    <path d="M34 64 C36 82 44 86 54 86" stroke="#241a5e" stroke-width="3" fill="none" stroke-linecap="round"/><circle class="m-mic" cx="56" cy="86" r="3.8" fill="#35e7ff"/>
    <g class="m-lap"><path d="M40 94 L100 94 L102 122 L38 122Z" fill="#2b2f6b"/><path d="M42 96 L98 96 L100 120 L40 120Z" fill="#33397d"/>
      <circle class="m-logo" cx="70" cy="108" r="5" fill="#27f5c2"/><path d="M30 122 L110 122 L116 130 L24 130Z" fill="#c9d3ff"/><path d="M60 125h20" stroke="#8f9ae8" stroke-width="2" stroke-linecap="round"/></g>
    <g class="m-tr"><path d="M62 76 C60 92 64 102 58 112 C55 117 60 121 64 117 C72 106 78 92 78 76Z" fill="#7d8af6"/><path d="M62 106q5 2 9 0M63 98q5 2 9 0" stroke="#5c64d9" stroke-width="1.4" fill="none"/></g>
  </g></svg>`}
function mascot(k){const owl=k==="owl";return`<button class="masc ${k}" data-masc="${k}" aria-label="${owl?"Nila the owl":"Kutti the elephant"}: tap for a tip"><span class="mbub" aria-live="polite"></span>${owl?owlSVG():eleSVG()}<span class="m-name">${owl?"Nila":"Kutti"}</span></button>`}

/* ---------- Admission bar ---------- */
function admList(c){
  const pool=c?[c,...COURSES.filter(x=>x.track===c.track&&x.id!==c.id)]:COURSES.filter(x=>x.track!=="lang");
  const rows=[];pool.forEach(x=>batches(x).forEach(b=>rows.push({c:x,b})));
  rows.sort((a,b)=>a.b.t-b.b.t||(c&&a.c===c?-1:0));
  const seen=new Set();return rows.filter(r=>{const k=r.c.id+r.b.kind;if(seen.has(k))return false;seen.add(k);return true}).slice(0,c?5:7);
}
function startsIn(t){const d=Math.round((t-todayUTC())/DAY);return d<=0?"Starts today":d===1?"Starts tomorrow":`Starts in ${d} days`}
function admBar(c){
  const L=admList(c),f=c?{c,b:nextB(c)}:L[0],t=TRACKS[f.c.track];
  return`<section class="adm anim-on" aria-label="Admissions open"><div class="wrap"><div class="adm-in">

    <div class="adm-card" style="--c:${t.color}">
      <div class="adm-top"><span class="adm-tag"><i></i>Admissions open</span><button class="ad-card ad-schedule" data-calendar="${c?c.id:''}">Batch calendar</button></div>
      <div class="adm-main"><div class="adm-date"><small>Estimated start</small><b>${fmtD(f.b.t,{day:"numeric",month:"short"})}</b><span class="adm-si">${startsIn(f.b.t)}</span></div>
        <div class="adm-what"><button class="adm-chip" data-course="${f.c.id}">${I(t.ic)}${esc(f.c.short)}</button><span>${I("pin")} Puducherry · Villupuram · ${I("monitor")} Live online</span><span>${I("calendar")} ${f.b.kind} · ${sched(f.c,f.b.kind)}</span></div></div>
      <div class="adm-act"><div class="adm-dd"><button class="btn btn-line btn-sm" data-admdd aria-expanded="false" aria-controls="admlist">${I("calendar")} Upcoming batches <span class="car" aria-hidden="true">▾</span></button>
          <div class="adm-list" id="admlist" hidden>${L.map(r=>`<button data-course="${r.c.id}"><span class="al-d"><b>${new Date(r.b.t).getUTCDate()}</b>${fmtD(r.b.t,{month:"short"})}</span><span class="al-c"><b>${esc(r.c.short)}</b><small>${r.b.kind} · ${startsIn(r.b.t).replace("Starts ","")}</small></span><span class="al-go">→</span></button>`).join("")}</div></div>
        <a class="btn btn-flame btn-sm" href="tel:+918300094669">${I("phone")} Call 83000 94669</a></div>
    </div>

  </div></div></section>`;
}

(function(){
  const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LINES={
    owl:()=>{const f=admList(state.route==="course"?course(state.courseId):null)[0];return[`Hoo! ${f.c.short}: ${startsIn(f.b.t).toLowerCase()}.`,"Arivu means knowledge. I'm here for that.","Tap “Upcoming batches” to see every date.","I've read every syllabus. Twice.","Classes are recorded, so you never miss one."]},
    ele:()=>["Our Villupuram branch is now open! First 100 students get a free bag & study kit.","Questions? Call 83000 94669.","Elephants never forget. Recordings help you too!","Weekend batches suit working people.","Tap “Book a free demo” to try a class.","Classroom in Puducherry and Villupuram, or live online."]
  };
  const idx={owl:0,ele:0};
  function say(m,txt){const b=m.querySelector(".mbub");b.textContent=txt;m.classList.add("talk");clearTimeout(m._t);m._t=setTimeout(()=>m.classList.remove("talk"),3600)}
  document.addEventListener("click",e=>{
    const m=e.target.closest("[data-masc]");
    if(m){const k=m.dataset.masc,L=LINES[k]();say(m,L[idx[k]++%L.length]);m.classList.remove("hop");void m.offsetWidth;m.classList.add("hop");return}
    const dd=e.target.closest("[data-admdd]"),open=$(".adm-list:not([hidden])");
    if(dd){const l=dd.nextElementSibling,o=l.hidden;l.hidden=!o;dd.setAttribute("aria-expanded",String(o));if(o){const owl=$(".masc.owl");if(owl)say(owl,"Pick a date. Tap one to see the program.")}return}
    if(open&&!e.composedPath().includes(open)){open.hidden=true;const b=$("[data-admdd]");if(b)b.setAttribute("aria-expanded","false")}
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){const o=$(".adm-list:not([hidden])");if(o){o.hidden=true;const b=$("[data-admdd]");b.setAttribute("aria-expanded","false");b.focus()}}});
  /* eyes follow the pointer; on touch, they follow the scroll */
  let px=innerWidth/2,py=innerHeight/2,q=false;
  function look(){q=false;$$(".masc").forEach(m=>{const r=m.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    const cx=r.left+r.width/2,cy=r.top+r.height*.4,dx=px-cx,dy=py-cy,d=Math.hypot(dx,dy)||1,k=Math.min(1,d/260);
    m.querySelectorAll(".m-pup").forEach(p=>p.style.transform=`translate(${(dx/d*2.8*k).toFixed(2)}px,${(dy/d*2.4*k).toFixed(2)}px)`);
    m.style.setProperty("--lean",Math.max(-7,Math.min(7,dx/90)).toFixed(2)+"deg")})}
  const req=()=>{if(!q){q=true;requestAnimationFrame(look)}};
  if(!RM){addEventListener("pointermove",e=>{px=e.clientX;py=e.clientY;req()},{passive:true});
    let ly=scrollY;addEventListener("scroll",()=>{const v=scrollY-ly;ly=scrollY;py=innerHeight/2+(v>0?260:-260);req()},{passive:true})}

  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("on");io.unobserve(en.target)}}),{threshold:0,rootMargin:"0px 0px -12% 0px"});
  let greeted=false;
  const prev=afterRender;
  afterRender=function(){prev();
    if(state.route==="course"&&!$(".adm")){const h=$(".cx-hero");if(h)h.insertAdjacentHTML("afterend",admBar(course(state.courseId)))}
    $$(".anim-on:not(.on)").forEach(x=>RM?x.classList.add("on"):io.observe(x));
    if(!greeted&&$(".adm")){greeted=true;setTimeout(()=>{const o=$(".masc.owl");if(o&&!RM)say(o,LINES.owl()[0])},2200)}
  };
})();

/* ===== Villupuram branch grand opening (Sunday 13 Dec 2026, 7:45–8:45 AM IST) ===== */
function openingHTML(){
  if(Date.now()>Date.UTC(2027,0,31))return"";
  const addr=CONFIG.campuses[0][1],map=CONFIG.maps;
  const conf=Array.from({length:18},(_,i)=>`<i style="--x:${(i*37)%100}%;--d:${(i%6)*.55}s;--h:${(i*53)%360};--r:${(i*29)%180}deg"></i>`).join("");
  return`<section class="gopen anim-on" aria-label="Villupuram branch now open"><div class="wrap"><div class="go-card">
    <div class="go-conf" aria-hidden="true">${conf}</div>
    <div class="go-l">
      <span class="go-tag">Now open</span>
      <h2>Our Villupuram branch is <em>now open</em></h2>
      <p>We opened on Monday, 14 December 2026. Admissions are open: visit our new classroom, meet the team and book a free demo class. The first 100 students get a free Arivu bag and study kit.</p>
      <div class="go-addr">${I("pin")}<span><b>Arivu Institute of AI &amp; Analytics, Villupuram</b>${esc(addr)}</span></div>
      <div class="go-btns"><a class="btn btn-flame" href="${map}" target="_blank" rel="noopener">${I("pin")} Get directions</a><a class="btn btn-line" href="tel:+918300094669">${I("phone")} 83000 94669</a><button class="btn btn-line" data-act="enq">${I("calendar")} Book a free demo</button></div>
    </div>
    <div class="go-r"><div class="go-date"><span class="go-rib" aria-hidden="true"></span><small>Opened</small><b>14</b><span>December 2026</span><em class="go-time">Admissions open</em></div></div>
  </div></div></section>`;
}
(function(){
  setInterval(()=>{const el=$(".go-cd");if(!el)return;let s=Math.max(0,Math.floor((+el.dataset.open-Date.now())/1000));
    const v={d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60};
    el.querySelectorAll("[data-g]").forEach(b=>{const n=String(v[b.dataset.g]).padStart(2,"0");if(b.textContent!==n)b.textContent=n})},1000);
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("on");io.unobserve(en.target)}}),{threshold:0,rootMargin:"0px 0px -12% 0px"});
  const prev=afterRender;
  afterRender=function(){prev();
    if(state.route==="contact"&&!$(".gopen")){const h=openingHTML(),at=$("#app .phead");if(h&&at){at.insertAdjacentHTML("afterend",h);io.observe($(".gopen"))}}
    if(state.route==="about"&&!$(".bnx")){const at=$(".about-grid")?.closest("section");if(at){at.insertAdjacentHTML("afterend",benefitsHTML());io.observe($(".bnx"))}}
  };
})();

/* ===== v19: Tech + communication, Maarifa partner, colleges, UAE careers, quiz, EMI, demo slots, Tamil ===== */
(function(){
/* ---------- 1. Language & IELTS courses (with Maarifa Coaching Centre) ---------- */
TRACKS.lang={name:"Languages & IELTS",color:"#f0661a",ic:"lang",out:"Spoken English · IELTS / PTE · French · German · Hindi"};
/* ---------- styles ---------- */


/* ---------- helpers ---------- */
const MF={fz:"/img/maarifa-fawziah.webp",fb:"/img/maarifa-farida.webp"};
const LANGIDS=["eng","ielts","pte","celpip","fr","ger","hin"];
const sec=(inner,soft,cls="")=>`<section class="block${soft?" soft":""} ${cls}"><div class="wrap">${inner}</div></section>`;
const head2=(eb,h,right="")=>`<div class="sechead"><div><span class="eyebrow">${eb}</span><h2>${h}</h2></div>${right}</div>`;

function maarifaHTML(compact){
  const LBL={eng:"Spoken English"};const pills=LANGIDS.map(id=>{const c=course(id);return c?`<button data-course="${id}">${esc(LBL[id]||c.short)}</button>`:""}).join("");
  return`${compact?"":head2("Language partner",'In partnership with <span style="color:#ff9a5a">Maarifa Coaching Centre</span>',`<button class="btn btn-line" data-track="lang">Language courses ${ARROW}</button>`)}
  <div class="mf"><div class="mf-card"><img src="${MF.fz}" alt="Fawziah Ubayathulla" loading="lazy"><div><h3>Fawziah Ubayathulla</h3><div class="r">Founder &amp; Academic Director, Maarifa Coaching Centre</div>
  <p>16+ years of teaching and academic leadership in the UAE. She trains learners in IELTS, Spoken English, French and German, including Emirati learners, with a learner-centred approach to curriculum, assessment and personal coaching.</p></div></div>
  <div class="mf-card"><img src="${MF.fb}" alt="Farida Barkath" loading="lazy"><div><h3>Ms. Farida Barkath</h3><div class="r">Manager – Language Programs &amp; Operations</div>
  <p>Manages language program delivery and operations at Maarifa: batches, schedules, learner progress and coordination with partner institutions.</p></div></div></div>
  <div class="mf-c">${pills}</div>`}

function quizCTA(){return`<div class="quizcta"><div><span class="eyebrow">Not sure where to start?</span><h2>Which course is right for you?</h2><p>Answer 5 quick questions and get a course suggestion, with a free demo class.</p></div><button class="btn btn-flame" data-qz="1">${I("target")} Take the 1-minute quiz</button></div>`}

const GUIDES=[["data-science-course-villupuram","Course guide","Data science course in Villupuram: how to choose","What to learn, how long it takes and what to ask any institute before you join."],
 ["ielts-coaching-villupuram","IELTS","IELTS coaching in Villupuram: Academic or General Training?","Which test you need, how the four sections work and how to prepare."],
 ["ai-jobs-after-any-degree","Careers","AI and data jobs after B.Com, B.Sc, BA or engineering","Entry roles, the skills each one needs, and a step-by-step plan."],
 ["data-analyst-course-villupuram","Course guide","Become a data analyst: Excel, SQL, Power BI and Python","The skills employers test, in the order to learn them."]];
function guidesHTML(){return head2("Free guides","Guides for students and parents",`<a class="btn btn-line" href="/guides/">All guides ${ARROW}</a>`)+`<div class="guides">${GUIDES.map(([s,k,t,d])=>`<a href="/guides/${s}.html"><small>${k}</small><h3>${t}</h3><p>${d}</p></a>`).join("")}</div>`}

/* Opening-day photos and student reviews: add real items here, sections stay hidden while empty. */
const OPENING_PHOTOS=ArivuPublic.photos; /* e.g. ["img/opening-1.jpg","Ribbon cutting"] */
const REVIEWS=ArivuPublic.reviews;        /* e.g. ["Quote from the student","Name · Course"] */
function reviewHTML(){const link=CONFIG.gbpReview||CONFIG.maps;return`<div class="rev"><div><span class="eyebrow">Studied with us?</span><h2>Share your experience on Google</h2><p>Your review helps other students in Villupuram and Puducherry choose the right course.</p></div><a class="btn btn-flame" href="${link}" target="_blank" rel="noopener"><span class="stars" aria-hidden="true">★★★★★</span> Write a review</a></div>`+
  (REVIEWS.length?`<div class="revs">${REVIEWS.map(([q,w])=>`<figure><blockquote>“${esc(q)}”</blockquote><figcaption>${esc(w)}</figcaption></figure>`).join("")}</div>`:"")}
function openingGallery(){return OPENING_PHOTOS.length?head2("Opening day","Villupuram branch opening, 14 December 2026")+`<div class="ogal">${OPENING_PHOTOS.map(([s,t])=>`<img src="${s}" alt="${esc(t)}" loading="lazy">`).join("")}</div>`:""}

/* ---------- 2. Hero slide ---------- */
if(!HS.some(h=>h.tc))HS.unshift({tc:1,img:"genai-hand",tag:"Tech skills + communication",h:'AI skills + <em>English</em> that get you hired, in <em>India &amp; UAE</em>',p:"AI, data science and analytics, together with Spoken English, IELTS and foreign languages. Placement support in India and the UAE (UAE company tie-ups in progress).",course:"eng"});

/* ---------- 3. Colleges & Schools page ---------- */
const OPTS=[["Value-added certification courses","30–60 hour courses on campus, in slots that fit the timetable, with Arivu course certificates.","AI&DS, AI&ML, CSE, IT, ECE, MBA"],
 ["Faculty Development Programmes","Hands-on FDPs: agentic AI, RAG apps, LLMOps and MLOps, cloud deployment.","Faculty of all departments"],
 ["Workshops, guest lectures & hackathons","1–2 day hands-on workshops, expert talks and AI hackathons with industry problem statements.","All years"],
 ["Industry projects & internships","Mini and final-year projects mentored by working data scientists.","Pre-final & final year"],
 ["Communication, IELTS & languages","Spoken English, interview communication, IELTS/PTE and French, German or Hindi, with Maarifa Coaching Centre.","All years"],
 ["Placement readiness & support","Skill tests, mock interviews, resume and portfolio reviews, and placement support in India & UAE (UAE tie-ups in progress).","Final year"],
 ["Centre of Excellence in AI & Analytics","A jointly branded lab and yearly calendar of courses, FDPs and events.","Institution-wide"]];
const PROGS=[["Python for Data Science & AI","30 h","Python, NumPy, pandas, visualisation, mini project","1st–2nd year"],
 ["Machine Learning with Projects","40 h","Regression, classification, ensembles, evaluation, deployment","2nd–3rd year"],
 ["Generative AI & Prompt Engineering","30 h","LLMs, prompting, embeddings, RAG app with LangChain","3rd–4th year"],
 ["Agentic AI Engineering","40 h","Tool-calling agents, LangGraph, multi-agent workflows","4th year, PG"],
 ["MLOps & LLMOps","40 h","Docker, CI/CD, MLflow, monitoring, deploying LLM apps","4th year, PG"],
 ["Data Analytics with Power BI & SQL","30 h","SQL Server, Power Query, DAX, dashboards","All branches, MBA"],
 ["Cloud for AI (AWS)","30 h","Core AWS services, SageMaker, serverless ML","3rd–4th year"],
 ["Supply Chain Analytics","30 h","Forecasting, inventory, procurement analytics","MBA, Mechanical"],
 ["Communication Skills & Spoken English*","30 h","Fluency, presentations, group discussion, HR & technical interviews","All years",1],
 ["IELTS / PTE / TOEFL preparation*","40 h","All four skills, mock tests for study and jobs abroad","Final year, PG",1],
 ["Foreign languages: French, German, Hindi*","40 h","Beginner speaking, reading and writing","All years",1]];
function pageColleges(){return`<section class="pg-h"><div class="wrap"><span class="eyebrow">For colleges &amp; schools</span>
  <h1>Make your students industry-ready in <em>AI &amp; Data Science</em>, with communication skills</h1>
  <p>On-campus certification courses, faculty development, workshops, industry projects, Spoken English and IELTS, and placement support in India &amp; UAE. Delivered by working data scientists from Villupuram, with Maarifa Coaching Centre for languages. An ISO 9001:2015 certified institute.</p>
  <div class="tc-btns"><a class="btn btn-flame" href="/docs/Arivu_Partnership_Proposal_Colleges.pdf" target="_blank" rel="noopener">${I("download")} College proposal (PDF)</a><a class="btn btn-line" href="/docs/Arivu_Partnership_Proposal_Schools.pdf" target="_blank" rel="noopener">${I("download")} School proposal (PDF)</a><button class="btn btn-line" data-jump2="cf2">${I("calendar")} Request a meeting</button></div></div></section>
  ${sec(head2("Partnership options","Seven ways to work with us, from one workshop to a Centre of Excellence")+`<div class="opt7">${OPTS.map(([t,d,f],i)=>`<div><span class="n">${i+1}</span><h3>${t.replace(/&/g,"&amp;")}</h3><p>${d.replace(/&/g,"&amp;")}</p><span class="t">${f.replace(/&/g,"&amp;")}</span></div>`).join("")}</div>`,1)}
  ${sec(head2("Curriculum","Suggested on-campus programs")+`<div style="overflow-x:auto"><table class="ptab"><tr><th>Program</th><th>Hours</th><th>Key topics</th><th>Best for</th></tr>${PROGS.map(([a,b,c,d,l])=>`<tr class="${l?"lg":""}"><td><b>${a.replace(/&/g,"&amp;")}</b></td><td>${b}</td><td>${c.replace(/&/g,"&amp;")}</td><td>${d.replace(/&/g,"&amp;")}</td></tr>`).join("")}</table></div><p class="srcs">*Delivered with our partner Maarifa Coaching Centre. Hours and content can be adjusted to your academic calendar.</p>`)}
  ${sec(`<div class="tc-band" style="grid-template-columns:1fr 1fr 1fr;align-items:start">${[["For students","Job-ready tech skills plus English and communication, portfolio projects on real data, verifiable course certificates."],["For faculty","Current GenAI and agentic AI tools, ready-to-use labs and datasets, project guidance support."],["For the institution","Industry MoU and activity records, evidence for NAAC / NBA, stronger placements in India and abroad."]].map(([h,p])=>`<div><h3 style="margin:0 0 8px;color:#fff">${h}</h3><p style="margin:0">${p}</p></div>`).join("")}</div>`,1)}
  ${sec(head2("Downloads","Share the proposal with your management")+`<div class="dl2"><a href="/docs/Arivu_Partnership_Proposal_Colleges.pdf" target="_blank" rel="noopener">${I("download")}<span>Proposal for colleges<small>PDF · 7 pages</small></span></a><a href="/docs/Arivu_Partnership_Proposal_Schools.pdf" target="_blank" rel="noopener">${I("download")}<span>Proposal for schools<small>PDF · 7 pages</small></span></a></div>`)}
  ${sec(head2("Request a meeting","Tell us about your institution")+`<form class="cf2" id="cf2" novalidate>
   <div class="full" id="c2-i"><label for="c2i">College or school name</label><input id="c2i" autocomplete="organization"><span class="msg"></span></div>
   <div id="c2-n"><label for="c2n">Your name</label><input id="c2n" autocomplete="name"><span class="msg"></span></div>
   <div><label for="c2r">Your role</label><select id="c2r"><option>Principal / Director</option><option>Head of Department</option><option>Placement officer</option><option>Faculty</option><option>Management / Trustee</option><option>Other</option></select></div>
   <div id="c2-p"><label for="c2p">Phone / WhatsApp</label><input id="c2p" inputmode="numeric" maxlength="10" autocomplete="tel-national"><span class="msg"></span></div>
   <div id="c2-e"><label for="c2e">Email</label><input id="c2e" type="email" autocomplete="email"><span class="msg"></span></div>
   <div class="full"><label for="c2m">What are you interested in?</label><textarea id="c2m" rows="3" placeholder="For example: a GenAI workshop for AI&DS students, an FDP, Spoken English for final years"></textarea></div>
   <div class="full"><button class="btn btn-flame" type="submit">Send request ${ARROW}</button></div></form>`,1)}`}

/* ---------- 8. Careers in the UAE ---------- */
const ROLES=[["Data Analyst","Excel, SQL, Power BI or Tableau dashboards for retail, logistics, banking and real estate.","da"],
 ["Data Engineer","Data pipelines, SQL, Spark and cloud data platforms.","de"],
 ["Data Scientist / ML Engineer","Forecasting, classification and ML models in production.","dsml"],
 ["AI / GenAI Engineer","LLM apps, RAG and AI agents for business teams.","aie"],
 ["Cloud & DevOps Engineer","AWS, CI/CD, Docker and Kubernetes.","aws"],
 ["Supply Chain Analyst","Demand planning, inventory and logistics analytics for trading and logistics firms.","scm"],
 ["Digital Marketing Executive","SEO, paid ads, social media and analytics.","dmp"]];
function pageUAE(){return`<section class="pg-h"><div class="wrap"><div class="uae-hero"><span class="uae-f" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="eyebrow">Careers in the UAE</span></div>
  <h1>Prepare for data &amp; AI jobs in <em>India and the UAE</em></h1>
  <p>The UAE is a major hub for jobs in technology, logistics, retail, banking and real estate, and English is the main language of business there. We help you build both: job-ready tech skills and confident English.</p>
  <div class="uae" style="max-width:760px"><span class="uae-f" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div><b>Placement support in India &amp; UAE</b><span>Tie-ups with companies in the UAE are in progress. We will list partner companies here once agreements are signed.</span></div></div></div></section>
  ${sec(head2("Roles","Roles to aim for, and the course for each")+`<div class="roles">${ROLES.map(([t,d,id])=>`<div><h3>${t}</h3><p>${d}</p><button data-course="${id}">${esc(course(id)?.short||"")} ${ARROW}</button></div>`).join("")}</div>`,1)}
  ${sec(head2("Your plan","Four steps to a job abroad")+`<div class="steps">${[["Learn the skill","Pick a track and build real projects you can show in interviews."],["Build your English","Spoken English and interview practice; IELTS or PTE if you also plan to study or migrate."],["Get your profile ready","Resume, LinkedIn and GitHub portfolio reviewed by working professionals."],["Placement support","Referrals and interview preparation for roles in India and, as tie-ups are signed, the UAE."]].map(([h,p],i)=>`<div class="step"><span class="n">0${i+1}</span><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`)}
  ${sec(`<div class="note"><b>Please note:</b> we offer placement support, not a guaranteed job or visa. Hiring decisions, visas and work permits are made by employers and UAE authorities. IELTS is not usually required for a UAE work visa, but strong English helps your interviews, and IELTS or PTE is needed for study or migration to countries such as the UK, Canada and Australia.</div>`,1)}
  ${sec(quizCTA())}`}

/* ---------- guides index page (in-app) ---------- */
function pageGuides(){return`<section class="pg-h"><div class="wrap"><span class="eyebrow">Free guides</span><h1>Guides for <em>students &amp; parents</em></h1><p>Plain-language guides on courses, careers and English tests.</p></div></section>${sec(guidesHTML())}`}

ROUTES.push("colleges","uae","guides");
const EXTRA={colleges:pageColleges,uae:pageUAE,guides:pageGuides};
const _render=render;
render=function(){const r=state.route;if(EXTRA[r]){renderNav();$("#app").innerHTML=EXTRA[r]();afterRender();return}_render()};
NAV.splice(4,0,["colleges","Colleges"]);
if(!NAV.some(n=>n[0]==="uae"))NAV.splice(4,0,["uae","UAE Jobs"]);

/* ---------- 4. Quiz ---------- */
const QS=[["Which describes you best?",["School student (Class 11–12)","College student","Fresh graduate looking for a job","Working professional","Business owner"]],
 ["How comfortable are you with coding?",["Never coded","I know some basics","I code comfortably"]],
 ["What is your main goal?",["Get a job in data or AI","Build AI products and apps","Work or study abroad","Grow a business with marketing","Move up in my current job"]],
 ["Which sounds most interesting?",["Numbers, reports and dashboards","Machine learning and AI","Cloud, servers and automation","Supply chain and operations","Marketing and social media","Languages and communication"]],
 ["How much time can you give?",["Weekends only","2 hours on weekdays","As much as it takes, I want to go fast"]]];
let qa=[];
function recommend(a){const [who,code,goal,int]=a;let p,alt;
  if(goal===2||int===5){p="ielts";alt=int===5||goal===2?"eng":null;if(who===0)p="eng",alt="ielts"}
  else if(goal===3||int===4){p=code===0?"dmp":"aimkt";alt=code===0?"aimkt":"dmp"}
  else if(int===3){p="scm";alt="da"}
  else if(int===2){p=code===0?"aws":code===1?"devops":"mlops";alt=code===2?"devops":"aws"}
  else if(int===0){p=code===0?(who===4?"xl":"da"):"da";alt=code===0?"pbi":"dsml"}
  else{p=code===0?"dsml":code===1?(goal===1?"genai":"dsml"):(goal===1?"aie":who===3?"agentic":"mle");alt=code===0?"da":code===1?"genai":"agentic";if(goal===1&&code===0){p="genai";alt="dsml"}}
  if(who===0&&p!=="eng"&&p!=="ielts"&&int===0){alt=p;p="xl"}
  return[p,alt&&alt!==p?alt:null]}
const QTA=[
 ["நீங்கள் யார்?",["பள்ளி மாணவர் (11–12)","கல்லூரி மாணவர்","வேலை தேடும் பட்டதாரி","பணிபுரிபவர்","தொழில் உரிமையாளர்"]],
 ["நிரலாக்கத்தில் உங்கள் அனுபவம்?",["அனுபவமில்லை","அடிப்படை தெரியும்","நன்றாகத் தெரியும்"]],
 ["உங்கள் முக்கிய இலக்கு?",["தரவு அல்லது ஏஐ வேலை","ஏஐ செயலிகளை உருவாக்குதல்","வெளிநாட்டில் படிப்பு அல்லது வேலை","வணிகத்தை வளர்த்தல்","பணியில் முன்னேற்றம்"]],
 ["உங்களுக்கு எதில் ஆர்வம்?",["எண்கள் மற்றும் அறிக்கைகள்","இயந்திரக் கற்றல் மற்றும் ஏஐ","கிளவுட் மற்றும் தானியக்கம்","விநியோகச் சங்கிலி","சந்தைப்படுத்தல்","மொழி மற்றும் தகவல் தொடர்பு"]],
 ["எப்போது படிக்க முடியும்?",["வார இறுதியில் மட்டும்","வார நாட்களில் 2 மணி நேரம்","எந்த நேரமும்"]]
];
function quizBody(){const i=qa.length;if(i<QS.length){const[q,os]=(TA?QTA:QS)[i];return`<div class="qz"><div class="qz-bar"><i style="width:${i/QS.length*100}%"></i></div><small>${TA?"கேள்வி":"Question"} ${i+1} / ${QS.length}</small><h3>${q}</h3><div class="qz-o">${os.map((o,k)=>`<button data-qa="${k}">${o}</button>`).join("")}</div>${i?`<button class="btn btn-line btn-sm" data-qa="back" style="justify-self:start">← Back</button>`:""}</div>`}
  const[p,alt]=recommend(qa),c=course(p),a=alt&&course(alt),addEng=c.track!=="lang";
  return`<div class="qz"><div class="qz-bar"><i style="width:100%"></i></div><div class="qz-r"><small>${TA?"எங்கள் பரிந்துரை":"Our suggestion for you"}</small><h4>${esc(c.title)}</h4><p>${esc(TA&&TAB[c.id]||c.blurb)}</p>${discovery.quizDetails(c,a,qa)}
  <div class="tc-btns"><button class="btn btn-flame" data-course="${c.id}">View course ${ARROW}</button><button class="btn btn-navy" data-enq="${c.id}">Book a free demo</button></div>
  ${a?`<div class="qz-alt">Also worth a look: <button data-course="${a.id}">${esc(a.title)}</button></div>`:""}
  ${addEng?`<div class="qz-alt">Add <button data-course="eng">Spoken English &amp; Interview Skills</button> to clear interviews with confidence.</div>`:""}</div>
  <small>This is a starting point. A counsellor will help you choose in the free demo class.</small><button class="btn btn-line btn-sm" data-qa="again" style="justify-self:start">Start again</button></div>`}
function openQuiz(){qa=[];modal(TA?"உங்கள் படிப்பைத் தேர்வு செய்யுங்கள்":"Find your course",`<div id="qzb">${quizBody()}</div>`)}

/* ---------- 5. EMI calculator ---------- */
let emiN=6;
function emiHTML(c){if(!c||!c.fee)return"";const o=c.fee[1],m=Math.ceil(o/emiN);
  return`<div class="emi" data-emi="${c.id}"><div class="emi-h"><b>${I("rupee")} Pay in easy monthly instalments</b><div class="emi-t">${[3,6,9,12].map(n=>`<button data-emin="${n}" aria-pressed="${n===emiN}">${n} mo</button>`).join("")}</div></div>
  <div class="emi-v">₹${inr(m)}<small>/ month × ${emiN} months</small></div><p>Indicative split of the offer fee (₹${inr(o)}). The final EMI plan, any down payment and approval are confirmed by our counsellor at admission.</p></div>`}

/* ---------- 6. Demo booking with date & time ---------- */
function dayOpts(){const out=[],d=new Date();for(let i=1;i<=14;i++){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i);out.push(x.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"}))}return out}
const _rf=renderFab;
renderFab=function(){_rf();const f=$("#enqForm");if(!f||$("#eq-d"))return;const btn=f.querySelector("[type=submit]");
  btn.insertAdjacentHTML("beforebegin",`<div class="dsel"><div class="field"><label for="eq-d">Demo date</label><select id="eq-d">${dayOpts().map(d=>`<option>${d}</option>`).join("")}</select></div><div class="field"><label for="eq-s">Preferred time</label><select id="eq-s"><option>Morning (9 AM–12 PM)</option><option>Afternoon (12–4 PM)</option><option>Evening (4–8 PM)</option></select></div></div><p style="margin:0;color:var(--muted);font-size:12.5px">We'll confirm the exact time on WhatsApp.</p>`);if(TA)taWalk(true)};

/* ---------- 10. Tamil switch ---------- */
let TA=false;try{TA=localStorage.getItem("arivu-ta")==="1"}catch(e){}
const TAD={"Compare courses":"படிப்புகளை ஒப்பிடுக","Learning roadmap":"கற்றல் பாதை","Batch calendar":"வகுப்பு நாட்காட்டி","Estimated start":"திட்டமிட்ட தொடக்கம்","Build a career in":"உங்கள் தொழில் பாதை","AI & Data Science":"ஏஐ மற்றும் தரவு அறிவியல்","Pondicherry & Villupuram":"புதுச்சேரி & விழுப்புரம்","Learn in English or Tamil, online or in class. Build real projects with industry mentors and get support for your first interview.":"தமிழ் அல்லது ஆங்கிலத்தில், நேரிலோ ஆன்லைனிலோ கற்றுக்கொள்ளுங்கள். நிபுணர்களுடன் செயல்திட்டங்களை உருவாக்கி நேர்காணலுக்குத் தயாராகுங்கள்.","Explore courses":"படிப்புகளைப் பாருங்கள்","Find my course in 5 questions":"5 கேள்விகளில் படிப்பைத் தேர்வு செய்யுங்கள்","Featured program":"சிறப்புப் படிப்பு","Explore career paths":"தொழில் வாய்ப்புகள்","All programs →":"அனைத்தும் →","Home":"முகப்பு","Programs":"படிப்புகள்","Placements":"வேலைவாய்ப்பு","About":"எங்களைப் பற்றி","Contact":"தொடர்பு","Colleges":"கல்லூரிகள்","UAE Jobs":"UAE வேலைகள்","Free demo":"இலவச டெமோ","Log in":"உள்நுழை","Book a free demo":"இலவச டெமோ வகுப்பு பதிவு","Free demo class":"இலவச டெமோ வகுப்பு","Get directions":"வழி காட்டு","Call":"அழைக்க",
 "Tech skills + communication":"தொழில்நுட்பத் திறன் + தொடர்புத் திறன்","Explore program":"படிப்பைப் பார்க்க","Download brochure":"கையேடு பதிவிறக்கம்","Download":"பதிவிறக்கம்",
 "Programs built around the jobs that are hiring":"வேலை வாய்ப்புள்ள துறைகளுக்கான படிப்புகள்","Next batches starting soon":"விரைவில் தொடங்கும் அடுத்த பேட்ச்கள்","Eight paths. Pick yours.":"உங்கள் பாதையைத் தேர்ந்தெடுங்கள்","From first class to first offer":"முதல் வகுப்பு முதல் முதல் வேலை வரை",
 "Learn live":"நேரடியாகக் கற்றுக்கொள்ளுங்கள்","Build real projects":"உண்மையான ப்ராஜெக்ட்கள்","Get interview-ready":"நேர்காணலுக்குத் தயாராகுங்கள்","Get placed":"வேலையில் சேருங்கள்","Frequently asked questions":"அடிக்கடி கேட்கப்படும் கேள்விகள்","Projects you'll build with us":"நீங்கள் உருவாக்கும் ப்ராஜெக்ட்கள்",
 "Which course is right for you?":"உங்களுக்கு எந்த படிப்பு சரி?","Take the 1-minute quiz":"1 நிமிட வினாடி வினா","Find my course in 1 minute":"1 நிமிடத்தில் என் படிப்பைக் கண்டறி","Careers in the UAE":"UAE-யில் வேலைகள்","Language courses":"மொழிப் படிப்புகள்",
 "Share your experience on Google":"உங்கள் அனுபவத்தை Google-ல் பகிருங்கள்","Write a review":"மதிப்புரை எழுது","Guides for students and parents":"மாணவர்கள் & பெற்றோருக்கான வழிகாட்டிகள்","All guides":"அனைத்து வழிகாட்டிகள்",
 "ISO 9001:2015 Certified":"ISO 9001:2015 சான்றிதழ் பெற்றது","Quality Management System":"தர மேலாண்மை அமைப்பு", "Our Villupuram branch is":"எங்கள் விழுப்புரம் கிளை","now open":"இப்போது திறக்கப்பட்டுள்ளது","Now open":"இப்போது திறப்பு","live hrs":"நேரலை மணி","labs":"லேப்கள்","units":"பகுதிகள்","certificate":"சான்றிதழ்","certificates":"சான்றிதழ்கள்","Syllabus":"பாடத்திட்டம்","Explore":"பார்க்க","Next batch":"அடுத்த பேட்ச்",
 "Tech skills":"தொழில்நுட்பத் திறன்கள்","Communication":"தொடர்புத் திறன்","Pay in easy monthly instalments":"எளிய மாதத் தவணையில் செலுத்துங்கள்","Book my free demo":"என் இலவச டெமோவை பதிவு செய்","Demo date":"டெமோ தேதி","Preferred time":"விருப்பமான நேரம்","Interested in":"விருப்பப் படிப்பு","Name":"பெயர்","WhatsApp number":"WhatsApp எண்","Email":"மின்னஞ்சல்","Preferred batch":"விருப்ப பேட்ச்","Chat on WhatsApp":"WhatsApp-ல் பேசுங்கள்"};
const TAP=[[/^AI skills \+ English that get you hired, in India & UAE$/,"AI திறன் + ஆங்கிலம்: இந்தியா & UAE-யில் வேலை பெறுங்கள்"],
 [/^AI skills \+ English that gets you hired, in India & UAE$/,"AI திறன் + ஆங்கிலம்: இந்தியா & UAE-யில் வேலை பெறுங்கள்"],
 [/^AI, data science and analytics, together with Spoken English, IELTS and foreign languages\./,"AI, டேட்டா சயின்ஸ், அனலிட்டிக்ஸ் உடன் ஸ்போக்கன் இங்கிலீஷ், IELTS மற்றும் வெளிநாட்டு மொழிகள். இந்தியா மற்றும் UAE-யில் வேலைவாய்ப்பு ஆதரவு (UAE நிறுவனங்களுடன் ஒப்பந்தங்கள் நடைபெறுகின்றன)."],
 [/^Employers want people who can build with data and AI/,"டேட்டா, AI-ல் வேலை செய்யத் தெரிந்தவர்களும், தங்கள் வேலையைத் தெளிவாக விளக்கத் தெரிந்தவர்களுமே நிறுவனங்களுக்குத் தேவை. Arivu-வில் இரண்டையும் ஒரே இடத்தில் கற்கலாம்: AI, டேட்டா சயின்ஸ், அனலிட்டிக்ஸ் உடன் Maarifa Coaching Centre வழியாக ஸ்போக்கன் இங்கிலீஷ், IELTS மற்றும் வெளிநாட்டு மொழிகள்."],
 [/^Answer 5 quick questions/,"5 எளிய கேள்விகளுக்குப் பதில் சொல்லுங்கள், உங்களுக்கு ஏற்ற படிப்பையும் இலவச டெமோ வகுப்பையும் பெறுங்கள்."],
 [/^We opened on Monday, 14 December 2026\./,"14 டிசம்பர் 2026 திங்கள் அன்று திறக்கப்பட்டது. சேர்க்கை நடைபெறுகிறது: எங்கள் புதிய வகுப்பறையைப் பார்வையிட்டு, இலவச டெமோ வகுப்பைப் பதிவு செய்யுங்கள். முதல் 100 மாணவர்களுக்கு இலவச Arivu பை மற்றும் ஸ்டடி கிட்."],
 [/^Industry-led training from working professionals\./,"பணியில் உள்ள நிபுணர்களிடமிருந்து பயிற்சி. ஆங்கிலம் மற்றும் தமிழில் நேரடி வகுப்புகள், ஒவ்வொரு வகுப்பும் பதிவு, 100+ நிறுவனங்களுடன் வேலைவாய்ப்பு ஆதரவு."],
 [/^Small batches in English and Tamil/,"ஆங்கிலம் மற்றும் தமிழில் சிறிய பேட்ச்கள், வகுப்பறை அல்லது ஆன்லைன். ஒவ்வொரு வகுப்பும் உங்கள் டாஷ்போர்டில் பதிவு."],
 [/^Resume and LinkedIn reviews, technical mock interviews/,"ரெஸ்யூம் மற்றும் LinkedIn ஆய்வு, டெக்னிக்கல் மாதிரி நேர்காணல்கள் மற்றும் HR சுற்றுகள்."],
 [/^Referrals to 100\+ placement partners/,"100+ நிறுவனங்களுக்குப் பரிந்துரை, படிப்பு முடிந்த பிறகும் ஆதரவு."],
 [/^A hands-on lab in every module/,"ஒவ்வொரு பகுதியிலும் செய்முறை லேப், உண்மையான தொழில் பிரச்சனைகளிலிருந்து கேப்ஸ்டோன் ப்ராஜெக்ட்."]];
/* Tamil course summaries (course pages) */
const TAB={aie:"Python, மெஷின் லேர்னிங், LLM, RAG, AI ஏஜென்ட்கள், API மற்றும் கிளவுட் டெப்ளாய்மென்ட் வரை முழுமையான AI தயாரிப்புகளை உருவாக்கக் கற்றுக்கொள்ளுங்கள். மூன்று போர்ட்ஃபோலியோ ப்ராஜெக்ட்களுடன் முடிக்கிறீர்கள்.",
 agentic:"டேட்டா அடிப்படைகள் முதல் ML, டீப் லேர்னிங், ஜெனரேட்டிவ் AI, ஏஜென்டிக் AI மற்றும் மல்டி-ஏஜென்ட் அமைப்புகள் வரை எங்கள் மிக முழுமையான AI படிப்பு.",
 genai:"Excel, SQL, Python, Power BI முதல் ML, டீப் லேர்னிங், NLP மற்றும் LLM செயலிகள் வரை ஜெனரேட்டிவ் AI-க்கான முழுப் பாதை.",
 dsml:"Excel, SQL, Python, Power BI முதல் மெஷின் லேர்னிங், டீப் லேர்னிங் வரை படிப்படியாக டேட்டா சயின்டிஸ்ட் ஆகுங்கள்.",
 da:"Excel, SQL, Python, Power BI, Tableau கற்று, உண்மையான வணிக டேட்டாவில் டாஷ்போர்டுகளுடன் டேட்டா அனலிஸ்ட் வேலைக்குத் தயாராகுங்கள்.",
 xl:"அலுவலக வேலைக்கான Excel: ஃபார்முலா, பிவட் டேபிள், சார்ட், டாஷ்போர்டு மற்றும் Power Query ஆட்டோமேஷன்.",
 pbi:"Power Query, டேட்டா மாடலிங், DAX மற்றும் ரிப்போர்ட் டிசைன் மூலம் மேலாளர்கள் தினமும் பயன்படுத்தும் டாஷ்போர்டுகளை உருவாக்குங்கள்.",
 tab:"Tableau-வில் சார்ட், மேப், கணக்கீடுகள் மற்றும் இன்டராக்டிவ் டாஷ்போர்டுகள்.",
 mlops:"ML மற்றும் LLM மாடல்களை நோட்புக்கிலிருந்து ப்ரொடக்ஷனுக்கு: MLflow, Docker, Kubernetes, CI/CD மற்றும் மானிட்டரிங்.",
 devops:"Linux, Git, CI/CD, Docker, Kubernetes, Terraform மற்றும் AWS-ல் மானிட்டரிங்.",
 mle:"ப்ரொடக்ஷனில் நம்பகமாக இயங்கும் ML அமைப்புகளை வடிவமைக்கவும், டெப்ளாய் செய்யவும் கற்றுக்கொள்ளுங்கள்.",
 de:"Spark, Databricks, Airflow மற்றும் AWS மூலம் நவீன டேட்டா பைப்லைன்களை உருவாக்குங்கள்.",
 aws:"AWS-ல் IAM, EC2, S3, VPC, டேட்டாபேஸ், சர்வர்லெஸ் மற்றும் சான்றிதழ் தேர்வுத் தயாரிப்பு.",
 scm:"டிமாண்ட் பிளானிங், இன்வென்டரி, கொள்முதல், லாஜிஸ்டிக்ஸ் மற்றும் S&OP; Excel, Power BI, Python உடன்.",
 dmp:"SEO, Google Ads, Meta விளம்பரங்கள், சமூக ஊடகம், GA4 மற்றும் AI கருவிகளுடன் உண்மையான லீட்களைக் கொண்டுவரும் கேம்பெய்ன்கள்.",
 aimkt:"AI மூலம் கேம்பெய்ன் திட்டமிடல், காப்பி எழுதுதல், படங்கள், வீடியோக்கள் மற்றும் ரிப்போர்ட் ஆட்டோமேஷன்.",
 eng:"நேர்காணலிலும் வேலையிலும் தெளிவாகவும் நம்பிக்கையுடனும் ஆங்கிலம் பேசுங்கள்: இலக்கணம், உச்சரிப்பு, பிரசன்டேஷன், குழு விவாதம், மாதிரி HR நேர்காணல்.",
 ielts:"வெளிநாட்டுப் படிப்புக்கு IELTS Academic அல்லது வேலை/குடியேற்றத்துக்கு General Training: நான்கு திறன்கள், மாதிரித் தேர்வுகளுடன், Maarifa Coaching Centre உடன் இணைந்து.",
 pte:"PTE Academic மற்றும் TOEFL iBT கணினித் தேர்வுகளுக்கான தயாரிப்பு, முழு மாதிரித் தேர்வுகளுடன்.",
 celpip:"கனடா குடியேற்றத்துக்கான CELPIP மற்றும் PTE Core தேர்வுத் தயாரிப்பு.",
 fr:"அடிப்படையிலிருந்து அன்றாட உரையாடல் வரை பிரெஞ்சு, DELF A1, A2 தேர்வுத் தயாரிப்புடன்.",
 ger:"வெளிநாட்டுப் படிப்பு மற்றும் வேலைக்கான ஜெர்மன், Goethe A1, A2 தேர்வுத் தயாரிப்புடன்.",
 hin:"தேவநாகரி எழுத்து முதல் அன்றாட உரையாடல் வரை ஹிந்தி கற்றுக்கொள்ளுங்கள்."};
Object.assign(TAD,{
  "All career tracks": "எல்லா துறைகளும்",
  "Explore careers": "வேலை வாய்ப்புகள்",
  "Where your skills can take you": "உங்கள் திறன்களுக்கான வேலைவாய்ப்புகள்",
  "Companies to explore": "நீங்கள் அறிய வேண்டிய நிறுவனங்கள்",
  "View all companies": "அனைத்து நிறுவனங்களையும் காண்க",
  "Filter companies by track": "துறையைத் தேர்வு செய்யவும்",
  "These companies are industry examples. Listings do not imply open roles or a placement partnership.": "இவை துறை சார்ந்த உதாரணங்கள் மட்டுமே. இப்பட்டியல் தற்போதைய காலிப் பணியிடங்களையோ வேலைவாய்ப்புக் கூட்டாண்மையையோ குறிக்கவில்லை.",
  "Need help choosing a course? Talk to a counsellor or try a class for free.": "படிப்பைத் தேர்வு செய்ய உதவி வேண்டுமா? ஆலோசகருடன் பேசுங்கள் அல்லது இலவச வகுப்பில் கலந்துகொள்ளுங்கள்."
});
Object.assign(TAD,{"Ask Arivu":"அறிவிடம் கேளுங்கள்","programs":"படிப்புகள்","Programs and estimated starts":"படிப்புகளும் தொடங்கும் தேதிகளும்","Placement support":"வேலைவாய்ப்பு உதவி","Free guides":"இலவச வழிகாட்டிகள்"});
const orig=new Map();
function taWalk(on){
  if(!on){orig.forEach((v,n)=>{if(n.isConnected)n.nodeValue=v});orig.clear();return}
  const roots=[document.querySelector("header"),$("#app"),$("#fab"),$("#mnav"),document.querySelector("#dock"),document.querySelector("footer")].filter(Boolean);
  const blurb=state.route==="course"&&course(state.courseId)&&TAB[state.courseId]?course(state.courseId).blurb:null;
  $$(".hs-t h1").forEach(h=>{const t=h.textContent.trim();for(const[re,tr]of TAP)if(re.test(t)){h.innerHTML=tr;break}});
  const nodes=[];roots.forEach(r=>{const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))nodes.push(n)});
  nodes.forEach(n=>{const t=n.nodeValue.trim();if(!t||t.length<2)return;let v=TAD[t];
    if(!v&&blurb&&t===blurb)v=TAB[state.courseId];
    if(!v)for(const[re,tr]of TAP)if(re.test(t)){v=tr;break}
    if(v){if(!orig.has(n))orig.set(n,n.nodeValue);n.nodeValue=n.nodeValue.replace(t,v)}});
  document.documentElement.lang="ta";}
function applyTA(){if(TA){taWalk(true)}else document.documentElement.lang="en"}

localizeCatalog=applyTA;
const _rn=renderNav;
renderNav=function(){_rn();const nav=$("#nav");if(nav&&!nav.querySelector(".langsw"))nav.insertAdjacentHTML("afterbegin",`<button class="link langsw" data-ta="1" aria-pressed="${TA}" title="${TA?"Switch to English":"தமிழில் பார்க்க"}">${TA?"English":"தமிழ்"}</button>`);
  const m=$("#mnav");if(m&&!m.querySelector(".langsw"))m.insertAdjacentHTML("afterbegin",`<button class="langsw" data-ta="1">${TA?"English":"தமிழில் பார்க்க"}</button>`)};

/* ---------- home & course page injections ---------- */
const homeDescription="Explore Arivu courses in AI, data science, analytics and languages in Puducherry, Villupuram and online. Compare programs, try a project and book a free demo.";
function showStories(){
 const stories=ArivuPublic.stories.filter(x=>x.verified===true&&x.consent===true&&x.name&&x.role&&course(x.course));
 const target=$(".faqgrid")?.closest("section")||$(".homewall")||$(".cta")?.closest("section");
 if(!stories.length||!target)return;
 target.insertAdjacentHTML("beforebegin",`<section class="ad-stories"><div class="wrap"><h2>Student stories</h2><div>${stories.map(x=>`<article>
  ${x.image?`<img loading="lazy" src="${esc(x.image)}" alt="${esc(x.name)}">`:""}
  <h3>${esc(x.name)}</h3><b>${esc(course(x.course).title)}</b>
  <p>${x.before?esc(x.before)+" → ":""}${esc(x.role)}${x.company?" · "+esc(x.company):""}</p>
  ${x.quote?`<blockquote>${esc(x.quote)}</blockquote>`:""}
  ${x.video?`<video controls preload="none" src="${esc(x.video)}">${x.captions?`<track kind="captions" src="${esc(x.captions)}" default>`:""}</video>`:""}</article>`).join("")}</div></div></section>`);
}
const prev=afterRender;
afterRender=function(){prev();const r=state.route;
  if(r==="programs"){
    $(".mf-sec")?.remove();
    if(state.track==="lang")$(".schedule-list")?.insertAdjacentHTML("beforebegin",sec(maarifaHTML(),1,"mf-sec"));
  }
  if(r==="home"&&(OPENING_PHOTOS.length||REVIEWS.length)){
    const f=$(".faqgrid")?.closest("section");
    f?.insertAdjacentHTML("beforebegin",(OPENING_PHOTOS.length?sec(openingGallery(),0,"og-sec"):"")+(REVIEWS.length?sec(reviewHTML(),1,"rv-sec"):""));
  }
  if(r==="course"){const c=course(state.courseId);
    if(c&&c.fee&&!$(".emi")){const b=$(".cx-hero .bnm")||$(".bnm");if(b)b.insertAdjacentHTML("afterend",emiHTML(c))}
    if(c&&c.partner&&!$(".pbadge")){const b=$(".cx-hero .bnm")||$(".bnm");if(b)b.insertAdjacentHTML("afterend",`<div class="pbadge"><img src="${MF.fz}" alt=""><span>Taught with our language partner <b>Maarifa Coaching Centre</b>, led by Fawziah Ubayathulla (16+ years teaching in the UAE).</span></div>`)}}
  applyTA();
  discovery.mountNetwork();
  const c=r==="course"?course(state.courseId):null;
  const path=c?coursePath(c):"/";
  document.querySelector('link[rel="canonical"]').href=new URL(path,CONFIG.siteUrl).href;
  document.querySelector('meta[name="description"]').content=c?c.blurb:homeDescription;
  if(r==="home"||r==="placements")showStories();
  const schema=document.querySelector('script[type="application/ld+json"]');
  if(schema&&!schema.dataset.path)schema.dataset.path=location.pathname;
  if(schema&&schema.dataset.path!==path){
    const graph=JSON.parse(schema.textContent);
    const org=graph['@graph'][0];
    if(c)graph['@graph']=[org,{'@type':'Course',url:new URL(path,CONFIG.siteUrl).href,name:c.title,description:c.blurb,provider:{'@id':org['@id']},coursePrerequisites:c.pre,teaches:c.gain,timeRequired:'PT'+c.hours+'H'}];
    else if(r==='home')graph['@graph']=[org,{'@type':'ItemList',numberOfItems:COURSES.length,itemListElement:COURSES.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.title,url:new URL(coursePath(item),CONFIG.siteUrl).href}))}];
    else graph['@graph']=[org];
    schema.textContent=JSON.stringify(graph);
    schema.dataset.path=path;
  }
};

/* ---------- events ---------- */
document.addEventListener("click",e=>{
  const q=e.target.closest("[data-qz]");if(q){e.stopPropagation();return openQuiz()}
  const qa1=e.target.closest("[data-qa]");if(qa1){e.stopPropagation();const v=qa1.dataset.qa;if(v==="back")qa.pop();else if(v==="again")qa=[];else qa.push(+v);$("#qzb").innerHTML=quizBody();const first=$("#qzb button");first?.focus({preventScroll:true});$("#qzb").closest(".modal").scrollTop=0;return}
  const en=e.target.closest("[data-emin]");if(en){e.stopPropagation();emiN=+en.dataset.emin;const box=en.closest(".emi"),c=course(box.dataset.emi);box.outerHTML=emiHTML(c);if(TA)taWalk(true);return}
  const t=e.target.closest("[data-ta]");if(t){e.stopPropagation();state.mega=false;$("#mnav").hidden=true;$(".menu-btn").setAttribute("aria-expanded","false");TA=!TA;try{localStorage.setItem("arivu-ta",TA?"1":"0")}catch(x){}taWalk(false);render();renderFab();toast(TA?"தமிழில் காட்டப்படுகிறது (முக்கிய பகுதிகள்)":"Showing English");return}
  const j=e.target.closest("[data-jump2]");if(j){e.stopPropagation();$("#"+j.dataset.jump2)?.scrollIntoView({behavior:"smooth",block:"start"});return}
},true);
document.addEventListener("submit",e=>{const f=e.target;
  if(f.id==="cf2"){e.preventDefault();e.stopPropagation();const g=id=>$("#"+id).value.trim(),inst=g("c2i"),name=g("c2n"),phone=g("c2p").replace(/\D/g,""),email=g("c2e");
    const bad=[vfield("c2-i",inst.length<3?"Enter the institution name.":""),vfield("c2-n",name.length<2?"Enter your name.":""),vfield("c2-p",okPhone(phone)?"":"Enter a 10-digit mobile number."),vfield("c2-e",okEmail(email)?"":"Enter a valid email address.")].some(Boolean);
    if(bad)return;addLead({name,email,phone,course:"",at:stamp(),status:"new",src:"College/school partnership · "+$("#c2r").value,message:inst+" · "+g("c2m")});f.reset();toast("Thank you. We'll call you within one working day to fix a meeting.");return}
  if(f.id==="enqForm"&&$("#eq-d")){const d=$("#eq-d").value,s=$("#eq-s").value,n=$("#eq-n").value.trim(),p=$("#eq-p").value.replace(/\D/g,""),em=$("#eq-e").value.trim(),c=course($("#eq-c").value);
    if(n.length>=2&&okPhone(p)&&okEmail(em)){window.__demoMsg=`Hi Arivu, I booked a free demo class.\nName: ${n}\nCourse: ${c?c.title:""}\nDate: ${d}\nTime: ${s}\nBatch: ${$("#eq-m").value}`;
      const m=$("#eq-m");const o=document.createElement("option");o.textContent=m.value+" · "+d+" · "+s;o.selected=true;m.appendChild(o);
      setTimeout(()=>{if(window.__demoMsg&&waLink()){const w=window.open(waLink(window.__demoMsg),"_blank","noopener");window.__demoMsg=null}},50)}}
},true);

/* mobile dock: WhatsApp instead of Log in (Log in stays in the menu) */
function dockWA(){const d=document.querySelector("#dock");if(!d||d.querySelector(".dk-wa")||!waLink())return;const li=d.querySelector('[data-go="signin"]');if(li)li.outerHTML=`<a class="dk-wa" href="${waLink()}" target="_blank" rel="noopener">${I("whatsapp")}<span>WhatsApp</span></a>`}
dockWA();setTimeout(dockWA,500);

discovery=createDiscovery({esc,batches,sched,fmtD,waLink,inr,todayUTC,closeLayer,language:()=>TA,icon:I});
Object.assign(state,readHash());
try{renderFooter()}catch(e){}
render();renderFab();restoreSession();
})();

/* ===== ISO 9001:2015 certification ===== */
function isoChip(){return CONFIG.iso?`<button class="iso-chip" data-iso="1" aria-label="View our ${esc(CONFIG.iso.std)} certificate"><span class="iso-seal" aria-hidden="true">ISO</span><span><b>${esc(CONFIG.iso.std)} Certified</b><small>Quality Management System</small></span></button>`:""}
function isoSection(){if(!CONFIG.iso)return"";const z=CONFIG.iso;return`<section class="block soft"><div class="wrap iso-band">
  <button class="iso-thumb" data-iso="1" aria-label="Open the ISO certificate"><img src="${z.img}" alt="${esc(z.std)} certificate of registration for Arivu Institute of AI &amp; Analytics" loading="lazy" width="1271" height="1798"></button>
  <div><span class="eyebrow">Quality you can trust</span><h2>An ${esc(z.std)} certified institute</h2>
  <p>Our Quality Management System has been assessed and registered to ${esc(z.std)} for the design, development and delivery of professional training and certification programs in AI, Data Science, Data Analytics, Cloud Computing, Digital Marketing and Spoken English, in classroom and online modes, including internships, project-based learning, assessment and placement assistance.</p>
  <ul class="incl"><li>Certificate No. <b>${esc(z.no)}</b></li><li>Issued by ${esc(z.body)}</li><li>Registered on ${esc(z.issued)} · valid until ${esc(z.valid)}, with yearly surveillance audits</li></ul>
  <button class="btn btn-flame" data-iso="1">${I("award")} View certificate</button></div></div></section>`}
function openISO(){const z=CONFIG.iso;modal(z.std+" certificate",`<img src="${z.img}" alt="${esc(z.std)} certificate of registration" style="width:100%;height:auto;border-radius:12px;border:1px solid #dfe4f2"><p style="margin:12px 0 0;color:#5a6488;font-size:14px">Certificate No. ${esc(z.no)} · ${esc(z.body)} · Registered ${esc(z.issued)} · Valid until ${esc(z.valid)}</p>`)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-iso]");if(b&&CONFIG.iso){e.preventDefault();e.stopPropagation();openISO()}},true);
(function(){const st=document.createElement("style");st.textContent=`
.iso-chip{display:inline-flex;align-items:center;gap:10px;margin:2px 0 14px;padding:6px 14px 6px 6px;border-radius:999px;border:1px solid rgba(255,211,107,.55);background:rgba(255,183,3,.1);color:inherit;font:inherit;cursor:pointer;text-align:left}
.iso-chip:hover{background:rgba(255,183,3,.2)}
.iso-seal{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#ffc53d 50%,#c98700);color:#3a2400;font:900 11px/1 Poppins,sans-serif;letter-spacing:.04em;box-shadow:inset 0 0 0 2px rgba(255,255,255,.55)}
.iso-chip b{display:block;font-size:14px;line-height:1.15}.iso-chip small{display:block;font-size:11.5px;opacity:.8}
.iso-band{display:grid;grid-template-columns:260px 1fr;gap:36px;align-items:center}
.iso-thumb{padding:0;border:0;background:none;cursor:zoom-in;border-radius:14px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.25);transform:rotate(-2deg)}
.iso-thumb img{display:block;width:100%;height:auto}
@media(max-width:760px){.iso-band{grid-template-columns:1fr}.iso-thumb{max-width:240px;margin:auto}}`;document.head.appendChild(st)})();
