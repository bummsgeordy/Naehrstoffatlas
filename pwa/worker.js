'use strict'
// Versionsgebundenes Offline-Paket. Nur Dateien der öffentlichen Freigabeliste.
const release = @@RELEASE@@
const assets = @@ASSETS@@
const base = self.registration.scope
const prefix = 'naehrstoffatlas-' + new URL(base).pathname + '-'
const current = prefix + release
const key = name => new URL(name, base).href
const urls = new Map(Object.keys(assets).map(name => [key(name), name]))
urls.set(key('index.html'), './')

async function verified(name, body) {
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', body))
  return Array.from(hash, b => b.toString(16).padStart(2, '0')).join('') === assets[name][0]
}
function response(name, bytes) {
  return new Response(bytes, {headers: {'Content-Type': assets[name][1], 'X-Content-Type-Options': 'nosniff'}})
}
async function download(name) {
  const res = await fetch(key(name), {cache:'no-store', credentials:'omit', redirect:'error'})
  if (!res.ok) throw Error('Abruf fehlgeschlagen')
  const body = await res.arrayBuffer()
  if (!await verified(name, body)) throw Error('Datei gehört zu einer anderen Version')
  return [name,body]
}
function database(mode, action) {
  return new Promise((resolve,reject) => {
    const req = indexedDB.open(prefix + 'dateien', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('dateien')
    req.onerror = req.onblocked = () => reject(Error('Kein Zugriff auf die Datenbank'))
    req.onsuccess = () => {
      const db = req.result
      try {
        const tx = db.transaction('dateien',mode)
        tx.oncomplete = () => { db.close(); resolve(output?.result) }
        tx.onabort = () => { db.close(); reject(tx.error) }
        const output = action(tx.objectStore('dateien'))
      } catch (err) { db.close(); reject(err) }
    }
  })
}
async function cached(name) {
  const res = await (await caches.open(current)).match(key(name))
  return res?.arrayBuffer()
}
function stored(name) {
  return database('readonly', store => store.get(current + name))
}
async function status() {
  const complete = async read => {
    for (const name of Object.keys(assets)) {
      const bytes = await read(name)
      if (!bytes || !await verified(name,bytes)) return false
    }
    return true
  }
  const [cache,db] = await Promise.all([complete(cached).catch(()=>false), complete(stored).catch(()=>false)])
  return {cache,db,release}
}
async function savePackage() {
  const entries = await Promise.all(Object.keys(assets).map(download))
  const saveCache = async () => {
    const cache = await caches.open(current)
    await Promise.all(entries.map(([name,bytes]) => cache.put(key(name),response(name,bytes))))
  }
  const saveDb = database('readwrite',store => {
    for (const [name,bytes] of entries) store.put(bytes,current + name)
  })
  const results = await Promise.allSettled([saveCache(),saveDb])
  if (!results.some(result => result.status === 'fulfilled')) throw Error('Kein vollständiger Speicher verfügbar')
}
self.addEventListener('install', event => event.waitUntil(savePackage()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  // Vorherige Version erst nach erfolgreicher Installation bereinigen.
  const cleanCache = async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(k=>k.startsWith(prefix) && k!==current).map(k=>caches.delete(k)))
  }
  await Promise.allSettled([cleanCache(),database('readwrite',store => {
    const req = store.openKeyCursor()
    req.onsuccess = () => {
      const cursor = req.result
      if (!cursor) return
      if (!cursor.key.startsWith(current)) store.delete(cursor.key)
      cursor.continue()
    }
  })])
  await self.clients.claim()
})()))
self.addEventListener('message', event => {
  if (event.data === 'REPAIR') event.waitUntil(savePackage().then(()=>event.ports[0]?.postMessage(true),()=>event.ports[0]?.postMessage(false)))
  if (event.data === 'ACTIVATE') event.waitUntil(self.skipWaiting())
  if (event.data === 'STATUS' && event.ports[0]) event.waitUntil(status().then(result => event.ports[0].postMessage(result)))
})
async function serve(name) {
  for (const read of [cached,stored]) {
    const bytes = await read(name).catch(()=>null)
    if (bytes && await verified(name,bytes)) return response(name,bytes)
  }
  try {
    const [,body] = await download(name)
    return response(name,body)
  } catch {
    // Ein veralteter Worker ohne gespeicherte Dateien darf eine neue Online-Version nicht aussperren.
    try { return await fetch(key(name),{credentials:'omit',cache:'no-store'}) }
    catch { return new Response('Die Offline-Dateien fehlen. Bitte den Nährstoffatlas einmal mit Internetverbindung öffnen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}}) }
  }
}
self.addEventListener('fetch', event => {
  if (event.request.method!=='GET') return
  const url = new URL(event.request.url)
  url.hash = url.search = ''
  const name = urls.get(url.href)
  if (name) event.respondWith(serve(name))
})
