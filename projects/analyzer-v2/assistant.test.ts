import {answer} from './assistant.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
const rows=[{account:'demo-a',score:45,prediction:'review',firstAlert:null}]
test('KNN alone includes an account',()=>assert.match(answer('report',rows),/KNN review$/))
test('no invented alert',()=>assert.match(answer('alert kab',rows),/nahi/))
test('respect filter',()=>assert.match(answer('demo-b score',rows),/nahi mila/))
test('no confirmed breach',()=>assert.match(answer('hack?',rows),/confirm nahi/))
