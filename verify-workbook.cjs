const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const file=process.argv[2]
if(!file)throw Error('Pass the synthetic npadatasheet.xlsx path')
const source=fs.readFileSync('workspace.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={}
const ctx=vm.createContext({TextEncoder,TextDecoder,Blob,crypto:require('node:crypto').webcrypto,ExcelJS:require('exceljs'),Papa:require('papaparse'),document:{getElementById:k=>elements[k]??={}},window:{scrollTo(){}},assert,file:{name:'test.xlsx',arrayBuffer:async()=>fs.readFileSync(file)}})
vm.runInContext(source,ctx)
vm.runInContext(`(async()=>{
assert.equal(rows.length,0)
assert.ok($('page').innerHTML.includes('No portfolio loaded'))
assert.ok(chooser().includes("save('Template',[columns],true)"))
assert.ok(chooser().includes("save('Template',[columns])"))
await upload(file)
assert.equal(rows.length,3000,$('error').textContent)
assert.equal(columns.length,68)
assert.equal(titles.length,68)
assert.equal(rows.filter(x=>x.npa).length,120)
assert.equal(rows.filter(queues['NPA alert']).length,102)
assert.equal(rows.filter(queues['Needs review']).length,958)
assert.equal(rows.filter(x=>x.conflict).length,32)
for(let [key,total] of Object.entries({amt:52341869229.26,provision:990983799.25,ecl:762426020.48,rec:1154664917.22}))assert.ok(Math.abs(sum(rows,key)-total)<.01,key)
assert.equal(pct((sum(rows.filter(x=>x.npa),'amt')+sum(rows,'flow'))/sum(rows,'amt')),'8.56%')
assert.equal(rawColumns.length,35)
assert.ok(rows.every(x=>Number.isFinite(x.alt.ecl)))
assert.ok(board().includes('Management summary'))
custom={sector:'',factor:2,hair:20,draw:15,target:15}
assert.ok(lab().includes('Reverse stress test'))
assert.ok(analytics().includes('HHI'))
const input=[rawColumns,...rows.slice(0,8).map(x=>rawColumns.map(k=>x.raw[k]))]
const raw=parse(input)
assert.ok(raw.every(x=>x.generated&&Number.isFinite(x.alt.ecl)))
const changed=input[1].slice();changed[31]=100
assert.equal(parse([rawColumns,changed])[0].npa,true)
assert.throws(()=>parse([rawColumns,input[1],input[1]]))
const badDate=input[1].slice();badDate[34]='2025-02-30'
assert.throws(()=>parse([rawColumns,badDate]))
historyLog=[{id:rows[0].id,time:new Date().toISOString(),note:'follow-up',owner:'A',status:'Open',due:'2027-01-01'}]
const key=crypto.randomUUID(),sealed=await (await protect(key)).arrayBuffer()
assert.equal((await recover(key,sealed))[0].note,'follow-up')
await assert.rejects(()=>recover('wrong',sealed))
const first=rows.shift()
await assert.rejects(()=>recover(key,sealed))
rows.unshift(first)
historyLog=[]
let old=sum(rows,'ecl')
stress=1.5;calculate();assert.ok(sum(rows,'ecl')>old)
for(let h of [30,60,90,180]){horizon=h;calculate();assert.equal(rows[0].pd,rows[0].raw['pd'+h+'d']*stress)}
save=(name,data)=>{assert.equal(data.length,3001);assert.ok(!data[0].some(k=>['pan','lei','cin'].includes(k)))}
report('excel')
load([fields,['A1','Test','Term loan','Retail',100,90,0,'',700,0,'B1']],'basic');assert.equal(rows.length,1)
})()`,ctx).then(()=>console.log('All workbook checks passed')).catch(e=>{console.error(e);process.exitCode=1})
