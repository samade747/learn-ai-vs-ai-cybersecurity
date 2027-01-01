# Step 01 | Review draft

AI ne yeh practice ke liye likha hai. Aapke bataye hue 30 minutes pehle se record hain. Apne tajurbe se milane ke baad reflection khud likhein. Branch 3 ka independent run abhi baqi hai.

## 1. Reflection ka sample

- Maine seekha ke ping ka reply milne ke bawajood HTTPS fail ho sakta hai. Dono ko alag test karna hota hai.
- Mere liye do captures mein ek hi packet ko pehchanna mushkil tha. ICMP ID aur sequence milane se samajh aaya ke router par MAC aur TTL kyun badle.
- Agli baar main bina hints ke Branch 3 par SSH setup aur saved configuration verify karne ki practice karunga.

Doosri line sirf misaal hai. Agar aapko koi aur mushkil hui thi to uska zikr karein.

## 2. Login banner

Meri recommendation lab ki maujooda warning hai.

> Authorized access only. Unauthorized access is prohibited.

Doosra option “Valmora Bank — Authorized access only.” hai. Is se staff ko organization pehchanne mein madad milti hai. Lekin login se pehle koi bhi bank ka naam dekh sakta hai. Generic warning mein bank ka naam, router model, software version, IP aur admin ka naam chhupa rehta hai. Agar legal team approved notice mein bank ka naam lazmi kare to wording badlegi. Router ki asli pehchan ke liye verified SSH host key check karein. Banner copy ho sakta hai.

## 3. Ping aur packet correction

Ping program ne ICMP Echo Request bheji. ICMP seedha IPv4 mein jata hai, is liye TCP ya UDP port nahi hota. Ethernet frame virtual link par bits ki shakal mein jata hai.

| Capture | Kya nazar aaya |
|---|---|
| first.tsv frame 23 | HQ PC 10.66.239.3 se Branch 1 ke 10.66.240.58 tak request. TTL 64. Destination MAC HQ gateway ka hai kyunke Branch doosre subnet mein hai. |
| wan1.tsv frame 21 | Router ne naya Ethernet header lagaya. MAC badle, TTL 63 hua. Dono IP, ICMP ID 0x01d4 aur sequence 1 wohi rahe. Frame numbers har capture mein alag hote hain. |
| first.tsv frame 24 | Branch se naya Echo Reply HQ pohncha. Source aur destination IP ulat gaye. Reply ka TTL 62 tha. |

Jis observer ko frame dikhe woh IP, MAC, timing, ICMP payload aur plain DNS dekh sakta hai. Switch har unicast frame har port ko nahi bhejta. SSH management commands encrypt karta hai. Telnet mein commands plain text hoti hain.

AI ka kehna tha ke IPv6 neighbor request har node ke liye thi. dual.tsv frame 2 ka destination ff02::1:ff00:1 ek solicited-node multicast group hai. Frame 3 mein jawab hai. Frame 6 mein IPv4 ARP ka destination ff:ff:ff:ff:ff:ff hai, jo broadcast hai. Capture destination batata hai. Is se har port par actual delivery sabit nahi hoti.

## 4. Branch 3 ki FRR/Linux practice

Yeh sirf blank practice router ki console ke liye misaal hai. Chalte hue router par paste na karein. Is mein FRR pehle se chal raha hai, Linux hostname br3-rtr hai, management IP configured hai aur Telnet service installed nahi hai. Lab ke startup wrapper aur approved config files pehle se available hon. /run/labadmin.pub mein client ki verified public key ho. Private key client par rahe. /run/step01 mein repo ke lab/configs/br3-rtr se banner aur sshd.conf ki copies hon.

```sh
set -eu
test "$(hostname)" = br3-rtr
test -s /run/labadmin.pub
test -s /run/step01/banner
test -s /run/step01/sshd.conf
vtysh -c 'configure terminal' -c 'hostname br3-rtr' -c 'end' -c 'write memory'
cp /run/step01/banner /etc/frr/banner
adduser -D -s /bin/sh labadmin
addgroup labadmin frrvty
passwd labadmin
umask 077
mkdir -p /home/labadmin/.ssh
cp /run/labadmin.pub /home/labadmin/.ssh/authorized_keys
chown -R labadmin:labadmin /home/labadmin/.ssh
test -f /etc/ssh/step01 || ssh-keygen -q -t ed25519 -N '' -f /etc/ssh/step01
cp /run/step01/sshd.conf /etc/frr/sshd.conf
mkdir -p /run/sshd
/usr/sbin/sshd -t -f /etc/frr/sshd.conf
/usr/sbin/sshd -f /etc/frr/sshd.conf
vtysh -c 'show running-config' | grep '^hostname '
```

Password sirf local prompt mein password manager se dein. SSH config mein sirf labadmin ki public key se login allowed hai. Password login aur root login band hain. FRR ka write memory routing config save karta hai. SSH ki settings alag file mein hain. Restart par daemon ke liye lab ka startup wrapper zaroori hai.

Practice ke baad verified host key ke saath client se login, hostname, Telnet refusal aur saved files check karein. Independent attempt mein draft band karke apni commands, result, uska matlab aur waqt record karein. Is example ko live run nahi kiya gaya.
