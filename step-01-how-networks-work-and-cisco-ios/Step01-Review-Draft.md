# Step 01 | AI-assisted review

AI-assisted draft. Naye faisle ki tareekh aur pehle commit ka saboot pending hain. Review se independent assessment complete nahi hoti.

## 1 · Router banner

### Do options

A — Authorized personnel only. Disconnect if you do not have permission.
B — Valmora Bank. Authorized personnel only. Disconnect if you do not have permission.

### Tajweez A

Authorized personnel only. Disconnect if you do not have permission.

### Wajah aur risk

Login se pehle warning sab ko dikh sakti hai. Bank ka naam, router model, version, IP aur admin ki pehchan chhupi rahegi. Generic warning se operator ke liye router pehchanna mushkil ho sakta hai. Is liye SSH host key trusted inventory se milani chahiye.

### Faisla kab badlega?

Agar approved legal notice mein bank ka naam lazmi ho to option B ko legal team ki wording ke mutabiq badlunga.

## 2 · Reflection ki misaal

### Kya seekha?

Maine seekha ke router doosre network ki taraf packet bhejte hue naya Ethernet header lagata hai aur IPv4 TTL kam karta hai.

### Mushkil aur hal — apne tajurbe se milayen

Mujhe do captures mein ek hi ping pehchanne mein mushkil hui. Maine frame number ke bajaye ICMP ID, sequence aur dono IP addresses milaye.

### Agli practice

Main agli baar bina hints ke ping ka return path trace karunga aur har hop par TTL aur MAC addresses compare karunga.

## 3 · Packet correction

### Daawa

Router ne destination IP badla aur TTL wahi rakha.

### Capture se correction

HQ ke first.tsv frame 23 aur wan1.tsv frame 21 mein source 10.66.239.3 aur destination 10.66.240.58 hain. Dono mein ICMP ID 0x01d4 aur sequence 1 hai. Destination IP wahi raha. TTL 64 se 63 hua aur dono MAC addresses badal gaye. Is hop par naya Ethernet frame bana.

## 4 · Branch 3

### FRR/Linux practice — commands aur SSH settings

Yeh sirf blank practice router ki console ke liye misaal hai. Chalte hue router par paste na karein. Is mein FRR pehle se chal raha hai, Linux hostname br3-rtr hai, management IP configured hai aur Telnet service installed nahi hai. Lab ke startup wrapper aur approved config files pehle se available hon. /run/labadmin.pub mein client ki verified public key ho. Private key client par rahe. /run/step01 mein naye attempt ka banner aur lab/configs/br3-rtr/sshd.conf ki copy ho.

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


Upar wali practice mein /run/step01/banner mein woh text chahiye jo naye attempt ke liye decide hua ho. Purani banner file mein pehle attempt ka text hai. SSH config ka reference neeche hai.

```text
Port 22
HostKey /etc/ssh/step01
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no
PubkeyAuthentication yes
AllowUsers labadmin
DisableForwarding yes
X11Forwarding no
Banner /etc/frr/banner
```

### Result aur waqt

Independent run pending hai. Pehle se configured Branch 3 ka SSH test pass hua tha. Blank setup ka naya result, uska matlab aur duration abhi record nahi hue.
