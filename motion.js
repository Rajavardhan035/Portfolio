const $=s=>document.querySelector(s), root=document.body,stage=$('main'),wave=$('#light'),ctx=wave.getContext('2d'),fog=$('#smoke')
const glyph={
A:[14,27,27,31,27,27,27],B:[30,27,27,30,27,27,30],D:[30,27,27,27,27,27,30],E:[31,24,24,30,24,24,31],G:[15,24,24,27,27,27,15],H:[27,27,27,31,27,27,27],I:[31,14,14,14,14,14,31],J:[15,3,3,3,27,27,14],L:[24,24,24,24,24,24,31],N:[17,25,29,31,23,19,17],O:[14,27,27,27,27,27,14],P:[30,27,27,30,24,24,24],R:[30,27,27,30,28,30,27],T:[31,14,14,14,14,14,14],U:[27,27,27,27,27,27,14],V:[27,27,27,27,27,14,4],X:[27,27,14,4,14,27,27],' ':[]}
for(const el of document.querySelectorAll('span')){
const word=el.textContent.toUpperCase()
let path=''
Array.from(word).forEach((ch,i)=>glyph[ch].forEach((line,y)=>{for(let x=0;x<5;x++)if(line&(16>>x))path+='M'+(i*6+x)+' '+y+'h1v1h-1Z'}))
el.innerHTML='<svg role="img" aria-label="'+word+'" viewBox="0 0 '+(word.length*6-1)+' 7" shape-rendering="crispEdges"><path d="'+path+'"/></svg>'
}
// Layered value noise gives the blue light a smoky texture.
let seed=38
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const mix=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t),grid=Float32Array.from({length:65536},rand)
function noise(x,y){
let k=Math.floor(x)+256*Math.floor(y),u=ease(x%1),v=ease(y%1)
return mix(mix(grid[k&65535],grid[k+1&65535],u),mix(grid[k+256&65535],grid[k+257&65535],u),v)
}
fog.width=1400;fog.height=900
let fc=fog.getContext('2d'),buf=fc.createImageData(1400,900)
for(let j=0;j<buf.data.length;j+=4){
let x=j/4%1400,y=Math.floor(j/5600),c=0
for(let f=1;f<256;f*=2)c+=(noise(x*f/240,y*f/240)-.5)*155/Math.pow(f,.58)
buf.data.fill(128+c+32*(rand()-.5),j,j+3);buf.data[j+3]=255
}
fc.putImageData(buf,0,0)
const stars=Array.from({length:1450},()=>[rand(),rand(),rand(),rand()])
const lastProject=5.4+catalog.length-1,skillsStop=lastProject+1
let w,h,mobile,end=0,progress=0,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function resize(){
w=stage.clientWidth;h=stage.clientHeight;mobile=w<=h;end=(root.scrollHeight-innerHeight)/(skillsStop+7)
let ratio=Math.min(1.5,devicePixelRatio,1900/w)
wave.width=w*ratio;wave.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0)
}
resize();addEventListener('resize',resize)
const curve=x=>ease(Math.max(0,Math.min(1,x)))
let phase=0
const nav=$('nav')
// Keep the unlisted Story phase between Home and About.
const links=[...nav.querySelectorAll('a')]
links.splice(1,0,null)
function active(){
 const link=links[phase]
 if(phase===8||!link||!nav.clientWidth)return
 if(nav.scrollWidth>nav.clientWidth)nav.scrollLeft=link.offsetLeft+(link.offsetWidth-nav.clientWidth)/2
}
for(const [index,link] of links.entries()){
 if(!link)continue
 if(index<8)link.onclick=e=>{e.preventDefault();go(index>=5?skillsStop+index-5+(index===7?4:0):index===4?5.4:index)}
}
addEventListener('resize',active)
active()
const about=$('#about'),query=$('#query'),quick=$('#quick'),items=[...about.querySelectorAll('li')]
function go(index,target){
 certificateHold=0
 skipCertificate=index>skillsStop+6
 about.querySelector('.match')?.classList.remove('match')
 if(target)target.classList.add('match')
 about.scrollTop=target?Math.max(0,target.offsetTop-about.clientHeight*.36):0
 scrollTo({top:end*index,behavior:reduce?'instant':'smooth'})
}
$('#logo').onclick=e=>{e.preventDefault();go(0)}
$('footer button').onclick=()=>go(phase<3?phase+1:progress<3.35?3.7:progress<4.05?4.4:progress<4.9?5.4:progress<lastProject-.5?6.4+Math.round(progress-5.4):phase===4?skillsStop:phase===5?skillsStop+1:phase===6?skillsStop+2+eventIndex:phase===7?skillsStop+7:0)
const examples=['Explore my projects','Show me the Raspberry Pi robot','Find Hybrid RAG Search Engine','Find Auto Mail Sender','Explore my skills','Read about me']
let example=0
if(!reduce){
 let n=0,step=1
 function type(){
  if(!query.value && document.activeElement!==query && progress<.3){
   let phrase=examples[example]
   query.placeholder=phrase.slice(0,n)
   if(n===phrase.length){step=-1;n--;return setTimeout(type,2400)}
   if(n===0 && step<0){example=(example+1)%examples.length;step=1}
   n+=step
  }
  setTimeout(type,step>0?72:32)
 }
 type()
}
query.onfocus=()=>query.placeholder='Try robotics, AI or projects'
query.oninput=()=>quick.querySelector('output').textContent=''
quick.onsubmit=e=>{
 e.preventDefault()
 const q=(query.value.trim()||examples[example]).toLowerCase()
 const hit=[/voice|assistant|desktop/,/robot|raspberry|4wd|hardware/,/offline|hybrid|rag|search|^ai$/, /waste|routing/].findIndex(re=>re.test(q))
 if(/hackathon|event|iasf|robomeela|innovahack|sih|design future|design thinking|eduaithon/.test(q))go(skillsStop+1+(/innovahack/.test(q)?1:/sih/.test(q)?2:/robomeela/.test(q)?3:/design/.test(q)?4:0))
 else if(/certif|credential/.test(q)&&!q.includes('mail'))go(skillsStop+6)
 else if(/contact|touch|talk/.test(q))go(skillsStop+7)
 else if(skillUI.search(q))go(skillsStop)
 else if(/mail|certificate|smtp|resend/.test(q))go(10.4)
 else if(hit>=0)go([7.4,5.4,6.4,8.4][hit])
 else if(/restaurant|pern|food/.test(q))go(9.4)
 else if(/project|work|built/.test(q))go(5.4)
 else if(/diploma|guntur/.test(q))go(3.7)
 else if(/school|ssc|10th/.test(q))go(4.4)
 else if(/education|journey|career|experience|tech|vvit/.test(q))go(3)
 else if(/about|bio|learning|skill/.test(q))go(2)
 else if(/story/.test(q))go(1)
 else if(/stat/.test(q))go(2,about.querySelector('.facts'))
 else {quick.querySelector('output').textContent='Try “projects”, “robot”, “Offline AI” or “about”.';return}
 query.blur();query.value='';quick.querySelector('output').textContent=''
}
const shine=$('#shine')
let px=.5,py=.5,mx=.5,my=.5,lit=false
function dim(){lit=false;shine.style.opacity=0;px=py=.5}
addEventListener('pointermove',e=>{
 if(reduce||e.pointerType==='touch')return
 px=e.clientX/w;py=e.clientY/h
 if(!lit){mx=px;my=py;lit=true;shine.style.opacity=1}
})
document.documentElement.addEventListener('pointerleave',dim)
addEventListener('blur',dim)
let last=0
function render(time){
const follow=1-Math.exp(-(time-last)/105)
mx+=(px-mx)*follow;my+=(py-my)*follow
shine.style.transform='translate3d('+mx*w+'px,'+my*h+'px,0) translate(-50%,-50%)'
$('#smoke').style.transform='translate('+((.5-mx)*4)+'%, '+((.5-my)*4)+'%) scale(1.06)'
let t=reduce?0:time*.00055
progress+=(Math.min(skillsStop+7,Math.max(0,scrollY/end||0))-progress)*(reduce?1:1-Math.exp(-(time-last)/125));last=time
let p=curve((progress-.15)/.77),x=mix(mobile?.56:.76,.5,p),height=mobile?mix(.88,1.12,p)*h:mix(Math.min(h*1.27,w*.93),1.39*h,p)
const reveal=curve((progress-1.08)/.82),bio=curve((progress-1.38)/.55)
x=mix(x,mobile?.5:.245,reveal)+(mx-.5)*.014
quick.inert=progress>.22
height=mix(height,mobile?.79*h:Math.min(1.16*h,.9*w),reveal)
$('#about').style.opacity=bio*(1-curve((progress-2.1)/.45))
$("#about").style.setProperty('--ink',curve((progress-1.62)/.34))
$('#about').style.translate='0 '+(1-bio)*35+'px'
$('#about').style.visibility=bio && progress<2.56?'visible':'hidden'
root.style.setProperty('--reveal',reveal)
root.style.setProperty('--x',100*x+'%');root.style.setProperty('--h',height+'px')
root.style.setProperty('--top',(mobile?12:13)-p*3+reveal*(mobile?1:6)+'%')
$('section').style.opacity=1-curve(progress/.32)
$('section').style.translate=-progress*9+'vw 0'
$('#ending').style.opacity=curve((progress-.76)/.23)*(1-curve((progress-1.06)/.24))
drawJourney(progress,time,mx,my,reduce,go)
drawProjects(progress,time,mx,my,reduce,go)
skillUI.draw(Math.min(progress-lastProject,1-(progress-skillsStop)),time,mx,my,reduce)
const ep=progress-skillsStop
const folded=ep-Math.max(0,Math.min(4,ep-1))
drawExtra(folded,reduce,mx,my)
if(ep>.3&&ep<5.7)drawEvents(Math.max(0,Math.min(4,ep-1)),reduce)
const next=folded>.5?5+Math.round(folded):progress>lastProject+.5?5:progress>4.9?4:progress>2.5?3:progress>1.6?2:progress>.75?1:0
if(phase!==next){phase=next;links.forEach((link,i)=>{
 if(!link)return
 if(i===phase&&phase!==8)link.setAttribute('aria-current','location')
 else link.removeAttribute('aria-current')
})
active();$('footer label').textContent=['Scroll to explore','About me','Career journey','Next milestone','Next project','Hackathons & events','Certificates','Get in touch','Back to top'][phase];$('i').textContent= '↓'}
if(phase>=3){
 const label=progress<4.05?'Next milestone':progress<4.9?'Explore projects':progress<lastProject-.5?'Next project':['Explore skills','Hackathons & events',eventIndex<4?'Next event':'Certificates','Get in touch','Back to top'][phase-4]
 if($('footer label').textContent!==label)$('footer label').textContent=label
 const arrow=phase<8?'↓':'↑'
 if($('footer i').textContent!==arrow)$('footer i').textContent=arrow
}
if(progress>2.85){requestAnimationFrame(render);return}
ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter'
let cy=h*(mobile?.34:.39)+h*(my-.5)*.095
for(let [a,b,c,d] of stars){
let xx=x*w+(a-.5)*w*1.14,yy=((b-t*.028*d)%1+1)%1*h
ctx.fillStyle='rgba(60,190,255,'+c*c*(.5+.4*Math.sin(d*40+t*3))*Math.exp(-4*Math.abs(yy-cy)/h)+')'
ctx.fillRect(xx,yy,1+2*d*d,1+d)
}
const grad=ctx.createLinearGradient(0,0,w,0)
grad.addColorStop(0,'rgba(0,116,255,'+(.42*p)+')')
grad.addColorStop(mobile?.05:.34,'rgba(0,139,255,'+(mobile?.7:p)+')')
grad.addColorStop(mobile?.3:.58,'#1bbaff');grad.addColorStop(.78,'#9deaff');grad.addColorStop(1,'#129fff')
ctx.strokeStyle=grad
for(let i=0;i<60;i++){
let v=i/59-.5
ctx.beginPath()
for(let j=0;j<=150;j++){
let u=j/150,z=(u-x)*9+t*.8+(mx-.5)*.9
let y=cy+h*(.057*Math.sin(z*1.37)+.027*Math.sin(3*z+t)+v*(.14*Math.cos(2*z-t)+.068*Math.sin(4*z))+.014*Math.sin(z*5+4*v+t)+.01*Math.cos(v*12+z*3))
ctx.lineTo(u*w,y+(my-.5)*h*.15*Math.exp(-30*(u-mx)**2))
}
ctx.lineWidth=i%13===0?11:i%7===0?2:1;ctx.globalAlpha=i%13===0?.09:i%7===0?.4:.26;ctx.stroke()
}
ctx.globalAlpha=1
requestAnimationFrame(render)
}
render(0)

// Keep social destinations available when the compact header runs out of room.
const socials=document.createElement('div')
socials.className='compact-socials'
socials.append(links[8].cloneNode(true),$('.actions a').cloneNode(true))
$('footer').append(socials)
const selected=catalog.findIndex(item=>location.hash==='#'+item.id)
if(selected>=0||location.hash==='#skills'){
 progress=selected<0?skillsStop:5.4+selected
 scrollTo({top:progress*end,behavior:'instant'})
 history.replaceState(null,'',location.pathname+location.search)
}

document.querySelector('header .contact').onclick=e=>{e.preventDefault();go(skillsStop+7)}
const deep=['#hackathons','#certificates','#contact'].indexOf(location.hash)
if(deep>=0){progress=skillsStop+1+deep+(deep?4:0);scrollTo(0,progress*end);history.replaceState(null,'',location.pathname)}

// Let the browser scroll freely except for a downward crossing of Certificates.
let lastY=scrollY,certificateHold=0,skipCertificate=false
addEventListener('resize',()=>{lastY=scrollY;certificateHold=0})
addEventListener('scroll',()=>{
 const y=scrollY,previous=lastY,stop=Math.round(end*(skillsStop+6))
 lastY=y
 if(y<previous-1){
  certificateHold=0
  skipCertificate=false
  return
 }
 if(skipCertificate){
  if(y>=stop)skipCertificate=false
  return
 }
 if(y<=previous||stop<=0)return
 const now=performance.now()
 if(previous<stop-1&&y>=stop-1)certificateHold=now+(reduce?350:1700)
 if(now<certificateHold&&y>=stop-1){
  certificateHold=Math.max(certificateHold,now+300)
  lastY=stop
  if(Math.abs(y-stop)>.5)scrollTo({top:stop,behavior:'instant'})
 }
},{passive:true})
