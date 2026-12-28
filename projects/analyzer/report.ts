import {readFileSync} from "node:fs"
import {analyze} from "./analyze.ts"
const rows = analyze(JSON.parse(readFileSync(process.argv[2] ?? "logins.json","utf8")))
console.log("# Synthetic login review\n")
console.log(rows.reduce((n,r)=>n+r.failures+r.successes,0),"events ·",rows.filter(r=>r.firstAlert).length,"flagged by the rule\n")
console.log("| Account | Failures | Successes | Peak in 5 min | First rule alert (UTC) | Model |")
console.log("|---|---:|---:|---:|---|---|")
for (const r of rows) console.log("|",r.account,"|",r.failures,"|",r.successes,"|",r.peak,"|",r.firstAlert ?? "None","|",r.prediction,"|")
console.log("\nReview any success after a cluster of failures. A typo or a stale password could explain the pattern. Neither signal proves account compromise.")
