import { writeFileSync } from "node:fs";
import logs from "./logins.json" with { type: "json" };
import { analyze } from "./analyze.ts";

const rows = analyze(logs);
const failures = logs.filter(log => log.result === "failure").length;
const successes = logs.length - failures;
const flagged = rows.filter(row => row.firstAlert !== null);

const lines = [
  "# Synthetic login report",
  "",
  `${logs.length} attempts across ${rows.length} accounts. ${failures} failed and ${successes} succeeded.`,
  `The rule flagged ${flagged.length} of ${rows.length} accounts for at least three failures within five minutes.`,
  "",
  "| Account | Failures | Successes | First alert (UTC) | KNN prediction |",
  "|---|---:|---:|---|---|"
];
for (const row of rows) {
  lines.push(`| ${row.account} | ${row.failures} | ${row.successes} | ${row.firstAlert ?? "None"} | ${row.prediction} |`);
}
lines.push("", "## Review", "");
for (const row of flagged) {
  const later = logs.filter(log => log.account === row.account && log.result === "success" && log.time > row.firstAlert!);
  lines.push(`- ${row.account} — Later successful logins (UTC) — ${later.map(log => log.time).join(", ") || "None recorded"}`);
}
if (!flagged.length) lines.push("No rule alerts.");
lines.push("", "Check whether the account owner expected any later login. The synthetic KNN model uses daily totals. Its prediction alone cannot establish compromise.");
writeFileSync(new URL("./lesson-05.md", import.meta.url), lines.join("\n") + "\n");
