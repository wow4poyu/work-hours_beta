// 更新網頁內容後，請把版本號 +1，使用者重新開啟即會自動取得新版
const VER='wh-ultra-v2.1-dual';
const FILES=['./','index.html','config.js','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VER).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function netFirst(req,ms){
  return new Promise(res=>{
    let done=false;
    const fb=()=>caches.match(req,{ignoreSearch:true}).then(h=>h||caches.match('index.html'));
    const t=setTimeout(()=>{fb().then(h=>{if(h&&!done){done=true;res(h)}})},ms);
    fetch(req.url,{cache:'no-store'}).then(r=>{
      if(r&&r.ok){const cp=r.clone();caches.open(VER).then(c=>c.put(req,cp))}
      if(!done){done=true;clearTimeout(t);res(r)}
    }).catch(()=>{clearTimeout(t);fb().then(h=>{if(!done){done=true;res(h||Response.error())}})});
  });
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  const p=u.pathname,isApp=e.request.mode==='navigate'||/\/$/.test(p)||/\/(index\.html|config\.js|sw\.js)$/.test(p);
  if(isApp){e.respondWith(netFirst(e.request,4000));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(VER).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
