# Step 01 review draft

Prepared by AI at the learner's request. This is study material. It is not an independent assessment or a pre-implementation decision.

## Login warning

“Authorized access only. Unauthorized access is prohibited.”

Keep the bank name, router model, software version, usernames, internal addresses and support contacts out of the warning. They can make impersonation easier. Use different wording if a formal legal notice is required. A warning cannot enforce access control.

## Follow one message

At the application layer the user runs ping. ICMP Echo Request travels inside IPv4 without TCP or UDP. In first.tsv frame 23, the destination IP is 10.66.240.58. The Ethernet destination is the HQ gateway MAC 52:31:ad:94:36:6e. The switch forwards the frame to the gateway. The physical layer carries bits, simulated by virtual links in this lab.

The HQ router replaces the Ethernet header. In wan1.tsv frame 21 the IP addresses and ICMP ID 0x01d4 are unchanged and TTL has fallen from 64 to 63. Branch 1 routes the packet to its LAN. Frame 24 on HQ is the Echo Reply with TTL 62. The return trip is a new packet.

A local observer who can see those frames can read MAC and IP addresses, time, ICMP contents and unencrypted DNS. A switched LAN does not automatically deliver all unicast traffic to every port. SSH encrypts commands and credentials and the pinned server key verifies the router. Telnet exposes plaintext.

## Correction to check

OpenCode's earlier claim that every node receives the neighbor request was too broad. In dual.tsv frame 2 the destination is ff02::1:ff00:1, a solicited-node multicast group. Frame 3 contains the reply. This differs from the IPv4 ARP broadcast in frame 6.

## Branch 3 rehearsal

See ios/branch3-practice.txt. This IOS example assumes a blank router with VTY lines 0 through 4 and a separate working management IP. It is not a transcript from the FRR lab. Never paste real secrets here. The independent attempt still needs the learner's commands, results and time.

## Reflection prompts

Identify one packet detail you can now explain. Describe one obstacle and the evidence that resolved it. Pick one topic you will practise independently.
