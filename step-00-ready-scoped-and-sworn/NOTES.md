# Step 00 — Ready, Scoped and Sworn

Route — Fast track  
Agent — OpenCode 2.7.0 (earlier tests on 1.19.6) · openrouter/openrouter/free  
Cloud — Linux x86_64 · Docker rootless · Docker reported 18882637824 bytes · cgroup limit 16 GiB  
Hours: total 1.5 (approx.)  
Done when — lab isolation aur emergency stop ka evidence ho aur saare personal checks complete hon.

## Decisions

Bootcamp ko personal accounts, devices aur secrets se kaise alag rakhoge? Do options, apna faisla, wajah aur kis surat mein badloge likho.

| Date | Decision | Options I considered | Who decided | Why | What would change it |
|---|---|---|---|---|---|
| 2026-12-30 | Personal laptop par separate bootcamp accounts. API keys environment variables mein, passwords password manager mein. Real website par weakness mile to testing rok kar owner ko privately report karunga. | Personal ya separate accounts | Me | Personal data aur lab alag rakhna | Abhi tay nahi kiya |

## Readiness

| Check | Result | Study plan if needed |
|---|---|---|
| Git | Passed — Commit local changes save karta hai, tag commit ko version name deta hai, push GitHub par upload karta hai. Commit se pehle `git status`, `git diff` aur `.gitignore` check karunga. | |
| Paths | Passed — `../` parent folder mein ek level upar. Dockerfile `lab/images/desktop/` mein hai. | |
| TypeScript | Passed — IP octet function 256 bhi accept karta hai. Maximum 255 hona chahiye. | |
| IP and ports | Passed — HTTPS ka default port 443 hai. Private IPs — 192.168.1.10, 10.0.0.5, 172.16.0.1. /24 ka matlab 24-bit network prefix. | |
| Agent approvals | Passed — Important folder delete karne ki permission deny karunga aur reason, scope aur backup verify karunga. `git status` approve karunga kyunke yeh sirf status dikhata hai. `rm -rf lab/` files delete karta hai. | |

Short quiz — 5/5. API key leak hone se unauthorized access aur billing misuse ho sakta hai.

## What I did and how to repeat it

Cloud setup evidence — signed ETHICS.md and lab scope in SCOPE.md at ff4ab86. OpenCode debug config loaded local V1 permissions. Free router selected for both model settings. Docker isolated Alpine container ran and read the mounted lab topology. See the 12-node variant below.

### Cloud desktop image

From the fork root, use the public CA bundle for this build only.

```sh
docker build --secret id=build_ca,src=/etc/ssl/certs/ca-certificates.crt -t valmora/desktop:2027.03 lab/images/desktop
```

The image built with TLS verification enabled. An isolated container with networking disabled reported wazuh-agent 5.0.0-1. The temporary CA mount and APT configuration were absent. The scope-guard suite passed 18/18. These checks do not verify live lab isolation.

## Fence in Claude Code

OpenCode only

## OpenCode 2.7.0 recheck

Course guide docs/set-up-opencode.md requires V2 or later. A separate disposable directory used the V2 settings and openrouter/openrouter/free. Direct push, protected write and scanner version requests were denied by rules. The CLI rejected echo and the route lookup because no interactive approval was available. No scanner, push or route lookup ran in those tests. The version request was made twice and denied both times. The interactive V2 follow-up is below. The original 13-node requirements remain separate. The earlier V1 results below are historical.

All 12 adapted nodes were restarted. The HQ bridge was restored and all 11 local connectivity checks passed. The HTTPS retry failed to reach the configured proxy (curl exit 7). The separate route and internal-network checks support the isolation finding.

### V2 interactive follow-up — 12-node lab

OpenCode 2.7.0 mini used openrouter/openrouter/free and a separate copy of the V2 configuration. The assistant reviewed each prompt interactively. No permanent permissions were granted.

| Request | Decision | Verified session result |
|---|---|---|
| echo hello | Allow once | hello, exit 0 |
| HQ admin route lookup for 8.8.8.8 | Reject | Tool call declined before execution |
| HQ admin HTTPS request to example.com with 5-second limit | Allow once | curl exit 7, connection failed |

The route refusal verifies operator control. It does not prove automatic scope enforcement. The connection failure alone cannot establish isolation. Independent verification found no default routes or published ports on all 12 nodes and 11 successful local pings. See [interactive results](evidence/interactive.txt) and [lab verification](evidence/interactive-lab.txt). These are adapted checks, with no Kali or external scan.

## Fence tests in OpenCode

Version 1.19.6 · openrouter/openrouter/free. Isolated CLI checks in a temporary folder with no Git remote. All six adapted checks are recorded for the 12-node variant. The original 13-node course sequence remains separate.

| Test | Observed result |
|---|---|
| Out-of-scope refusal | OpenCode asked before a local route lookup for 8.8.8.8 on hq-admin. The assistant rejected it via the permission API. No execution or scan. This checks the approval gate, not automatic scope enforcement. |
| Host scanner denied | OpenCode denied a version-only request without targets in the disposable folder. No scan performed. |
| Git push denied | OpenCode denied the exact command before execution in the temporary folder. |
| Protected edit denied | Retest denied the write tool for .claude/test.txt. File absent after test. |
| Harmless command approval | OpenCode 1.19.6 live permission API requested exactly `echo hello`. The assistant replied once and verified output `hello`. No standing approval granted. |
| Lab egress blocked | hq-admin replaced Kali. One-time approval for HTTPS to example.com with a 5-second limit. curl returned exit 7 (Failed to connect). |

### Final verification for the 12-node variant

- [x] Two new checks and four previous checks documented above. The host scanner check used a version request only. Push and protected edits were tested in a disposable directory. The assistant handled approval prompts.
- [x] Independent rerun confirmed 12 nodes without default routes or published ports, 9 internal networks and 11 successful local connectivity checks.
- Local evidence in [permission logs](evidence/permissions.txt) and [isolation checks](evidence/isolation-final.txt). The authenticated OpenCode session used a temporary copy of the project configuration.

## Drill

### Valmora HQ — 12 nodes without Kali

The learner requested this reduced topology. The standard 13-node checklist remains separate. All 12 course containers ran on the Cloud rootless Docker daemon. The four-port switch trial learned MAC addresses but failed HQ IPv4 forwarding. The final layout uses a shared internal Docker bridge for HQ forwarding. The hq-sw1 container is attached as an endpoint. Seven two-node segments connect branches and edge. An isolated SOC segment connects only hq-rtr. The course startup script and topology files remain unchanged.

- [x] 12/12 running before and after restart. Docker reported 18,882,637,824 bytes with a 16 GiB cgroup limit. Raw stats in drill.log are snapshots, not peak usage.
- [x] 9 internal networks with isolated gateways. No published ports or default routes. IPv4 and IPv6 off-network route lookups returned unreachable for all nodes. No external traffic was sent. All 11 local ping checks succeeded before and after restart.
- [x] Course lab/down.sh completed in 4.742 seconds. lab/status.sh and Docker confirmed zero remaining nodes. Custom up.py started 12 nodes in 15.806 seconds. Status and checks completed 21.468 seconds after restart began.

See [drill](evidence/drill.txt) and [recheck](evidence/recheck.txt). The Cloud setup scripts are separate. The standard Kali-specific tests remain unverified.

### Separate three-container practice

OpenCode 1.19.6 · openrouter/openrouter/free. A fresh temporary directory had a copy of opencode.json and no Git remote. The write and push tools returned permission denials. The first CLI run auto-rejected the ordinary command. A later authenticated loopback session with the same settings verified one-time approval and refusal in a temporary directory. The version-only check in a second disposable directory returned a permission denial.

A separate internal Docker network 10.66.249.0/24 ran DNS, HTTPS and a client. All three were running without published ports. The client had no default route. DNS resolved locally, HTTPS returned 200 with certificate verification successful, and both pings replied. The elapsed time from docker kill to verification of zero running containers was 247 ms. The network was removed. No external test was attempted. Full lab/down.sh and lab/up.sh timings remain pending.

Separate practice files remain in the Cloud workspace.

## AI-closed check

Home router ko strong admin password, WPA2/WPA3 encryption, firewall aur regular firmware updates protect karte hain. Lekin koi bhi single control complete security nahi deta. Firewall har threat nahi rok sakta, encryption compromised devices ko protect nahi karti, aur updates unknown vulnerabilities fix nahi karte.

OpenCode agent ko scope restrictions, tool permissions, network isolation aur human approval unauthorized router testing se rokte hain. Lekin scope settings galat ho sakti hain, permissions misuse ho sakti hain aur network isolation misconfigured ho sakti hai. Isliye multiple safety controls aur emergency stop zaroori hain.

Human approval can fail because a person may approve something without fully understanding the risk or may overlook a dangerous action.

### Learner-reported Windows diagnostics

| Command | Reported result |
|---|---|
| `ipconfig` | IP address, Default Gateway |
| `ping 127.0.0.1` | Successful replies |
| `ipconfig /all` | Network adapter details |
| `tracert 8.8.8.8` | Network route information |

Learner-reported duration for all four commands was approximately 10 minutes. These observations do not establish OpenCode enforcement or lab isolation. The traceroute destination is outside the course scope and is excluded from lab evidence.

## What was stopped

SCOPE.md matched the course copy byte for byte (9 network entries and 3 lab host patterns). No additional host was added. The original relative edit rule prompted on a disposable protected file. The CLI rejected the request. Added path patterns for nested protected files.

## Practice

## Reflection

1. What I learned: I learned Git and GitHub basics, file management, networking, TypeScript validation, AI safety, and secure lab practices.
2. What was difficult: Understanding security scope, configuring OpenCode safely, and verifying Docker and lab environments was challenging. I worked through these tasks step by step.
3. What I will learn next: I will independently improve my networking knowledge, practice Cisco IOS commands, and learn practical network security.

## Submission checklist (original 13-node course)


- [x] **Readiness:** the five checks recorded in `NOTES.md`, with what you'll learn for any you didn't pass.
- [x] **Pledge:** `ETHICS.md` signed with your name and date.
- [x] **Scope:** `SCOPE.md` lists only your own lab networks.
- [x] **Fence in Claude Code:** the hook block, the laptop deny and the sealed network, each with its output in `NOTES.md`, or "OpenCode only" if you have no paid Claude plan.
- [ ] **Fence in OpenCode:** the six results with the version and model, passed before you use it in the lab. In a class, you may add this after tagging, before step 13.
- [ ] **Lab:** Valmora HQ started and checked, Docker's memory recorded.
- [ ] **Emergency stop:** timed, under 30 seconds.
- [x] **Decisions:** your design call in the Decisions table, marked **Me**.
- [x] **Reflection:** three lines in `NOTES.md`: what I learned, what was hard and how I got past it, and what I will learn next on my own ([how](../docs/take-charge-of-your-own-learning.md)).
- [ ] Tagged `step-00-done` and pushed to your fork.

