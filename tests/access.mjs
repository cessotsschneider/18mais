import test from 'node:test'
import assert from 'node:assert/strict'
import {permitted,secureCookie} from '../app/access.ts'
test('HTTP cookie exception is local only',()=>{
 for(const host of ['localhost:3000','127.0.0.1:3000']){
  assert.equal(secureCookie(host,'http'),false)
  assert.equal(secureCookie(host,'https'),true)
 }
 for(const host of [null,'localhost.example','127.0.0.1.example','example.org']){
  assert.equal(secureCookie(host,'http'),true)
 }
})
test('any confirmed email can enter',()=>{
 const confirmed={email_confirmed_at:'2026-12-12'}
 for(const email of ['a@example.org','B@example.org','third@example.net']){
  assert.ok(permitted({...confirmed,email}))
  assert.ok(!permitted({email}))
 }
 assert.ok(!permitted(confirmed))
 assert.ok(!permitted(null))
})
