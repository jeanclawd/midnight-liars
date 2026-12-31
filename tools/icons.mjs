// Draws the app icons: node tools/icons.mjs
import {chromium} from 'playwright';import fs from 'fs';fs.mkdirSync('icons',{recursive:true});
const pip=(x,y)=>`<circle cx="${x}" cy="${y}" r="21" fill="#2a1030"/>`;
const rays=(n,r0,r1,w)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n+.13,c=['#ff6b4a','#ffd98a','#ff8fc0'][i%3],k=i%2?1:.86;return `<line x1="${256+Math.cos(a)*r0}" y1="${256+Math.sin(a)*r0}" x2="${256+Math.cos(a)*r1*k}" y2="${256+Math.sin(a)*r1*k}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`}).join('');
const svg=k=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d0a2a"/><stop offset="1" stop-color="#7a2350"/></linearGradient></defs><rect width="512" height="512" fill="url(#g)"/><g transform="translate(256 256) scale(${k}) translate(-256 -256)">${rays(18,178,236,13)}<g transform="rotate(-12 256 256)"><rect x="146" y="146" width="220" height="220" rx="50" fill="#fff3dc"/>${pip(200,200)+pip(312,200)+pip(256,256)+pip(200,312)+pip(312,312)}</g></g></svg>`;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
for(const [f,s,k] of [['icon-192',192,1],['icon-512',512,1],['maskable-512',512,.78],['apple-touch-icon',180,.94]]){const p=await b.newPage({viewport:{width:s,height:s}});await p.setContent(`<style>*{margin:0}svg{display:block;width:${s}px;height:${s}px}</style>${svg(k)}`);await p.screenshot({path:`icons/${f}.png`});await p.close()}
await b.close();
