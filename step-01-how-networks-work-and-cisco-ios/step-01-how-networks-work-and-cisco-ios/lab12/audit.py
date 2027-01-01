"""Check recorded Step 01 evidence offline. No device changes."""
from pathlib import Path
import hashlib
E=Path(__file__).resolve().parents[1]/'evidence'
def read(name):return (E/name).read_text()
def frames(name):return [line.split('\t') for line in read(name).splitlines()]
lan=frames('first.tsv')
wan=frames('wan1.tsv')
assert (E/'first.pcap').read_bytes()==(E/'stafflan.pcap').read_bytes()
assert 'web.valmora.lab A 10.66.240.58' in lan[3][-1]
for i,s in [(4,'[SYN]'),(5,'[SYN, ACK]'),(6,'[ACK]'),(7,'Client Hello'),(9,'Server Hello')]:
 assert s in lan[i][-1]
assert 'HTTPS=200 verify=0' in read('original-path.txt')
for a,b in [(lan[22],wan[20]),(wan[21],lan[23])]:
 assert a[3:5]==b[3:5] and a[1:3]!=b[1:3] and int(a[5])==int(b[5])+1
 assert all('id=0x01d4, seq=1/' in f[-1] for f in [a,b])
assert read('original-path.txt').count(', 0% packet loss')==2
assert 'ff02::1:ff00:1' in frames('dual.tsv')[1]
assert read('isolation.txt').count('external routes unreachable')==12
assert read('br1-before.txt')==read('br1-after.txt')
for row in read('br1-after.txt').splitlines():
 if '/etc/frr/' in row:
  digest,path=row.split()
  local=E.parents[1]/'lab/configs/br1-rtr'/Path(path).name
  assert hashlib.sha256(local.read_bytes()).hexdigest()==digest
assert read('restart-ssh.txt').count('Telnet connection refused')==4
print('Recorded evidence passed: DNS, TLS, ICMP both directions, IPv6 NDP, 12 isolation records, BR1 hashes, four management checks.')
