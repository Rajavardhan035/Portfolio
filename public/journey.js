// Three orbital surfaces. Each point retains its coordinates between milestones.
const drawJourney=(()=>{
 const panel=document.querySelector('#journey'), canvas=panel.querySelector('canvas'),ctx=canvas.getContext('2d')
 const era=panel.querySelector('#era'),rows=[...panel.querySelectorAll('button')],portrait=document.querySelector('main>img')
 const tau=2*Math.PI,{cos,sin}=Math
 let last=-1,previous=-1,visible=false,width=0,height=0,ratio=1
 const points=[]
 for(let k=0;k<38;k++){
  const v=k*tau/38
  for(let j=0;j<212;j++){
   const u=tau*j/212
   points.push([u,v,cos(u),sin(u),cos(v),sin(v)])
  }
 }
 const clamp=n=>Math.max(0,Math.min(1,n))
 function size(){
  width=canvas.clientWidth;height=canvas.clientHeight;ratio=Math.min(2,devicePixelRatio)
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio)
 }
 addEventListener('resize',size)
 return function(progress,time,mx,my,reduce,go){
  if(previous===progress&&progress<2.05)return
  previous=progress
  const fade=clamp((progress-2.12)/.64)
  portrait.style.opacity=1-clamp(fade*1.6)
  const out=clamp((progress-4.54)/.48)
  panel.style.opacity=fade*(1-out)
  panel.style.translate=reduce?"none":"0 "+(-out*10)+"%"
  panel.style.visibility=fade&&out<1?'visible':'hidden'
  panel.inert=fade<.65||out>.55
  if(!fade||out===1){visible=false;return}
  if(!visible){
   size();visible=true
   rows.forEach((button,i)=>button.onclick=()=>go(3+.7*i))
  }
  const index=progress<3.35?0:progress<4.05?1:2
  if(last!==index){
   last=index
   rows.forEach((btn,i)=>{
    btn.setAttribute('aria-expanded',i===index)
    btn.nextElementSibling.setAttribute('aria-hidden',i!==index)
   })
   era.innerHTML='<small>0'+(index+1)+' / 03</small>'+rows[index].dataset.year
   if(!reduce)era.animate([{opacity:0,transform:'translateY(16px) scale(.86)'},{opacity:1,transform:'none'}],{duration:450})
  }
  const t=reduce?0:time*.00025,scale=Math.min(width,height)*.354*(.65+.35*fade)
  const morph=reduce?index:clamp((progress-3.08)/.54)+clamp((progress-3.78)/.54)
  const angle=t+(mx-.5)*.56+morph*1.45,tilt=(my-.5)*.42+.15*sin(t)
  ctx.setTransform(ratio,0,0,ratio,canvas.width/2,canvas.height/2)
  ctx.clearRect(-width,-height,width*2,height*2)
  ctx.globalCompositeOperation='lighter'
  ctx.rotate(angle)
  for(let n=0;n<points.length;n++){
   const [u,v,x,y,c,s]=points[n]
   const a=.125*cos(3*u+v+t)+.07*sin(5*u-v)
   const b=.145*sin(2*u+v)+.048*cos(8*u-2*v+t)
   const d=.08*cos(6*u+v)+.08*cos(v+t)
   const radius=.93+(morph<1?a+(b-a)*morph:b+(d-b)*(morph-1))
   const depth=.26*s+.16*sin(3*u+t+v+morph)
   const z=1+depth*.36
   const px=scale*radius*x*z,py=scale*(radius*y+tilt*depth)*z
   const dot=(n%47===0?2.6:1)*Math.max(.7,scale/205)*z
   ctx.globalAlpha=.48+.30*c
   ctx.fillStyle=depth>.14?'#8ffaff':depth>-.1?'#179bff':'#2356fe'
   ctx.fillRect(px,py,dot,dot)
  }
  ctx.globalAlpha=1
  for(let i=0;i<3;i++){
   ctx.rotate(t*.25+tau/3)
   ctx.beginPath();ctx.ellipse(0,0,scale*1.28,scale*.69,0,0,tau);ctx.strokeStyle='#4aafff42';ctx.stroke()
   const a=t*2+i
   ctx.beginPath();ctx.arc(scale*1.28*cos(a),scale*.69*sin(a),2.5,0,tau);ctx.fillStyle='#a4faff';ctx.shadowColor='#27baff';ctx.shadowBlur=14;ctx.fill();ctx.shadowBlur=0
  }
 }
})()
