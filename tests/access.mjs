import test from 'node:test'
import assert from 'node:assert/strict'
import {allowedUsers,permitted} from '../app/access.ts'
test('one or two distinct accounts',()=>{
 assert.deepEqual(allowedUsers('a@example.org'),['a@example.org'])
 for(const bad of ['','a@example.org,A@example.org','a@b.co,b@b.co,c@b.co','a@example.org,x']){
  assert.deepEqual(allowedUsers(bad),[])
 }
})
test('only confirmed members enter',()=>{
 const list=allowedUsers(' A@example.org, b@example.org ')
 const confirmed={email_confirmed_at:'2026-12-12'}
 assert.ok(permitted(list,{...confirmed,email:'a@example.org'}))
 assert.ok(permitted(list,{...confirmed,email:'B@example.org'}))
 assert.ok(!permitted(list,{email:'a@example.org'}))
 assert.ok(!permitted(list,{...confirmed,email:'c@example.org'}))
 assert.ok(!permitted(list,null))
})
