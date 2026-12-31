const fs=require('fs'),assert=require('assert');const R=eval(fs.readFileSync('src/rules.js','utf8')+';Rules');
const mk=(n,o={})=>{const s=R.create();Object.assign(s,o);for(let i=0;i<n;i++)R.add(s,{name:'P'+i,bot:true});R.act(s,'p1',{t:'start'},true);return s};
const roll=s=>s.players.forEach(p=>p.rolled||R.act(s,p.id,{t:'roll'}));
let turns=0,games=0,calls=0,lies=0,wins={};
for(let g=0;g<3000;g++){const n=2+g%5,s=mk(n,{wild:!!(g&1),start:g%3?5:3});let guard=0;
 while(s.phase!=='over'){assert(guard++<3000);
  if(s.phase==='roll'){assert(s.players.every(p=>p.dice.length===p.count));roll(s);assert.equal(s.phase,'bid')}
  else if(s.phase==='bid'){const v=R.view(s,s.turn);assert(v.players.every(p=>p.id===s.turn||p.dice===null),'leak');const before=R.total(s),a=R.bot(v);assert.equal(R.act(s,s.turn,a),null);turns++;if(a.t==='call'){calls++;if(!s.reveal.holds)lies++;assert.equal(R.total(s),before-1)}}
  else assert.equal(R.act(s,'p1',{t:'next',round:s.round}),null)}
 assert.equal(R.alive(s).length,1);wins[s.winner]=(wins[s.winner]||0)+1;games++}
// fixed scenarios
let s=mk(2);roll(s);s.turn='p1';s.players[0].dice=[5,5,1,2,3];s.players[1].dice=[5,1,6,6,2];
assert.equal(R.act(s,'p2',{t:'bid',q:1,f:1}),'turn');assert.equal(R.act(s,'p1',{t:'call'}),'nobid');
assert.equal(R.act(s,'p1',{t:'bid',q:3,f:5}),null);
for(const [q,f] of [[3,5],[2,6],[3,4],[11,6],[4.5,2],[4,7],[4,0]])assert.equal(R.act(s,'p2',{t:'bid',q,f}),'low');
let c=structuredClone(s);assert.equal(R.act(c,'p2',{t:'call'}),null);assert.deepEqual([c.reveal.count,c.reveal.holds,c.reveal.loser],[3,true,'p2']);
c=structuredClone(s);assert.equal(R.act(c,'p2',{t:'bid',q:4,f:5}),null);R.act(c,'p1',{t:'call'});assert.deepEqual([c.reveal.holds,c.reveal.loser],[false,'p2']);
c=structuredClone(s);c.wild=true;c.bid={q:5,f:5,by:'p1'};R.act(c,'p2',{t:'call'});assert.equal(c.reveal.count,5);assert(c.reveal.holds);
c=structuredClone(s);c.players[0].dice=[5,5,5,2,3];c.players[1].count=1;c.players[1].dice=[1];R.act(c,'p2',{t:'call'});assert(c.reveal.out);R.act(c,'p1',{t:'next',round:c.round});assert.equal(c.winner,'p1');
assert.equal(R.act(c,'p2',{t:'party'}),null);// winner bot
assert.equal(R.act(s,'p2',{t:'start'}),'host');assert(!JSON.stringify(R.view(s,'p1')).includes(s.players[1].key));
console.log('ok',games,'games; turns/round',(turns/calls).toFixed(1),'bluffs caught',(lies/calls).toFixed(2),wins);
