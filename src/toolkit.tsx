import {createRoot} from 'react-dom/client'
import Westloop from './components/ProductMarqueeShopHeaderWestloop'
import {skills} from './toolkit.mjs'
const root=document.getElementById('root')!
function project(name:string){
 const item=skills.find(s=>s[0]===name)
 if(item)parent.postMessage({skillProject:item[3]},location.origin)
}
root.addEventListener('click',e=>{
 const pill=(e.target as Element).closest('button[aria-label^="Add "]')
 if(!pill)return
 e.stopPropagation()
 project(pill.querySelector('img')!.alt)
},true)
createRoot(root).render(<Westloop/>)
const panel=document.querySelector('dialog')!
const input=panel.querySelector('input')!
function list(q:string){
 const results=panel.querySelector('div')!
 results.replaceChildren()
 for(const [name,desc] of skills){
 if(!(name+' '+desc).toLowerCase().includes(q.toLowerCase()))continue
 const b=document.createElement('button')
 b.textContent=name+' ↗'
 b.onclick=()=>project(name)
 results.append(b)
 }
 if(!results.childElementCount)results.textContent='No matching skills'
}
function openSkills(q=''){
 list(q);input.value=q;panel.showModal();input.focus()
}
input.oninput=()=>list(input.value)
document.querySelector('#browse')!.onclick=()=>openSkills()
window.addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&typeof e.data?.findSkill==='string')openSkills(e.data.findSkill)})
window.addEventListener('pointermove',e=>{root.style.setProperty('--x',e.clientX+'px');root.style.setProperty('--y',e.clientY+'px')})
const mounted=new MutationObserver(()=>{
 const pills=root.querySelectorAll('button[aria-label^="Add "]')
 if(!pills.length)return
 mounted.disconnect()
 pills.forEach((pill,i)=>{
 const label=pill.querySelector('span.flex.flex-col > span')!
 label.id='skill-label-'+i
 pill.setAttribute('aria-labelledby',label.id)
 pill.setAttribute('aria-description','Open related project')
 })
 parent.postMessage({skillsReady:true},location.origin)
})
mounted.observe(root,{childList:true,subtree:true})
