// BLOCK=1: no direct connection is possible, so everything goes through the relay. LIVE=1: real public relays.
// FLAT=1: without the 3D table, for a small machine.
import {chromium} from 'playwright';import assert from 'assert';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-features=WebRtcHideLocalIpsWithMdns']});
const T0=Date.now(),log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a),sleep=t=>new Promise(r=>setTimeout(r,t));
const errs=[];const mk=async(n)=>{const c=await b.newContext({viewport:{width:360,height:660},locale:n==='Ana'?'fr-FR':'en-GB'});await c.addInitScript(([block,live])=>{if(!live)window.NYE_RELAYS=['ws://localhost:8124'];window.NYE_DEBUG=1;if(block){const O=RTCPeerConnection;window.RTCPeerConnection=class extends O{constructor(x){super({...x,iceTransportPolicy:'relay'})}}}},[!!process.env.BLOCK,!!process.env.LIVE]);if(process.env.FLAT)await c.route('http://localhost:8123/',async r=>{const x=await r.fetch();r.fulfill({response:x,body:(await x.text()).replace('const Scene = ','const Scene = new Proxy({}, { get: () => () => {} }), Scene3D = () => ')})});const p=await c.newPage();p.nm=n;p.ctx=c;p.on('pageerror',e=>errs.push(n+': '+e.message));p.on('console',m=>{if((m.text().startsWith('[net]')&&/error/.test(m.text()))||m.text().startsWith('[relay]'))log(n,m.text())});return p};
const last=p=>p.evaluate(()=>window.nyeLog?.length?JSON.parse(window.nyeLog.at(-1)):null);
const host=await mk('Host');await host.goto('http://localhost:8123/');await host.fill('#name','Host');await host.click('[data-a=host]');await host.waitForSelector('.qr');
const code=await host.textContent('.big');log('code',code);
const gs=[];for(const n of ['Ana','Ben','Sam']){const p=await mk(n);await p.goto('http://localhost:8123/#'+code);await p.fill('#name',n);await p.click('[data-a=join]');gs.push(p)}
await host.waitForFunction(()=>document.querySelectorAll('.people b').length===4,null,{timeout:60000});log('4 players connected');await sleep(800);
await host.screenshot({path:'test/l1.png'});await gs[0].screenshot({path:'test/l2.png'});
await host.click('[data-x="3"][data-a=dice]');await host.click('[data-a=start]');
const all=[host,...gs];let dropped=false,rehost=false,rev=0,shotTurn=false,over=false,off=null;
const click=(p,s)=>p.evaluate(s=>{const e=document.querySelector(s);if(e&&!e.disabled){e.click();return true}return false},s);
for(let k=0;k<(process.env.FLAT?6000:900)&&!over;k++){
 for(const p of all){ if(p===off)continue; const v=await last(p);if(!v)continue;
  if(v.phase==='roll')await click(p,'[data-a=roll]');
  if(v.phase==='bid'&&v.turn===v.me){const tot=v.players.reduce((n,x)=>n+x.count,0);if(!shotTurn&&v.bid){shotTurn=true;await sleep(900);await p.screenshot({path:'test/t1.png'})}
    if(v.bid&&(v.bid.q>=Math.max(1,tot/3)||Math.random()<.35))await click(p,'[data-a=call]');else await click(p,'[data-a=bid]')}
  if(v.phase==='reveal'&&p===host){rev++;if(rev===1){await sleep(1900);await host.screenshot({path:'test/r0.png'});await sleep(1100);await host.screenshot({path:'test/r1.png'})}else await sleep(2600);await click(host,'[data-a=next]')}
  if(v.phase==='over')over=true;}
 if(rev===2&&!dropped){dropped=true;log('reload guest');await gs[0].reload();await gs[0].waitForFunction(()=>window.nyeLog?.length,null,{timeout:40000});const v=await last(gs[0]);assert.equal(v.players.length,4);assert.equal(v.players.find(x=>x.id===v.me).name,'Ana');log('guest back in seat')}
 if(rev===3&&!rehost){rehost=true;log('reload host');await host.reload();await host.waitForFunction(()=>window.nyeLog?.length,null,{timeout:20000});const v0=await last(host);const n=await Promise.all(gs.map(g=>g.waitForFunction(v=>JSON.parse(window.nyeLog.at(-1)).v>=v,v0.v,{timeout:60000})));log('all guests reconnected to reloaded host');
   off=gs[2];await off.evaluate(()=>{});await off.ctx.close();all.splice(all.indexOf(off),1);gs.pop();log('Sam closed the tab')}
 await sleep(120)}
assert(over,'finished');log('game over after',rev,'rounds');await sleep(1500);await host.screenshot({path:'test/o1.png'});
let leaks=0,views=0;for(const p of all)for(const s of await p.evaluate(()=>window.nyeLog)){const v=JSON.parse(s);views++;if(v.phase!=='reveal')for(const x of v.players)if(x.id!==v.me&&x.dice)leaks++;assert(!s.includes('"key"'))}
log('views',views,'leaks',leaks);assert.equal(leaks,0);
await click(host,'[data-a=party]');await sleep(3000);await gs[0].screenshot({path:'test/c1.png'});await sleep(11500);await gs[0].screenshot({path:'test/c2.png'});
log('page errors',errs);await b.close();
