const fs=require('node:fs')
const source=fs.readFileSync('public/catalog.js','utf8')
const {catalog,repoButton,detailURL,tags}=Function(source+';return {catalog,repoButton,detailURL,tags}')()
catalog.forEach((item,i)=>{
 const title=item.title.join(' ')
 const link=j=>'<a href="'+detailURL(j)+'">'+(j<i?'← ':'')+catalog[j].title.join(' ')+(j>i?' →':'')+'</a>'
 const back='<a href="./#'+item.id+'">← Back to projects</a>'
 fs.writeFileSync('public/'+detailURL(i),`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Rajavardhan Perugu</title><link rel="stylesheet" href="study.css">
<body class="case" data-project="${i}"><main>
<header>${back}${repoButton(item)}</header>
<div class="lead"><div><small>Project 0${i+1} / ${item.category}</small>
<h1>${item.title[0]} <strong>${item.title[1]}</strong></h1><p>${item.intro}</p>${tags(item.stack)}</div>
<canvas id="machine" aria-label="${title} animation"></canvas></div>
<div class="process"><h2>How it works</h2><div>
${item.steps.map(([step,text],j)=>'<article><b>0'+(j+1)+'</b><div><h3>'+step+'</h3><p>'+text+'</p></div></article>').join('\n')}
</div></div><footer>${i?link(i-1):back}${i<catalog.length-1?link(i+1):back}</footer></main>
<script src="scenes.js"></script><script src="projects.js"></script><script src="detail.js"></script></body></html>`)
})
