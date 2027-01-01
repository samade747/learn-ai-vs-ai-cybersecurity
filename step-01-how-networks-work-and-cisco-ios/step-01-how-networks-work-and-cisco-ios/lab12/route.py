"""Restore isolated links on the existing 12-node lab. No external interface or default route."""
import subprocess as sp, concurrent.futures as cf
prefix='clab-valmora-'
def docker(*args):
 return sp.check_output(['docker',*args],text=True).strip()
def run(n,*args):return docker('exec',prefix+n,*args)
sw,h,b,c,s,a='hq-sw1','hq-rtr','br1-rtr','br1-staff1','hq-staff1','hq-admin'
links=[(sw,'pstaff',s,'uplink'),(sw,'prouter',h,'stafflan'),(sw,'padmin',a,'uplink'),(h,'wan1',b,'wanhq'),(b,'stafflan',c,'uplink')]
def pair(link):
 n,x,m,y=link
 if not run(n,'sh','-c',f'test ! -d /sys/class/net/{x} || echo present'):
  docker('run','--rm','--network','container:'+prefix+n,'--pid','container:'+prefix+m,'--cap-add','NET_ADMIN','--entrypoint','ip','valmora/switch:2027.03','link','add',x,'type','veth','peer','name',y,'netns','1')
 for node,dev in [(n,x),(m,y)]:
  if node==sw:run(node,'ip','link','set',dev,'master','br01')
  run(node,'ip','link','set',dev,'up')
def addr(n,dev):
 return run(n,'ip','-4','-o','addr','show','dev',dev).split()[3].split('/')[0]
def restore():
 for n in [sw,h,b,c,s,a]:
  assert docker('inspect','-f','{{index .Config.Labels "step00"}}',prefix+n)=='val12'
  assert not run(n,'ip','route','show','default')
 run(sw,'sh','-ec','test -d /sys/class/net/br01 || ip link add br01 type bridge; ip link set br01 up')
 with cf.ThreadPoolExecutor(3) as pool:list(pool.map(pair,links))
 H,W,B,G,C,S,A=[addr(*x) for x in [(h,'eth1'),(h,'eth2'),(b,'eth1'),(b,'eth2'),(c,'eth1'),(s,'eth1'),(a,'eth1')]]
 print('HQ staff, admin, gateway, WAN, BR1 WAN, gateway, staff:',S,A,H,W,B,G,C,flush=True)
 assert [S,H,W,B,G,C]==['10.66.239.3','10.66.239.1','10.66.240.34','10.66.240.33','10.66.240.57','10.66.240.58']
 def route(n,dst,dev,src,via=None):
  run(n,'ip','route','replace',dst,*(['via',via] if via else []),'dev',dev,'src',src)
 run(b,'ip','-6','addr','replace','fd66:1::1/64','dev','eth2')
 run(c,'ip','-6','addr','replace','fd66:1::2/64','dev','eth1')
 for n,ip in [(s,S),(a,A)]:
  route(n,H,'uplink',ip);route(h,ip,'stafflan',H)
  route(n,'10.66.240.56/29','uplink',ip,H)
 route(h,B,'wan1',W);route(b,W,'wanhq',B)
 route(b,C,'stafflan',G);route(c,G,'uplink',C)
 route(h,'10.66.240.56/29','wan1',H,B)
 route(b,'10.66.239.0/24','wanhq',G,W)
 route(c,'10.66.239.0/24','uplink',C,G)
 for n,ip in [(s,C),(h,C),(b,C),(c,S),(b,S),(h,S)]:
  print(n,run(n,'ip','route','get',ip).splitlines()[0])
 for n,ip in [(s,C),(a,C),(h,C),(c,S)]:
  print(n,run(n,'ping','-c','3','-i','0.3','-W','1',ip))
if __name__=='__main__':restore()
