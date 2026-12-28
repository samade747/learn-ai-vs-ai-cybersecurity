# Security log analyzer
Two offline learning projects use the same six fictional login events. Download the folder and open either dashboard.html in a browser. No API key is required.

- [V1](analyzer/) compares a rolling five-minute alert rule with a three-neighbor classifier. Change the threshold from three to four to see why the signals can differ.
- [V2](analyzer-v2/) adds SQLite, event replay, a priority score and a Roman Urdu keyword assistant. Select demo-a, press Reset and advance to events five and six. The score rises from 65 to 90 after a successful login. See the [incident report](analyzer-v2/incidents.md) for the evidence.

## Rebuild and verify
Run these commands from the projects directory with Node.js 24.

```sh
(cd analyzer && node lesson-07.ts && node --test *.test.ts)
(cd analyzer-v2 && node build.ts && node --test *.test.ts)
```

V2 creates its practice database locally. Use synthetic data only. The scores are illustrative and the classifier has no validated production accuracy. These exercises are separate from the bootcamp lab assessment.
