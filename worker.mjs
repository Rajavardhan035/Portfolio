export default {async fetch(request,env){
 const url=new URL(request.url)
 if(url.pathname==='/api/contact'){
  if(request.method!=='POST'||request.headers.get('Origin')!==url.origin||!request.headers.get('Content-Type')?.startsWith('application/json'))return new Response(null,{status:403})
  const fail=status=>Response.json({ok:false},{status})
  if(!env.NTFY_TOPIC)return fail(503)
  const body=await request.json().catch(()=>null)
  if(!body||!['name','mobile','message'].every(k=>typeof body[k]==='string'&&body[k].trim()))return fail(400)
  const {name,mobile,message}=body
  if(name.length>80||mobile.length>24||message.length>900||!/^\+?[\d ()-]+$/.test(mobile)||!/^\d{7,15}$/.test(mobile.replace(/\D/g,"")))return fail(400)
  try{
   const push=await fetch('https://ntfy.sh/'+encodeURIComponent(env.NTFY_TOPIC),{method:'POST',headers:{Title:'New portfolio message',Tags:'incoming_envelope,star',Priority:'high'},body:'Name: '+name+'\nMobile: '+mobile+'\n\nMessage:\n'+message,signal:AbortSignal.timeout(10000)})
   if(!push.ok||!(await push.json()).id)return fail(502)
   return Response.json({ok:true})
  }catch{return fail(502)}
 }
 const path=url.pathname==='/'?'/index.html':url.pathname
 if(!Object.hasOwn(files,path))return new Response('Not found',{status:404})
 const [type,data]=files[path]
 return new Response((type.startsWith('image/')||type==='font/ttf')?Uint8Array.from(atob(data),v=>v.charCodeAt(0)):data,{headers:{'Content-Type':type}})
}}
