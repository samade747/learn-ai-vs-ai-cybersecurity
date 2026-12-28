# Synthetic login report

6 attempts across 2 accounts. 4 failed and 2 succeeded.
The rule flagged 1 of 2 accounts for at least three failures within five minutes.

| Account | Failures | Successes | First alert (UTC) | KNN prediction |
|---|---:|---:|---|---|
| demo-a | 3 | 1 | 09:03:00 | review |
| demo-b | 1 | 1 | None | routine |

## Review

- demo-a — Later successful logins (UTC) — 09:04:00

Check whether the account owner expected any later login. The synthetic KNN model uses daily totals. Its prediction alone cannot establish compromise.
