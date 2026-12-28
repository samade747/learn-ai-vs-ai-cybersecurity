import {incidentReport} from "./incidents.ts"
import {DatabaseSync} from 'node:sqlite'
import {readFileSync,writeFileSync} from 'node:fs'
import logs from './logins.json' with {type:'json'}
import {summarize,type Event} from './risk.ts'
const db=new DatabaseSync('practice.sqlite')
db.exec('CREATE TABLE IF NOT EXISTS practice(id INTEGER PRIMARY KEY,time TEXT,account TEXT,result TEXT,ip TEXT,city TEXT); BEGIN; DELETE FROM practice')
const add=db.prepare('INSERT INTO practice VALUES(?,?,?,?,?,?)')
logs.forEach((e,i)=>{
  const [ip,city]=e.account==='demo-b'?['192.0.2.22','Karachi']:
    e.time<'09:03:00'?['192.0.2.11','Lahore']:['198.51.100.7','Dubai']
  add.run(i,e.time,e.account,e.result,ip,city)
})
db.exec('COMMIT')
const events=db.prepare('SELECT * FROM practice ORDER BY time,id').all() as unknown as Event[]
db.close()
const frames=events.map((_,i)=>summarize(events.slice(0,i+1)))
console.log(frames.at(-1)?.map(r=>[r.account,r.score,r.prediction]))
writeFileSync('dashboard.html',readFileSync('page.html','utf8').replace('/*ASSISTANT*/',readFileSync('assistant.mjs','utf8').replace('export function','function')).replace('/*DATA*/',JSON.stringify({events,frames})))
writeFileSync("incidents.md",incidentReport(events))
