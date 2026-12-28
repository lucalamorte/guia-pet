/* Mip sin internet: la página se pide siempre a la red y, si no hay señal o tarda más de 3 segundos, se abre la última copia guardada.
   Las letras y Firebase tienen dirección fija por versión, así que se guardan una sola vez. */
const V="mip-1",CORE=["./","mip.webmanifest","mip-64.png","mip-180.png","mip-192.png","mip-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("mip-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
async function page(e){
 const c=await caches.open(V),old=await c.match("./");
 const net=fetch(e.request).then(async r=>{if(r.ok&&!r.redirected)await c.put("./",r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 if(!old)return net;
 return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))]);
}
async function fixed(e){
 const c=await caches.open(V),old=await c.match(e.request);if(old)return old;
 const r=await fetch(e.request);if(r.ok||r.type==="opaque")e.waitUntil(c.put(e.request,r.clone()));return r;
}
self.addEventListener("fetch",e=>{
 const q=e.request,u=new URL(q.url),root=new URL("./",self.location).pathname;if(q.method!=="GET")return;
 if(u.origin===self.location.origin){
  if(q.mode==="navigate"&&(u.pathname===root||u.pathname===root+"index.html"))e.respondWith(page(e));
  else if(CORE.includes(u.pathname.slice(root.length)))e.respondWith(fixed(e));
 }else if(u.host==="fonts.googleapis.com"||u.host==="fonts.gstatic.com"||(u.host==="www.gstatic.com"&&u.pathname.startsWith("/firebasejs/")))e.respondWith(fixed(e));
});
