# Signal V2
Open dashboard.html offline. Play starts the six-event synthetic replay. Reset returns to event one. Use Next or the slider. The clock is global even when filtering an account.

With Node 24 in this directory run node build.ts to refresh the practice table in practice.sqlite from logins.json and rebuild the dashboard. Run node --test *.test.ts to verify the bundled scenario. No network calls or packages required.

The build assigns example addresses and fictional cities, reads SQLite in time order and embeds a snapshot for every prefix. Only use the supplied tiny one-day sample. Snapshot generation is intended for teaching, not large streams.

Scores add 10 per peak failure (40 max), 15 for multiple IPs, 20 for multiple cities and 25 for any success after the first alert. Orange starts at 60. These arbitrary weights can double-count a network change. The score is independent of KNN. The six-example KNN model uses successes so far during replay. Roman Urdu summaries combine its votes with fixed text. Neither the model nor score has been calibrated.

## Lesson 7
Run `node build.ts` to generate incidents.md with the dashboard. The report selects accounts with a rule alert, a KNN review vote majority or a score of 60 or higher. Review each timeline before drawing conclusions.

## Lesson 8
Run node build.ts before node --test *.test.ts. Open dashboard.html and try the four assistant prompts. The offline keyword matcher explains KNN and rule results with templates for the visible replay only. It never sends logs to an API.
