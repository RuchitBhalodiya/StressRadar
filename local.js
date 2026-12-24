require('./build')
const fs=require('fs'),portal=require('./api/portal')
if(!process.env.PORTAL_PASSWORD){process.env.PORTAL_PASSWORD=require('crypto').randomBytes(15).toString('base64url');console.log('One-run password',process.env.PORTAL_PASSWORD)}
require('http').createServer((req,res)=>{
 const file={'/':'index.html','/excel.js':'excel.js','/csv.js':'csv.js'}[req.url]
 if(typeof file==='string'){res.setHeader('Content-Type',file.endsWith('js')?'application/javascript':'text/html; charset=utf-8');return res.end(fs.readFileSync('public/'+file))}
 if(req.url!='/api/portal'){res.statusCode=404;return res.end()}
 let body=''
 req.on('data',b=>{body+=b;if(body.length>4096)req.destroy()})
 req.on('end',()=>{try{req.body=JSON.parse(body)}catch{}portal(req,res)})
}).listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'))
