import test from 'node:test'
import assert from 'node:assert/strict'
import {trace} from './lib.mjs'
test('linear order',()=>{
 assert.deepEqual(trace('Stack','3,1,9').at(-1).visited,[9,1,3])
 assert.deepEqual(trace('Queue','3,1,9').at(-1).visited,[3,1,9])
})
test('in-order sorting',()=>{
 assert.deepEqual(trace('Tree','4,2,5,0,3').at(-1).visited,[0,2,3,4,5])
})
test('graph orders',()=>{
 const edges='1-2,1-3,2-4,4-1,5-6'
 assert.deepEqual(trace('Graph',edges).at(-1).visited,[1,2,3,4,5,6])
 assert.deepEqual(trace('Graph',edges,'DFS').at(-1).visited,[1,2,4,3,5,6])
})
test('reject invalid data',()=>{
 assert.throws(()=>trace('Graph','1-1'))
 assert.throws(()=>trace('Tree','1,1'))
 assert.throws(()=>trace('Stack',''))
})
