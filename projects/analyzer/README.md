# AI Security Log Analyzer

This offline exercise uses Node.js 24 and synthetic data. No packages or credentials are needed.

## 1. Read one login
Open logins.json. Each row records the UTC time, a made-up account beginning with demo- and a result. Use one UTC day per file and one row per attempt. Duplicate rows count twice.

## 2. Trace the rule
In analyze.ts, analyze sorts the events and groups them by account. Follow demo-a through 09:00, 09:01 and 09:03. Three failures in a rolling five-minute window trigger an alert. Exactly five minutes counts. Successes do not reset the window. Only the first alert per account appears.

## 3. Compare the model
The predict function compares the daily peak failure count and daily successes with six labeled examples. The three closest examples vote. Equal distances favor higher peaks, then fewer successes. The model sees the entire day, so it cannot explain what was known at the instant of an alert. Its toy labels have no validated accuracy. No action is taken on accounts.

## 4. Run and test
From the project folder in Codex Cloud run

    node report.ts
    node --test check.test.ts

To experiment without changing the original, copy logins.json to practice.json. Change 09:03:00 to 09:05:01. Predict the new peak before running

    node report.ts practice.json

Compare the rule and model columns. To refresh the original Markdown report use node report.ts > report.md.

## Lessons 7 and 8
Run `node lesson-07.ts` to rebuild dashboard.html with the offline Roman Urdu explanations in lesson-08.js. Change the threshold and expand the neighbors to compare rule outcomes with KNN votes.
