import { predict } from "./analyze.ts";
import assert from "node:assert/strict";

// Synthetic rows: peak failures in 5 minutes, daily successes, label.
const examples: [number, number, string][] = [
  [0,1,"routine"], [1,1,"routine"], [1,2,"routine"],
  [3,0,"review"], [3,2,"review"], [4,1,"review"]
];

function predictWithVotes(peak: number, successes: number) {
  const rows = examples.map(([p, s, label]) => ({
    p, s, label, distance: Math.hypot(peak - p, successes - s)
  }));
  // Equal distance: prefer higher peak, then fewer successes.
  rows.sort((a,b) => a.distance - b.distance || b.p - a.p || a.s - b.s);
  const nearest = rows.slice(0, 3);
  const votes = nearest.filter(row => row.label === "review").length;
  console.table(nearest);
  console.log("Review votes", votes);
  return votes >= 2 ? "review" : "routine";
}

for (const [peak, successes] of [[2,0], [1,1]]) {
  console.log({ peak, successes });
  const result = predictWithVotes(peak, successes);
  assert.equal(result, predict(peak, successes));
  console.log(result);
}
