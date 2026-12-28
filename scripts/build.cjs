// Run from repository root with Node. Deploy the generated HTML and sitemap with the assets.
const fs=require('node:fs');
const {COURSES,TRACKS,dur,coursePath}=require('../assets/catalog.js');
const org=require('./institute.json');
const read=n=>fs.readFileSync(__dirname+'/'+n,'utf8');
const shell=read('shell.html');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const absolute=p=>new URL(p,org.url).href;
const url=c=>absolute(coursePath(c));
const provider={'@id':org['@id']};
const schema=c=>({
  '@type':'Course','@id':url(c)+'#program',url:url(c),name:c.title,description:c.blurb,
  provider,coursePrerequisites:c.pre,teaches:c.gain,timeRequired:'PT'+c.hours+'H',
  hasCourseInstance:['Online','Onsite'].map(courseMode=>({'@type':'CourseInstance',courseMode,courseWorkload:'PT'+c.hours+'H'})),
  ...(c.img?{image:absolute('/img/'+c.img+'.webp')}:{})
});
const list={'@type':'ItemList',numberOfItems:COURSES.length,itemListElement:COURSES.map((c,i)=>({'@type':'ListItem',position:i+1,item:schema(c)}))};
const directory=`<nav aria-label="Course directory">${COURSES.map(c=>`<a href="${coursePath(c)}">${esc(c.title)}<small>${dur(c)} · ${c.hours} live hours</small></a>`).join('')}</nav>`;
const contact='<p><a href="tel:+918300094669">Call 83000 94669 for a free demo</a> · <a href="/">Arivu home</a> · ISO 9001:2015 certified institute</p>';
function content(c){
  if(!c)return `<section class="academy"><div class="wrap academy-grid"><div><div class="academy-location">Pondicherry &amp; Villupuram</div><h1>Build a career in <span>AI &amp; Data Science</span></h1><p>Study online or in class in English or Tamil. Build projects with industry mentors.</p></div><div class="spotlight"><img class="spot-image" alt="Data analytics program" src="/img/data-analytics.webp"></div></div></section><div class="wrap readable"><h2>Explore ${COURSES.length} courses</h2>${contact}${directory}</div>`;
  return `<article class="wrap readable"><a href="/">All courses</a><h1>${esc(c.title)}</h1><p>${esc(c.blurb)}</p>
    <p>${dur(c)} · ${c.hours} live hours · Puducherry, Villupuram and online</p>
    <p>${c.fee?'Offer fee ₹'+c.fee[1].toLocaleString('en-IN')+' · Confirm current pricing with admissions.':'Contact admissions for fees.'}</p>${contact}
    <h2>Before you start</h2><p>${esc(c.pre)}</p>
    <h2>Tools and skills</h2><p>${esc(c.tools.join(', '))}</p>
    <h2>Course syllabus</h2>${c.modules.map(([title,n,topics,lab],i)=>`<details ${i?'':'open'}><summary>${i+1}. ${esc(title)} · ${n} hours</summary><ul>${topics.map(topic=>`<li>${esc(topic)}</li>`).join('')}</ul>${lab?'<p>'+esc(lab)+'</p>':''}</details>`).join('')}
    <h2>Projects</h2>${c.projects.map(([title,body])=>`<p><strong>${esc(title)}</strong> · ${esc(body)}</p>`).join('')}
    <h2>Career paths</h2><p>${esc(TRACKS[c.track].out)}</p>${contact}</article>`;
}
function page(c){
  const title=c?c.title+' in Puducherry & Villupuram | Arivu':'Arivu Institute of AI & Analytics | Puducherry & Villupuram';
  const description=c?c.blurb:'Explore Arivu courses in AI, data science, analytics and languages in Puducherry, Villupuram and online. Compare programs, try a project and book a free demo.';
  const canonical=c?url(c):org.url;
  const json=JSON.stringify({'@context':'https://schema.org','@graph':[org,c?schema(c):list]}).replaceAll('<','\\u003c');
  return shell.replace(/<title>.*?<\/title>/,`<title>${esc(title)}</title>`)
    .replace(/<link rel="canonical".*?>/,`<link rel="canonical" href="${canonical}">`)
    .replace(/(<meta (?:property="og:description"|name="description") content=").*?">/g,'$1'+esc(description)+'">')
    .replace(/(<meta property="og:title" content=").*?">/,'$1'+esc(title)+'">')
    .replace(/(<meta property="og:url" content=").*?">/,'$1'+canonical+'">')
    .replace(/(<meta property="og:image" content=").*?">/,'$1'+absolute('/img/'+(c?.img||'ai-analytics')+'.jpg')+'">')
    .replace('<!-- schema -->',()=>`<script type="application/ld+json">${json}</script>`)
    .replace('<!-- content -->',()=>content(c));
}
if(new Set(COURSES.map(coursePath)).size!==COURSES.length)throw Error('Duplicate URL');
fs.mkdirSync('courses',{recursive:true});
fs.writeFileSync('index.html',page());
for(const c of COURSES)fs.writeFileSync('.'+coursePath(c),page(c));
fs.writeFileSync('sitemap.xml',read('base-sitemap.xml').replace('</urlset>',COURSES.map(c=>'  <url><loc>'+url(c)+'</loc></url>').join('\n')+'\n</urlset>'));
