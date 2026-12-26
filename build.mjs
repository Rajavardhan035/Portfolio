if(fs.existsSync("node_modules/esbuild"))await import("./cards.mjs")
if(fs.existsSync("node_modules/tailwindcss"))await import("./marquee.mjs")
import fs from 'node:fs'
const files={}
for(const file of fs.readdirSync('public')){
 const type={ttf:'font/ttf',txt:'text/plain',jpg:'image/jpeg',png:'image/png',js:'text/javascript',css:'text/css',html:'text/html; charset=utf-8'}[file.split('.').pop()]
 if(type) files['/'+file]=[type,fs.readFileSync('public/'+file,(type.startsWith('image/')||type==='font/ttf')?'base64':'utf8')]
}
fs.mkdirSync('dist/server',{recursive:true})
fs.mkdirSync('dist/.openai',{recursive:true})
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
fs.writeFileSync('dist/server/index.js','const files='+JSON.stringify(files)+';\n'+fs.readFileSync('worker.mjs','utf8'))
