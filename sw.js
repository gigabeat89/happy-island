// Generated configuration contains only this app's static files.
const {prefix,version,files}={"prefix":"happy-island-play-","version":"a3f117b242ab4091","files":["index.html","play/assets/accept-BxaCt4-o.mp3","play/assets/brook-Ce68ZeXg.mp3","play/assets/crickets-CvoOZwLA.mp3","play/assets/festival-CjC-zJ9n.mp3","play/assets/festivalFilm-e5AJhTgv.js","play/assets/full-BP-ZKDZ_.mp3","play/assets/game-CkIdOfvt.js","play/assets/index-CgeL9tPp.js","play/assets/index-zcyqGg3m.css","play/assets/islandclassic-BmBqpjmK.jpg","play/assets/leaves-Dbn6fEry.mp3","play/assets/metal-xwm5nNlm.mp3","play/assets/night-DE39-9-Q.mp3","play/assets/npc_bua-tpPKFbUS.webp","play/assets/npc_coal_guard-IA29RyIR.webp","play/assets/npc_garden-ivoUZ2TU.webp","play/assets/npc_lights-B4eTRje0.webp","play/assets/npc_mali-DI4fUkdc.webp","play/assets/npc_rice-B_pRdtwG.webp","play/assets/npc_tonkla-Dg6Z6Au_.webp","play/assets/npc_water-BrvLj3J0.webp","play/assets/npc_wind-DdhhQnos.webp","play/assets/otter-pcgwf940.webp","play/assets/plank-CBpd_Gyu.mp3","play/assets/rail-3G_QCl-1.mp3","play/assets/rain-CuoiPg1V.mp3","play/assets/roll-uwcgr8fh.mp3","play/assets/rotor-DhfOM6Gv.mp3","play/assets/shore-Cf9JxJQS.mp3","play/assets/shower-C2N4dgBX.mp3","play/assets/splash-BBHlaTEz.mp3","play/assets/springclassic-DrSt7pQK.jpg","play/assets/success-CxaU2hi6.mp3","play/assets/summit-C4k4OBLI.mp3","play/assets/surf-ewPswvFK.mp3","play/assets/village-BGxxSoF0.mp3","play/assets/villageclassic-Gp1_Tb1z.jpg","play/assets/whistle-1sMLZ4m2.mp3","play/assets/witch-teacher-portrait-CH6RkuZW.png","play/icon-180.png","play/icon-192.png","play/icon-512.png","play/icon-maskable-192.png","play/icon-maskable-512.png","play/index.html","play/install.css","play/install.js","play/licenses/three/LICENSE.txt","play/manifest.webmanifest"]}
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
