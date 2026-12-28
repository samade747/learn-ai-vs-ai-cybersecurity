import {summarize,type Event} from "./risk.ts";

export function incidentReport(events: Event[]) {
  const cases = summarize(events)
    .filter(r => r.firstAlert || r.prediction === "review" || r.score >= 60)
    .sort((a,b) => b.score - a.score);
  const lines = ["# Login incident review", "", "Synthetic exercise · UTC · One day",
    "", `${events.length} events · Accounts for review — ${cases.length}`,
    "", "Include accounts with a rule alert, KNN review or at least 60 priority points. Scores are illustrative. No compromise has been confirmed."];
  for (const row of cases) {
    lines.push("", `## ${row.account} · ${row.score}/100`, "",
      `First rule alert — ${row.firstAlert ?? "None"} · KNN — ${row.prediction}`, "",
      row.summary,"",...row.points.map(p => `- ${p.name} (+${p.value})`),
      "", "| Time | Result | Example IP | Simulated city |","|---|---|---|---|");
    for (const e of events.filter(e => e.account === row.account)) {
      lines.push(`| ${e.time} | ${e.result} | ${e.ip} | ${e.city} |`);
    }
    lines.push("", "Check the login with the owner through a trusted channel. Review device and MFA history if available. VPN use may explain an IP and city change. Escalate unrecognized activity for human review.");
  }
  return lines.join("\n")+"\n";
}
