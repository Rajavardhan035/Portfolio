import {build} from 'esbuild'
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import {icons} from './src/icons.mjs'
import {skills} from './src/toolkit.mjs'
const component='src/components/ProductMarqueeShopHeaderWestloop.tsx'
execFileSync('node',['node_modules/tailwindcss/lib/cli.js','--content',component,'-i','src/blue.css','-o','public/blue.css','--minify'])
// Map display content only in the build. The original TSX and animation logic stay intact.
await build({entryPoints:['src/toolkit.tsx'],outfile:'public/toolkit.js',bundle:true,minify:true,jsx:'automatic',legalComments:'inline',plugins:[{name:'portfolio-data',setup(b){
 b.onLoad({filter:/ProductMarqueeShopHeaderWestloop\.tsx$/},({path})=>{
 let source=fs.readFileSync(path,'utf8')
 let index=0
 source=source.replace(/^  \{ id: "(\w+)", brand: .*$/gm,(_,id)=>{
 const [name,brand,k]=skills[index++]
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 40 40"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#b4f6ff"/><stop offset="1" stop-color="#228bff"/></linearGradient></defs><circle cx="12" cy="12" r="20" fill="url(#g)"/><path d="'+icons[k][4]+'" fill="none" stroke="#041b38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>'
 return JSON.stringify({id,name,brand,tag:icons[k][1],price:0,img:'data:image/svg+xml,'+encodeURIComponent(svg)})+','
 })
 if(index!==skills.length)throw Error('Skill count mismatch')
 source=source.replace('Everything you love,','Skills &amp;').replace('on a loop.','Tech Stack').replace('          Add to cart','          View project').replace('>+</span>','>↗</span>').replace('Hand-picked gear, scents and everyday essentials — <span className="text-[#0f0f0f]">new drops every Friday.</span> Free shipping over $75 and 30-day returns.','Select a skill to see how I used it in a project.')
 return {contents:source,loader:'tsx'}
 })
}}]})
