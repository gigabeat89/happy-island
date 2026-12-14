// Generated configuration contains only this app's static files.
const {prefix,version,files}={"prefix":"happy-island-admin-","version":"711e1443508c4583","files":["classic.png","game.png","icon-180.png","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","index.html","install.css","install.js","manifest.webmanifest"]}
const cacheName=prefix+version
const scope=self.registration.scope
const urls=new Set(files.map(path=>new URL(path,scope).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 // Use small batches for slower tablet connections.
 const list=Array.from(urls)
 for(let i=0;i<list.length;i+=8){
   await cache.addAll(list.slice(i,i+8).map(url=>new Request(url,{cache:'reload',credentials:'omit'})))
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
async function serve(request,url){
 const cache=await caches.open(cacheName)
 const hit=await cache.match(url)
 if(!hit)return fetch(request)
 const range=request.headers.get('range')
 if(!range)return hit
 const match=/^bytes=(\d+)-(\d*)$/.exec(range)
 if(!match)return fetch(request)
 const blob=await hit.blob()
 const start=Number(match[1]),end=match[2]?Math.min(Number(match[2]),blob.size-1):blob.size-1
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}})
 return new Response(blob.slice(start,end+1),{status:206,headers:{
  'Content-Type':blob.type,'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,
  'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'
 }})
}
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET')return
 const url=new URL(request.url)
 if(url.origin!==self.location.origin)return
 if(request.mode==='navigate'){
   const clean=new URL(url.href)
   clean.search=''
   clean.hash=''
   if(!clean.pathname.endsWith('/')&&!clean.pathname.split('/').pop().includes('.')){
     if(urls.has(clean.origin+clean.pathname+'/index.html')){
       event.respondWith(Response.redirect(url.origin+url.pathname+'/'+url.search,301))
       return
     }
   }
   if(clean.pathname.endsWith('/'))clean.pathname+='index.html'
   if(urls.has(clean.href))event.respondWith(serve(request,clean.href))
   return
 }
 if(urls.has(url.href))event.respondWith(serve(request,url.href))
})
