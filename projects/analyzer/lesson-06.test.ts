import test from "node:test";
import assert from "node:assert/strict";
import { analyze } from "./analyze.ts";

function firstAlert(last: string) {
  const logs = ["10:00:00", "10:02:00", last].map(time => ({
    time, account: "demo-a", result: "failure"
  }));
  return analyze(logs)[0].firstAlert;
}

test("300 seconds includes the first failure", () => {
  assert.equal(firstAlert("10:05:00"), "10:05:00");
});

test("301 seconds excludes the first failure", () => {
  assert.equal(firstAlert("10:05:01"), null);
});

test("the window moves forward", () => {
  const logs = ["10:00:00", "10:02:00", "10:05:01", "10:06:00"].map(time => ({
    time, account: "demo-a", result: "failure"
  }));
  assert.equal(analyze(logs)[0].firstAlert, "10:06:00");
});
