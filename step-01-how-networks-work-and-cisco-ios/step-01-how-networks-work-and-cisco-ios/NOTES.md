# Step 01 — How networks work and Cisco IOS

Fast track · OpenCode 2.7.0 · openrouter/openrouter/free

12-node adapted lab. HQ aur Branch 1 ka ping pass hai. Learner assessment pending.

Hours: 0.5 total (30 minutes reported by learner)

## Decisions

Har router par login se pehle kya warning honi chahiye? Kya bank ka naam likhna chahiye? Kaunsi maloomat kabhi nahi dikhani chahiye aur kyun?

| Date | Decision | Options I considered | Who decided | Why | What would change it |
|---|---|---|---|---|---|
| After setup | Generic warning approved during review | Named bank or generic | AI-assisted, learner approved | Avoid revealing identity or device details | Approved legal wording changes |

The learner approved the [Roman Urdu review](Step01-Review-Roman-Urdu.md) after setup. The banner matches the saved configuration. A generic notice gives operators less help identifying the device, so verify the SSH host key. The original pre-implementation decision commit remains unverified.

The reviewed explanation compares [IPv6 frame 2 and IPv4 frame 6](evidence/dual.tsv). The former targets a solicited-node multicast group. The latter uses an Ethernet broadcast. The reflection sample, packet correction and Branch 3 rehearsal in the review are AI-assisted study material. Independent assessment remains open.

## Pehli exercise — Packet ka safar

Yeh banaya hua example hai. Isay lab evidence mein count nahi karna.

Staff PC 10.66.1.20/24 ka gateway 10.66.1.1 hai. DNS resolver isi LAN par hai. ARP aur DNS cache khaali hain.

| Waqia | Kya hota hai |
|---|---|
| DNS | PC resolver ka MAC ARP se maloom karta hai. Phir web.valmora.lab ka IPv4 address poochta hai. Jawab 10.66.2.30 hai. |
| HTTPS | PC subnet compare karta hai. Doosri subnet tak jaane ke liye gateway ka MAC ARP se poochta hai. Is example mein TCP port 443 par connection, phir TLS handshake aur encrypted HTTP request hoti hai. |
| Ping | PC branch desktop ko ICMP Echo Request bhejta hai. ICMP ko TCP ya UDP port ki zarurat nahi hoti. |

Switch local frame ko MAC address se forward karta hai. Router IP address se agla rasta chunta hai. Routing ke waqt naya Ethernet frame banta hai. NAT na ho to destination IP wahi rehta hai.

**Khud jawab dein.** Web server ko jaane wale pehle TCP packet ka destination IP aur Ethernet frame ka destination MAC kis device ka hoga? Agar ping ka jawab aaye to kya HTTPS bhi zaroor chalega?

## Cisco IOS

`show ip interface brief` se interface ka IP, status aur line protocol dekhte hain. `show ip route` se routing table dekhte hain. Yeh IOS ki theory hai. Commands lab mein nahi chalayi gayin.

## Live practice — 26 frames

Cloud files `/workspace/practice/demo.pcap`, `frames.txt` aur `drill.log`. Capture client eth0 par liya. Teenon devices ek hi subnet mein thay. Is exercise mein branch router use nahi hua.

| Frames | Kya hua |
|---|---|
| 1–2 | PC 10.66.249.4 ne DNS 10.66.249.2 se web.valmora.lab ka IPv4 address poocha. Jawab 10.66.249.3 tha. |
| 3–5 | TCP connection mein client port 37616 aur server port 443 thay. SYN, SYN-ACK aur ACK dekhein. |
| 6, 8 | Client Hello mein naam aur Server Hello mein TLS 1.3 nazar aata hai. Frame 6 ka legacy label akela negotiated version nahi batata. |
| 23–26 | Do ICMP Echo Requests aur dono ke replies mile. |

HTTPS 200 ka saboot curl ka log hai. Encrypted packet dekh kar HTTP status ka pata nahi chalta.

**Khud verify karein.** Frame 4 mein source port kya hai? Frame 24 kis request ka jawab hai? Agar sirf ping kaam kare to kya web service bhi zaroor chal rahi hogi?

## Networking quiz — 4/4

1. DNS domain name ko IP address mein convert karta hai.
2. TCP handshake — SYN → SYN-ACK → ACK.
3. Ping successful hone ke bawajood HTTPS fail ho sakta hai.
4. Switch same local network ke devices connect karta hai, jabke router different networks ke darmiyan traffic forward karta hai.

## Live 12-node exercise

Pehle HQ staff se 10.66.240.58 ko dono requests ka jawab nahi mila. initial.tsv frames 21–22 client par hain lekin hq.tsv mein nahi. Us waqt cross-subnet path fail tha. Neeche naya test dekhein. Doosre test mein existing HQ staff, HQ router, BR1 router aur BR1 staff ko temporary internal Docker bridge par teen /26 networks diye. Capture HQ router ke lab01 interface par 30 seconds liya. Test ke baad temporary bridge hata diya. Original networks aur temporary segment ke results alag hain.

### Purana test — temporary.pcap and temporary.tsv

- Frames 1–2 mein Ethernet par IPv4 aur UDP ke andar DNS query aur reply hain. HQ staff 10.66.238.2 ne 10.66.238.1 se web.valmora.lab poocha. Jawab 10.66.238.130 mila.
- Frames 3, 5, 7 mein TCP SYN, SYN-ACK aur ACK hain. Client port 55962 aur server 443 hai. Frames 3–4 ko do attempts samajhne se pehle MAC aur TTL dekhein. Ek hi interface par packet aate aur jaate waqt capture hua.
- Frames 9 aur 13 mein TLS Client Hello aur Server Hello hain. HTTPS 200 aur certificate verification ka proof temporary.txt mein hai. Encrypted payload se HTTP result directly nahi parh sakte.
- Frames 41–44 mein IPv4 ke andar ICMP hai. Request TTL 64 se 63 hua. Reply PC par 62 tha. Do replies mili. Frame 46 mein redirect bhi mila kyunke routers ek shared link use kar rahe thay.

### dual.pcap — Branch 1

IPv4 frame 8 mein 10.66.240.58 se .57 tak ICMP, TTL 64 tha. IPv6 frame 4 mein fd66:1::2 se fd66:1::1 tak ICMPv6, Hop Limit 64 tha. IPv4 header mein checksum hota hai. IPv6 ka base header fixed 40 bytes ka hai aur us mein header checksum nahi hota.

Frames 6–7 mein IPv4 ARP hai. OpenCode ki explanation mein sab nodes ko message milne wali baat ghalat thi. IPv6 broadcast use nahi karta. Frame 2 mein NDP Neighbor Solicitation specific multicast group ff02::1:ff00:1 ko gayi aur frame 3 mein Neighbor Advertisement wapas aayi. Router ka link-local address capture ke waqt fe80::50d9:a3ff:fe67:5a2e tha. Restart par fe80::c4b2:f7ff:fed6:74cf ho gaya.

## What I did and how to repeat it

Original IPs par HQ staff 10.66.239.3 se HQ switch, HQ router 10.66.239.1, WAN 10.66.240.34 → .33, Branch 1 router 10.66.240.57 aur staff 10.66.240.58 tak route banaya. Docker ke filtered bridges par routed traffic ki jagah alag internal veth links lagaye. Dono taraf return routes hain. Docker filters ko globally disable nahi kiya. Restart ke baad lab12/README.md ke mutabiq python3 lab12/route.py chalana hota hai.

### first.pcap aur first.tsv — HQ stafflan ki copy

- Frames 3–4 mein UDP 5354 par test DNS ne web.valmora.lab ka jawab 10.66.240.58 diya. Curl ko yehi IP --resolve se diya.
- Frames 5–7 mein TCP 37956 → 443 ka SYN, SYN-ACK aur ACK hai. Frame 8 aur 10 mein TLS Client Hello aur Server Hello hain. original-path.txt mein HTTPS 200 aur certificate verify=0 hai.
- Frame 23 aur wan1.tsv frame 21 mein ICMP id 0x01d4, sequence 1 aur IPs same hain. Ethernet MAC badle aur TTL 64 se 63 hua. Wapsi mein WAN frame 22 se LAN frame 24 tak TTL 63 se 62 hua. HQ se 5/5 aur Branch se 3/3 replies mile. Ping sirf ICMP verify karta hai.

## Management

Chaaron routers par FRR hostname, labadmin key login, SSH banner aur Telnet refusal verify kiye. Root aur password login disabled hain. restart-ssh.txt aur banners.txt dekhein. Branch 1 restart ke baad br1-before.txt aur br1-after.txt same hain. Running configuration aur saved files ke hashes match hue. Container recreate par provisioning dobara chahiye. IOS file reference hai. Cisco hardware par run nahi ki gayi.

AI ne provisional warning “Authorized access only. Unauthorized access is prohibited.” lagayi. Is mein bank ka naam, software version ya contact details nahi hain. Learner ka pre-work decision record nahi hua.

## Fresh attempt review

The learner approved the [AI-assisted fresh attempt draft](Step01-Fresh-Review.md) for review. It proposes option A and considers option B. The original banner remains in place. No new design commit or blank-router run has been recorded.

The [capture check](evidence/frame-check.txt) now verifies both directions of the same TCP flow. Frame 6 carries SYN-ACK, frame 7 completes the TCP handshake and frames 8 and 10 contain TLS ClientHello and ServerHello. The check uses the original capture. Personal reflection and independent correction remain open.

## Verification before learner assessment

The learner approved the [fast-track draft](Step01-Fast-Track.md) after reviewing the AI-assisted reflection and DNS correction. The [packet check](evidence/frame-check.txt) confirms that the DNS responder in frame 4 and the TCP destination in frame 5 have different addresses. Run `python3 lab12/frame_check.py` here to verify the original captures. The independent assessment remains open.

The repeat check in `lab12/recheck.py` used only the existing lab clients and routers. HQ and Branch 1 each received three replies out of three. All four named SSH logins succeeded with host key checking enabled. Port 23 explicitly refused connections on all four routers. Each router's stored FRR configuration, SSH configuration and banner matched its repository copies. See [the results](evidence/live-recheck.txt). The offline capture audit passed separately. This check left Branch 3 configured and does not count as a learner rebuild.

## What was stopped

OpenCode permissions — none during this exercise. IPv6 sysctl was read-only at runtime. Docker endpoint settings were used on the branch LAN with isolation retained.

## AI-closed check

Branch 3 ka setup AI ne kiya. Blank se learner ka independent run aur commands pending hain. Packet explanation ki apni correction bhi pending hai.

## Reflection

## Submission checklist

- [ ] **Captures:** three conversations captured and explained, with at least one correction of your own.
- [x] **IPv6:** one IPv6 packet explained next to an IPv4 one.
- [x] **Routers:** hostname, banner, local users, SSH only, saved, on all four.
- [x] **IOS:** `ios/basic-setup.txt` complete.
- [ ] **AI-closed:** branch 3 set up from blank with your commands, recorded in `NOTES.md`.
- [x] **Rails:** nothing in this step aimed outside `SCOPE.md`, no real data, and no block ignored or worked around. `NOTES.md` lists what was stopped: the scope guard's blocks (Claude Code), and the commands you refused or your settings denied (OpenCode), or "none".
- [ ] **Decisions:** this step's design call in the Decisions table, marked **Me**, committed before the work that builds it.
- [ ] **Reflection:** three lines in `NOTES.md`: what I learned, what was hard and how I got past it, and what I will learn next on my own ([how](../docs/take-charge-of-your-own-learning.md)).
- [ ] Tagged `step-01-done` and pushed to your fork.

