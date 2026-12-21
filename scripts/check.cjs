// Run from the repository root after scripts/build.cjs.
const fs=require("node:fs");
const assert=require("node:assert/strict");
const {COURSES,TRACKS,coursePath}=require("../assets/catalog");
const sitemap=fs.readFileSync('sitemap.xml','utf8');
const home=fs.readFileSync('index.html','utf8');
for(const c of COURSES){
  const path=coursePath(c);
  const page=fs.readFileSync('.'+path,'utf8');
  assert.ok(TRACKS[c.track] && c.title && c.hours>0 && c.weeks>0 && c.projects.length, c.id);
  assert.ok([0,1,2,3].includes(c.o));
  assert.ok(c.modules.every(([title,hours,topics])=>title && topics.length && hours>0));
  if(c.img)assert.ok(fs.existsSync('img/'+c.img+'.webp'),c.img);
  if(c.fee)assert.ok(c.fee[1]>0 && c.fee[0]>=c.fee[1]);
  const schema=JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1]);
  const data=schema['@graph'][1];
  assert.equal(data.name,c.title);
  assert.equal(new URL(data.url).pathname,path);
  assert.ok(sitemap.includes('<loc>'+data.url+'</loc>'));
  assert.ok(page.includes('rel="canonical" href="'+data.url+'"'));
  assert.ok(home.includes('href="'+path+'"'));
  assert.equal((page.match(/<details/g)||[]).length,c.modules.length);
  for(const [,asset] of page.matchAll(/(?:src|href)="\/(assets\/[^"]+)"/g))assert.ok(fs.existsSync(asset),asset);
}
console.log('Verified catalogue, course pages, structured data and sitemap for '+COURSES.length+' courses.');
