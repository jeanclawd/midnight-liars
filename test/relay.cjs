// minimal local nostr relay + static server, for tests only
const {WebSocketServer}=require('ws'),http=require('http'),fs=require('fs');
http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end(fs.readFileSync('index.html'))}).listen(8123);
const w=new WebSocketServer({port:8124}),subs=new Map();
const match=(f,e)=>(!f.kinds||f.kinds.includes(e.kind))&&(!f.since||e.created_at>=f.since)&&Object.keys(f).filter(k=>k[0]==='#').every(k=>e.tags.some(t=>t[0]===k.slice(1)&&f[k].includes(t[1])));
w.on('connection',s=>{subs.set(s,{});s.on('close',()=>subs.delete(s));s.on('message',m=>{const [t,a,...fs]=JSON.parse(m);if(t==='REQ'){subs.get(s)[a]=fs;s.send(JSON.stringify(['EOSE',a]))}else if(t==='CLOSE')delete subs.get(s)[a];else if(t==='EVENT'){s.send(JSON.stringify(['OK',a.id,true,'']));for(const [o,x] of subs)for(const [id,ff] of Object.entries(x))if(ff.some(f=>match(f,a)))o.send(JSON.stringify(['EVENT',id,a]))}})});
