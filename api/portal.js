const fs=require('fs'), crypto=require('crypto')
const hash=x=>crypto.createHash('sha256').update(String(x)).digest()
const attempts=new Map()
module.exports=(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 const fail=(status,msg)=>{res.statusCode=status;res.end(msg)}
 if(req.method!=='POST')return fail(405,'Please sign in.')
 const secret=process.env.PORTAL_PASSWORD
 if(!secret||secret.length<12)return fail(503,'Set PORTAL_PASSWORD to at least 12 characters on the server.')
 const key=req.headers['x-real-ip']||req.socket.remoteAddress
 const now=Date.now()
 for(const [ip,v] of attempts)if(now>v.end)attempts.delete(ip)
 let v=attempts.get(key)||{end:now+60000,count:0}
 attempts.set(key,v)
 if(++v.count>8)return fail(429,'Please wait one minute before trying again.')
 if(!crypto.timingSafeEqual(hash(req.body?.password||''),hash(secret))||req.body?.username!==(process.env.PORTAL_USER||'employee'))return fail(401,'Check your ID and password.')
 attempts.delete(key)
 res.setHeader('Content-Type','text/html; charset=utf-8')
 res.end(fs.readFileSync('workspace.html'))
}
