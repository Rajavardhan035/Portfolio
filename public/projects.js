const drawProjects=(()=>{
 const detail=Number(document.body.dataset.project)
 const isDetail=Number.isInteger(detail)
 const labels=['PDFs','Images','Text','Local files','Encode','Index','Rank','Query','Match','Result']
 const searchIcon=new Path2D('M15 12L37 34 M21 -6A24 24 0 1 1 -27 -6A24 24 0 1 1 21 -6')
 const panel=document.querySelector('#projects'),canvas=document.querySelector('#machine'),c=canvas.getContext('2d'),copy=document.querySelector('#copy'),counter=document.querySelector('#counter'),bar=document.querySelector('#rail'),[prev,next]=document.querySelectorAll('#browse>button')

 let changed=-1000,direction=1,current=-1,drag=null,dx=0,dy=0,hx=-999,hy=-999,jump
 const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))
 const dots=isDetail?[]:catalog.map(({title:[a,b]},i)=>{
  const btn=document.createElement('button')
  btn.setAttribute('aria-label',a+' '+b)
  btn.onclick=()=>jump(5.4+i)
  btn.style.left=100*i/(catalog.length-1)+'%'
  btn.dataset.number=String(i+1).padStart(2,'0')
  btn.title=a+' '+b
  bar.append(btn)
  return btn
 })
 const track=document.querySelector('#track'),traveled=document.querySelector('#traveled'),beacon=document.querySelector('#beacon')
 function waveAt(p,time,reduce){
  const t=reduce?0:time*.001
  const y=x=>4.7*Math.sin(x*12.566-t*1.5)+1.6*Math.sin(x*6.283+t*1.1)
  const f=(reduce?Math.round(p):p)/(dots.length-1)
  // Split the wave at the marker so the fill and circle share one endpoint.
  const x=f*1000,offset=y(f)
  const tip=x+' '+(24+offset)
  let filled='M0 '+(24+y(0)),remaining=''
  for(let n=1;n<=100;n++){
   const segment='L'+n*10+' '+(24+y(n/100)).toFixed(3)
   if(n*10<x)filled+=segment
   if(n*10>x)remaining+=segment
  }
  track.setAttribute('d','M'+tip+remaining)
  traveled.setAttribute('d',filled+'L'+tip)
  beacon.style.left=(x/10)+'%'
  beacon.style.translate='-50% calc(-50% + '+offset+'px)'
  const number=dots[Math.round(p)].dataset.number
  if(beacon.dataset.number!==number)beacon.dataset.number=number
  dots.forEach((button,j)=>button.style.translate='-50% calc(-50% + '+y(j/(dots.length-1))+'px)')
 }
 if(!isDetail)prev.onclick=()=>jump(4.4+current)
 if(!isDetail)next.onclick=()=>jump(6.4+current)
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
 canvas.onlostpointercapture=()=>drag=null
 canvas.onpointerleave=()=>{hx=hy=-999}
 canvas.onpointermove=e=>{
  const r=canvas.getBoundingClientRect()
  hx=e.clientX-r.left-r.width/2;hy=e.clientY-r.top-r.height/2
 }
 const modules=[...[-82,0,82].map(y=>[-365,y,244,60,14]),[0,-368,202,153,10],...[-119,0,119].map(y=>[350,y,185,106,65]),...[-181,0,181].map(x=>[x,365,163,54,10])]
 return (progress,time,mx,my,reduce,go)=>{
  const reveal=isDetail?1:clamp((progress-4.79)/.52)*(1-clamp((progress-lastProject-.12)/.52))
  if(!isDetail){
  panel.style.visibility=reveal?'visible':'hidden';panel.inert=reveal<.5
  if(!reveal)return
  jump=go
  panel.style.opacity=reveal
  }
  const p=clamp(progress-5.4,0,isDetail?detail:catalog.length-1),i=Math.round(p),delta=p-i
  if(!isDetail)waveAt(p,time,reduce)
  if(!isDetail && i!==current){
   const item=catalog[i], [a,b]=item.title
   direction=i>current?1:-1
   changed=current<0?-1000:time
   current=i
   const card=panel.querySelector('.portfolioCard')
   if(!reduce){
    card.getAnimations().forEach(a=>a.cancel())
    if(changed>=0){
     const ghost=card.cloneNode(true)
     ghost.inert=true
     ghost.setAttribute('aria-hidden','true')
     ghost.querySelector('canvas').getContext('2d').drawImage(canvas,0,0)
     panel.append(ghost)
     ghost.animate([{transform:'none',opacity:1},{transform:direction>0?'translateY(-8%) scale(.9)':'translateY(115%)',opacity:0}],{duration:440,easing:'ease-out'}).onfinish=()=>ghost.remove()
     card.style.zIndex=direction>0?2:1
     ghost.style.zIndex=direction>0?1:2
    }
    card.animate([{transform:direction>0?'translateY(90%)':'scale(.91)',opacity:.25},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.85,.24,1)'})
   }
   document.getElementById('num').textContent='0'+(i+1)
   document.getElementById('projectName').innerHTML='<small>'+item.category+'</small><h3>'+a+' '+b+'</h3>'
   document.getElementById('projectLinks').innerHTML='<a href="'+detailURL(i)+'">See the project ↗</a>'+repoButton(item)
   counter.textContent='Overview'
   copy.innerHTML='<p>'+item.summary+'</p>'+tags(item.stack.slice(0,3))
   dots.forEach((el,j)=>j===i?el.setAttribute('aria-current','true'):el.removeAttribute('aria-current'))
   prev.disabled=i===0;next.disabled=i===catalog.length-1
   copy.parentNode.scrollTop=0
  }
  const t=reduce?0:time*.001,move=reduce?0:Math.sign(delta)*clamp((Math.abs(delta)-.23)/.27)
  const enter=reduce?0:Math.pow(1-clamp((time-changed)/350),3)
  if(!isDetail)copy.style.opacity=1-enter*.72
  if(!isDetail)copy.style.transform='translateY('+(direction*enter*28)+'px)'
  const w=canvas.clientWidth,h=canvas.clientHeight,r=Math.min(devicePixelRatio,2)
  if(canvas.width!==Math.round(w*r)||canvas.height!==Math.round(h*r)){canvas.width=Math.round(w*r);canvas.height=Math.round(h*r)}
  const zoom=Math.min(w/1030,h/620)
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)
  c.setTransform(r*zoom,0,0,r*zoom,canvas.width/2,canvas.height/2)
  c.globalAlpha=1-enter*.84; c.translate(0,direction*enter*72); c.scale(1-enter*.15,1-enter*.15)
  const tilt=drag&&!reduce
  dx+=((tilt?clamp((hx+w/2+canvas.getBoundingClientRect().left-drag[0])/w*2,-.49,.49):0)-dx)*.14
  dy+=((tilt?clamp((hy+h/2+canvas.getBoundingClientRect().top-drag[1])/h,-.26,.16):0)-dy)*.14
  const angle=.785+dx+(mx-.5)*.22+Math.sin(p*2*Math.PI)*.14,k=.50+dy+(my-.5)*.08-Math.abs(move)*.19
  const u=Math.cos(angle),v=Math.sin(angle)
  const project=(x,y,z)=>[x*u+y*v,(-x*v+y*u)*k-z+28]
  function line(points,color,width=1,fill){
   c.beginPath();for(const pt of points)c.lineTo(...pt)
   if(fill){c.closePath();c.fillStyle=fill;c.fill()}
   c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  function box(x,y,z,w,d,h,hot=false,paint){
   const corners=[[-w/2,-d/2],[-w/2,d/2],[w/2,d/2],[w/2,-d/2]]
   const pts=height=>corners.map(([a,b])=>project(x+a,y+b,height))
   let top=pts(z),base=pts(z-h),edge=hot?'#56dfff':'#587794'
   for(let n=0;n<2;n++)line([top[n],top[n+1],base[n+1],base[n]],edge,.9,n?'#081a30':'#030916')
   line(top,hot?'#8deaff':'#92afcb',1.15,hot?'#073357':'#071323')
   if(paint){c.save();c.transform(u,-v*k,v,u*k,...project(x,y,z));paint();c.restore()}
  }
  if(i!==1){
   c.save()
   drawScene(i,{c,t,line,dot,project,box,tiltX:dx+(mx-.5)*.24,tiltY:dy+(my-.5)*.14})
   c.restore()
   return
  }
  const glow=c.createRadialGradient(0,0,5,0,0,355)
  glow.addColorStop(0,'#009fff77');glow.addColorStop(1,'#006beb00')
  c.fillStyle=glow;c.fillRect(-355,-355,710,710)
  c.fillStyle='#66aaff39'
  for(let x=-490;x<=490;x+=25)for(let y=-490;y<=490;y+=25)c.fillRect(...project(x,y,-25),1.7,1.7)
  const burst=reduce?0:Math.abs(move)+1-reveal
  modules.forEach(([x,y,w,d,h],j)=>{
   const [cx,cy]=project(x,y,0)
   const hover=Math.hypot(cx-hx/zoom,cy-hy/zoom)<51
   const f=(t*.46+j*.31)%1,hot=hover||f>.85
   const z=hot?9+burst*45:burst*45
   c.setLineDash([4,6]);line([project(0,0,-12),project(x,y,-12)],hot?'#46cdff':'#4075a2',1.2);line([project(x,y,-12),project(x,y,-250)],'#33558288');c.setLineDash([])
   line([project(x*f,y*f,-12),project(x*(f+.08),y*(f+.08),-12)],'#37d6ff',2.6)
   if(j===3)for(let n=4;n>0;n--)box(x,y,z-n*15,w,d,8,n===2&&hot)
   if(h>50)for(let n=1;n<5;n++)line([project(x-w/2,y+d/2,z-n*12),project(x+w/2,y+d/2,z-n*12)],'#446184')
   box(x,y,z,w,d,h,hot,()=>{
    c.fillStyle=hot?'#a7faff':'#d7ebff';c.font='bold 23px monospace';c.textAlign='center';c.fillText(labels[j],7,j===3?-8:7,w-36)
    if(j===3)for(let n=0;n<3;n++)line([[-62,10+12*n],[64-14*n,10+12*n]],'#477297',4)
    else if(h>50)for(let n=0;n<6;n++)c.fillRect(n*15-42,24,10,7)
    else dot(-w/2+16,0,5,hot?'#5dfcff':'#2379b6')
   })
   if(h>50)for(let n=1;n<5;n++)line([project(x-w/2+14,y+d/2,z-n*12),project(x+w/2-14,y+d/2,z-n*12)],hot&&n===2?'#32efff':'#395474',2)
  })
  box(0,0,-5,283,283,13,false,()=>{
   for(let x=-130;x<=130;x+=20)for(let y=-130;y<=130;y+=20)dot(x,y,1.8,'#48769e')
  })
  box(0,0,33+burst*22,233,233,12,true,()=>{
   for(let n=-3;n<=3;n++)for(let s of [-1,1]){
    line([[0,n*28],[s*100,n*28]],'#4ebdff',2);dot(s*100,n*28,4,'#93eeff')
   }
  })
  const lift=86+7*Math.sin(t*2)+burst*64
  box(0,0,lift-14,177,177,7,true)
  box(0,0,lift,191,191,14,false,()=>{
   c.shadowColor='#04bcff';c.shadowBlur=22*r*zoom;c.strokeStyle='#68efff';c.lineJoin=c.lineCap='round';c.lineWidth=6;c.scale(1.4,1.4);c.stroke(searchIcon)
  })
 }
})()
