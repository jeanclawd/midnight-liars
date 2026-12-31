import {build} from 'esbuild';import fs from 'fs';
fs.writeFileSync('vendor-entry.js',`export * as THREE_CORE from 'three';export {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';export {joinRoom} from 'trystero';export {default as qrcode} from 'qrcode-generator';`);
const names=[...new Set([...fs.readFileSync('src/scene.js','utf8').matchAll(/\bT\.(\w+)/g)].map(m=>m[1]))].filter(n=>n!=='RoundedBoxGeometry');
fs.writeFileSync('vendor-entry.js',`import {${names.join(',')}} from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';import {joinRoom,getRelaySockets} from 'trystero';import {createEvent,createSigner,topicToKind} from './node_modules/@trystero-p2p/nostr/dist/protocol.mjs';import qrcode from 'qrcode-generator';export const THREE={${names.join(',')},RoundedBoxGeometry};export {joinRoom,getRelaySockets,createEvent,createSigner,topicToKind,qrcode};`);
const r=await build({entryPoints:['vendor-entry.js'],bundle:true,minify:true,format:'iife',globalName:'LIBS',write:false,target:'es2022',legalComments:'none'});
const f=(p)=>fs.readFileSync(p).toString('base64'),face=(n,p,w)=>`@font-face{font-family:${n};font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${f(p)}) format('woff2')}`;
const fonts=face('Limelight','node_modules/@fontsource/limelight/files/limelight-latin-400-normal.woff2',400)+'\n'+face('Outfit','node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2','100 900');
const pips=`const { THREE, joinRoom, getRelaySockets, createEvent, createSigner, topicToKind, qrcode } = LIBS;\nconst PIPS = { 1: [[.5, .5]], 2: [[.27, .27], [.73, .73]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.27, .27], [.73, .27], [.27, .73], [.73, .73]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.27, .22], [.27, .5], [.27, .78], [.73, .22], [.73, .5], [.73, .78]] };\n`;
const game=pips+['rules','sound','scene','relay','net','main'].map(x=>fs.readFileSync(`src/${x}.js`,'utf8')).join('\n');

const out=fs.readFileSync('src/shell.html','utf8').replace('/*FONTS*/',()=>fonts).replace('/*LIBS*/',()=>r.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')).replace('/*GAME*/',()=>game);
fs.writeFileSync('index.html',out);console.log((out.length/1024|0)+' KB');
