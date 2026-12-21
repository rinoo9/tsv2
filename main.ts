import*as q from'fs'
let n=q.readdirSync('/input')[0]
let s=(''+q.readFileSync('/input/'+n)).split('\n').filter(r=>r).map(r=>[r.split('\t')[1].replace(/\d+/g,m=>(BigInt(m)+'').padStart(99,0)),r]).sort((a,b)=>(a[0]>b[0])-(a[0]<b[0])).map(a=>a[1]).join('\n')+'\n'
q.writeFileSync('/output/'+n.slice(0,-2)+'out',s)
