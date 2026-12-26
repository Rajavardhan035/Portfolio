;(()=>{
 const head=$('header'),toggle=$('#menuSwitch')
 function menu(open){
  head.classList.toggle('expanded',open)
  toggle.setAttribute('aria-expanded',open)
  toggle.textContent=open?'−':'＋'
  requestAnimationFrame(active)
 }
 toggle.onclick=()=>menu(!head.classList.contains('expanded'))
 head.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
 document.addEventListener('pointerdown',e=>{if(!head.contains(e.target)&&head.classList.contains('expanded'))menu(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
 function sync(){
  head.classList.toggle('mini',scrollY>innerHeight*.6)
  if(!head.classList.contains('mini')&&head.classList.contains('expanded'))menu(false)
 }
 addEventListener('scroll',sync,{passive:true});sync()
 const pass=$('.pass'),cols=document.querySelectorAll('.pages>div')
 ;[[0,2,3],[4,5,6,7],[8]].forEach((group,j)=>group.forEach(i=>{
  const anchor=links[i].cloneNode(true)
  anchor.removeAttribute('id');anchor.removeAttribute('aria-current')
  anchor.onclick=links[i].onclick
  cols[j].append(anchor)
 }))
 cols[2].append($('.actions a').cloneNode(true))
 let drag=null,angle=0,velocity=0,frame=0,last=0
 function swing(t){
  const dt=Math.min(32,t-last||16)/16
  last=t
  if(!drag){
   velocity=(velocity-angle*.055*dt)*Math.pow(.86,dt)
   angle+=velocity*dt
   if(Math.abs(angle)+Math.abs(velocity)<.025){angle=velocity=frame=0;pass.style.rotate='';return}
   frame=requestAnimationFrame(swing)
  }
  pass.style.rotate=angle+'deg'
 }
 function release(){
  drag=null
  if(!frame&&!reduce){last=performance.now();frame=requestAnimationFrame(swing)}
 }
 pass.onpointerdown=e=>{
  if(reduce||e.button!==0||e.target.closest('a,button,label,input,textarea,output'))return
  cancelAnimationFrame(frame);frame=0
  drag={x:e.clientX,angle};velocity=0;pass.setPointerCapture(e.pointerId)
 }
 pass.onpointermove=e=>{
  if(!drag)return
  angle=Math.max(-13,Math.min(13,drag.angle+(drag.x-e.clientX)*52/innerWidth))
  pass.style.rotate=angle+'deg'
 }
 pass.onlostpointercapture=release
 pass.onfocusin=()=>{cancelAnimationFrame(frame);frame=angle=velocity=0;pass.style.rotate=''}
 function contactState(){
  const visible=!$('#contact').inert
  head.classList.toggle('noPic',visible)
  if(visible&&!reduce&&!pass.contains(document.activeElement)){angle=-6;velocity=0;release()}
 }
 contactState()
 new MutationObserver(contactState).observe($('#contact'),{attributes:true,attributeFilter:['inert'],attributeOldValue:true})
})()
