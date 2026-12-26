function drawScene(id,{c,t,line,dot,project,box,tiltX,tiltY}){
 const {sin,cos,PI}=Math,tau=2*PI,ice='#9febff',blue='#299cff',navy='#041125'
 const seq=(n,f)=>Array.from({length:n},(_,j)=>f(j))
 function ring(x,y,r,stroke,width=2,fill=null,scale=1){
  c.beginPath();c.ellipse(x,y,r,r*scale,0,0,tau)
  if(fill){c.fillStyle=fill;c.fill()}
  c.strokeStyle=stroke;c.lineWidth=width;c.stroke()
 }
 function rect(x,y,w,h,r,fill,edge='#4884b4'){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();c.strokeStyle=edge;c.lineWidth=2;c.stroke()
 }
 function light(x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,'#008aff00')
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function beam(points,w=3){
  c.save();c.shadowColor='#00baff';c.shadowBlur=12;line(points,ice,w);c.restore()
 }
 c.lineJoin=c.lineCap='round'
 light(0,0,310,'#008aff4a')
 if(id===0){
  // Four treaded wheels and a twin ultrasonic transducer on a moving chassis.
  c.translate(-43+tiltX*90,14+tiltY*100)
  for(let n=0;n<28;n++){
   const x=460-(t*170+n*39)%1020
   line([[x,173],[x+115,112]],'#3599ed40',1.5)
  }
  for(let n=0;n<6;n++)line([[-375+n*20,173-n*10],[326+n*20,173-n*10]],'#2787d439')
  function wheel(x,y){
   c.save();c.translate(x,y);c.scale(.91,1)
   ring(33,-16,76,'#4288b8',2,navy)
   for(let j=0;j<26;j++){
    const a=j*tau/26+t*2.23
    line([[76*cos(a),76*sin(a)],[33+76*cos(a),-16+76*sin(a)]],'#255080',10)
   }
   ring(0,0,78,'#64b7ec',2,'#041023')
   c.rotate(t*2.23)
   for(let j=0;j<26;j++){c.rotate(tau/26);line([[0,65],[0,74]],'#346999',7)}
   ring(0,0,53,blue,3,'#0b3158')
   for(let j=0;j<6;j++){c.rotate(tau/6);line([[0,15],[0,44]],'#061426',15);dot(0,32,3,ice)}
   ring(0,0,18,ice,2,navy);dot(0,0,7,blue);c.restore()
  }
  wheel(-118,45);wheel(221,45)
  c.translate(0,2*sin(8*t))
  line([[-282,2],[-180,-52],[299,-52],[202,2]],'#74b8ee',2,'#12345b')
  line([[202,2],[299,-52],[299,17],[202,75]],ice,2,'#061529')
  rect(-282,1,485,74,9,'#0b2242')
  for(let j=0;j<10;j++)rect(-99+j*16,22,7,31,3,navy,'#426d99')
  beam([[-264,9],[193,9]])
  for(let x of [-183,-120,52,125])rect(x,-42,12,43,3,'#27659c')
  line([[-224,-40],[-134,-87],[259,-87],[169,-40]],ice,2,'#0c3a60')
  rect(-224,-40,393,12,3,'#12568b')
  rect(-158,-105,182,48,6,navy);rect(-137,-119,99,32,4,'#113c62')
  for(let j=0;j<16;j++)dot(-145+j*10,-68,2.8,j%3?blue:ice)
  for(let j=0;j<3;j++){
   c.beginPath();c.moveTo(-146+j*14,-106);c.bezierCurveTo(-172,-206+j*14,74,-105,94,-66);c.strokeStyle=[blue,ice,'#4660f5'][j];c.lineWidth=4;c.stroke()
  }
  rect(98,-145,56,84,6,'#092340')
  c.save();c.translate(133,-157);c.rotate(-.09+.12*sin(t*1.6)+tiltX*.32)
  rect(-79,-43,158,89,10,'#0a4770',ice)
  for(const x of [-39,36]){
   ring(x,0,32,'#7ad8ff',3,'#122c49');ring(x+9,0,29,ice,3,navy)
   for(let n=1;n<6;n++)ring(x+9,0,n*4.3,'#4393bc',1)
   dot(x+9,0,5,ice)
  }
  for(let j=0;j<4;j++){
   const f=(t*.69+j/4)%1
   c.save();c.globalAlpha*=1-f;c.beginPath();c.arc(52,0,57+f*211,-.43,.43);c.strokeStyle=ice;c.lineWidth=4;c.stroke();c.restore()
  }
  c.restore();wheel(-211,96);wheel(124,96)
 }else if(id===2){
  // Rippling point cloud around a voice waveform.
  c.translate(tiltX*86,tiltY*96)
  for(let j=0;j<62;j++){
   const lat=(j/61-.5)*PI
   c.fillStyle=j%5?'#409effaa':'#a5faff'
   for(let n=0;n<134;n++){
    const a=t*.52+n*tau/134+tiltX*2
    const radius=203+17*sin(a*4+t*3+lat*6)+12*cos(lat*8-t*3)
    const x=radius*cos(lat)*cos(a),y=radius*sin(lat),z=radius*cos(lat)*sin(a)
    const b=.43+tiltY,sz=1.9+z*.005
    c.fillRect(x,y*cos(b)+z*sin(b),sz,sz)
   }
  }
  for(let j=0;j<81;j++){
   const x=(j-40)*10,h=3+Math.exp(-x*x/34000)*(25+42*sin(t*4+j*.48)**2+28*sin(t*2-j*.23)**4)
   line([[x,-h],[x,h]],Math.abs(x)<133?'#ccfaff':'#42bfff',4.6)
  }
  for(let n=0;n<2;n++){
   c.save();c.rotate((n?1:-1)*(.33+.1*sin(t)))
   ring(0,0,310,'#42afff63',1.5,null,.37)
   let a=t*1.2+n*PI;dot(310*cos(a),115*sin(a),5,ice);c.restore()
  }
 }else if(id===3){
  // A moving collection vehicle follows the street grid.
  const route=[[-300,200],[-100,200],[-100,0],[100,0],[100,-200],[300,-200]]
  const path=route.map(([x,y])=>project(x,y,1))
  for(let a=-300;a<=300;a+=100){
   for(let b of [0,1]){
    const ends=[-300,300].map(v=>project(b?v:a,b?a:v,0))
    line(ends,'#0b2a46',16);line(ends,'#5d9ad266',1)
   }
  }
  beam(path,5)
  for(let x=250;x>=-250;x-=100)for(let y=-250;y<=250;y+=100){
   let h=25+90*(.5+.5*sin(x*43+y*67))
   if(Math.abs(x+y)<=100)h=15
   box(x,y,h,70,68,h,false,()=>{rect(-22,-21,44,42,3,'#102e50')})
   for(let j=13;j<h-5;j+=16)for(let m=-22;m<=22;m+=15)
    line([project(x+m,y+34,h-j),project(x+m+7,y+34,h-j)],'#55c6ff',2)
  }
  for(let j=0;j<path.length;j++){
   const [x,y]=path[j]
   ring(x,y,18+7*sin(t*3+j),blue,2,null,.52);dot(x,y,6,ice)
   line([[x,y],[x,y-62]],ice,1.4)
   rect(x-15,y-95,30,33,4,navy,ice)
   rect(x-19,y-101,38,5,2,blue)
   const fill=11+8*sin(t+j);rect(x-9,y-68-fill,18,fill,2,'#67ddff')
  }
  const f=(t*.66)%5,j=Math.floor(f),s=f-j
  const [x,y]=route[j].map((v,n)=>v+(route[j+1][n]-v)*s)
  light(...project(x,y,20),78,'#46dcffaa')
  box(x,y,33,j%2?31:54,j%2?54:31,31,true)
  box(x+(j%2?0:39),y-(j%2?39:0),23,23,24,22,true)
 }else if(id===5){
  // Certificates leave the central envelope in staggered batches.
  c.translate(tiltX*58,tiltY*85)
  c.rotate(tiltX*.13)
  for(let j=0;j<3;j++){
   const x=j===1?356:293,y=(j-1)*190
   const point=f=>[12+(x-12)*f,55+(y-55)*f*f]
   const f=(t*.3+.34*j+.26)%1
   c.setLineDash([6,10]);line(seq(51,n=>point(n/50)),'#418fcb',2);c.setLineDash([])
   const q=Math.min(1,f*1.32)
   beam(seq(10,n=>point(Math.max(0,q-(9-n)*.015))))
   const [px,py]=point(q)
   c.save();c.translate(px,py);c.rotate(Math.atan2(2*q*(y-55),x-12))
   rect(-25,-17,50,34,4,'#075497',ice)
   line([[-23,-14],[0,2],[23,-14]],ice,3);c.restore()
   const sent=f>.68
   light(x,y,91,sent?'#00caff99':'#1678ff66')
   ring(x,y,56,sent?ice:blue,2,navy)
   ring(x,y,46,'#1a527c',1.6,'#092748')
   dot(x,y-12,14,ice)
   c.beginPath();c.arc(x,y+26,24,PI,tau);c.fillStyle=ice;c.fill()
   if(sent){
    ring(x+39,y+34,22,ice,2,'#067aca')
    beam([[x+29,y+34],[x+36,y+41],[x+50,y+26]],4)
   }
  }
  c.translate(-150,28+8*sin(t*2))
  light(0,0,275,'#1a8fff88')
  const lift=55+47*cos(t*1.885)
  line([[-196,-40],[0,-205],[196,-40],[196,178],[-196,178]],ice,3,'#0b3459')
  c.save();c.translate(0,-lift)
  rect(-155,-136,310,236,10,'#112b52',blue)
  rect(-167,-126,334,239,10,'#0c2340',ice)
  rect(-155,-114,310,214,6,'#10365a','#4383b6')
  c.fillStyle=ice;c.font='bold 24px monospace';c.textAlign='center';c.fillText('CERTIFICATE',0,-69)
  for(let j=0;j<3;j++)line([[-118,-38+j*21],[j===2?-24:35,-38+j*21]],j===0?ice:'#5a99cb',6)
  for(const d of [-1,1])line([[85,-14],[85+d*24,42],[85+d*8,32],[85,44]],blue,2,'#087fd1')
  ring(85,-19,33,ice,3,'#0862a8');ring(85,-19,26,ice,1.5)
  beam([[72,-20],[82,-10],[99,-28]],4);c.restore()
  line([[-196,-40],[0,91],[196,-40],[196,178],[-196,178]],'#67bdff',3,'#0c4278')
  line([[-196,178],[-21,54],[0,48],[21,54],[196,178]],ice,3,'#0b3158')
  light(0,99,65,'#009eefaa')
  ring(0,99,34,ice,2,'#071b3a')
  line([[-19,97],[18,82],[7,115],[-2,102]],ice,2,'#62ceff')
  line([[-2,102],[18,82]],navy,2)
 }else{
  // A dinner plate doubles as a rotating nearby-places radar.
  c.translate(tiltX*100,tiltY*120);c.rotate(tiltX*.34);c.scale(1,.91+tiltY*.35)
  ring(0,0,252,ice,3,'#072545');ring(0,0,242,blue,2)
  ring(0,0,205,'#528fbf',2,navy)
  for(let j=0;j<120;j++){c.rotate(tau/120);line([[0,216],[0,j%5?221:232]],j%5?'#2468a1':ice,2)}
  for(let n=1;n<4;n++)ring(0,0,50*n,'#2466a0',1.5)
  for(let j=0;j<8;j++){c.rotate(PI/4);line([[0,0],[0,203]],'#276198',1)}
  const a=t*.95
  c.save();c.rotate(a)
  for(let n=0;n<80;n++){c.rotate(-.014);c.beginPath();c.moveTo(0,0);c.arc(0,0,202,-.016,.001);c.fillStyle='rgba(0,179,255,'+(.53-n*.0065)+')';c.fill()}
  c.restore();beam([[0,0],[202*cos(a),202*sin(a)]])
  for(let j=0;j<6;j++){
   const b=j*2.4+.4,r=75+j*19,x=r*cos(b),y=r*sin(b),pulse=(1+cos(a-b))**6/64
   light(x,y,30+36*pulse,'#27adffaf')
   c.save();c.translate(x,y);c.scale(.78+pulse*.4,.78+pulse*.4)
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-76,-87,76,-87,0,0);c.fillStyle=ice;c.fill();dot(0,-42,10,navy);c.restore()
  }
  dot(0,0,10,ice)
  rect(-340,-52,21,255,10,'#164577',ice)
  rect(-360,-104,61,75,19,'#164577',ice)
  for(let j=0;j<4;j++)line([[-357+j*18,-104],[-357+j*18,-190]],ice,7)
  rect(312,-10,24,213,12,'#164577',ice)
  c.beginPath();c.moveTo(335,0);c.lineTo(335,-201);c.quadraticCurveTo(276,-163,284,-12);c.closePath();c.fillStyle='#164577';c.fill();c.strokeStyle=ice;c.lineWidth=3;c.stroke()
 }
}
