import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {summarize,type Event} from './risk.ts'
const db=new DatabaseSync('practice.sqlite',{readOnly:true})
const events=db.prepare('SELECT * FROM practice ORDER BY time,id').all() as unknown as Event[]
db.close()
test('scores only include observed events',()=>assert.deepEqual(events.map((_,i)=>summarize(events.slice(0,i+1))[0].score),[10,10,20,20,65,90]))
test('independent accounts',()=>assert.equal(summarize(events)[1].score,10))
test('cap at 100',()=>assert.equal(summarize([...events,{...events[0],time:'09:04:30'},{...events[0],time:'09:05:00'}])[0].score,100))
