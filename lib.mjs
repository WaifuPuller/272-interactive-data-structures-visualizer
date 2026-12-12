export function trace(mode,text,algorithm='BFS'){
 const frames=[],nodes=[],edges=[],visited=[]
 function snap(label,active=null){
  frames.push({label,active,nodes:structuredClone(nodes),edges:structuredClone(edges),visited:[...visited]})
 }
 const tokens=text.trim().split(/[\s,]+/)
 if(mode==='Graph'){
  const adj=new Map()
  if(tokens.length>16)throw Error('Use at most sixteen edges')
  for(const pair of tokens){
   if(!/^\d{1,2}-\d{1,2}$/.test(pair))throw Error('Enter edges like 1-2, 2-3')
   const [a,b]=pair.split('-').map(Number)
   if(a===b)throw Error('Use distinct endpoints')
   for(const n of [a,b])if(!adj.has(n))adj.set(n,new Set())
   if(!adj.get(a).has(b))edges.push([a,b])
   adj.get(a).add(b);adj.get(b).add(a)
  }
  if(adj.size>10)throw Error('Use at most ten vertices')
  let i=0
  for(const id of adj.keys()){
   const angle=2*Math.PI*i++/adj.size-Math.PI/2
   nodes.push({id,x:360+254*Math.cos(angle),y:260+202*Math.sin(angle)})
  }
  snap('Start '+algorithm)
  for(const start of adj.keys()){
   if(visited.includes(start))continue
   const todo=[start]
   while(todo.length){
    const id=algorithm==='BFS'?todo.shift():todo.pop()
    if(visited.includes(id))continue
    visited.push(id)
    const next=[...adj.get(id)].filter(v=>!visited.includes(v))
    todo.push(...(algorithm==='BFS'?next:next.reverse()))
    snap('Visit '+id,id)
   }
  }
  return frames
 }
 const values=tokens.map(Number)
 if(!tokens.every(x=>/^\d{1,2}$/.test(x))||values.length>10||new Set(values).size!==values.length)
  throw Error('Enter one to ten distinct integers from 0 to 99')
 if(mode==='Tree'){
  const sorted=[...values].sort((a,b)=>a-b)
  let root
  for(const id of values){
   let parent=null,depth=0,cur=root,side
   while(cur){
    parent=cur
    side=id<cur.id?'left':'right'
    snap('Compare '+id+' with '+cur.id+' · go '+side,cur.id)
    cur=cur[side];depth++
   }
   const node={id}
   if(parent){parent[side]=node;edges.push([parent.id,id])}else root=node
   nodes.push({id,x:360+(sorted.indexOf(id)-(sorted.length-1)/2)*66,y:34+depth*50})
   snap('Insert '+id,id)
  }
  function visit(n){
   if(!n)return
   visit(n.left);visited.push(n.id);snap('In-order visit '+n.id,n.id);visit(n.right)
  }
  visit(root);return frames
 }
 const stack=mode==='Stack'
 for(const id of values){
  nodes.push({id,x:stack?360:62+nodes.length*66,y:stack?480-nodes.length*49:260})
  snap((stack?'Push ':'Enqueue ')+id,id)
 }
 while(nodes.length){
  const node=stack?nodes.pop():nodes.shift()
  visited.push(node.id)
  snap((stack?'Pop ':'Dequeue ')+node.id)
 }
 return frames
}
