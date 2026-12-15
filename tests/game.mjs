import test from 'node:test'
import assert from 'node:assert/strict'
import {bank,extra,prizes} from '../app/game.ts'
import {deal,mistakes,score,eligible,remaining,selectLevel,rewardOrder} from '../app/rules.ts'
test('160 unique prompts with three distinct choices',()=>{
 const questions=[...bank,...extra.flat()]
 assert.equal(bank.length,60)
 assert.deepEqual(extra.map(pool=>pool.length),[20,20,20,20,20])
 assert.equal(new Set(questions.map(q=>q[0])).size,160)
 for(const [prompt,...choices] of questions){
  assert.ok(prompt.endsWith('?'))
  assert.equal(choices.length,3)
  assert.equal(new Set(choices.map(s=>s.trim())).size,3)
  assert.ok(choices.every(s=>s.trim()))
 }
})
test('successive full rounds share no cards for either player',()=>{
 for(let level=0;level<5;level++){
  const first=deal(bank,extra,level,10).flat()
  const second=deal(bank,extra,level,10,first).flat()
  assert.equal(new Set([...first,...second]).size,40)
 }
})
test('260 distinct rewards across the five levels',()=>{
 assert.deepEqual(prizes.map(list=>list.length),[30,40,50,60,80])
 assert.equal(new Set(prizes.flat().map(x=>x.trim().toLowerCase())).size,260)
})
test('bulk selection preserves other levels and custom ideas',()=>{
 const other=[prizes[0][0]]
 const excluded=selectLevel(prizes[4],other,false)
 assert.deepEqual(eligible(prizes,4,excluded,'ideia'),['ideia'])
 assert.deepEqual(selectLevel(prizes[4],excluded,true),other)
})
test('unseen rewards first, followed by least recently shown',()=>{
 const [a,b,c,d]=prizes[4]
 assert.deepEqual(rewardOrder([a,b,c],[c,d,a]),[b,c,a])
})
test('unique cards per player',()=>{
 for(let l=0;l<5;l++)for(const n of [3,5,10])for(const hand of deal(bank,extra,l,n))assert.equal(new Set(hand).size,n)
})
test('cross guesses and skips',()=>assert.deepEqual(score([[1,2,0],[0,1,-1],[0,1,-1],[1,0,-1]]),[2,1]))
test('draw',()=>assert.deepEqual(score([[1],[2],[2],[1]]),[1,1]))
test('only approved rewards in each level',()=>{
 for(const [level,list] of prizes.entries()){
  assert.deepEqual(eligible(prizes,level,[],''),list)
  assert.deepEqual(eligible(prizes,level,list,'  nossa ideia\nnossa ideia\n'+list[0]),['nossa ideia'])
  assert.deepEqual(eligible(prizes,level,list,''),[])
 }
})
test('both hands mix themes and general questions',()=>{
 for(let l=1;l<5;l++)for(const n of [3,5,10])for(const hand of deal(bank,extra,l,n)){
  assert.ok(hand.some(q=>bank.includes(q)))
  assert.ok(hand.some(q=>extra[l].includes(q)))
 }
})
test('next short round avoids the previous general questions',()=>{
 const first=deal(bank,extra,0,3).flat()
 const next=deal(bank,extra,0,3,first).flat()
 assert.equal(new Set([...first,...next]).size,12)
})
test('90 seconds, pause, resume and delayed wakeup',()=>{
 const deadline=91000
 assert.equal(remaining(deadline,0),90000)
 assert.equal(remaining(deadline,1000),90000)
 const paused=remaining(deadline,31000)
 assert.equal(paused,60000)
 assert.equal(remaining(50000+paused,109000),1000)
 assert.equal(remaining(50000+paused,110000),0)
 assert.equal(remaining(50000+paused,200000),0)
})

test('review pairs both guesses with the other hand and omits hits and skips',()=>{
 const deck=[[['A','a','b']],[['B','c','d']]]
 assert.deepEqual(mistakes(deck,[[0,1,-1,0],[1,0,1,-1],[0,0,-1,0],[1,1,0,-1]]),[
  {player:0,target:1,question:'B',guess:'c',actual:'d'},
  {player:1,target:0,question:'A',guess:'b',actual:'a'}
 ])
})
