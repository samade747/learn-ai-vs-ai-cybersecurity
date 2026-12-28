import {readFileSync, writeFileSync} from "node:fs";
import logs from "./logins.json" with {type:"json"};
import {analyze, explainKNN} from "./analyze.ts";

// Only embed validated synthetic fields.
const rows = analyze(logs).map(row => ({...row, ...explainKNN(row.peak, row.successes)}));
const events = logs.map(({time,account,result}) => ({time,account,result}))
  .sort((a,b) => a.time.localeCompare(b.time));
const page = readFileSync("template.html","utf8").replace("/*LESSON8*/",readFileSync("lesson-08.js","utf8"));
writeFileSync("dashboard.html",page.replace("/*DATA*/",JSON.stringify({events,rows})));
