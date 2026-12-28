// Der Build prüft hier auch Ausfälle. Der Browsertest deckt echte IndexedDB-Transaktionen ab.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const assert=require('node:assert/strict')
const scope='https://atlas.invalid/test/'
const worker=fs.readFileSync(0,'utf8')
const write=new Map(), listeners={}
let offline=false, damaged=false, blocked=false, claimed=0, activated=0
const caches={
 async open(id){
  if(blocked)throw Error('disabled')
  if(!write.has(id))write.set(id,new Map())
  const files=write.get(id)
  return {put:async(k,v)=>files.set(k,v),match:async k=>files.get(k)?.clone()}
 },
 async keys(){return [...write.keys()]},async delete(id){write.delete(id)}
}
const fetch=async url=>{
 assert.ok(url.startsWith(scope))
 if(offline)throw Error('offline')
 const name=url.slice(scope.length)
 const file='dist/'+(name||'index.html')
 return new Response(damaged&&!name?'andere Fassung':fs.readFileSync(path.join(__dirname,file)))
}
const self={registration:{scope},clients:{claim:async()=>claimed++},skipWaiting:async()=>activated++,addEventListener:(k,cb)=>listeners[k]=cb}
vm.runInNewContext(worker,{URL,Response,crypto:require('node:crypto').webcrypto,self,caches,fetch})
function event(name,props){
 let pending
 listeners[name]({waitUntil:result=>pending=result,respondWith:result=>pending=result,...props})
 return pending
}
const load=(url,method='GET')=>event('fetch',{request:{url,method}})
;(async()=>{
 const stale='naehrstoffatlas-/test/-alt'
 write.set(stale,new Map())
 write.set('andere-app',new Map())
 damaged=true
 await assert.rejects(event('install'),/Version/)
 assert.equal(write.size,2)
 damaged=false;blocked=true
 await assert.rejects(event('install'),/Speicher/)
 blocked=false
 await event('install')
 assert.equal(activated,0)
 await event('message',{data:'ACTIVATE'})
 assert.equal(activated,1)
 await event('activate')
 assert.equal(claimed,1)
 assert.ok(!write.has(stale)&&write.has('andere-app'))
 offline=true
 let info
 await event('message',{data:'STATUS',ports:[{postMessage:x=>info=x}]})
 assert.ok(info.cache&&!info.db)
 const dataFiles=fs.readdirSync(path.join(__dirname,'dist')).filter(name=>/^bls-[a-f0-9]+\.js$/.test(name))
 assert.ok(dataFiles.length>1)
 for(const name of [...dataFiles,'','index.html','?test=1','icons/apple.png','icons/192.png','icons/512.png','icons/maskable.png','manifest.webmanifest']){
  const res=await load(scope+name)
  assert.equal(res.status,200)
  assert.ok((await res.arrayBuffer()).byteLength>500)
 }
 assert.equal(load(scope,'POST'),undefined)
 for(const url of ['https://foodie.engert.me/',scope+'notizen.csv',scope+'sw.js'])assert.equal(load(url),undefined)
 write.clear()
 assert.equal((await load(scope)).status,503)
 offline=false
 await event('message',{data:'REPAIR',ports:[{postMessage:x=>info=x}]})
 assert.equal(info,true)
 console.log('PWA · Versionsschutz, Speicherfehler, Offlinepfade, Reparatur und Update geprüft.')
})().catch(err=>{console.error(err);process.exitCode=1})
