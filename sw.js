const C='mama-v1',F=['./','index.html','style.css','app.js','assets/hand.ttf','assets/mama.mp4','assets/poster.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
const media=u=>/\.(mp4|ttf|jpg)$/.test(new URL(u).pathname);
async function fromCache(req){
  const r=await caches.match(req,{ignoreSearch:true});
  if(!r)return fetch(req);
  const rg=req.headers.get('range');
  if(!rg)return r;
  const b=await r.blob(),m=/bytes=(\d*)-(\d*)/.exec(rg);
  let s=m[1]?+m[1]:0,en=m[2]?+m[2]:b.size-1;
  if(!m[1]&&m[2]){s=b.size-+m[2];en=b.size-1}
  en=Math.min(en,b.size-1);
  return new Response(b.slice(s,en+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'video/mp4','Content-Range':'bytes '+s+'-'+en+'/'+b.size,'Content-Length':en-s+1}});
}
function net(req){
  return Promise.race([
    fetch(req).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(req,c))}return r}),
    new Promise((_,j)=>setTimeout(j,2500))]);
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(media(e.request.url)?fromCache(e.request):net(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
