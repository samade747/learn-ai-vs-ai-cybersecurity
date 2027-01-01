# Step 01 | Fresh attempt ka review

AI-assisted study draft • Purane capture se verification • Naya practical pending

## 1. Banner ka faisla

**Option A** — “Authorized personnel only. Disconnect if you do not have permission.”

**Option B** — “Valmora Bank. Authorized personnel only. Disconnect if you do not have permission.”

Draft ke liye Option A ki wajah yeh hai ke login se pehle bhi warning parhi ja sakti hai. Is mein bank ka naam, router model, software version, IP address, admin ka naam aur contact details zahir nahi hote. Bina permission wale shakhs ko saaf hidayat milti hai ke connection band kare.

**Aitraaz** — Agar operator do organizations ke routers sambhalta ho to dono par ek hi warning dekh kar ghalat router chun sakta hai. Option B organization pehchanne mein madad karta hai. Dono surat mein trusted inventory se SSH host key milani chahiye kyunke banner copy ho sakta hai. Agar legal team naam shamil karna lazmi kare to wording badalni hogi.

Yeh dono AI ki misaalein hain. Naye attempt mein apna faisla aur wajah khud likhein. Purani approval ka record barqarar rahega.

## 2. Assessment ka sample jawab

“Frame 6 tak TLS handshake mukammal tha” ghalat hai. Capture mein yeh tarteeb hai.

| first.tsv frame | Packet | Matlab |
|---|---|---|
| 5 | Client 37956 → server 443, SYN | Client ne TCP connection maanga. |
| 6 | Server 443 → client 37956, SYN-ACK | Server ne TCP request ka jawab diya. |
| 7 | Client → server, ACK | TCP handshake mukammal hua. |
| 8 | Client Hello | Is connection ka pehla TLS handshake message yahan dikha. |
| 10 | Server Hello | Server ne TLS negotiation ka jawab diya. |

Frame 8 se pata chalta hai ke frame 6 par TLS mukammal nahi hua tha. Sirf port 443 dekh kar encryption ki kamyabi sabit nahi hoti. Alag HTTPS test mein HTTP 200 aur certificate verification result 0 mila.

**Local observer** — Jis ko yeh traffic nazar aaye woh MAC, IP, port, timing aur is capture mein Client Hello ka naam web.valmora.lab dekh sakta hai. TLS keys ke baghair encrypted HTTPS ka matn aam tor par nahi parh sakta. Router management ke liye SSH commands ko encrypt karta hai. Verified host key se router ki pehchan hoti hai. Telnet mein commands plain text hoti hain.

## 3. Reflection ki misaal

Yeh sirf misaal hai. Apne tajurbe ke mutabiq teen lines khud likhein.

- Maine seekha ke TCP connection banne ke baad TLS negotiation alag hoti hai.
- Mujhe pehle port 443 aur secure session ka farq samajhne mein mushkil hui. Frames 6, 7 aur 8 ko tarteeb se dekh kar samajh aaya ke har packet kya sabit karta hai.
- Agli baar main bina hints ke doosre capture mein TCP handshake aur pehla TLS message pehchanunga.

## 4. Branch 3 ki practice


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

## 5. Fresh attempt ka record

1. AI aur draft band kar ke apna banner decision likhein. Course ke mutabiq nayi implementation se pehle sirf apne decision wali NOTES.md ka local commit GitHub Desktop se karein. Existing repo mein doosre steps ki files bhi staged hain. Sab ko ek saath commit na karein.
2. Purane attempt ko record mein rehne dein. Naya decision purane kaam ki tareekh nahi badalta. Fresh attempt ki acceptance grader tay karega.
3. Blank Branch 3 par independent run ke liye apni commands dein. Run ke baad output ka matlab aur guzra waqt khud likhein. Password ya private key share na karein.
4. Apni packet correction aur reflection alag se record karein. Draft approval se independent assessment complete nahi hoti.

Is review ke liye purane packets check hue aur practice shell ki syntax check hui. Naya banner apply nahi hua. Live router reset nahi hua.
