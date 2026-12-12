import test from 'node:test'
import assert from 'node:assert/strict'
import {deal,score,prizes,eligible} from '../app/game.ts'
test('unique cards per player',()=>{
 for(let l=0;l<5;l++)for(const n of [3,5,10])for(const hand of deal(l,n))assert.equal(new Set(hand).size,n)
})
test('cross guesses and skips',()=>assert.deepEqual(score([[1,2,0],[0,1,-1],[0,1,-1],[1,0,-1]]),[2,1]))
test('draw',()=>assert.deepEqual(score([[1],[2],[2],[1]]),[1,1]))
test('only approved rewards in each level',()=>{
 for(const [level,list] of prizes.entries()){
  assert.deepEqual(eligible(level,[],''),list)
  assert.deepEqual(eligible(level,list,'  nossa ideia\nnossa ideia\n'+list[0]),['nossa ideia'])
  assert.deepEqual(eligible(level,list,''),[])
 }
})
test('both hands receive themed questions',()=>{
 const light=new Set(deal(0,10)[0])
 for(let l=1;l<5;l++)for(const hand of deal(l,3))assert.ok(hand.every(q=>!light.has(q)))
})
