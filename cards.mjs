import {build} from 'esbuild'
import fs from 'node:fs'
const items=[
 ['IASF','2026','Chapter award','Outstanding Project Award','IUCEE Annual Student Forum at GITAM Bengaluru. The award recognizes the student chapter.',2],
 ['Innovahack','2K25','Hackathon','Runner-up at VVIT','Our team built an automation prototype that responded to hardware inputs in real time.',4],
 ['Smart India','2025','Hackathon','Internal round at VVIT','I joined Team Cruisers to prototype an AI assistant using web APIs.',7],
 ['Robomeela','Tech Fest','Robotics','Four-wheel robotics','I worked on motor control, sensor connections and obstacle detection.',6],
 ['Design Future','2026','Design','24-hour design challenge','I participated in the January 30–31 design challenge at VVITU in Nambur.',8],
 ['AI & Python','2024','Courses','Google Cloud & CodeTantra','Google Cloud’s Generative AI course covered foundation models and responsible AI. CodeTantra’s Python Programming course covered algorithms, data structures and automation.',null]
]
const projects=items.map(([name,year,sector,line,summary,id],i)=>{
 const html=id===null?'<strong class="course">AI + Py</strong>':'<img class="scan '+(id===8?'turned':'')+'" alt="'+name+' certificate" src="event'+id+'.jpg">'
 const links=id===null?'<a href="https://www.cloudskillsboost.google/paths" target="_blank" rel="noopener">Google Cloud learning paths ↗</a> · <a href="https://iiitdmkl.codetantra.com/" target="_blank" rel="noopener">CodeTantra ↗</a>':'<a href="event'+id+'.jpg" target="_blank" rel="noopener">Open original scan ↗</a>'
 return '{...'+JSON.stringify({id:'award'+i,name,year,sector,line,summary:summary+'<br><br>'+links,platform:id===null?'Coursework':'Certificate',c:['#cce5ff','#c4f3ff','#a6cbff'][i%3],did:[],outcomes:[],quote:[]})+',mock:()=>'+JSON.stringify(html)+'}'
})
// Supply portfolio content at bundle time. Keep the downloaded TSX intact.
await build({entryPoints:['src/cards.tsx'],outfile:'public/cards.js',bundle:true,minify:true,jsx:'automatic',legalComments:'inline',plugins:[{name:'portfolio-content',setup(b){
 b.onLoad({filter:/CaseStudyHeaderWrenCalder\.tsx$/},({path})=>{
 let source=fs.readFileSync(path,'utf8')
 const start=source.indexOf('const projects = ['),end=source.indexOf('const mock = p =>',start)
 if(start<0||end<start)throw Error('Unexpected header data')
 source=source.slice(0,start)+'const projects=['+projects.join(',')+'];\n    '+source.slice(end)
 for(const [a,z] of Object.entries({'Wren Calder · product designer, Edinburgh':'06 · Certificates','Wren Calder':'Rajavardhan Perugu','Handle with care.':'Skills & Awards','>Handle<':'>Skills<','>with<':'>&<','>care.<':'>Awards.<','Selected work · 2022–2026':'Credentials · 2024–2026','The work':'My archive','Six projects':'Credentials','Loading the work':'Loading certificates','Read the case study.':'Open credential.','Read the case':'View details','Click a card to read the case':'Click a card for details','All work':'All credentials','Next project':'Next credential','>Work<':'>Credentials<','https://cdn.header.design/assets/wren-calder/portrait.jpg':'portrait.png'}))source=source.replaceAll(a,z)
 return {contents:source,loader:'tsx'}
 })
}}]})
