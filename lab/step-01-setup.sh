#!/usr/bin/env bash
# Temporary settings for step 1, so that its capture and its SSH tests have something to run on.
# Usage: lab/step-01-setup.sh   (after lab/up.sh --servers; safe to run again, for example after a restart)
#
# The lab starts blank: you design the real addresses (step 2), routes (step 5) and DNS (step 6) yourself.
# So nothing here is saved in lab/configs/, and the next lab/up.sh starts blank again.
set -euo pipefail

running=$(docker ps --format '{{.Names}}')
for d in hq-rtr br1-rtr br2-rtr br3-rtr hq-admin hq-staff1 br1-staff1 web; do
  grep -qx "clab-valmora-$d" <<<"$running" || { echo "$d isn't running. Start the lab first: lab/up.sh --servers"; exit 1; }
done
on() { docker exec "clab-valmora-$1" sh -ec "$2"; }

# Addresses and routes, all inside 10.66.0.0/16. The web server has its own subnet, so its traffic passes hq-rtr.
# hq-rtr sends no redirects: they would tell the desktop to skip the router and use the switch.
on hq-rtr 'sysctl -qw net.ipv4.conf.all.send_redirects=0 net.ipv4.conf.eth1.send_redirects=0
  ip addr replace 10.66.1.1/24 dev eth1
  ip addr replace 10.66.2.1/24 dev eth1
  ip addr replace 10.66.255.1/30 dev eth2
  ip addr replace 10.66.255.5/30 dev eth3
  ip addr replace 10.66.255.9/30 dev eth4
  ip route replace 10.66.101.0/24 via 10.66.255.2'
on br1-rtr 'ip addr replace 10.66.255.2/30 dev eth1
  ip addr replace 10.66.101.1/24 dev eth2
  ip route replace 10.66.0.0/16 via 10.66.255.1'
on br2-rtr 'ip addr replace 10.66.255.6/30 dev eth1; ip route replace 10.66.0.0/16 via 10.66.255.5'
on br3-rtr 'ip addr replace 10.66.255.10/30 dev eth1; ip route replace 10.66.0.0/16 via 10.66.255.9'
on hq-admin 'ip addr replace 10.66.1.20/24 dev eth1; ip route replace default via 10.66.1.1'
on hq-staff1 'ip addr replace 10.66.1.10/24 dev eth1; ip route replace default via 10.66.1.1
  echo "nameserver 10.66.1.1" > /etc/resolv.conf'
on br1-staff1 'ip addr replace 10.66.101.10/24 dev eth1; ip route replace default via 10.66.101.1'
on web 'ip addr replace 10.66.2.10/24 dev eth1; ip route replace default via 10.66.2.1'

# DNS: hq-rtr answers for one name, and only on its staff side
on hq-rtr 'pgrep -x dnsmasq >/dev/null || dnsmasq --no-resolv --no-hosts --bind-interfaces \
  --listen-address=10.66.1.1 --local=/valmora.lab/ --host-record=web.valmora.lab,10.66.2.10'

# HTTPS: a test certificate that only hq-staff1 trusts, made once. The key goes straight to the web server, never printed.
# The last step leaves a marker, so a run that stopped half way is done again from the start.
if ! docker exec clab-valmora-web test -e /etc/nginx/step-01-ready; then
  on hq-staff1 'cd /root
    openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj /CN=web.valmora.lab \
      -addext subjectAltName=DNS:web.valmora.lab -keyout web.key -out web.crt 2>/dev/null
    cp web.crt /usr/local/share/ca-certificates/step-01-web.crt
    update-ca-certificates --fresh >/dev/null 2>&1'
  on hq-staff1 'cat /root/web.key /root/web.crt; rm /root/web.key' \
    | docker exec -i clab-valmora-web sh -ec 'umask 077; cat > /etc/nginx/step-01-web.pem'
  docker exec -i clab-valmora-web sh -ec 'cat > /etc/nginx/conf.d/step-01-https.conf; nginx -t -q; nginx -s reload 2>/dev/null; touch /etc/nginx/step-01-ready' <<'NGINX'
server {
  listen 443 ssl;
  server_name web.valmora.lab;
  ssl_certificate     /etc/nginx/step-01-web.pem;
  ssl_certificate_key /etc/nginx/step-01-web.pem;
  root /usr/share/nginx/html;
}
NGINX
fi

echo "Checking:"
on hq-staff1 '[ "$(dig +short web.valmora.lab)" = 10.66.2.10 ] || { echo "  web.valmora.lab has no address"; exit 1; }
  echo "  DNS    web.valmora.lab is 10.66.2.10"
  curl -sS --max-time 10 --retry 3 --retry-connrefused -o /dev/null -w "  HTTPS  the home page answers with status %{http_code}\n" https://web.valmora.lab/
  ping -q -c 1 -W 2 10.66.101.10 >/dev/null || { echo "  br1-staff1 does not answer"; exit 1; }
  echo "  ping   br1-staff1 answers hq-staff1"'
on hq-admin 'for r in 10.66.1.1 10.66.255.2 10.66.255.6 10.66.255.10; do
    ping -q -c 1 -W 2 $r >/dev/null || { echo "  the router at $r does not answer"; exit 1; }
  done
  echo "  ping   all four routers answer hq-admin"'

cat <<EOF

Ready for step 1. All of this is temporary: the next lab/up.sh starts blank again.

  hq-staff1  10.66.1.10     web         10.66.2.10  (https://web.valmora.lab)
  hq-admin   10.66.1.20     br1-staff1  10.66.101.10
  hq-rtr     10.66.1.1      br1-rtr     10.66.255.2
  br2-rtr    10.66.255.6    br3-rtr     10.66.255.10

Web traffic goes in and out of hq-rtr's eth1, so a capture there shows each of its packets twice.
To see each packet once, capture with this filter: ether host $(on hq-staff1 'cat /sys/class/net/eth1/address')
EOF
