const scope=self.registration.scope, version='v30', prefix=scope+'yike-', key=prefix+version
const files=['index.html','app.webmanifest','tomato.svg','icon.png'].map(path=>scope+path)
self.oninstall=e=>e.waitUntil((async()=>{
  const cache=await caches.open(key)
  await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))
  const html=await (await cache.match(files[0])).text()
  if(!html.includes('name="yike-version" content="'+version+'"')){
    await caches.delete(key)
    throw Error('Inconsistent app version')
  }
  await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
  for(const name of await caches.keys()){
    if(name.startsWith(prefix)&&name!==key&&/^v\d+$/.test(name.slice(prefix.length)))await caches.delete(name)
  }
  await self.clients.claim()
})())
self.onfetch=e=>{
  if(e.request.method!=='GET')return
  const url=new URL(e.request.url)
  url.search=url.hash=''
  const file=url.href===scope?files[0]:url.href
  if(!files.includes(file))return
  e.respondWith((async()=>{
    const cache=await caches.open(key)
    const hit=await cache.match(file)
    if(hit)return hit
    const res=await fetch(file,{cache:'reload'})
    if(res.ok)await cache.put(file,res.clone()).catch(()=>{})
    return res
  })())
}
self.onmessage=e=>{
  if(e.data==='version')e.source?.postMessage({yikeVersion:version})
}
