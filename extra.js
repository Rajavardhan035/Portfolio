const panels=[...document.querySelectorAll('.extra')]
function drawExtra(p,quiet,x,y){
 panels.forEach((el,i)=>{
  const d=p-i-1,f=Math.min(1,Math.max(0,(.68-Math.abs(d))/.48))
  if(el.inert!==(f<.42))el.inert=f<.42
  el.style.visibility=f?'visible':'hidden'
  el.style.opacity=f
  if(i===1){const frame=el.firstElementChild;if(f>.35&&!frame.hasAttribute("src"))frame.src=frame.dataset.src;else if(!f&&frame.hasAttribute("src"))frame.removeAttribute("src")}
  if(!f)return
  el.style.setProperty('--spot',x*100+'% '+y*100+'%')
  el.firstElementChild.style.transform=quiet?'none':'perspective(1100px) translateY('+(-55*d)+'px) rotateX('+(-10*d)+'deg)'
 })
}
const contactForm=document.querySelector('#contactForm')
const onPages=location.hostname.endsWith('.github.io')
if(onPages)contactForm.querySelector('button').textContent='Open email draft ↗'
contactForm.onsubmit=async e=>{
 e.preventDefault()
 const btn=contactForm.querySelector('button'),status=contactForm.querySelector('output')
 if(btn.disabled)return
 const payload=Object.fromEntries([...new FormData(contactForm)].map(([k,v])=>[k,v.trim()]))
 if(Object.values(payload).some(v=>!v)){status.textContent='Please complete all fields.';return}
 if(!/^\+?[\d ()-]+$/.test(payload.mobile)||!/^\d{7,15}$/.test(payload.mobile.replace(/\D/g,''))){status.textContent='Enter a valid mobile number.';return}
 if(onPages){
  const body=['Name: '+payload.name,'Mobile: '+payload.mobile,'',payload.message].join('\n')
  status.textContent='Send the draft in your email app, or use the email link.'
  location.href='mailto:rajavardhan445@gmail.com?subject=Portfolio%20inquiry&body='+encodeURIComponent(body)
  return
 }
 btn.disabled=true;status.textContent='Sending…'
 try{
  const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
  if(!res.ok||!(await res.json()).ok)throw Error()
  contactForm.reset();status.textContent='Message accepted by ntfy. Thank you!'
 }catch{status.textContent='Delivery unconfirmed. Please email me instead.'}
 finally{btn.disabled=false}
}
const eventsData=[
 ['IASF','2026','National · Top 15','Our team placed in the national top 15 with a document search system that combined vector retrieval and a large language model.' ],
 ['Innovahack','2K25','VVIT · Runner-up','Our team took second place at VVIT with an automation prototype that responded to hardware inputs in real time.' ],
 ['Smart India','Hackathon 2025','VVIT · Internal round','I joined Team Cruisers to prototype an AI assistant using web APIs during the internal hackathon at VVIT.' ],
 ['ROBOMEELA','Tech Fest','Robotics','I worked on four-wheel motor control, connected sensors and tested how a robot responds to obstacles.' ],
 ['Design','Future','VVITU · January 2026','I took part in a 24-hour design challenge at VVITU in Nambur on January 30–31.']
]
const wheel=document.querySelector('#eventWheel'),story=document.querySelector('#eventText'),keys=document.querySelector('#eventKeys')
let eventIndex=-1
function eventGo(i){go(skillsStop+1+Math.max(0,Math.min(4,i)))}
keys.firstElementChild.onclick=()=>eventGo(eventIndex-1)
keys.lastElementChild.onclick=()=>eventGo(eventIndex+1)
const albums=[[0,1,3,2],[5,4],[7],[6],[8]]
const captions=['EduAIThon team on stage at IASF','EduAIThon team with the project poster','IASF Outstanding Project Award certificate','EduAIThon group on stage','Innovahack certificate','Innovahack team photo','Robomeela certificate','Smart India Hackathon certificate','Design Future participation certificate']
const viewer=document.createElement('dialog')
viewer.id='eventViewer'
viewer.innerHTML='<button aria-label="Close photo">×</button><img>'
document.body.append(viewer)
viewer.onclick=()=>viewer.close()
function showPhoto(img,id){
 img.src='event'+id+'.jpg'
 img.alt=captions[id]
 img.classList.toggle('sideways',id===8)
}
const tiles=eventsData.map(([name,year],i)=>{
 const b=document.createElement('button'),img=new Image()
 b.setAttribute('aria-label',name+' '+year+' photos')
 b.onclick=()=>{
  if(i!==eventIndex)return eventGo(i)
  const full=viewer.querySelector('img')
  full.src=img.src
  full.alt=img.alt
  full.className=img.className
  viewer.showModal()
 }
 showPhoto(img,albums[i][0])
 b.append(img)
 wheel.append(b);return b
})
let startX
wheel.onpointerdown=e=>startX=e.clientX
wheel.onpointercancel=()=>startX=null
wheel.onpointerup=e=>{
 if(startX!=null&&Math.abs(startX-e.clientX)>40){
 eventGo(eventIndex+Math.sign(startX-e.clientX))
 wheel.addEventListener('click',ev=>ev.stopPropagation(),{once:true,capture:true,signal:AbortSignal.timeout(350)})
 }
 startX=null
}
function drawEvents(value,quiet){
 const index=Math.round(value),p=quiet?index:value
 const portrait=innerWidth<=innerHeight
 tiles.forEach((tile,j)=>{
  const d=j-p,a=d*.49,zoom=1-.31*Math.min(1,Math.abs(d))
  const x=(Math.cos(a)-1)*2.04,y=Math.sin(a)*2.04
  tile.style.transform='translate(-50%,-50%) translate('+(portrait?y:x)*100+'%,'+(portrait?-x:y)*100+'%) rotate('+(portrait?-1:1)*a+'rad) scale('+zoom+')'
  tile.style.opacity=Math.max(0,1-Math.abs(d)*.31)
  tile.style.zIndex=String(100-Math.round(Math.abs(d)*20))
  tile.inert=Math.abs(d)>1.65
 })
 if(index===eventIndex)return
 eventIndex=index
 const [name,year,result,description]=eventsData[index]
 tiles.forEach((b,j)=>b.setAttribute('aria-pressed',index===j))
 story.innerHTML='<h2>'+name+'<br><em>'+year+'</em></h2><small>'+result+'</small><p>'+description+'</p>'
 const album=albums[index],main=tiles[index].firstChild
 if(album.length>1){
  const row=document.createElement('div')
  row.className='eventThumbs'
  for(const id of album){
   const btn=document.createElement('button'),thumb=new Image()
   showPhoto(thumb,id)
   btn.append(thumb)
   btn.setAttribute('aria-pressed',thumb.src===main.src)
   btn.onclick=()=>{
    showPhoto(main,id)
    for(const child of row.children)child.setAttribute('aria-pressed',child===btn)
    if(!quiet)main.animate([{opacity:.25},{opacity:1}],{duration:260})
   }
   row.append(btn)
  }
  story.append(row)
 }
 keys.querySelector('output').textContent='0'+(index+1)+' / 05'
 keys.firstElementChild.disabled=index===0
 keys.lastElementChild.disabled=index===4
 if(!quiet)story.animate([{opacity:.2,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:350})
}
