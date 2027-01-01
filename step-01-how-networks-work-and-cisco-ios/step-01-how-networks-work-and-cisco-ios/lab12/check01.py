from ssh01 import *
def check(n):
 client={'hq-rtr':'hq-admin','br1-rtr':'br1-staff1','br2-rtr':'br2-staff1','br3-rtr':'br3-staff1'}[n]
 addr=run(n,"ip -4 -o addr show dev "+('eth1' if n=='hq-rtr' else 'eth2')).split()[3].split(b'/')[0].decode()
 pub=run(n,'cat /etc/ssh/step01.pub')
 run(client,'cat >/tmp/known01',addr.encode()+b' '+pub)
 out=run(client,'ssh -o ConnectTimeout=4 -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/tmp/known01 -i /tmp/lab01 labadmin@'+addr+' "id -un; hostname"')
 assert out.split()==[b'labadmin',n.encode()],out
 tel=run(client,"if timeout 3 bash -c 'echo >/dev/tcp/"+addr+"/23' 2>&1; then exit 1; fi")
 assert b'Connection refused' in tel,tel
 for f in ['frr.conf','sshd.conf']:
  (P('../lab/configs')/n/f).write_bytes(run(n,'cat /etc/frr/'+f))
 assert b'passwordauthentication no' in run(n,'sshd -T -f /etc/frr/sshd.conf')
 assert b'permitrootlogin no' in run(n,'sshd -T -f /etc/frr/sshd.conf')
 print(n,addr,'SSH key login labadmin verified, pinned host key, Telnet connection refused')
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(3) as pool:list(pool.map(check,['hq-rtr','br1-rtr','br2-rtr','br3-rtr']))
