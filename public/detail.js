const projectIndex=Number(document.body.dataset.project)
let x=.5,y=.5
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
addEventListener('pointermove',e=>{if(!reduced){x=e.clientX/innerWidth;y=e.clientY/innerHeight}})
function animate(time){
 drawProjects(5.4+projectIndex,time,x,y,reduced,()=>{})
 if(!reduced)requestAnimationFrame(animate)
}
animate(0)
if(reduced)addEventListener('resize',()=>animate(0))
