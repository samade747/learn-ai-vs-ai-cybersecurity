"""Offline checks for the fixed Step 01 Ethernet fixtures, without packet libraries."""
from ipaddress import ip_address
from pathlib import Path
from struct import unpack

evidence = Path(__file__).resolve().parents[1] / "evidence"


def require(condition, name):
    if not condition:
        raise ValueError(name)


def frames(name, last):
    packets = {}
    with (evidence / name).open('rb') as capture:
        header = capture.read(24)
        require(header[:4] == bytes.fromhex('4d3cb2a1') and
                int.from_bytes(header[20:], 'little') == 1, 'Expected nanosecond LE Ethernet')
        for index in range(1, last + 1):
            _, _, length, original = unpack('<IIII', capture.read(16))
            require(14 <= length == original <= 262144, 'Invalid packet length')
            packets[index] = capture.read(length)
            require(len(packets[index]) == length, 'Truncated frame')
    return packets


def verify(lan, wan, dual):
    for frame, protocol in [(lan[3],17), (lan[4],17), (lan[5],6), (lan[23],1),
                            (wan[21],1), (wan[22],1), (lan[24],1)]:
        require(frame[12:15] == bytes.fromhex('080045') and frame[23] == protocol,
                'Unexpected IPv4 header')
    query, reply, syn = lan[3], lan[4], lan[5]
    require(query[26:34] == reply[30:34] + reply[26:30] and
            query[34:38] == reply[36:38] + reply[34:36] and
            query[42:44] == reply[42:44] and query[44] < 128 <= reply[44], 'DNS pair')
    question = b'\x03web\x07valmora\x03lab\x00\x00\x01\x00\x01'
    require(query[54:].startswith(question) and reply[54:].startswith(question), 'DNS name')
    answer = reply[54 + len(question):]
    require(answer[:6] == bytes.fromhex('c00c00010001') and answer[10:12] == b'\x00\x04', 'A record')
    require(answer[12:16] == syn[30:34] and syn[26:30] == query[26:30] and
            syn[47] == 2 and syn[36:38] == bytes.fromhex('01bb'), 'TCP SYN')
    # Match the same TCP conversation in both directions in this saved capture.
    reverse = syn[30:34] + syn[26:30] + syn[36:38] + syn[34:36]
    for number, flags, hello in [(6, 18, None), (7, 16, None), (8, 24, 1), (10, 24, 2)]:
        packet = lan[number]
        expected = reverse if number in (6, 10) else syn[26:38]
        require(packet[14] == 69 and packet[23] == 6 and packet[26:38] == expected
                and packet[47] == flags, f'TCP frame {number}')
        if hello:
            offset = 34 + 4 * (packet[46] >> 4)
            record = packet[offset:]
            require(offset >= 54 and len(record) >= 6 and record[0] == 22
                    and record[5] == hello, f'TLS frame {number}')
    for before, after, kind in [(lan[23],wan[21],8), (wan[22],lan[24],0)]:
        require(before[34] == kind and before[34:] == after[34:] and
                before[26:34] == after[26:34] and before[22] == after[22]+1 and
                before[:12] != after[:12], 'ICMP forwarding')
    require(lan[23][38:42] == lan[24][38:42] == bytes.fromhex('01d40001'), 'ICMP ID/seq')
    require(dual[2][12:14] == bytes.fromhex('86dd') and dual[2][20] == 58 and
            dual[2][54] == 135 and dual[2][38:54] == ip_address('ff02::1:ff00:1').packed,
            'IPv6 neighbor solicitation')
    require(dual[6][:6] == b'\xff'*6 and dual[6][12:14] == bytes.fromhex('0806'), 'ARP')
    return (f'Frames 3-5 | DNS responder {ip_address(reply[26:30])} | '
            f'A record {ip_address(answer[12:16])} | SYN {ip_address(syn[30:34])} port 443')


if __name__ == '__main__':
    print(verify(frames('first.pcap',24), frames('wan1.pcap',22), frames('dual.pcap',6)))
    print('PASS TCP handshake frames 5-7, TLS ClientHello 8 and ServerHello 10')
    print('PASS ICMP request and reply across HQ and WAN, IPv6 multicast and ARP broadcast')
