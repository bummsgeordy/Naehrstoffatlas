
const BLSIndex=(db,short)=>{
 const fields='ENERCC PROT625 CHO FAT FIBT VITB12 RIBF CA MG SUGAR FASAT FAMS FAPU F18:3CN3 CYSTE HIS ILE LEU LYS MET PHE THR TRP TYR VAL NACL FOL K VITD STARCH FIBSOL FIBINS - FE ID VITC ZN NA'.split(' ')
 const mapping=fields.map(k=>db.headers.findIndex(x=>x.startsWith(k+' ')))
 if(mapping.some((m,i)=>m<0&&fields[i]!=='-'))throw Error('BLS-Struktur unbekannt')
 const food={},full={},index=[],fast=[],codes={}
 const norm=t=>t.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss').normalize('NFD').replace(/\p{M}/gu,'')
 const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 db.rows.forEach((row,i)=>{
  let [code,title,en,values]=row
  const hint=short[code],k=hint?hint[0]:100000+i
  if(hint)fast.push(k)
  const f=[safe(hint?.[1]||title),code,'BLS',...mapping.map(j=>Number.isFinite(values[j])?values[j]:null)]
  f[35]=mapping.slice(25,32).map(j=>values[j])
  food[k]=f;full[k]=row;codes[code]=k
  index.push([k,norm([hint?.[1]||'',title,code,en].join(' '))])
 })
 fast.sort((a,b)=>food[a][0].localeCompare(food[b][0],'de'))
 function search(query){
  const terms=norm(query).trim().split(/\s+/)
  if(!terms[0])return fast
  return index.filter(([,s])=>terms.every(t=>s.includes(t))).map(([k])=>k).sort((a,b)=>Number(!!short[food[b][1]])-Number(!!short[food[a][1]])||food[a][0].length-food[b][0].length)
 }
 return {food,full,codes,fast,search,safe,fields}
}

