# Step 01 | AI-assisted review

## 1. Reflection ka draft

Yeh misaal hai. Apni mushkil aur tajurba khud likhein.

- Maine seekha ke DNS jawab bhejne wale ka IP aur jawab mein diya gaya web server ka IP alag ho sakte hain.
- Mujhe pehle dono IP ka farq samajhne mein mushkil hui. Frame 4 ka source aur A record, phir frame 5 ka destination milaya to farq samajh aaya.
- Agli baar main bina hints ke Branch 3 par SSH configure karne aur saved settings check karne ki practice karunga.

## 2. Packet correction ka draft

Is capture mein DNS aur HTTPS ke liye alag IP istemal hue. Frame 4 mein DNS jawab 10.66.239.1 se aaya. Jawab ke A record mein web.valmora.lab ka IP 10.66.240.58 tha. Frame 5 mein client ne 10.66.240.58 ke TCP port 443 par SYN bheja. Dono frames mila kar ek hi IP wala daawa ghalat sabit hota hai.

SYN se sirf connection ki koshish ka pata chalta hai. [HTTPS test](evidence/original-path.txt) mein 200 mila. Lab mein curl ko IP alag se diya gaya tha, is liye capture se yeh sabit nahi hota ke curl ne DNS jawab khud istemal kiya.

[Packet check](evidence/frame-check.txt) · [Raw capture](evidence/first.pcap)

## 3. Branch 3 ki verification

Maujooda router par FRR hostname br3-rtr tha. FRR aur SSH config ke syntax tests pass hue. Labadmin ke naam se SSH key login hua. Telnet refuse hua. Saved FRR, SSH aur banner files repo se match huin.

[Practice commands](Step01-Review-Roman-Urdu.md) · [Verification script](lab12/recheck.py)

Router reset nahi kiya gaya. Blank setup ke liye learner ki apni commands, result ki tashreeh aur waqt abhi baqi hain.

## 4. Banner decision

Dono local repos ki available Git history mein Step 01 ke NOTES.md ya Branch 3 banner ka pehle ka commit nahi mila. Generic warning ki approval setup ke baad mili. Existing approval [NOTES.md](NOTES.md) mein darj hai. Aaj ka commit pehle ke faisle ka saboot nahi ban sakta.
