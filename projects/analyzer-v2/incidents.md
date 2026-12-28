# Login incident review

Synthetic exercise · UTC · One day

6 events · Accounts for review — 1

Include accounts with a rule alert, KNN review or at least 60 priority points. Scores are illustrative. No compromise has been confirmed.

## demo-a · 90/100

First rule alert — 09:03:00 · KNN — review

demo-a ke liye 5 minutes mein peak 3 failures aur ab tak 1 successful logins hain. KNN ke 3 mein se 3 votes review ke liye hain. Login 09:04:00 UTC par successful hua. Owner se waqt aur device verify karein.

- Failures in busiest 5 min (+30)
- Multiple IPs (+15)
- Multiple cities (+20)
- Success after first alert (+25)

| Time | Result | Example IP | Simulated city |
|---|---|---|---|
| 09:00:00 | failure | 192.0.2.11 | Lahore |
| 09:01:00 | failure | 192.0.2.11 | Lahore |
| 09:03:00 | failure | 198.51.100.7 | Dubai |
| 09:04:00 | success | 198.51.100.7 | Dubai |

Check the login with the owner through a trusted channel. Review device and MFA history if available. VPN use may explain an IP and city change. Escalate unrecognized activity for human review.
