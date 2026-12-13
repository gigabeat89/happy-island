// Generated configuration contains only this app's static files.
const {prefix,version,files}={"prefix":"happy-island-classic-","version":"21ffe9be4fe3ca08","files":["assets/baseTexture.pure-I78U-eR2.js","assets/basisTextureLoader-C3Qh-mo8.js","assets/clipPlaneFragment-Ct2VqHzk.js","assets/clipPlaneFragment-DVK0wgyZ.js","assets/clipPlaneVertex-BjlyOJ3Z.js","assets/clipPlaneVertex-D0NeDy6h.js","assets/cubemapToSphericalPolynomial-BWg1bPll.js","assets/dds.pure-CfCxoqiI.js","assets/dds.pure-DQrYhDyS.js","assets/ddsTextureLoader-BdsitYh2.js","assets/decorators-CM9EDjGu.js","assets/default.fragment-YCq6p8Rk.js","assets/default.fragment-xT2a80DJ.js","assets/default.vertex-CrOU1Mv_.js","assets/default.vertex-WAyRgUjg.js","assets/depthBoxBlur.fragment-CLEAG5DG.js","assets/depthBoxBlur.fragment-D2KJPEQv.js","assets/dumpTools.pure-19LHMgW5.js","assets/effectRenderer.pure-MqkXBujw.js","assets/engineStore-Bn2tApal.js","assets/envTextureLoader-BviEo-u9.js","assets/exrTextureLoader-COf9yGbH.js","assets/game-gyvyr8AI.js","assets/guid-DC8prQiM.js","assets/hdrTextureLoader-Bcua-Vuv.js","assets/helperFunctions-D89zo_74.js","assets/helperFunctions-qGTG1bM_.js","assets/iesTextureLoader-DkRm2YN5.js","assets/index-CjjRVs5G.css","assets/index-DALwkBKw.js","assets/internalTexture-B3djGrls.js","assets/kernelBlur.fragment-BvT73mHN.js","assets/kernelBlur.fragment-DGoy5K5D.js","assets/kernelBlur.vertex-C2dESVl-.js","assets/kernelBlur.vertex-Cr8ljakh.js","assets/kernelBlurVaryingDeclaration-DP2Wr9Oc.js","assets/kernelBlurVaryingDeclaration-g2Ge9lzd.js","assets/ktxTextureLoader-BF46TtU6.js","assets/logDepthDeclaration-CTCYTVLm.js","assets/logDepthDeclaration-Cby5qUoS.js","assets/logger-CuBYPcDK.js","assets/math.color.pure-DbBInyla.js","assets/math.scalar.functions-Bcxiuh2E.js","assets/mesh.vertexData.functions-CD4JOR2q.js","assets/meshUboDeclaration-1zKNS3KT.js","assets/meshUboDeclaration-DYEo1Glw.js","assets/packingFunctions-CINwVZs6.js","assets/packingFunctions-DpGwbupU.js","assets/pass.fragment-Cvd2TCWC.js","assets/performanceConfigurator-UtxC_Odd.js","assets/postProcess.pure-B1KDqxx8.js","assets/postprocess.vertex-CmVXXq2T.js","assets/postprocess.vertex-DJCmMhI8.js","assets/precisionDate-VZ9PrzKs.js","assets/preload-helper-BBgcNFOI.js","assets/rgbdDecode.fragment-B_fN_Tca.js","assets/rgbdDecode.fragment-ycGs1SRq.js","assets/shaderStore-D-XQlhUT.js","assets/shadowMap.fragment-DDAh33WX.js","assets/shadowMap.fragment-Di-kbM2R.js","assets/shadowMap.vertex-DTGDW90P.js","assets/shadowMap.vertex-DzJ0TWki.js","assets/shadowMapFragmentSoftTransparentShadow-B6k0i9Au.js","assets/shadowMapFragmentSoftTransparentShadow-R_iOKnyx.js","assets/solarCart-B_vsF21g.js","assets/sphericalPolynomial.pure-CKip4GOB.js","assets/texture.pure-BMJGlVT_.js","assets/tgaTextureLoader-CqhhocF6.js","assets/thinEngine.pure-CVhPG9qO.js","assets/thinEngine.pure-DnUk-vaH.js","assets/tools.pure-YWfuKqvj.js","assets/typeStore-CsKJYV33.js","assets/witch-teacher-portrait-CH6RkuZW.png","icon-180.png","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","index.html","install.css","install.js","licenses/babylon/NOTICE.md","licenses/babylon/license.md","manifest.webmanifest"]}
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
