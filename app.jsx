import React,{useState,useMemo,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {trace} from './lib.mjs'
const examples={Stack:'5, 3, 8, 2, 4',Queue:'5, 3, 8, 2, 4',Tree:'5, 3, 8, 2, 4, 7, 9',Graph:'1-2, 1-3, 2-4, 3-5, 4-6, 5-6'}
function App(){
 const [mode,choose]=useState('Stack'),[input,edit]=useState(examples.Stack),[algo,setAlgo]=useState('BFS')
 const [step,go]=useState(0),[playing,play]=useState(false)
 const result=useMemo(()=>{try{return trace(mode,input,algo)}catch(e){return e.message}},[mode,input,algo])
 const frames=Array.isArray(result)?result:[],f=frames[step],last=step===frames.length-1
 useEffect(()=>{
  if(!playing)return
  if(last||!f){play(false);return}
  const timer=setTimeout(()=>go(step+1),850)
  return ()=>clearTimeout(timer)
 },[step,playing,f,last])
 function reset(){play(false);go(0)}
 const point=id=>f.nodes.find(p=>p.id===id)
 return <main><small>Computer science / Algorithm lab</small><h1>Structure explorer</h1>
 <nav>{Object.keys(examples).map(m=><button key={m} aria-pressed={m===mode} onClick={()=>{reset();choose(m);edit(examples[m])}}>{m}</button>)}</nav>
 <label>{mode==='Graph'?'Edges':'Values'}<input value={input} onChange={e=>{reset();edit(e.target.value)}}/></label>
 {mode==='Graph'&&<select aria-label="Traversal" value={algo} onChange={e=>{reset();setAlgo(e.target.value)}}><option>BFS</option><option>DFS</option></select>}
 {!f?<output>{result}</output>:<article><nav><strong aria-live="polite">{f.label}</strong><span>{step+1} / {frames.length}</span></nav>
 <svg viewBox="0 0 720 520" role="img" aria-label={mode+' – '+f.label}>
 {f.edges.map(([a,b])=><line key={a+'-'+b} x1={point(a).x} y1={point(a).y} x2={point(b).x} y2={point(b).y} stroke="#8596ba" strokeWidth="3"/>)}
 {f.nodes.map(n=><g key={n.id} transform={'translate('+n.x+' '+n.y+')'}>
 <circle r="22" fill={f.active===n.id?'#ffa960':f.visited.includes(n.id)?'#93edc9':'#dce7ff'}/>
 <text textAnchor="middle" dy="7" fontSize="21">{n.id}</text></g>)}</svg>
 <p>Output · {f.visited.join(' → ')||'—'}</p>
 <nav><button onClick={reset}>Restart</button><button disabled={!step} onClick={()=>{play(false);go(step-1)}}>Previous</button>
 <button disabled={last} onClick={()=>play(!playing)}>{playing?'Pause':'Play'}</button>
 <button disabled={last} onClick={()=>{play(false);go(step+1)}}>Next</button></nav></article>}</main>
}
createRoot(document.querySelector('#app')).render(<App/>)
