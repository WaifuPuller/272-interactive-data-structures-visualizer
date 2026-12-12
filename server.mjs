import http from 'node:http'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
export function create(){
 return http.createServer((req,res)=>{
  const type={'/':'text/html','/app.js':'text/javascript','/style.css':'text/css'}[req.url]
  if(typeof type!=='string')return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store'})
  res.end(readFileSync('public'+(req.url==='/'?'/index.html':req.url)))
 })
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 create().listen(3030,'127.0.0.1',()=>console.log('http://127.0.0.1:3030'))
