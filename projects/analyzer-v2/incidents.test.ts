import test from "node:test";
import assert from "node:assert/strict";
import {incidentReport} from "./incidents.ts";
const events = ["09:00:00","09:01:00","09:03:00","09:04:00"].map((time,i)=>({
  time,account:"demo-a",ip:"192.0.2.1",city:"Lahore",result:i===3?"success":"failure"
}));
test("empty day",()=>assert.match(incidentReport([]),/Accounts for review — 0/));
test("include alert and later success",()=>{
  const report=incidentReport(events);
  assert.match(report,/First rule alert — 09:03:00/);
  assert.match(report,/09:04:00 \| success/);
});
test("routine activity excluded",()=>assert.doesNotMatch(incidentReport(events.slice(-1)),/demo-a/));
