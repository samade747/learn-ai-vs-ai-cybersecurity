#!/bin/bash
set -eu
h(){ docker exec clab-valmora-hq-rtr "$@"; }
c(){ docker exec clab-valmora-br1-staff1 "$@"; }
s(){ docker exec clab-valmora-hq-staff1 "$@"; }
c sh -ec 'umask 077; openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=web.valmora.lab -addext subjectAltName=DNS:web.valmora.lab -keyout /tmp/branchkey -out /tmp/branchcert 2>/dev/null'
c cat /tmp/branchcert | docker exec -i clab-valmora-hq-staff1 sh -c 'cat >/tmp/branchcert'
docker exec -d clab-valmora-br1-staff1 timeout 40 openssl s_server -accept 10.66.240.58:443 -cert /tmp/branchcert -key /tmp/branchkey -www -quiet
docker exec -d clab-valmora-hq-rtr timeout 40 dnsmasq -k --no-hosts --no-resolv --bind-interfaces --listen-address=10.66.239.1 --port=5354 --address=/web.valmora.lab/10.66.240.58
for int in stafflan wan1; do
 docker exec -d clab-valmora-hq-rtr dumpcap -i "$int" -a duration:30 -P -w /tmp/$int.pcap -f 'icmp or port 5354 or port 443'
done
sleep 2
ip=$(s dig +tries=1 +time=3 +short @10.66.239.1 -p 5354 web.valmora.lab A)
echo "DNS result $ip"
test "$ip" = 10.66.240.58
s curl --noproxy '*' --max-time 5 --cacert /tmp/branchcert --resolve web.valmora.lab:443:$ip -sS -o /dev/null -w 'HTTPS=%{http_code} verify=%{ssl_verify_result}\n' https://web.valmora.lab
s ping -c5 -W1 "$ip"
c ping -c3 -W1 10.66.239.3
sleep 25
for int in stafflan wan1; do
 docker cp clab-valmora-hq-rtr:/tmp/$int.pcap evidence/$int.pcap
 h tshark -nr /tmp/$int.pcap -d udp.port==5354,dns -T fields -e frame.number -e eth.src -e eth.dst -e ip.src -e ip.dst -e ip.ttl -e _ws.col.Protocol -e _ws.col.Info > evidence/$int.tsv
done
