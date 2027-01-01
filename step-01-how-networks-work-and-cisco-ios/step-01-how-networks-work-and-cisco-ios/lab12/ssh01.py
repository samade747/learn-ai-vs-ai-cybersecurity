import subprocess as sp,secrets,os,pathlib,concurrent.futures
P=pathlib.Path
os.umask(0o077)
sec=P('../lab/secrets/step01');sec.mkdir(exist_ok=True,parents=True)
def run(n,cmd,data=None):
 return sp.check_output(['docker','exec','-i','clab-valmora-'+n,'sh','-ec',cmd],input=data)
def setup(n):
 client={'hq-rtr':'hq-admin','br1-rtr':'br1-staff1','br2-rtr':'br2-staff1','br3-rtr':'br3-staff1'}[n]
 iface='eth1' if n=='hq-rtr' else 'eth2'
 folder=P('../../val12/configs')/n
 pwd=sec/(n+'.pwd')
 if not pwd.exists():pwd.write_text(secrets.token_urlsafe(32))
 run(n,'id labadmin >/dev/null 2>&1 || adduser -D -s /bin/sh labadmin; addgroup labadmin frrvty >/dev/null; chpasswd',b'labadmin:'+pwd.read_bytes()+b'\n')
 run(client,'umask 077; test -f /tmp/lab01 || ssh-keygen -q -t ed25519 -N "" -f /tmp/lab01; cat /tmp/lab01.pub')
 pub=run(client,'cat /tmp/lab01.pub')
 run(n,'umask 077; mkdir -p /home/labadmin/.ssh; cat > /home/labadmin/.ssh/authorized_keys; chown -R labadmin:labadmin /home/labadmin/.ssh; test -f /etc/ssh/step01 || ssh-keygen -q -t ed25519 -N "" -f /etc/ssh/step01',pub)
 config='''Port 22
HostKey /etc/ssh/step01
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no
PubkeyAuthentication yes
AllowUsers labadmin
DisableForwarding yes
X11Forwarding no
'''
 (folder/'banner').write_text('Authorized access only. Unauthorized access is prohibited.\n')
 (P('../lab/configs')/n/'banner').write_bytes((folder/'banner').read_bytes())
 config+='Banner /etc/frr/banner\n'
 (folder/'sshd.conf').write_text(config)
 run(n,'mkdir -p /run/sshd; /usr/sbin/sshd -t -f /etc/frr/sshd.conf; if ! test -e /usr/lib/frr/docker-start.orig; then cp /usr/lib/frr/docker-start /usr/lib/frr/docker-start.orig; fi')
 wrapper='''#!/bin/sh
mkdir -p /run/sshd
/usr/sbin/sshd -f /etc/frr/sshd.conf
exec /usr/lib/frr/docker-start.orig
'''
 run(n,'cat >/usr/lib/frr/docker-start; chmod 755 /usr/lib/frr/docker-start',wrapper.encode())
 run(n,"vtysh -c 'configure terminal' -c 'hostname "+n+"' -c end -c 'write memory'; if [ -s /var/run/sshd.pid ]; then kill -HUP $(cat /var/run/sshd.pid); else /usr/sbin/sshd -f /etc/frr/sshd.conf; fi")
 for file in ['frr.conf','sshd.conf']:
  (P('../lab/configs')/n/file).write_bytes(run(n,'cat /etc/frr/'+file))
 print(n,'saved')
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(3) as pool:list(pool.map(setup,['hq-rtr','br1-rtr','br2-rtr','br3-rtr']))
