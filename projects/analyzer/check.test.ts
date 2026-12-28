import test from "node:test"
import assert from "node:assert/strict"
import {analyze,predict} from "./analyze.ts"
import sample from "./logins.json" with {type:"json"}
const series = (last:string) => [last,"09:00:00","09:01:00"].map(time=>({account:"demo-a",time,result:"failure"}))
test("five minutes inclusive, unordered",()=>assert.equal(analyze(series("09:05:00"))[0].firstAlert,"09:05:00"))
test("one second outside",()=>assert.equal(analyze(series("09:05:01"))[0].firstAlert,null))
test("separate accounts and ignore successes",()=>assert.deepEqual(analyze(sample).map(r=>[r.firstAlert,r.successes,r.prediction]),[["09:03:00",1,"review"],[null,1,"routine"]]))
test("invalid timestamp",()=>assert.throws(()=>analyze(series("25:00:00"))))
test("empty day",()=>assert.deepEqual(analyze([]),[]))
test("equal distances favor higher failure peaks",()=>assert.equal(predict(2,0),"review"))
