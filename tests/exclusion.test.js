import test from 'node:test'
import assert from 'node:assert/strict'
import { excluded, exclusionMode, resumeTracking } from '../src/exclusion.js'

function storage() {
  const data = new Map()
  return { getItem: k => data.get(k), setItem: (k,v) => data.set(k,v), removeItem: k => data.delete(k) }
}
function browser(mode, localStorage = storage()) {
  const location = new URL('https://www.keisekiguchi.com/?kuick-view=' + mode + '&a=1#about')
  const history = {replaceState(_,title,href) {location.href = href}}
  return {localStorage,sessionStorage:storage(),navigator:{},location,history}
}
test('exclude survives reopening in same profile only, then can be reversed',()=>{
  const b = browser('exclude')
  assert.equal(exclusionMode(b),'exclude')
  assert.equal(b.location.search + b.location.hash,'?a=1#about')
  assert.equal(excluded(browser('',b.localStorage)),true)
  assert.equal(excluded(browser('')),false)
  resumeTracking(b)
  assert.equal(excluded(b),false)
})
test('preview never writes permanent preferences',()=>{
  const b = browser('preview')
  assert.equal(exclusionMode(b),'preview')
  assert.equal(excluded(b),true)
  assert.equal(excluded(browser('',b.localStorage)),false)
})
test('blocked storage fails closed and privacy signals win',()=>{
  const b = browser('exclude')
  b.navigator.globalPrivacyControl=true
  assert.equal(excluded(b),true)
  b.navigator.globalPrivacyControl=false
  b.localStorage=null
  assert.equal(exclusionMode(b),'temporary')
  assert.equal(excluded(b),true)
})
