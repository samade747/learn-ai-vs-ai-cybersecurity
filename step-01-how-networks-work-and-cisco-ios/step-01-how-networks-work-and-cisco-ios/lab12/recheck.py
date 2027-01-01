"""Verify existing Step 01 links and management without changing router configs."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess

root = Path(__file__).resolve().parents[2]
routers = [('hq', 'hq-admin', '10.66.239.1'), ('br1', 'br1-staff1', '10.66.240.57'),
           ('br2', 'br2-staff1', '10.66.240.66'), ('br3', 'br3-staff1', '10.66.240.73')]


def run(node, *args):
    return subprocess.run(['docker', 'exec', 'clab-valmora-' + node, *args],
                          capture_output=True, check=True, timeout=12).stdout


def verify(row):
    site, client, ip = row
    router = site + '-rtr'
    for filename in ['banner', 'sshd.conf', 'frr.conf']:
        if run(router, 'cat', '/etc/frr/' + filename) != (root/'lab/configs'/router/filename).read_bytes():
            raise ValueError(f'{router} {filename} differs from saved file')
    settings = run(router, 'sshd', '-T', '-f', '/etc/frr/sshd.conf').splitlines()
    for setting in [b'passwordauthentication no', b'permitrootlogin no', b'kbdinteractiveauthentication no',
                    b'pubkeyauthentication yes', b'allowusers labadmin']:
        if setting not in settings:
            raise ValueError(f'{router} unexpected SSH settings')
    identity = run(client, 'ssh', '-o', 'ConnectTimeout=4', '-o', 'BatchMode=yes',
                   '-o', 'StrictHostKeyChecking=yes', '-o', 'UpdateHostKeys=no',
                   '-o', 'UserKnownHostsFile=/tmp/known01', '-i', '/tmp/lab01',
                   'labadmin@' + ip, 'id -un; hostname')
    if identity.split() != [b'labadmin', router.encode()]:
        raise ValueError(f'{router} unexpected login identity')
    result = run(client, 'sh', '-c', f"if timeout 3 bash -c 'echo >/dev/tcp/{ip}/23' 2>&1; then exit 1; fi")
    if b'Connection refused' not in result:
        raise ValueError(f'{router} no explicit Telnet refusal')
    return f'PASS {router} saved files match, SSH key login and hostname verified, Telnet refused'


if __name__ == '__main__':
    for client, target in [('hq-staff1', '10.66.240.58'), ('br1-staff1', '10.66.239.3')]:
        out = run(client, 'ping', '-c', '3', '-W', '2', target)
        if b', 0% packet loss' not in out:
            raise ValueError('Packet loss on ' + client)
        print(f'PASS {client} to {target} 3/3 replies')
    with ThreadPoolExecutor(4) as pool:
        for line in pool.map(verify, routers):
            print(line)
