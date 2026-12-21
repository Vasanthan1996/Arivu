// Student-facing tools. The browser and the static generator share the same course catalogue.
function createDiscovery({esc, batches, sched, fmtD, waLink, inr, closeLayer, language, icon, todayUTC}) {
  const {COURSES, TRACKS, course, dur} = ArivuCatalog;
  const t=(en,ta)=>language()?ta:en;
  const find=s=>document.querySelector(s);
  const pick=(v,label,sel,disabled=false)=>`<option value="${esc(v)}" ${v===sel?'selected':''} ${disabled?'disabled':''}>${esc(label)}</option>`;
  const options=(current,used=[])=>COURSES.map(c=>pick(c.id,c.title,current,used.includes(c.id)&&current!==c.id)).join('');
  const money=n=>'₹'+inr(n);
  const rupees=c=>c.fee?money(c.fee[1]):t('Ask admissions','கட்டணத்தை விசாரிக்கவும்');
  const tag=(name,txt)=>`<span class="ad-label">${icon(name)} ${txt}</span>`;
  const dialog=document.createElement('dialog');
  dialog.className='discovery-modal';dialog.setAttribute('aria-labelledby','ad-title');
  document.body.append(dialog);
  function open(title,body){
    closeLayer();
    dialog.innerHTML=`<header><h2 id="ad-title">${title}</h2><button type="button" class="ad-close" aria-label="Close">×</button></header><div class="ad-body">${body}</div>`;
    if(!dialog.open)dialog.showModal();
    dialog.querySelector('.ad-close').focus();
    dialog.querySelector('.ad-body').scrollTop=0;
  }
  dialog.addEventListener('click',e=>{
    if(e.target===dialog||e.target.closest('.ad-close'))dialog.close();
    if(e.target.closest('[data-course],[data-enq],[data-qz]'))dialog.close();
  });
  addEventListener('hashchange',()=>dialog.close());
  const actions=()=>`<nav class="discovery-nav" aria-label="Student tools">
    <button data-compare="">${icon('layers')}${t('Compare courses','படிப்புகளை ஒப்பிடுக')}</button>
    <button data-plan="da">${icon('target')}${t('Learning roadmap','கற்றல் பாதை')}</button>
    <button data-calendar="">${icon('calendar')}${t('Batch calendar','வகுப்பு நாட்காட்டி')}</button>
    <button data-lab="sales">${icon('flask')}${t('Try a project','செயல்திட்டம்')}</button>
  </nav>`;
  let choices=['da','dsml',''];
  try{
    const last=JSON.parse(localStorage.getItem('arivu-compare')||'null');
    if(Array.isArray(last)&&last.length===3&&last.every(x=>x===''||course(x))&&last.some(Boolean)) choices=last;
  }catch{}
  function compare(ids){
    const selected=ids.split(',').filter(course);
    if(selected.length>=2)choices=[selected[0],selected[1],''];
    else if(selected.length&&!choices.includes(selected[0])){
      if(choices.includes(''))choices[choices.indexOf('')]=selected[0];
      else choices[0]=selected[0];
    }
    open(t('Compare courses','படிப்புகளை ஒப்பிடுக'),`
      <div class="ad-flex"><p>${t('Choose up to three courses. Your selection stays on this device.','மூன்று படிப்புகள் வரை தேர்வு செய்யுங்கள்.')}</p>
      <label class="ad-field">${t('EMI estimate','தவணைக் கணிப்பு')}<select id="ad-term">${[3,6,9,12].map(n=>pick(String(n),n+t(' months',' மாதங்கள்'),'6')).join('')}</select></label></div>
      <div id="ad-selects"></div><div id="ad-results"></div>
      <p class="ad-note">${t('Monthly figures divide the listed offer fee by the selected term, rounded up to the nearest rupee. Confirm pricing, approval and any additional charges with admissions.','இவை மதிப்பீடுகள். கட்டணத்தையும் தவணை விதிகளையும் சேர்க்கை அலுவலகத்தில் உறுதிப்படுத்தவும்.')}</p>`);
    renderComparison();
  }
  function renderComparison(){
    try{localStorage.setItem('arivu-compare',JSON.stringify(choices))}catch{}
    const months=Number(find('#ad-term').value);
    const selected=choices.filter(Boolean).map(course);
    find('#ad-selects').innerHTML=choices.map((id,i)=>`<label class="ad-field">${t('Course','படிப்பு')} ${i+1}<select data-choice="${i}">${pick('',t('Select course','தேர்வு செய்யவும்'),id,selected.length===1&&!!id)}${options(id,choices)}</select></label>`).join('');
    const rows=[
      [t('Duration','காலம்'),c=>dur(c)+' · '+c.hours+' '+t('live hours','மணி நேரம்')],
      [t('Offer fee','கட்டணம்'),rupees],
      [t('Monthly estimate','மாத தவணை'),c=>c.fee?money(Math.ceil(c.fee[1]/months)):'—'],
      [t('Entry requirements','தகுதி'),c=>c.pre],
      [t('Tools & skills','கருவிகள்'),c=>c.tools.join(', ')],
      [t('Portfolio','செயல்திட்டங்கள்'),c=>c.projects.map(p=>p[0]).join(' · ')],
      [t('Career options','வேலை வாய்ப்புகள்'),c=>TRACKS[c.track].out],
      [t('Support','உதவி'),c=>c.track==='lang'?'Communication practice and feedback':'Interview preparation and placement support']
    ];
    find('#ad-results').innerHTML=`<div class="compare-grid" style="--cols:${selected.length}">
      ${rows.map(([label,fn])=>`<section><h3>${label}</h3><div>${selected.map(c=>`<div><b>${esc(c.title)}</b>${esc(fn(c))}</div>`).join('')}</div></section>`).join('')}
      <div class="compare-end">${selected.map(c=>`<button class="ad-primary" data-course="${c.id}">${esc(c.short)} →</button>`).join('')}</div></div>`;
  }
  function plan(id){
    const c=course(id)||course('da');
    open(t('Learning roadmap','கற்றல் பாதை'),`<label class="ad-field">${t('Choose your course','படிப்பைத் தேர்ந்தெடுக்கவும்')}<select id="ad-plan">${options(c.id)}</select></label><div id="ad-route"></div>`);
    roadmap(c);
  }
  function roadmap(c){
    let hours=0;
    const stations=c.modules.map(([name,n,topics,lab],i)=>{
      const from=Math.floor(hours*c.weeks/c.hours)+1;hours+=n;
      const to=Math.ceil(hours*c.weeks/c.hours);
      return `<details style="--stop:${i}" ${i===0?'open':''}><summary><span>${String(i+1).padStart(2,'0')}</span><div>
       <small>${t('Week','வாரம்')} ${from}${from===to?'':'–'+to} · ${n} h</small><b>${esc(name)}</b></div></summary>
       <ul>${topics.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul>${lab?`<p><strong>${t('Practice','பயிற்சி')}</strong> · ${esc(lab)}</p>`:''}</details>`;
    }).join('');
    find('#ad-route').innerHTML=`<div class="ad-meta">${dur(c)} · ${c.hours} ${t('live hours','மணி நேரம்')} · ${c.modules.length} ${t('modules','பகுதிகள்')}</div>
      <p>${esc(c.pre)}</p><p class="ad-note">${t('Week ranges are estimates based on teaching hours. Open a stage for topics and practice.','பாட நேரத்தை அடிப்படையாகக் கொண்ட மதிப்பீடு. விவரங்களுக்கு ஒவ்வொரு பகுதியையும் திறக்கவும்.')}</p>
      <div class="ad-map">${stations}</div><h3>${t('Portfolio project','இறுதிச் செயல்திட்டம்')}</h3><p>${esc(c.projects[0].join(' — '))}</p>
      <div class="ad-buttons"><button class="ad-primary" data-enq="${c.id}">${t('Book a free demo','இலவச டெமோ')}</button><button data-compare="${c.id}">${t('Compare','ஒப்பிடுக')}</button></div>`;
  }
  function calendar(id){
    open(t('Batch calendar','வகுப்பு நாட்காட்டி'),`<p>${t('These dates follow the regular teaching schedule. Confirm the start, trainer and seat availability with admissions before making plans.','இவை வழக்கமான அட்டவணையின் அடிப்படையிலான தேதிகள். தேதி, பயிற்றுநர் மற்றும் காலியிடங்களை உறுதிப்படுத்தவும்.')}</p>
      <div class="ad-filters">
      <label class="ad-field">${t('Course','படிப்பு')}<select id="ad-course">${pick('',t('All courses','அனைத்தும்'),id)}${options(id)}</select></label>
      <label class="ad-field">${t('Schedule','அட்டவணை')}<select id="ad-kind">${pick('',t('Any day','அனைத்து நாட்கள்'),'')}${pick('Weekday',t('Weekday','வார நாட்கள்'))}${pick('Weekend',t('Weekend','வார இறுதி'))}</select></label>
      <label class="ad-field">${t('Location','இடம்')}<select id="ad-place"><option>Villupuram</option><option>Puducherry</option><option>Live online</option></select></label>
      </div><div id="ad-dates"></div>`);
    schedule();
  }
  function schedule(){
    const id=find('#ad-course').value,kind=find('#ad-kind').value,place=find('#ad-place').value;
    const dates=COURSES.filter(c=>!id||id===c.id).flatMap(c=>batches(c)
      .filter(b=>!kind||kind===b.kind).flatMap(b=>{
        const confirmed=ArivuPublic.sessions.filter(slot=>slot.course===c.id && slot.kind===b.kind &&
          slot.place===place && Date.parse(slot.date)>=todayUTC());
        return confirmed.length?confirmed.map(slot=>({c,b:{kind:b.kind,t:Date.parse(slot.date)},slot})):[{c,b}];
      })).sort((x,y)=>x.b.t-y.b.t);
    let last='';
    find('#ad-dates').innerHTML=dates.map(({c,b,slot})=>{
      const date=fmtD(b.t,{day:'numeric',month:'short',weekday:'long',year:'numeric'});
      const title=last===date?'':`<h3>${date}</h3>`;last=date;
      const msg=`Hi Arivu, could you confirm the ${c.title} batch on ${date} at ${place}, including timing, trainer, fee and available seats?`;
      const details=slot?[t('Scheduled','திட்டமிடப்பட்டது'),slot.time||sched(c,b.kind),slot.trainer,Number.isInteger(slot.seats)?slot.seats+' '+t('seats available','காலியிடங்கள்'):''].filter(Boolean).join(' · '):t('Estimated','மதிப்பீடு')+' · '+sched(c,b.kind);
      return title+`<article><div><b>${esc(c.title)}</b><small>${esc(place)} · ${b.kind} · ${esc(details)}</small></div>
        <a href="${esc(waLink(msg))}" target="_blank" rel="noopener">${t('Check on WhatsApp','WhatsApp விசாரணை')} →</a></article>`;
    }).join('');
  }
  // Transparent, local demonstrations. No student data or network inference.
  const labs=[
    ['sales','Sales dashboard','da','chart','Compare revenue across two shops and see which month led sales.'],
    ['stock','Inventory forecast','scm','layers','Adjust delivery time and calculate when to reorder.'],
    ['segments','Customer groups','da','users','See how a spending threshold changes a customer segment.'],
    ['estimate','Prediction model','dsml','spark','Predict orders with a fitted line and inspect its errors.'],
    ['monitor','Model monitoring','mlops','monitor','Simulate a production alert when accuracy drops.'],
    ['chat','Course chatbot','genai','chat','Ask a question and inspect how a simple search finds an answer.']
  ];
  const labCard=([id,title,courseId,ic,desc])=>`<button data-lab="${id}">${icon(ic)}<b>${title} <span aria-hidden="true">→</span></b><small>${desc}</small></button>`;
  function showcase(){
    return `<section class="ad-showcase"><div class="wrap">${tag('flask',t('Interactive project lab','செயல்திட்ட ஆய்வகம்'))}
      <h2>${t('Try a project before you enrol','சேரும் முன் முயன்று பாருங்கள்')}</h2>
      <p>${t('Experiment with sample data in your browser. No login needed.','மாதிரித் தரவில் பயிற்சி செய்யுங்கள். உள்நுழைய வேண்டியதில்லை.')}</p>
      <div class="ad-labs">${labs.map(labCard).join('')}</div></div></section>`;
  }
  function lab(id){
    const active=labs.find(x=>x[0]===id)||labs[0];
    open(t('Project lab','செயல்திட்ட ஆய்வகம்'),`<label class="ad-field">${t('Choose a demo','தேர்வு செய்யுங்கள்')}<select id="ad-lab">${labs.map(x=>pick(x[0],x[1],active[0])).join('')}</select></label><div id="ad-experiment"></div>`);
    experiment(active[0]);
  }
  function experiment(id){
    const [,,cid,,desc]=labs.find(x=>x[0]===id);
    const range=(label,min,max,n,step=1)=>`<label class="ad-range">${label} <output id="ad-value"></output><input id="ad-input" type="range" min="${min}" max="${max}" value="${n}" step="${step}"></label>`;
    const controls={
      sales:'<label class="ad-field">Shop<select id="ad-input"><option>Both shops</option><option>Puducherry</option><option>Villupuram</option></select></label>',
      stock:range('Delivery time in days',1,10,4),
      segments:range('Minimum spend in rupees',500,5000,2000,250),
      estimate:range('Daily visitors',100,500,320,10),
      monitor:range('Latest accuracy (%)',65,100,89),
      chat:'<form id="ad-chat"><label class="ad-field">Ask about courses, fees or durations<input id="ad-input" maxlength="150" value="How much is Power BI?"></label><button class="ad-primary">Ask</button></form>'
    };
    find('#ad-experiment').innerHTML=`<p>${desc}</p><div class="experiment-box">${controls[id]}<div id="ad-output" aria-live="polite"></div></div>
      <p class="ad-note">${id==='chat'?'Local keyword search of the course catalogue. No generative AI or external service is used.':'Illustrative dataset for practice. Values do not represent institute performance.'}</p>
      <button class="ad-primary" data-course="${cid}">Explore ${esc(course(cid).title)} →</button>`;
    runLab();
  }
  function runLab(){
    const input=find('#ad-input'), n=Number(input.value);
    if(find('#ad-value'))find('#ad-value').value=input.value;
    const sum=arr=>arr.reduce((a,b)=>a+b,0);
    const bars=(labels,data,fmt=String,cap=Math.max(...data,1))=>`<div class="ad-bars">${data.map((v,i)=>`<div><span>${labels[i]}</span><i><em style="width:${v/cap*100}%"></em></i><b>${fmt(v)}</b></div>`).join('')}</div>`;
    let result,chart='',reason;
    switch(find('#ad-lab').value){
      case 'sales':{
        const a=[38,46,42,62,58,74],b=[20,32,44,34,55,37],months=['Jan','Feb','Mar','Apr','May','Jun'];
        const y=[a.map((v,i)=>v+b[i]),a,b][input.selectedIndex];
        result=money(sum(y)*1000)+' revenue';
        chart=bars(months,y,v=>money(v*1000));
        reason='Sum the six monthly totals. The peak was '+months[y.indexOf(Math.max(...y))]+'. Switch shops to compare seasonal patterns.';break;
      }
      case 'stock':{
        const history=[18,24,21,27,30],avg=sum(history)/history.length,point=avg*n+20;
        result='Reorder at '+point+' units';
        chart=bars(['Stock now','Reorder at'],[140,point]);
        reason=`Recent daily sales were ${history.join(', ')} units. Average demand (${avg}) × ${n} days + 20 buffer units = ${point}. ${point>=140?'Place an order today.':'Stock is above the reorder point.'}`;break;
      }
      case 'segments':{
        const customers=[450,850,1240,1560,1930,2420,2720,2950,3200,4100,4550,5100],top=customers.filter(x=>x>=n);
        result=top.length+' of 12 customers spend at least '+money(n);
        chart=bars(['Selected','Others'],[top.length,12-top.length],String,12);
        reason=`Selected spending totals ${money(sum(top))}, or ${Math.round(100*sum(top)/sum(customers))}% of revenue. A higher threshold targets fewer customers. Sample purchases in rupees — ${customers.join(', ')}.`;break;
      }
      case 'estimate':{
        const x=[100,200,300,400,500],y=[9,16,18,24,33],mx=sum(x)/x.length,my=sum(y)/y.length;
        const slope=sum(x.map((v,i)=>(v-mx)*(y[i]-my)))/sum(x.map(v=>(v-mx)**2)),offset=my-slope*mx;
        const forecast=v=>offset+slope*v,mae=sum(x.map((v,i)=>Math.abs(y[i]-forecast(v))))/x.length;
        result=Math.round(forecast(n))+' orders predicted';
        chart=bars(x.map(v=>v+' visits'),y);
        reason=`The bars show observed orders. Least squares gives ${slope.toFixed(3)} × visitors + ${offset.toFixed(1)}. The average absolute error on these five training days is ${mae.toFixed(1)} orders. Test on new days before using this model.`;break;
      }
      case 'monitor':{
        const acc=[96,95,93,91,n];result=n<90?'Alert · investigate the latest batch':'Within threshold';
        chart=bars(['Batch 1','Batch 2','Batch 3','Batch 4','Latest'],acc,v=>v+'%',100);
        reason='The alert fires below 90% accuracy. '+(n<90?'Check the inputs and labels, then compare with the previous model before retraining.':'Move the slider below 90 to test the alert.');break;
      }
      case 'chat':{
        const tokens=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/ +/).filter(w=>w.length>1&&!['is','the','of','in','how','much','for','what','course','fee','fees','duration','program','long','master','and','do','you','teach','can','learn','with'].includes(w));
        const words=[...new Set(tokens(input.value))];
        const winners=COURSES.map(c=>{
          const title=tokens(c.title+' '+c.short+' '+c.id),tools=tokens(c.tools.join(' '));
          const score=sum(words.map(w=>title.includes(w)?3:tools.includes(w)?1:0));return {c,score};
        }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
        result=winners.length?'Top catalogue matches':'Try “Data analytics fees” or “Python”';
        chart=winners.map(({c,score})=>`<button class="ad-match" data-course="${c.id}">${esc(c.title)} →<small>${dur(c)} · ${rupees(c)} · score ${score}</small></button>`).join('');
        reason='Each unique keyword earns three points for a course title, role or code match, or one point for a tool match.';break;
      }
    }
    find('#ad-output').innerHTML=`<h3>${esc(result)}</h3>${chart}<p>${esc(reason)}</p>`;
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-plan],[data-calendar],[data-compare],[data-lab]');
    if(!b)return;
    if(b.hasAttribute('data-calendar'))calendar(b.dataset.calendar);
    if(b.hasAttribute('data-plan'))plan(b.dataset.plan);
    if(b.hasAttribute('data-compare'))compare(b.dataset.compare);
    if(b.hasAttribute('data-lab'))lab(b.dataset.lab);
  });
  dialog.addEventListener('change',e=>{
    const a=e.target;
    if(a.matches('[data-choice]')){choices[+a.dataset.choice]=a.value;renderComparison();find('[data-choice="'+a.dataset.choice+'"]').focus()}
    if(a.id==='ad-term')renderComparison();
    if(a.id==='ad-plan')roadmap(course(a.value));
    if(a.matches('.ad-filters select'))schedule();
    if(a.id==='ad-lab')experiment(a.value);
    if(a.matches('select#ad-input'))runLab();
  });
  dialog.addEventListener('input',e=>{if(e.target.type==='range')runLab()});
  dialog.addEventListener('submit',e=>{if(e.target.id==='ad-chat'){e.preventDefault();runLab()}});

  // Orbit a fixed 3D point set. Draw only while the preview is visible.
  let dispose=()=>{};
  function mountNetwork(){
    dispose();
    const canvas=find('#network-view');if(!canvas)return;
    const ctx=canvas.getContext('2d'),host=canvas.closest('.spotlight');
    if(!ctx){host.querySelector(".net-settings").hidden=true;return}
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const small=matchMedia('(max-width: 760px)');
    const play=find('#net-play'),view=find('#net-view');
    let running=!motion.matches&&!small.matches,visible=false,photo=small.matches;
    let frame=0,last=0,x=.4,y=-.26,drag=null;
    const size=112;
    const points=Array.from({length:size},(_,i)=>{
      const v=1-2*(i+.5)/size,r=Math.sqrt(1-v*v),a=i*2.39996323;
      return [r*Math.cos(a),v,r*Math.sin(a)];
    });
    const edges=[];
    points.forEach(([a,b,c],i)=>points.slice(i+1).forEach(([u,v,w],j)=>{
      if((a-u)**2+(b-v)**2+(c-w)**2<.201)edges.push([i,i+1+j]);
    }));
    function paint(){
      const w=canvas.width,h=canvas.height,r=Math.min(w*.32,h*.352);
      const cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y);
      const pos=points.map(([a,b,c])=>{
        const u=a*cx-c*sx,v=a*sx+c*cx,z=v*cy+b*sy;
        const scale=3.6/(3.6-z);
        return [w*.5+r*u*scale,h*.445+r*(b*cy-v*sy)*scale,z];
      });
      ctx.clearRect(0,0,w,h);
      ctx.save();ctx.translate(w*.5,h*.445);ctx.rotate(-.3);
      for(let k=0;k<3;k++){
        ctx.beginPath();ctx.ellipse(0,0,r*(1.37+.095*k),r*(.4+.04*k),0,0,Math.PI*2);
        ctx.strokeStyle=['#8eaaffaa','#a1dbfb80','#87acf654'][k];ctx.lineWidth=r*.004;ctx.stroke();
      }
      ctx.restore();
      for(const [i,j] of edges){
        const [a,b,z]=pos[i],[u,v,d]=pos[j];ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(u,v);
        ctx.strokeStyle='rgba(126,215,255,'+(.35+(z+d)*.13)+')';ctx.lineWidth=r*.005;ctx.stroke();
      }
      pos.forEach(([a,b,z],i)=>{
        const big=i%11===0;
        ctx.fillStyle=big?'#ffbc75':z>0?'#d2ffff':'#7495fb';
        ctx.beginPath();ctx.arc(a,b,r*(big ? .027 : .012)*(1+z*.45),0,Math.PI*2);ctx.fill();
        if(big){ctx.strokeStyle='#ffcf9a70';ctx.lineWidth=r*.007;ctx.beginPath();ctx.arc(a,b,r*.052,0,Math.PI*2);ctx.stroke()}
      });
    }
    function tick(now){
      if(now-last>=33){x+=Math.min(70,now-last)*.00022;last=now;paint()}
      frame=requestAnimationFrame(tick);
    }
    function update(){
      cancelAnimationFrame(frame);
      host.classList.toggle('net-on',!photo);
      play.hidden=photo;
      view.textContent=photo?t('3D view','3D காட்சி'):t('Course photo','புகைப்படம்');
      play.textContent=running?t('Pause','நிறுத்து'):t('Rotate','சுழற்று');
      if(photo||!visible||document.hidden)return;
      paint();
      if(running&&!drag)frame=requestAnimationFrame(tick);
    }
    const resize=new ResizeObserver(()=>{
      const scale=Math.min(2,devicePixelRatio||1);
      canvas.width=Math.round(host.clientWidth*scale);canvas.height=Math.round(host.clientHeight*scale);update();
    });
    const seen=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()});
    resize.observe(host);seen.observe(host);
    view.onclick=()=>{photo=!photo;update()};
    play.onclick=()=>{running=!running;update()};
    canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);update()};
    canvas.onpointermove=e=>{
      if(!drag)return;
      x+=(e.clientX-drag[0])*.009;y+=(e.clientY-drag[1])*.009;drag=[e.clientX,e.clientY];paint();
    };
    canvas.onlostpointercapture=()=>{drag=null;update()};
    canvas.onkeydown=e=>{
      if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();x+=(e.key==='ArrowRight')*.2-(e.key==='ArrowLeft')*.2;y+=(e.key==='ArrowDown')*.2-(e.key==='ArrowUp')*.2;paint();
    };
    const simplify=()=>{if(small.matches){running=false;photo=true;update()}};
    small.addEventListener('change',simplify);
    const reduced=()=>{if(motion.matches){running=false;update()}};
    document.addEventListener('visibilitychange',update);motion.addEventListener('change',reduced);
    dispose=()=>{small.removeEventListener('change',simplify);cancelAnimationFrame(frame);resize.disconnect();seen.disconnect();document.removeEventListener('visibilitychange',update);motion.removeEventListener('change',reduced)};
    update();
  }
  function quizDetails(c,a,answer){
    const kind=answer[4]===0?'Weekend':answer[4]===1?'Weekday':batches(c)[0].kind;
    const start=batches(c).find(b=>b.kind===kind);
    const fit=answer[1]===0?t('Before you start','தொடங்குவதற்கு முன்'):t('Entry requirements','தகுதி');
    const rationale=c.track==='lang'?t('Practise communication for study or work.','படிப்பு அல்லது பணிக்கான மொழிப் பயிற்சி.'):answer[1]===0?t('Start with guided practice, then build a portfolio.','பயிற்சியுடன் தொடங்கி செயல்திட்டங்களை உருவாக்குங்கள்.'):t('Apply your existing skills to a practical project.','உங்கள் திறனை செயல்திட்டத்தில் பயன்படுத்துங்கள்.');
    return `<div class="ad-guidance"><p>${rationale}</p>
      <strong>${dur(c)} · ${c.hours} h · ${rupees(c)}</strong>
      <p><b>${fit}</b> · ${esc(c.pre)}</p>
      <p><b>${t('Your schedule','உங்கள் அட்டவணை')}</b> · ${kind} · ${sched(c,kind)} · ${t('Estimated start','திட்டமிட்ட தொடக்கம்')} ${fmtD(start.t)}</p>
      <p><b>${t('Start with','முதல் பாடம்')}</b> · ${esc(c.modules[0][0])}</p>
      <p><b>${t('Build','செயல்திட்டம்')}</b> · ${esc(c.projects[0][0])}</p>
      <div class="ad-buttons"><button data-plan="${c.id}">${t('See roadmap','பாடத் திட்டம்')}</button>${a?`<button data-compare="${c.id},${a.id}">${t('Compare options','ஒப்பிடுக')}</button>`:''}</div></div>`;
  }
  return {actions,showcase,mountNetwork,quizDetails};
}
