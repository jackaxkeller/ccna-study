// Original practice questions written for this site; none come from real exams.
// ?domain|video number|question~exhibit, then +correct|why and -wrong|why. Ids come from position: add new questions at the END.
window.EXAM_TEXT = String.raw`?1|1|A company wants one device that separates its LAN from the internet and forwards traffic between the two networks. Which device is designed for this?
+Router|A router connects different networks and forwards packets between them.
-Layer 2 switch|A Layer 2 switch only forwards frames within the same network.
-Access point|An access point connects wireless devices to a LAN; it doesn't join separate networks.
-Hub|A hub just repeats signals to every port and makes no forwarding decisions.
?1|1|What can a next-generation firewall do that a basic packet filter cannot?
+Identify the application that is generating traffic|Application awareness is a defining feature of next-generation firewalls.
-Block traffic by source IP address|A basic packet filter already does this.
-Permit traffic by destination port|Port filtering is also a basic function.
-Apply rules in order from top to bottom|Ordered rules exist in simple filters and ACLs too.
?1|4|A link between two buildings 5 km apart must run at 10 Gbps. Which cable is the best choice?
+Single-mode fiber|Its narrow core carries light for many kilometers.
-Multimode fiber|Multimode reaches only hundreds of meters at 10 Gbps.
-Category 6a UTP|Copper Ethernet is limited to 100 meters.
-Coaxial cable|Coax isn't used for modern Ethernet links between buildings.
?1|4|What is the maximum length of a 1000BASE-T cable run?
+100 meters|This is the limit for Ethernet over twisted-pair copper.
-55 meters|This is the limit for 10GBASE-T on Category 6, not for Gigabit.
-185 meters|This was the limit of old 10BASE2 coaxial Ethernet.
-550 meters|This is a typical limit for Gigabit over multimode fiber.
?1|16|A switch port shows many late collisions, and the PC's adapter is fixed at full duplex. What is the most likely cause?
+The switch port is running at half duplex|A duplex mismatch causes late collisions on the half-duplex side.
-The port is in the wrong VLAN|A wrong VLAN blocks communication but doesn't create collisions.
-The PC has a duplicate IP address|That is a Layer 3 problem and causes no collisions.
-The switch's MAC address table is full|A full table causes flooding, not late collisions.
?1|16|Which interface counter most directly suggests a damaged cable or electrical interference?
+CRC errors|CRC errors mean frames arrived corrupted.
-Runts blocked by STP|STP doesn't count or block runts.
-Output drops|These usually mean congestion on the outgoing link.
-Broadcasts received|Broadcasts are normal traffic.
?1|61|Which statement correctly compares TCP and UDP?
+TCP retransmits lost segments; UDP does not|TCP tracks data with sequence numbers and acknowledgments.
-UDP uses a three-way handshake; TCP does not|It is the other way around.
-TCP has a smaller header than UDP|TCP's header is at least 20 bytes; UDP's is 8.
-UDP guarantees packets arrive in order|UDP provides no ordering.
?1|61|Which sequence opens a TCP connection?
+SYN, SYN-ACK, ACK|The client asks, the server agrees and asks back, and the client confirms.
-SYN, ACK, SYN-ACK|The server's combined SYN-ACK comes second, not last.
-ACK, SYN, FIN|FIN is for closing a connection.
-Discover, Offer, Request|These are DHCP messages.
?1|61|Which two applications normally use UDP? (Choose two.)
+TFTP|TFTP uses UDP port 69.
+SNMP|SNMP uses UDP ports 161 and 162.
-SSH|SSH uses TCP port 22.
-Telnet|Telnet uses TCP port 23.
-SMTP|SMTP uses TCP port 25.
?1|13|Which address is a private IPv4 address?
+172.20.14.9|172.16.0.0 to 172.31.255.255 is private.
-172.32.14.9|This is just past the private range, which ends at 172.31.255.255.
-192.169.1.9|Only 192.168.0.0/16 is private.
-11.0.0.9|Only 10.0.0.0/8 is private in that area.
?1|25|How many usable host addresses are in 10.4.8.0/23?
+510|A /23 has 9 host bits: 512 − 2 = 510.
-254|That is a /24.
-512|This is the total before removing the network and broadcast addresses.
-1022|That is a /22.
?1|26|What is the broadcast address of the subnet that contains 172.16.45.14/20?
+172.16.47.255|Blocks go up by 16 in the third octet: 32 to 47.
-172.16.45.255|This would be right for a /24.
-172.16.63.255|This is the end of the next block, 48 to 63.
-172.16.32.255|32 is where the block starts, but it runs through 47.
?1|27|A subnet must support 28 hosts and waste as few addresses as possible. Which mask fits?
+255.255.255.224|A /27 gives 30 usable addresses.
-255.255.255.240|A /28 gives only 14.
-255.255.255.192|A /26 gives 62, which wastes more than needed.
-255.255.255.248|A /29 gives only 6.
?1|28|Which subnet can follow 192.168.8.64/27 without a gap or overlap?
+192.168.8.96/27|192.168.8.64/27 ends at .95, so the next starts at .96.
-192.168.8.80/28|.80 is inside the first subnet.
-192.168.8.90/27|.90 is inside the first subnet and isn't a valid /27 network address.
-192.168.8.128/27|This is valid but leaves .96 to .127 unused.
?1|65|Which IPv6 address is a link-local address?
+fe80::1c2b:4dff:fe11:2233|Link-local addresses start with FE80.
-fd12:3456:789a::1|FD addresses are unique local (private).
-2001:db8:12::1|This is in the global unicast range (reserved for documentation).
-ff02::1|FF addresses are multicast.
?1|63|Which is a valid shortened form of 2001:0db8:0000:0000:0a00:0000:0000:0001?
+2001:db8::a00:0:0:1|One zero run is replaced by ::, and leading zeros are removed.
-2001:db8::a00::1|:: can appear only once.
-2001:db8::a:0:0:1|0a00 shortens to a00. Trailing zeros can't be removed.
-2001:db8:a00::1|This drops two zero groups without showing them, giving a different address.
?1|65|What does the modified EUI-64 process insert into the middle of a MAC address?
+FFFE|FFFE goes in the middle, and the 7th bit is flipped.
-FE80|FE80 is the link-local prefix.
-FF02|FF02 begins link-local multicast addresses.
-0000|Zeros would not follow the EUI-64 format.
?1|65|Which address type identifies the nearest of several devices that share one address?
+Anycast|Routing delivers the packet to the closest device with that address.
-Multicast|Multicast delivers to every member of a group.
-Broadcast|Broadcast reaches everyone, and IPv6 doesn't have it.
-Link-local|Link-local describes how far an address reaches, not sharing.
?1|14|A Windows PC has the address 169.254.10.8. What does this show?
+It did not receive an address from a DHCP server|Windows assigns itself a 169.254.x.x address when DHCP fails.
-It received a public address from the ISP|169.254.0.0/16 is link-local, not public.
-Its DNS server is unreachable|DNS problems don't change the IP address.
-It has a statically assigned gateway|A gateway setting has nothing to do with this range.
?1|10|A switch receives a frame whose destination MAC address is not in its table. What does it do?
+Floods it out of all other ports in the same VLAN|This gives the unknown destination a chance to receive it.
-Drops it|Routers drop packets with no route; switches flood unknown frames.
-Sends an ARP request for the address|ARP is sent by hosts and routers that need a MAC for an IP.
-Sends it to the default gateway only|A Layer 2 switch doesn't forward frames by gateway.
?1|10|Which field does a switch read to build its MAC address table?
+Source MAC address|It links the sender's MAC to the port the frame came in on.
-Destination MAC address|This is used to forward the frame, not to learn.
-Source IP address|A Layer 2 switch doesn't use IP addresses to learn.
-Frame check sequence|The FCS detects errors.
?1|105|In which design does every access switch connect to every switch in the layer above it, in a data center?
+Spine-leaf|Each leaf connects to each spine, giving a predictable path between servers.
-Collapsed core|This combines core and distribution in a smaller campus.
-Three-tier campus|This uses access, distribution and core layers for offices.
-Hub and spoke|This is a WAN design with one central site.
?1|105|A small campus has two switches doing both core and distribution work. What is this called?
+Two-tier (collapsed core)|Combining the two layers leaves two tiers.
-Three-tier|Three-tier keeps core and distribution separate.
-Spine-leaf|This is a data center design.
-Full mesh|Full mesh describes every device connecting to every other.
?1|109|Which hypervisor type runs directly on the server hardware?
+Type 1|Also called bare-metal. It is usual in data centers.
-Type 2|Type 2 runs on top of a normal operating system.
-Container engine|A container engine shares the host OS kernel and isn't a hypervisor.
-Virtual switch|A virtual switch connects VMs; it doesn't run them.
?1|111|What does VRF let one router do?
+Keep several separate routing tables|Each VRF is isolated, so even overlapping addresses work.
-Share one IP address between two routers|That describes HSRP or VRRP.
-Bundle several links into one|That is EtherChannel.
-Encrypt traffic between two sites|That is a VPN using IPsec.
?1|113|Three access points near each other use 2.4 GHz in the US. Which channels avoid overlap?
+1, 6 and 11|These are far enough apart not to overlap.
-1, 5 and 9|Channels need to be 5 apart; these overlap.
-2, 4 and 6|These overlap heavily.
-6, 7 and 8|Neighboring channels overlap almost completely.
?1|113|Which name do users see when they choose a Wi-Fi network?
+SSID|The SSID is the readable network name.
-BSSID|The BSSID is the MAC address of an access point's radio.
-ESS|An ESS is a group of access points sharing an SSID.
-RSSI|RSSI measures signal strength.
?1|14|Exhibit: every PC in this office should be in 192.168.1.0/24. This one gets no reply when it pings its gateway. Which setting is wrong?~IPv4 Address . . . : 192.168.1.25\nSubnet Mask  . . . : 255.255.255.240\nDefault Gateway  . : 192.168.1.1\nDNS Servers  . . . : 8.8.8.8
+The subnet mask|With a /28 mask, the PC thinks its network is only .16 to .31, so 192.168.1.1 seems to be somewhere else.
-The IP address|192.168.1.25 is a valid host in 192.168.1.0/24.
-The default gateway|192.168.1.1 is a valid address in the office network.
-The DNS server|DNS isn't used when pinging an IP address.
?2|29|Which commands place an access port in VLAN 30?
+switchport mode access, then switchport access vlan 30|The first fixes the port type; the second sets the VLAN.
-switchport mode trunk, then switchport trunk allowed vlan 30|This makes a trunk that carries VLAN 30 tagged.
-vlan 30, then name access|This only creates and names a VLAN.
-switchport voice vlan 30|This sets the VLAN for an IP phone.
?2|29|Two PCs on the same switch are in VLAN 10 and VLAN 20. What do they need to communicate?
+A device that routes between the VLANs|VLANs are separate networks, so a router or Layer 3 switch is required.
-A crossover cable between them|Cabling doesn't join VLANs through the switch.
-The same native VLAN|Native VLANs only matter on trunks.
-A trunk port to each PC|PCs normally use access ports, and a trunk doesn't route.
?2|31|What does an 802.1Q tag add to a frame?
+The VLAN ID|A 4-byte tag carries the VLAN number and priority bits.
-The destination IP address|That is in the IP header.
-The switch's root priority|That is in STP's BPDUs.
-A new source MAC address|Tagging leaves the MAC addresses unchanged.
?2|31|Exhibit: SW1 and SW2 are joined by a trunk. Users in VLAN 20 can't reach each other across it, but VLAN 10 works. What is the cause?~SW1# show interfaces trunk\nPort   Mode  Encapsulation  Status    Native vlan\nGi0/1  on    802.1q         trunking  99\n\nPort   Vlans allowed on trunk\nGi0/1  10,99
+VLAN 20 is not allowed on the trunk|The allowed list has only 10 and 99.
-The native VLAN should be 20|The native VLAN doesn't have to match a user VLAN.
-The trunk is down|Its status is trunking, and VLAN 10 works.
-The encapsulation is wrong|802.1Q is correct.
?2|31|An engineer enters switchport trunk allowed vlan 40 on a trunk that carried VLANs 10, 20 and 30. What happens?
+Only VLAN 40 is allowed|Without the word add, the list is replaced.
-VLANs 10, 20, 30 and 40 are allowed|That needs switchport trunk allowed vlan add 40.
-The command is rejected|The command is valid.
-VLAN 40 becomes the native VLAN|That uses switchport trunk native vlan.
?2|31|What happens if the native VLAN differs at the two ends of a trunk?
+Untagged traffic can end up in the wrong VLAN|Each side puts untagged frames into its own native VLAN.
-The physical link goes down|The link stays up, though CDP may log a warning.
-All tagged VLANs stop working|Tagged frames keep their VLAN numbers.
-The switches elect a new root bridge every minute|Root elections don't depend on this.
?2|35|Both ends of a link are set to switchport mode dynamic auto. What forms?
+An access link|Neither side starts trunk negotiation.
-A trunk|At least one side must be trunk or dynamic desirable.
-An EtherChannel|That needs channel-group settings.
-A routed link|That needs no switchport on a Layer 3 switch.
?2|33|Which command turns on routing between VLAN interfaces on a Layer 3 switch?
+ip routing|This makes the switch forward packets between its connected networks.
-ip default-gateway|This gives a Layer 2 switch a gateway for its own management traffic.
-router ospf 1|This starts a routing protocol; connected VLANs don't need it.
-switchport mode trunk|This sets a port type.
?2|33|Interface VLAN 50 shows down/down. VLAN 50 exists and the interface isn't shut down. What is the likely reason?
+No active port is carrying VLAN 50|An SVI needs at least one up port in its VLAN.
-The SVI has no description|Descriptions have no effect.
-The switch has no default route|A missing route doesn't take an interface down.
-VLAN 50 is above the normal range|1 to 1005 is the normal range, so 50 is fine.
?2|37|Which switch becomes the root bridge?~SW1: priority 32769, MAC 0011.2233.4455\nSW2: priority 28673, MAC 00aa.bbcc.ddee\nSW3: priority 32769, MAC 0001.0203.0405\nSW4: priority 28673, MAC 00bb.0000.0001
+SW2|SW2 and SW4 share the lowest priority, and SW2 has the lower MAC.
-SW4|Its priority ties for lowest, but its MAC is higher than SW2's.
-SW3|It has the lowest MAC overall, but priority is compared first.
-SW1|Its priority is higher than SW2's.
?2|37|Which port on a non-root switch has the best path to the root bridge?
+Root port|Each non-root switch has exactly one.
-Designated port|This is the best port on a link segment, facing away from the root.
-Alternate port|This is a blocked backup path to the root.
-Edge port|This connects to an end device.
?2|45|In Rapid PVST+, which port role is a standby for the root port?
+Alternate|It takes over almost at once if the root port fails.
-Backup|This backs up a designated port on the same shared segment.
-Designated|Designated ports are already forwarding.
-Disabled|A disabled port takes no part in STP.
?2|40|Which feature lets a PC's port start forwarding immediately?
+PortFast|It skips the listening and learning states.
-BPDU Guard|This shuts a port that receives BPDUs; it doesn't speed anything up.
-Root Guard|This stops another switch from becoming root.
-UDLD|This detects one-way links.
?2|41|A port with PortFast and BPDU Guard enabled receives a BPDU. What happens?
+The port becomes err-disabled|BPDU Guard shuts the port to prevent a loop.
-The port becomes the root port|The port is shut before taking any role.
-The BPDU is ignored and the port keeps forwarding|That is how BPDU Filter behaves on a port.
-The port turns into a trunk|BPDU Guard doesn't change the port type.
?2|42|Which feature prevents a switch connected to a port from becoming the root bridge?
+Root Guard|It blocks the port while superior BPDUs arrive.
-Loop Guard|This protects against missing BPDUs on blocked ports.
-PortFast|This only speeds up forwarding.
-Storm control|This limits broadcast traffic levels.
?2|47|Which pair of modes forms an LACP EtherChannel?
+active and passive|One side starts the negotiation and the other answers.
-passive and passive|Neither side starts, so no channel forms.
-desirable and auto|These are PAgP modes.
-on and active|on doesn't negotiate, so it doesn't work with LACP.
?2|47|Which two settings must match on the ports in an EtherChannel? (Choose two.)
+Speed|All members must run at the same speed.
+Switchport mode|All must be access or all trunk.
-Interface description|Descriptions have no effect.
-Port number|Any suitable ports can be bundled.
-MAC address|Every port has its own MAC address.
?2|47|Exhibit: what does this output show?~SW1# show etherchannel summary\nGroup  Port-channel  Protocol  Ports\n1      Po1(SU)       LACP      Gi0/1(P) Gi0/2(P)
+A working Layer 2 channel with two bundled ports|S is Layer 2, U is in use, and P is bundled.
-A Layer 3 channel that is down|Layer 3 would show R, and down would show D.
-A channel where both ports are suspended|Suspended ports show a lowercase s.
-A static channel with no protocol|The protocol column shows LACP.
?2|73|Which protocol discovers neighbors from different vendors?
+LLDP|It is an open IEEE standard.
-CDP|It is Cisco's own protocol.
-VTP|It shares VLAN information, not neighbor details.
-DTP|It negotiates trunks between Cisco switches.
?2|73|Which command shows the IP address of a directly connected Cisco neighbor?
+show cdp neighbors detail|The detail keyword adds addresses and software versions.
-show cdp neighbors|This lists names and ports but not addresses.
-show mac address-table|This shows MAC addresses and ports.
-show ip interface brief|This shows the local device's own addresses.
?2|114|What does a lightweight access point use to communicate with its controller?
+CAPWAP|It builds control and data tunnels between the AP and WLC.
-LACP|LACP bundles links.
-OSPF|OSPF is a routing protocol.
-802.1Q|802.1Q tags VLANs on trunks.
?2|114|Which switch port type does a lightweight AP in local mode normally connect to?
+Access port|Client traffic travels inside the CAPWAP tunnel, so one VLAN is enough.
-Trunk port|An autonomous or FlexConnect AP is more likely to need a trunk.
-Routed port|An AP connects at Layer 2.
-SPAN port|SPAN copies traffic for monitoring.
?2|116|Users connect to the wireless network but land in the wrong VLAN. Which WLC setting should be checked first?
+The interface assigned to the WLAN|The WLAN's dynamic interface decides the VLAN.
-The AP's transmit power|Power affects coverage, not VLANs.
-The WLC's hostname|A name has no effect on traffic.
-The channel width|This affects speed and interference.
?2|116|What is the purpose of a LAG on a wireless LAN controller?
+To combine several ports into one logical link|It adds bandwidth and redundancy, like EtherChannel.
-To encrypt traffic from clients|WPA2 or WPA3 does this.
-To give each WLAN its own VLAN|Dynamic interfaces do this.
-To assign IP addresses to access points|DHCP does this.
?2|94|A phone and a PC share one switch port. Which command puts the phone's traffic in VLAN 200?
+switchport voice vlan 200|The phone tags its traffic with the voice VLAN.
-switchport access vlan 200|This would move the PC's untagged traffic.
-switchport trunk native vlan 200|This applies to a trunk's untagged traffic.
-vlan 200 voice|This isn't a valid command.
?2|39|Which command makes a switch the root bridge for VLAN 10 when others use the default priority?
+spanning-tree vlan 10 priority 4096|A lower priority wins, and 4096 is a valid step.
-spanning-tree vlan 10 priority 61440|This is the highest value, making it least likely.
-spanning-tree vlan 10 priority 5000|Priority must be a multiple of 4096.
-spanning-tree vlan 10 port-priority 0|This affects port choice, not the root election.
?2|45|What is the default Rapid STP cost of a 1 Gbps link when long path costs are used?
+20,000|The long method gives 1 Gbps a cost of 20,000.
-4|This is the short-method cost.
-2,000|This is the long cost of 10 Gbps.
-200,000|This is the long cost of 100 Mbps.
?2|113|How do Wi-Fi clients avoid talking at the same time?
+CSMA/CA|They listen first and wait before sending.
-CSMA/CD|This detects collisions on old half-duplex wired Ethernet.
-Token passing|This was used by Token Ring.
-Full-duplex signaling|Traditional Wi-Fi is half duplex on a channel.
?2|29|Which statement about VLAN 1 on a Cisco switch is true?
+It is the default VLAN and cannot be deleted|All ports start in it.
-It must be used for user traffic|Good practice is to avoid using it for users.
-It is always tagged on trunks|As the default native VLAN it is untagged.
-It is created only when a trunk is configured|It exists from the start.
?3|19|Exhibit: a packet is sent to 10.1.1.130. Which next hop is used?~S  10.0.0.0/8 via 192.168.1.1\nO  10.1.0.0/16 via 192.168.1.2\nS  10.1.1.0/25 via 192.168.1.3\nO  10.1.1.0/24 via 192.168.1.4
+192.168.1.4|10.1.1.0/24 is the longest prefix that includes .130.
-192.168.1.3|10.1.1.0/25 covers only .0 to .127.
-192.168.1.2|/16 matches, but /24 is more specific.
-192.168.1.1|/8 matches but is the least specific.
?3|19|Exhibit: what do the numbers [110/20] mean?~O  10.5.0.0/16 [110/20] via 10.0.0.2, 00:12:41, GigabitEthernet0/1
+Administrative distance 110, metric 20|The first number is AD, and the second is the metric.
-Metric 110, administrative distance 20|The order is reversed.
-Area 110, cost 20|The area isn't shown there.
-Hop count 110, delay 20|OSPF doesn't use hop count or delay.
?3|49|A router learns the same network from OSPF, EIGRP and RIP. Which route goes into the routing table?
+EIGRP|Internal EIGRP has the lowest administrative distance of the three, 90.
-OSPF|Its distance is 110.
-RIP|Its distance is 120.
-All three, to share the load|Load sharing happens between equal routes from one source.
?3|49|A router has two OSPF routes to the same network with the same cost. What does it do by default?
+Installs both and shares traffic between them|This is equal-cost multipath.
-Uses the one learned first|Age doesn't decide between equal-cost routes here.
-Uses the one with the higher next-hop address|The next hop's value isn't compared.
-Removes both until one fails|Equal routes are useful, not a conflict.
?3|20|Which command creates a default route to 198.51.100.1?
+ip route 0.0.0.0 0.0.0.0 198.51.100.1|All zeros match every destination.
-ip route 255.255.255.255 0.0.0.0 198.51.100.1|The destination and mask are wrong for a default route.
-ip default-network 198.51.100.1|This older command marks a network, not a next hop.
-ip route 0.0.0.0 255.255.255.255 198.51.100.1|This mask matches only the single address 0.0.0.0.
?3|50|Which static route acts as a backup to an OSPF route for the same network?
+ip route 10.8.0.0 255.255.0.0 10.0.0.2 120|A distance of 120 is higher than OSPF's 110, so it waits.
-ip route 10.8.0.0 255.255.0.0 10.0.0.2|With a distance of 1, it replaces the OSPF route.
-ip route 10.8.0.0 255.255.0.0 10.0.0.2 100|100 is lower than 110, so it replaces the OSPF route.
-ip route 10.8.0.0 255.255.0.0 10.0.0.2 permanent|This keeps the route in place; it doesn't make it a backup.
?3|19|Exhibit: what kind of route is this?~L  192.168.4.1/32 is directly connected, GigabitEthernet0/0
+A local route for the router's own interface address|L routes are always /32 for IPv4.
-A connected route for the whole subnet|That has code C and the subnet's prefix.
-A static host route|That would have code S.
-A route learned through LLDP|LLDP doesn't create routes.
?3|23|A PC sends a packet to a server in another network. Which destination MAC address is on the frame leaving the PC?
+The default gateway's|The frame only has to reach the first router.
-The server's|The server's MAC is only used on its own network.
-The switch's|Switches forward frames without being the destination.
-FFFF.FFFF.FFFF|This is for broadcasts, such as an ARP request.
?3|23|Which addresses change as a packet crosses several routers without NAT?
+Source and destination MAC addresses|Each router builds a new frame.
-Source and destination IP addresses|These stay the same from end to end.
-Only the destination IP address|It doesn't change without NAT.
-None|The frame's addresses are different on each link.
?3|53|Which statement describes OSPF?
+It is a link-state protocol that builds a map of the area|Routers share LSAs and calculate the best paths.
-It is a distance-vector protocol that uses hop count|That is RIP.
-It is a Cisco-only protocol that uses bandwidth and delay|That describes EIGRP's origins.
-It is a path-vector protocol used between ISPs|That is BGP.
?3|53|Which command enables OSPF in area 0 for only the interface 10.1.1.1/24?
+network 10.1.1.1 0.0.0.0 area 0|A wildcard of all zeros matches that exact address.
-network 10.1.1.1 255.255.255.255 area 0|OSPF uses a wildcard mask; this one matches everything.
-network 10.1.1.0 255.255.255.0 area 0|This is a subnet mask, not a wildcard mask.
-network 10.0.0.0 0.255.255.255 area 0|This would also match other 10.x interfaces.
?3|57|Which two values must match for OSPF neighbors to form? (Choose two.)
+Area ID|Both interfaces must be in the same area.
+Hello and dead timers|Different timers stop neighbors forming.
-Process ID|It only matters inside each router.
-Router ID|Router IDs must be different.
-Hostname|Names aren't part of OSPF.
?3|57|How is the OSPF designated router chosen?
+Highest interface priority, then highest router ID|Priority is compared first.
-Lowest interface priority, then lowest router ID|OSPF prefers higher values here.
-Lowest MAC address|That is STP's tie-breaker.
-Highest bandwidth interface|Bandwidth affects cost, not the DR election.
?3|57|A router should never become the DR on a segment. What should be configured?
+ip ospf priority 0|A priority of 0 removes it from the election.
-ip ospf priority 255|This is the highest priority, making it most likely.
-ip ospf cost 0|Cost doesn't affect the election.
-passive-interface default|This stops neighbors forming at all.
?3|55|With the default reference bandwidth, what is the OSPF cost of a 10 Gbps interface?
+1|100 Mbps ÷ 10,000 Mbps is less than 1, and the minimum cost is 1.
-10|That is the cost of a 10 Mbps interface.
-100|That would be a 1 Mbps interface.
-0.01|Cost is a whole number of at least 1.
?3|57|Exhibit: R1 and R3 are both DROTHER on a LAN with a working DR and BDR. What does this output show?~R1# show ip ospf neighbor\nNeighbor ID  Pri  State         Address\n2.2.2.2      1    FULL/DR       10.0.0.2\n3.3.3.3      1    2WAY/DROTHER  10.0.0.3\n4.4.4.4      1    FULL/BDR      10.0.0.4
+Normal operation|DROTHERs become full only with the DR and BDR.
-A timer mismatch with 3.3.3.3|A mismatch would stop it reaching 2-Way.
-An area mismatch with 3.3.3.3|They wouldn't be neighbors at all.
-A failed DR election|The output shows both a DR and a BDR.
?3|57|OSPF neighbors stay in the ExStart state. What is a common cause?
+Different MTU sizes|They can't agree when exchanging database information.
-Different process IDs|These don't need to match.
-Different hello timers|This stops them earlier, before 2-Way.
-Different interface descriptions|Descriptions have no effect.
?3|53|Which order does a router use to choose its OSPF router ID?
+Manual setting, highest loopback IP, highest active interface IP|A manual ID always comes first.
-Highest loopback IP, manual setting, lowest interface IP|Manual comes before loopback, and highest is used.
-Lowest interface IP, lowest loopback IP, manual setting|The order and direction are wrong.
-Highest MAC address, then hostname|Neither is used.
?3|54|Which OSPF command advertises a router's default route to its neighbors?
+default-information originate|It shares the default route if the router has one.
-redistribute static|By itself this doesn't share a default route in OSPF.
-ip route 0.0.0.0 0.0.0.0 null0|This only creates a local route.
-passive-interface default|This stops hello messages.
?3|54|What is the effect of passive-interface g0/1 in OSPF?
+Hellos stop on G0/1, but its network is still advertised|It suits LANs with only end users.
-The interface is shut down|User traffic still flows.
-The network on G0/1 is no longer advertised|It is still advertised.
-OSPF updates on G0/1 are encrypted|It has nothing to do with encryption.
?3|59|What does HSRP provide?
+A shared virtual gateway address for hosts|If the active router fails, the standby takes over.
-Load sharing over equal-cost routes|That is ECMP.
-Automatic IP addresses for hosts|That is DHCP.
-Loop prevention between switches|That is STP.
?3|59|R1 has HSRP priority 120 and R2 has 100. R1 failed and has now recovered, but R2 is still active. What is missing on R1?
+standby 1 preempt|Without preemption, the current active router stays active.
-standby 1 priority 90|Lowering the priority would make R1 less preferred.
-standby 1 ip with a different address|Both routers must share the same virtual IP.
-ip routing|Routing isn't what decides the active router.
?3|59|Which first hop redundancy protocol is an open standard?
+VRRP|It is defined by the IETF.
-HSRP|It is Cisco's own.
-GLBP|It is also Cisco's own.
-PAgP|This bundles links and is Cisco's own.
?3|67|Which command creates an IPv6 default route to 2001:db8:1::1?
+ipv6 route ::/0 2001:db8:1::1|::/0 matches every IPv6 address.
-ipv6 route ::1/128 2001:db8:1::1|::1 is the loopback address.
-ip route ::/0 2001:db8:1::1|IPv6 routes use ipv6 route.
-ipv6 route FF00::/8 2001:db8:1::1|This matches only multicast.
?3|67|An IPv6 static route uses a link-local next hop. What else is required?
+The exit interface|The same link-local address could exist on several links.
-An administrative distance of 1|This is the default and is optional.
-A /128 prefix|The destination can be any length.
-An IPv4 address on the interface|IPv6 doesn't need IPv4.
?3|67|An IPv6 router has addresses on two interfaces but doesn't forward packets between them. Which command is missing?
+ipv6 unicast-routing|IPv6 forwarding is off by default on many Cisco routers.
-ip routing|This controls IPv4.
-ipv6 enable|This only creates a link-local address on an interface.
-ipv6 address autoconfig|This gives an interface an address through SLAAC.
?3|22|PC1 (10.1.1.10) can't ping PC2 (10.3.3.10). R1 has a route to 10.3.3.0/24, and its next hop answers. What should be checked next?
+Whether the far router has a route back to 10.1.1.0/24|Replies need a return route.
-Whether PC1 and PC2 are in the same VLAN|They are in different networks, so this isn't expected.
-Whether PC1 has PC2's MAC address|PC1 only needs its gateway's MAC.
-Whether STP is blocking on R1|Routers' routed ports don't run STP.
?3|19|What happens when a router has no matching route and no default route?
+It drops the packet and may send an ICMP unreachable message|A router never guesses.
-It floods the packet out of every interface|Switches flood; routers don't.
-It sends the packet to its lowest-numbered neighbor|No such rule exists.
-It holds the packet until a route appears|Packets aren't stored for this.
?3|20|A static route points to next hop 10.0.0.2, but it isn't in the routing table. What is the most likely reason?
+The router has no route to 10.0.0.2|A static route is used only if its next hop can be reached.
-Static routes only appear after a reload|They appear at once.
-OSPF isn't running|Static routes don't need a routing protocol.
-The route has the default distance of 1|That makes it more likely to appear.
?3|31|On a router on a stick, which command links subinterface G0/0.30 to VLAN 30?
+encapsulation dot1q 30|This matches the VLAN tag, not the subinterface number.
-switchport access vlan 30|This is a switch command.
-vlan 30|This creates a VLAN on a switch.
-ip address 30|This isn't a valid command.
?3|53|What is an OSPF ABR?
+A router with interfaces in area 0 and another area|It connects areas.
-A router that connects OSPF to another protocol|That is an ASBR.
-The router with the highest priority on a LAN|That is usually the DR.
-A router with only one interface|The number of interfaces isn't the point.
?4|91|Which NAT type lets many inside hosts share one public address?
+PAT (NAT overload)|Port numbers keep the connections apart.
-Static NAT|This is one inside address to one outside address.
-Dynamic NAT without overload|Each active host uses its own address from the pool.
-NAT64|This translates between IPv6 and IPv4.
?4|89|In NAT, what is the inside global address?
+The public address that represents an inside host|It is how the outside world sees that host.
-The host's real private address|That is the inside local address.
-The real address of an outside server|That is normally the outside global address.
-The router's loopback address|Loopbacks aren't part of the definition.
?4|91|Exhibit: inside users can't reach the internet. What is wrong?~interface g0/0\n ip address 192.168.1.1 255.255.255.0\n ip nat inside\ninterface g0/1\n ip address 203.0.113.2 255.255.255.252\nip nat inside source list 1 interface g0/1 overload\naccess-list 1 permit 192.168.1.0 0.0.0.255
+G0/1 is missing ip nat outside|NAT needs both an inside and an outside interface.
-The access list uses the wrong wildcard|0.0.0.255 correctly matches the /24.
-overload should be removed|Overload is what lets users share the address.
-G0/0 should be the outside interface|G0/0 faces the users, so inside is right.
?4|79|In which order are DHCP messages exchanged?
+Discover, Offer, Request, Acknowledge|Remember DORA.
-Request, Offer, Discover, Acknowledge|The client must discover a server first.
-Discover, Request, Offer, Acknowledge|The client requests after seeing an offer.
-Offer, Discover, Acknowledge, Request|The server doesn't speak first.
?4|79|Clients in VLAN 20 must get addresses from a DHCP server in another network. What should be configured on their gateway?
+ip helper-address with the server's IP|The router relays the clients' broadcasts to the server.
-ip dhcp excluded-address with the server's IP|This reserves addresses on a DHCP server.
-ip nat inside|NAT doesn't forward DHCP requests.
-ip dhcp snooping trust|This is a switch security setting.
?4|77|Which DNS record maps a name to an IPv6 address?
+AAAA|A quad-A record holds an IPv6 address.
-A|An A record holds an IPv4 address.
-MX|An MX record names a mail server.
-PTR|A PTR record maps an address back to a name.
?4|77|A user can ping 1.1.1.1 but not www.example.com. Which service is most likely failing?
+DNS|The connection works; only the name can't be resolved.
-DHCP|The PC already has working settings.
-NTP|Wrong time doesn't stop name lookups like this.
-Syslog|This only records messages.
?4|75|What does a lower NTP stratum number mean?
+The device is closer to the reference clock|Stratum 1 is directly attached to a reference clock.
-The device is farther from the reference clock|Higher numbers are farther away.
-The device has a slower network link|Stratum doesn't measure speed.
-The device uses an older NTP version|Stratum and version are unrelated.
?4|81|Which SNMP message is sent by a device without being asked and is not acknowledged?
+Trap|A device sends it once when an event happens.
-Inform|This is also unprompted, but it is acknowledged.
-Get|The manager sends this to ask for data.
-Set|The manager sends this to change a value.
?4|81|Which SNMP version supports both authentication and encryption?
+SNMPv3|Its authPriv level provides both.
-SNMPv1|It uses clear-text community strings.
-SNMPv2c|It also uses clear-text community strings.
-SNMPv2c with a read-only string|Read-only limits changes but encrypts nothing.
?4|83|Exhibit: what is the severity of this message?~%LINEPROTO-5-UPDOWN: Line protocol on Interface Gi0/1, changed state to down
+5, notification|The number between the dashes is the severity.
-5, error|Error is level 3.
-1, alert|Level 1 would show as -1-.
-7, debugging|Debugging would show as -7-.
?4|83|logging trap 4 is configured. Which messages go to the Syslog server?
+Levels 0 to 4|The chosen level and everything more serious.
-Only level 4|More serious levels are included.
-Levels 4 to 7|Those are less serious, except 4.
-Levels 1 to 4|Level 0 is included too.
?4|95|Which QoS tool drops or re-marks traffic that goes over a set rate?
+Policing|It acts at once on extra traffic.
-Shaping|This holds extra traffic back and sends it later.
-Classification|This only identifies traffic.
-Queuing|This decides the order of waiting packets.
?4|95|Which DSCP marking is normally used for voice traffic?
+EF (46)|Expedited Forwarding asks for low delay and low loss.
-AF41 (34)|This is commonly used for video.
-CS1 (8)|This is commonly used for low-priority traffic.
-DF (0)|This is best effort, the default.
?4|85|Which must be configured before a router can create RSA keys for SSH?
+A hostname and a domain name|They form the name of the key.
-A default route and a DNS server|These help reachability but aren't needed for keys.
-An access list on the vty lines|This is good practice, not a requirement.
-A banner and an enable password|These don't affect key creation.
?4|87|Which statement about TFTP is true?
+It uses UDP port 69 and has no login|It is simple and suits trusted networks.
-It uses TCP ports 20 and 21|Those are FTP ports.
-It encrypts files in transit|It doesn't encrypt anything.
-It uses port 22 with SSH keys|That is SFTP or SCP.
?5|97|An employee gets a phone call from "IT support" asking for their password. What type of attack is this?
+Vishing|This is voice phishing, a form of social engineering.
-Smishing|This uses text messages.
-Tailgating|This is following someone into a secure area.
-Whaling|This targets senior executives, usually by email.
?5|97|Which combination is multi-factor authentication?
+A password and a code from a phone app|Something you know plus something you have.
-A password and a PIN|Both are things you know.
-A fingerprint and a face scan|Both are things you are.
-Two different passwords|Both are things you know.
?5|97|In AAA, which part decides what a logged-in user is allowed to do?
+Authorization|It controls permissions.
-Authentication|This proves who the user is.
-Accounting|This records what the user did.
-Auditing|This isn't one of the three As.
?5|97|Which statement about TACACS+ is correct?
+It uses TCP and encrypts the whole message body|It is often used for managing network devices.
-It uses UDP and encrypts only the password|That describes RADIUS.
-It can't separate authentication from authorization|Separating them is one of its strengths.
-It is used only for wireless guests|It is mainly for device administration.
?5|97|What is a vulnerability?
+A weakness that could be used to cause harm|An unpatched server is an example.
-A tool or method that uses a weakness|That is an exploit.
-A person who attacks systems|That is a threat actor.
-A step that reduces risk|That is a mitigation.
?5|99|Port security uses its default violation mode. An unknown device connects. What happens?
+The port is err-disabled|Shutdown is the default mode.
-Traffic is dropped, and the port stays up with a log message|That is restrict mode.
-Traffic is dropped silently|That is protect mode.
-The new MAC address replaces the old one|Port security doesn't swap addresses.
?5|99|Which command makes a switch learn a MAC address and add it to the running config?
+switchport port-security mac-address sticky|Sticky addresses are kept if you save the config.
-switchport port-security maximum 1|This only sets how many are allowed.
-mac address-table static|This sets an entry by hand, unrelated to port security learning.
-switchport port-security violation restrict|This sets what happens after a violation.
?5|100|How is an err-disabled port brought back by hand after the cause is fixed?
+Enter shutdown, then no shutdown|This resets the port.
-Enter no switchport|This turns it into a routed port.
-Clear the MAC address table|This doesn't reset the port.
-Enter copy running-config startup-config|This only saves settings.
?5|101|DHCP snooping is on. Which port should be trusted?
+The uplink toward the DHCP server|Server messages must be allowed in there.
-All user ports|A rogue server could then answer from any desk.
-Only ports with IP phones|Phones are DHCP clients.
-No ports|Then no client would get an address.
?5|103|What does Dynamic ARP Inspection check ARP messages against?
+The DHCP snooping binding table|It holds each client's IP, MAC and port.
-The routing table|This contains networks, not client MAC addresses.
-The STP topology|This contains switch information.
-The CDP neighbor table|This lists connected Cisco devices.
?5|69|Which statement about standard ACLs is true?
+They match only the source IP address|That is why they go near the destination.
-They match source and destination ports|Extended ACLs do this.
-They use numbers 100 to 199|Those are extended ACL numbers.
-They must be placed near the source|Extended ACLs usually go near the source.
?5|69|What is at the end of every ACL?
+An implicit deny any|Anything that matched no line is dropped.
-An implicit permit any|You must add a permit yourself.
-A log entry for every packet|Logging must be configured.
-A remark|Remarks are optional notes.
?5|71|Exhibit: the ACL is applied inbound on the LAN interface. What can host 10.1.1.5 do?~access-list 110 deny tcp 10.1.1.0 0.0.0.255 any eq 23\naccess-list 110 permit tcp 10.1.1.0 0.0.0.255 any
+Open an SSH session but not Telnet|Line 1 blocks TCP 23; line 2 permits all other TCP.
-Open a Telnet session but not SSH|Telnet is port 23, which is denied.
-Ping any server|Ping is ICMP, which no line permits.
-Use DNS over UDP|UDP isn't permitted either.
?5|71|Which line lets subnet 172.16.8.0/24 use HTTPS on server 10.0.0.8 only?
+permit tcp 172.16.8.0 0.0.0.255 host 10.0.0.8 eq 443|Protocol, source, destination and port are all correct.
-permit udp 172.16.8.0 0.0.0.255 host 10.0.0.8 eq 443|HTTPS normally uses TCP here.
-permit tcp host 10.0.0.8 172.16.8.0 0.0.0.255 eq 443|Source and destination are swapped.
-permit tcp 172.16.8.0 255.255.255.0 host 10.0.0.8 eq 443|An ACL needs a wildcard mask, not a subnet mask.
?5|71|Which wildcard mask matches exactly 192.168.16.0/22?
+0.0.3.255|A /22 mask is 255.255.252.0, and its inverse is 0.0.3.255.
-0.0.4.255|This isn't the inverse of a valid mask.
-255.255.252.0|This is the subnet mask.
-0.0.0.255|This matches only a /24.
?5|115|Which encryption method does WPA2 use?
+AES-CCMP|This replaced TKIP as the required method.
-TKIP|This came with the original WPA.
-RC4 with a fixed key|This describes WEP.
-GCMP-256 only|This is associated with WPA3-Enterprise.
?5|115|Which method does WPA3-Personal use to protect the password from offline guessing?
+SAE|It never exposes data an attacker can test guesses against offline.
-PSK four-way handshake alone|This is WPA2-Personal, which can be attacked offline.
-WEP shared key|WEP is broken.
-Open authentication|This uses no password.
?5|115|In 802.1X, what is the role of the switch or access point?
+Authenticator|It passes messages between the client and the server.
-Supplicant|This is the client device.
-Authentication server|This is usually a RADIUS server.
-Certificate authority|This issues certificates.
?5|107|Which technology encrypts traffic between two offices over the internet?
+IPsec site-to-site VPN|It gives confidentiality and integrity between the sites.
-GRE tunnel by itself|GRE carries traffic but doesn't encrypt it.
-MPLS|It separates customers' traffic but doesn't encrypt it.
-802.1Q trunk|This carries VLANs between switches.
?5|107|A traveling employee needs secure access to company files from a laptop. What fits best?
+Remote-access VPN|It connects one device securely from anywhere.
-Site-to-site VPN|This joins whole networks at fixed places.
-Leased line|This is a dedicated link between sites.
-Port forwarding to the file server|This exposes the server to the internet.
?5|85|Which command allows only SSH for remote logins?
+transport input ssh|Entered on the vty lines, it refuses Telnet.
-ip ssh version 2|This sets the SSH version but doesn't block Telnet.
-login local|This sets how users are checked.
-service password-encryption|This scrambles stored passwords.
?5|8|Which command stores the privileged-mode password as a secure hash?
+enable secret|It uses a one-way hash.
-enable password|This is stored as plain text by default.
-service password-encryption|This uses weak, reversible scrambling.
-line console 0|This opens console line settings.
?6|118|Which plane of a network device makes routing decisions?
+Control plane|Protocols such as OSPF run here.
-Data plane|This forwards packets using decisions already made.
-Management plane|This is for access and configuration, such as SSH.
-Physical plane|This isn't one of the standard three.
?6|118|What does a controller's northbound interface connect to?
+Applications and scripts|Often through a REST API.
-Switches and routers|That is the southbound interface.
-Other controllers only|That is sometimes called east-west.
-End users' PCs|Users don't connect to the controller this way.
?6|118|Which is a benefit of controller-based networking over managing each device by hand?
+Consistent configuration from one place|Policies are applied the same way everywhere.
-No need for physical cabling|Devices still need connections.
-Devices no longer need software updates|Updates are still needed, but easier to manage.
-It removes the need for IP addresses|Addressing still applies.
?6|121|Which HTTP method normally creates a new resource through a REST API?
+POST|POST matches the Create in CRUD.
-GET|GET reads data.
-DELETE|DELETE removes data.
-PATCH|PATCH changes part of something that exists.
?6|121|A REST API call returns status code 404. What does it mean?
+The requested resource was not found|Check the URL.
-The request succeeded|That is a 2xx code, such as 200.
-The user isn't authenticated|That is 401.
-The server had an internal error|That is 500.
?6|122|Why shouldn't Base64 be relied on to protect API credentials?
+It is encoding that anyone can reverse|Use HTTPS to encrypt it in transit.
-It works only with XML|It works with any data.
-It needs a certificate|It uses no certificates or keys.
-It limits passwords to 8 characters|There is no such limit.
?6|120|Which is valid JSON?
+{"hostname": "R1", "ports": [1, 2]}|Keys are in double quotes, and there is no extra comma.
-{'hostname': 'R1', 'ports': [1, 2]}|JSON needs double quotes.
-{"hostname": "R1", "ports": [1, 2],}|The comma after the last item isn't allowed.
-{hostname: "R1", ports: [1, 2]}|Keys must be in quotes.
?6|120|Exhibit: what type of value is "vlans" in this JSON?~{\n  "name": "SW1",\n  "vlans": [10, 20, 30]\n}
+Array|Square brackets hold an ordered list.
-Object|Objects use curly braces.
-String|Strings are in double quotes.
-Boolean|Booleans are true or false.
?6|124|Which statement about Ansible is correct?
+It is agentless and usually connects over SSH|Nothing is installed on the managed device.
-It needs an agent on every device|This is the usual model for Puppet and Chef.
-Its instructions are called manifests|Those are Puppet's; Ansible uses playbooks.
-Devices pull their settings from it by default|Ansible pushes by default.
?6|125|What is Terraform mainly used for?
+Provisioning infrastructure from code|It creates and removes resources, often in the cloud.
-Capturing packets|Wireshark does this.
-Monitoring devices with traps|SNMP does this.
-Assigning wireless channels|A WLC does this.
?6|124|What is configuration drift?
+Devices gradually differing from the intended configuration|One-off manual changes are a common cause.
-A clock slowly losing time|NTP fixes this.
-Routes moving between protocols|That is redistribution.
-A device losing its config after a reload|That happens when the config wasn't saved.
?6|123|In a fabric, what is the overlay?
+A virtual network built on top of the physical one|It uses tunnels, such as VXLAN.
-The physical switches and cables|That is the underlay.
-The controller's web page|That is a management tool.
-A backup copy of the configuration|This is unrelated.
?6|119|Which is an example of predictive AI in networking?
+Forecasting when a link will run out of capacity|It uses past data to estimate the future.
-Writing a new configuration from a text request|That is generative AI.
-Sending a Syslog message when a port goes down|This is simple event reporting.
-Blocking a port with an ACL|This is a fixed rule.
?6|119|An engineer uses generative AI to write a router config. What should happen before it is used?
+A person checks and tests it|AI can give confident but wrong answers.
-It should be applied at once to save time|Untested changes risk an outage.
-It should be converted to Base64|Encoding doesn't check anything.
-The router's passwords should be sent to the AI|Secrets should never be shared.
?1|1|Staff at a small office share files stored on one machine that answers their requests. What role does that machine play?
+Server|A server provides a service, such as file sharing, to other devices.
-Client|A client asks for services; it doesn't provide them.
-Switch|A switch connects devices but doesn't store shared files.
-Default gateway|A gateway forwards traffic to other networks.
?1|4|A ceiling camera has no power outlet nearby. Which feature lets the switch power it over the network cable?
+PoE|Power over Ethernet sends power and data on the same copper cable.
-LACP|LACP bundles links together.
-Auto MDI-X|This corrects for straight-through or crossover cabling.
-PortFast|This makes a port start forwarding sooner.
?1|4|Two older switches without Auto MDI-X must be joined with copper cable. Which cable type is needed?
+Crossover|Both switches send on the same pins, so the pairs must be crossed.
-Straight-through|This suits unlike devices, such as a PC and a switch.
-Rollover|This is used for console access.
-Coaxial|These switch ports use twisted-pair cable.
?1|4|Which part plugs into a switch slot so that it can accept a fiber cable?
+SFP transceiver|It converts between electrical signals and light.
-Patch panel|This organizes cable ends in a rack.
-RJ-45 coupler|This joins two copper cables.
-Console adapter|This is for managing the device, not carrying fiber traffic.
?1|6|At which layer of the TCP/IP model do IP addresses and routing belong?
+Internet (network) layer|IP moves packets between networks.
-Transport layer|TCP and UDP work here, using port numbers.
-Application layer|This holds protocols such as HTTP and DNS.
-Link layer|This uses MAC addresses and frames.
?1|7|What is the correct name for data at the transport layer when TCP is used?
+Segment|TCP adds its header to the data to form a segment.
-Frame|This is the name at Layer 2.
-Packet|This is the name at Layer 3.
-Bit|This is the unit at Layer 1.
?1|7|In which order does a PC add headers when it sends data?
+TCP, IP, Ethernet|Data moves down the layers: transport, network, then data link.
-Ethernet, IP, TCP|This is the order in which the receiver removes them.
-IP, TCP, Ethernet|The transport header is added before the IP header.
-TCP, Ethernet, IP|The IP packet goes inside the Ethernet frame, so IP comes first.
?1|10|How long is a MAC address?
+48 bits|It is written as 12 hexadecimal digits.
-32 bits|This is the length of an IPv4 address.
-64 bits|This is the length of an EUI-64 interface ID.
-128 bits|This is the length of an IPv6 address.
?1|10|Which part of a MAC address normally identifies the manufacturer?
+The first 24 bits|This is the OUI, assigned to the maker.
-The last 24 bits|The maker assigns these to each device.
-The first 8 bits only|The OUI is longer than that.
-All 48 bits|Only half of the address identifies the maker.
?1|11|By default, how long does a Cisco switch keep an unused dynamic MAC address entry?
+300 seconds|The timer restarts each time a frame arrives from that address.
-30 seconds|This is twice the default STP forward delay, not the MAC aging time.
-180 seconds|This is the default CDP hold time.
-24 hours|This is a common DHCP lease time.
?1|11|A PC knows the IP address of a device on its own subnet but not its MAC address. What does it send?
+A broadcast ARP request|Every device on the subnet sees it, and the owner replies.
-A DNS query|DNS finds an IP address from a name.
-A unicast ARP reply|The other device sends this as its answer.
-A DHCP Discover|This is for getting an IP address.
?1|11|Which protocol does the ping command use?
+ICMP|Ping sends echo requests and waits for echo replies.
-TCP|Ping doesn't open a connection.
-UDP|Ping doesn't use port numbers.
-ARP|ARP may run first to find a MAC address, but it isn't what ping sends.
?1|10|Exhibit: PC-A on Gi0/1 sends a frame to 0000.aaaa.0003. What does the switch do?~Vlan  Mac Address     Type     Ports\n10    0000.aaaa.0001  DYNAMIC  Gi0/1\n10    0000.aaaa.0002  DYNAMIC  Gi0/2\n10    0000.aaaa.0003  DYNAMIC  Gi0/3
+Forwards it out of Gi0/3 only|The destination is in the table, so no flooding is needed.
-Floods it to every port except Gi0/1|Flooding is for unknown addresses.
-Drops it because it is a unicast frame|Unicast frames are normal traffic.
-Forwards it out of Gi0/2 and Gi0/3|Only one port matches the address.
?1|13|What is the binary value 11000000 in decimal?
+192|128 + 64 = 192.
-224|This is 11100000.
-128|This is 10000000.
-240|This is 11110000.
?1|13|Which of these addresses can be assigned to a host in 10.20.30.0/24?
+10.20.30.200|It is between the network and broadcast addresses.
-10.20.30.0|This is the network address.
-10.20.30.255|This is the broadcast address.
-10.20.31.200|This is in a different /24.
?1|13|Which address does a computer use to send traffic to itself?
+127.0.0.1|This is the loopback address.
-0.0.0.0|This means no address or any address.
-255.255.255.255|This is the local broadcast address.
-169.254.0.1|This is in the automatic self-assigned range.
?1|18|Which IPv4 header field stops a packet from circling a network forever?
+TTL|Each router lowers it by 1 and drops the packet at 0.
-Header checksum|This detects errors in the header.
-Protocol|This says what is inside, such as TCP or UDP.
-DSCP|This marks the packet's priority.
?1|18|An IPv4 packet has the value 6 in its Protocol field. What is inside it?
+TCP|TCP is protocol number 6.
-UDP|UDP is number 17.
-ICMP|ICMP is number 1.
-OSPF|OSPF is number 89.
?1|25|How many /28 subnets fit inside one /24?
+16|4 bits are borrowed, and 2 to the power of 4 is 16.
-8|This is how many /27 subnets fit.
-14|This is the number of usable hosts in each /28.
-32|This is how many /29 subnets fit.
?1|26|Which subnet does the host 10.77.140.9/18 belong to?
+10.77.128.0|Blocks go up by 64 in the third octet, and 140 is between 128 and 191.
-10.77.140.0|This would be right for a /24.
-10.77.136.0|This would be right for a /21.
-10.77.64.0|This block ends at 10.77.127.255.
?1|26|A PC is 192.168.70.77/29. Which address could be its default gateway?
+192.168.70.78|The subnet is .72 to .79, so usable hosts are .73 to .78.
-192.168.70.79|This is the broadcast address.
-192.168.70.72|This is the network address.
-192.168.70.81|This is in the next subnet, which starts at .80.
?1|27|Which prefix is most often used for a link between just two routers when address space is tight?
+/30|It has exactly 2 usable addresses.
-/29|It has 6, which wastes 4.
-/28|It has 14, which wastes 12.
-/24|It has 254, which wastes almost all of them.
?1|28|An engineer has 10.9.0.0/24 and needs subnets for 100, 50 and 20 hosts. In which order should they be assigned?
+Largest to smallest|This keeps each subnet on a valid boundary and avoids gaps.
-Smallest to largest|This often leaves gaps that a large subnet can't use.
-In alphabetical order of the site names|Names have nothing to do with address boundaries.
-All as equal /26 subnets|A /26 has only 62 usable addresses, too few for 100.
?1|63|How long is an IPv6 address?
+128 bits|It is written as 8 groups of 4 hexadecimal digits.
-32 bits|This is IPv4.
-64 bits|This is usually the size of the prefix alone.
-48 bits|This is a MAC address.
?1|65|A host sends an IPv6 packet to ff02::2. Who receives it?
+All routers on the local link|FF02::2 is the all-routers multicast group.
-All devices on the local link|That group is FF02::1.
-All OSPFv3 routers on the link|That group is FF02::5.
-Only the nearest DNS server|There is no such meaning for this address.
?1|67|What replaces ARP in IPv6?
+Neighbor Discovery Protocol|It uses ICMPv6 messages sent to multicast addresses.
-Reverse ARP|This is an old IPv4 protocol.
-DHCPv6|This assigns addresses and other settings.
-SLAAC|This lets a host build its own address.
?1|67|With SLAAC, where does a host learn the network prefix?
+From a router advertisement|Routers announce the prefix on the link.
-From a DNS reply|DNS translates names.
-From its own MAC address|This can only supply the interface part of the address.
-From a TFTP server|TFTP transfers files.
?1|105|Why would a company use a three-tier design rather than two-tier?
+It has many distribution switches to connect|A core layer scales better than linking every distribution pair directly.
-It wants to remove all redundancy|A three-tier design normally keeps redundancy.
-It has only one small wiring closet|A small site suits a simpler design.
-It wants to avoid using routers|Tiers don't remove the need for routing.
?1|109|Which cloud service model gives you virtual machines while you manage the operating system?
+IaaS|The provider runs the hardware; you run the OS and everything above it.
-PaaS|Here the provider manages the OS too.
-SaaS|Here you only use the finished application.
-Desktop virtualization on your own server|This isn't a cloud service model.
?1|110|How do containers differ from virtual machines?
+They share the host's operating system kernel|This makes them small and quick to start.
-Each one needs its own full operating system|This describes virtual machines.
-They can only run on Cisco hardware|Containers run on many platforms.
-They need a Type 1 hypervisor|A container engine runs them, not a hypervisor.
?1|113|What does a wider Wi-Fi channel, such as 80 MHz instead of 20 MHz, do?
+Raises possible speed but leaves fewer separate channels|It uses more of the available spectrum.
-Raises range and leaves more separate channels|Wider channels use up more spectrum, not less.
-Encrypts the wireless signal|Encryption comes from WPA2 or WPA3.
-Lets 2.4 GHz devices join a 5 GHz network|A device needs a radio for the band.
?1|113|Which is generally true of 5 GHz Wi-Fi compared with 2.4 GHz?
+It has more channels but passes through walls less well|Higher frequencies lose strength faster.
-It has fewer channels but longer range|This is the opposite.
-It suffers more interference from microwave ovens|Those affect 2.4 GHz.
-It can't use encryption|Both bands support the same security.
?2|29|What is the main effect of splitting one switch into several VLANs?
+Each VLAN becomes its own broadcast domain|Broadcasts stay inside the VLAN.
-Every port shares one collision domain|Each switch port remains its own collision domain.
-All VLANs share one IP subnet|Normally each VLAN has its own subnet.
-The switch stops learning MAC addresses|It still learns, per VLAN.
?2|29|An access port is assigned to VLAN 60, which doesn't exist on the switch yet. The switch isn't a VTP client. What does it do?
+Creates VLAN 60 automatically|It shows a message saying the VLAN is being created.
-Rejects the command|The command is accepted.
-Moves the port to VLAN 1|The port is assigned to VLAN 60.
-Turns the port into a trunk|The port type doesn't change.
?2|29|Which command shows each VLAN and its access ports?
+show vlan brief|It lists VLAN numbers, names, status and access ports.
-show interfaces trunk|This shows trunk ports.
-show ip interface brief|This shows IP addresses and interface status.
-show spanning-tree|This shows STP roles and states.
?2|31|How does a switch know which VLAN an untagged frame arriving on a trunk belongs to?
+It uses the trunk's native VLAN|By default this is VLAN 1.
-It uses the lowest allowed VLAN|The allowed list doesn't decide this.
-It reads the source IP address|Layer 2 switching doesn't use it to choose a VLAN.
-It always drops the frame|Untagged frames are accepted unless configured otherwise.
?2|31|How many bits of the 802.1Q tag hold the VLAN ID?
+12|This allows 4096 values, of which 1 to 4094 are usable.
-8|This would allow only 256 values.
-16|This is the size of the tag's TPID field.
-32|This is the size of the whole tag.
?2|33|What is needed on each router subinterface in a router-on-a-stick setup? (Choose two.)
+An 802.1Q VLAN number|encapsulation dot1q links the subinterface to its VLAN.
+An IP address in that VLAN's subnet|This becomes the hosts' default gateway.
-A separate physical cable|All VLANs share one physical link.
-A different routing protocol|Connected networks need none.
-A unique hostname|Subinterfaces have no hostnames.
?2|33|Which command turns a Layer 3 switch port into one that takes an IP address directly?
+no switchport|This makes it a routed port.
-switchport mode access|This keeps it a Layer 2 port.
-ip routing|This turns on routing for the whole switch.
-switchport nonegotiate|This stops DTP messages.
?2|35|Which command stops a trunk port from sending DTP messages?
+switchport nonegotiate|Use it on ports set to access or trunk by hand.
-no cdp enable|This stops CDP on the port.
-switchport mode dynamic auto|This keeps DTP on.
-spanning-tree bpdufilter enable|This affects BPDUs, not DTP.
?2|35|A switch in VTP transparent mode receives a VTP update from another switch. What does it do?
+Forwards it without changing its own VLANs|It keeps its own local VLAN database.
-Applies it and deletes its own VLANs|A VTP client or server in the domain could do this.
-Shuts down the port|VTP doesn't disable ports.
-Becomes the VTP server|Its mode doesn't change by itself.
?2|37|What does STP prevent?
+Layer 2 loops|Without it, broadcasts would circle redundant links endlessly.
-Routing loops|TTL and routing protocols deal with these.
-Duplicate IP addresses|STP doesn't look at IP addresses.
-Unauthorized logins|This needs AAA and passwords.
?2|37|In classic STP, which two states does a port pass through between blocking and forwarding? (Choose two.)
+Listening|The port sends and receives BPDUs but learns nothing yet.
+Learning|The port fills its MAC table but doesn't forward user frames.
-Discarding|This is a Rapid STP state.
-Initializing|This isn't an STP state.
-Exchanging|This resembles an OSPF neighbor state.
?2|37|A switch can reach the root over one 100 Mbps link, or over two 1 Gbps links in a row. With short STP costs, which path does it use?
+The two 1 Gbps links|Their total cost is 4 + 4 = 8, which is lower than 19.
-The 100 Mbps link, because it is one hop|STP compares cost, not hops. This path costs 19.
-Both at the same time|STP keeps only one path active per VLAN.
-Neither, until an engineer picks one|STP chooses automatically.
?2|39|Which command lets a Cisco switch set its own priority low enough to become root for VLAN 20?
+spanning-tree vlan 20 root primary|It lowers the priority based on the current root.
-spanning-tree vlan 20 root secondary|This makes it the backup.
-spanning-tree portfast default|This affects access ports.
-spanning-tree mode rapid-pvst|This changes the STP version.
?2|39|Why might an engineer make different switches the root for different VLANs?
+To use links that would otherwise be blocked|Each VLAN can block a different link, spreading the load.
-To let VLANs reach each other without a router|Routing is still required.
-To remove the need for trunks|Trunks still carry the VLANs.
-To stop BPDUs from being sent|BPDUs are still needed.
?2|43|What does Loop Guard do when a blocked port stops receiving BPDUs?
+Keeps it from forwarding|The port goes into a loop-inconsistent state.
-Moves it straight to forwarding|This could create the loop it is meant to stop.
-Makes the switch the root bridge|Loop Guard doesn't change the root.
-Reloads the switch|It acts only on the port.
?2|45|How many port states does Rapid STP have?
+3|Discarding, learning and forwarding.
-5|This is classic STP: disabled, blocking, listening, learning and forwarding.
-4|Listening was removed, and blocking and disabled were merged into discarding.
-2|Learning is still a separate state.
?2|45|In Rapid STP, who sends BPDUs every hello interval?
+Every switch|This helps switches notice a failed neighbor quickly.
-Only the root bridge|In classic STP the root creates them and others pass them on.
-Only switches with blocked ports|Port state doesn't limit this.
-Only access switches|A switch's place in the design doesn't matter.
?2|47|An EtherChannel uses channel-group 1 mode desirable. Which protocol is it using?
+PAgP|desirable and auto are PAgP modes.
-LACP|LACP uses active and passive.
-None, it is static|A static channel uses mode on.
-DTP|DTP negotiates trunks.
?2|47|How does STP treat a working EtherChannel of four links?
+As one logical link|This is why none of the four is blocked.
-As four links, with three blocked|This happens without an EtherChannel.
-It ignores the channel|STP still runs on the port channel.
-As a routed port|This is true only for a Layer 3 EtherChannel, which STP doesn't use.
?2|47|One end of a link is channel-group 5 mode active. Which setting on the other end does NOT form a channel?
+channel-group 9 mode on|Mode on doesn't speak LACP.
-channel-group 5 mode passive|Passive answers active.
-channel-group 9 mode passive|Group numbers are local and don't have to match.
-channel-group 9 mode active|Active works with active.
?2|73|Exhibit: which port on SW2 connects to SW1?~SW1# show cdp neighbors\nDevice ID  Local Intrfce  Holdtme  Capability  Platform   Port ID\nSW2        Gig 0/1        151      S I         WS-C2960   Gig 0/2
+Gig 0/2|Port ID is the neighbor's interface.
-Gig 0/1|This is SW1's own interface.
-Port 151|This is the hold time in seconds.
-WS-C2960|This is the switch model.
?2|73|How often does CDP send messages by default?
+Every 60 seconds|The hold time is 180 seconds.
-Every 30 seconds|This is LLDP's default.
-Every 10 seconds|This is OSPF's hello time on Ethernet.
-Every 2 seconds|This is STP's hello time.
?2|73|A router faces an internet provider on G0/1. Which command stops CDP on that interface only?
+no cdp enable|Entered on the interface, it leaves CDP running elsewhere.
-no cdp run|Entered globally, this turns CDP off everywhere.
-no lldp transmit|This affects LLDP.
-shutdown|This would stop all traffic.
?2|114|Which AP type works by itself, without a controller?
+Autonomous|Each one is configured individually.
-Lightweight|This needs a WLC.
-Local mode|This is a mode of a lightweight AP.
-Sniffer mode|This is a lightweight AP mode for capturing traffic.
?2|114|A branch has lightweight APs managed by a WLC at headquarters. Which mode lets the APs keep switching traffic locally if the WAN fails?
+FlexConnect|It can place client traffic straight onto the branch's VLANs.
-Local|This mode tunnels client traffic to the WLC.
-Monitor|This mode only scans and doesn't serve clients.
-Rogue detector|This mode looks for rogue devices on the wired network.
?2|115|Which setting suits a home or very small office Wi-Fi network best?
+WPA2 or WPA3 Personal|Users join with one shared password.
-WPA3 Enterprise|This needs a RADIUS server, which is more than a home needs.
-WEP|This is broken and shouldn't be used.
-Open with a hidden SSID|Hiding the name isn't security.
?2|116|On a WLC, which port or interface is used for normal in-band management, such as the web GUI?
+Management interface|It handles web, SSH and similar access.
-Virtual interface|This is used for things like guest web login and mobility.
-Service port|This is for out-of-band management.
-Dynamic interface|This connects a WLAN to a VLAN.
?2|16|What does the interface status err-disabled mean?
+The switch shut the port after detecting a problem|A BPDU Guard or port security violation is a common cause.
-No cable is connected|This shows as notconnect.
-An administrator used the shutdown command|This shows as disabled.
-The port is working at half duplex|The port would still show as connected.
?3|19|A router has only connected and local routes. How many routes does it add for one working IPv4 interface?
+2|One connected route for the subnet and one /32 local route.
-1|The local route is added as well.
-3|No default route is added automatically.
-0|Working interfaces with addresses always add routes.
?3|19|Exhibit: a packet is sent to 172.16.9.40. Which interface does it leave from?~C  172.16.8.0/22 is directly connected, G0/0\nS  172.16.0.0/16 via 10.0.0.2 (G0/1)\nO  172.16.9.64/26 via 10.0.0.6 (G0/2)\nS* 0.0.0.0/0 via 10.0.0.10 (G0/3)
+G0/0|172.16.8.0/22 covers 172.16.8.0 to 172.16.11.255 and is the longest match.
-G0/1|/16 matches but is less specific than /22.
-G0/2|This covers only .64 to .127.
-G0/3|The default route is used only when nothing else matches.
?3|19|Exhibit: a packet is sent to 192.168.5.9. What happens?~C  10.0.0.0/30 is directly connected, G0/0\nL  10.0.0.1/32 is directly connected, G0/0\nS  192.168.4.0/24 [1/0] via 10.0.0.2
+The router drops it|192.168.5.9 isn't in 192.168.4.0/24, and there is no default route.
-It is sent to 10.0.0.2|That route covers only 192.168.4.x.
-It is sent out of G0/0 as a broadcast|Routers don't flood unknown packets.
-It is sent to 10.0.0.1|This is the router's own address.
?3|19|In a routing table, what does the code S* mean?
+A static route that is a candidate default route|The star marks a possible gateway of last resort.
-A static route that is down|Routes that are down are removed from the table.
-A summary route made by OSPF|OSPF routes begin with O.
-A secondary static route|No such code exists.
?3|19|Which command shows the exact route a router would use for 10.9.8.7?
+show ip route 10.9.8.7|It displays the best matching entry.
-show ip arp 10.9.8.7|This looks for a MAC address.
-ping 10.9.8.7|This tests reachability but doesn't show the route entry.
-show running-config|This shows settings, not the chosen route.
?3|20|Which static route is written correctly for 192.168.50.0/26 through 10.1.1.2?
+ip route 192.168.50.0 255.255.255.192 10.1.1.2|A /26 mask is 255.255.255.192.
-ip route 192.168.50.0 0.0.0.63 10.1.1.2|Static routes use a subnet mask, not a wildcard mask.
-ip route 192.168.50.0 255.255.255.224 10.1.1.2|This mask is a /27.
-ip route 10.1.1.2 255.255.255.192 192.168.50.0|The destination and next hop are swapped.
?3|20|What is the administrative distance of a static route with no distance typed?
+1|Only a connected route, at 0, is trusted more.
-0|This is for connected routes.
-5|This is an EIGRP summary route.
-90|This is an internal EIGRP route.
?3|22|R1 shows this error: %Invalid next hop address (it's this router). What was the mistake?
+The next hop is one of R1's own addresses|It must be the neighbor's address.
-The next hop is in a different VLAN|A router doesn't check that here.
-The subnet mask is too long|That gives a different error or a wrong route.
-The neighbor is turned off|The router can't tell this from the command.
?3|22|PC1 can ping its own gateway but nothing beyond it. Its gateway router has no route to the server's network. What should be added first?
+A route on the gateway router toward the server's network|Without one, it drops the packets.
-A static ARP entry on PC1 for the server|PC1 only needs the gateway's MAC address.
-A second gateway on PC1 with the server's address|A gateway must be on the PC's own subnet.
-A new cable between PC1 and the switch|PC1 already reaches its gateway.
?3|23|A router receives a packet with a TTL of 1 that must be forwarded. What does it do?
+Drops it and sends back an ICMP Time Exceeded message|Traceroute relies on this behavior.
-Forwards it with a TTL of 0|A packet with TTL 0 isn't forwarded.
-Resets the TTL to 255|Routers only lower the TTL.
-Sends it back to the previous router|The packet isn't returned.
?3|23|PC1 sends its first ever packet to a server on another network. For which address does it send an ARP request?
+The default gateway's IP address|The gateway is the next stop on the local network.
-The server's IP address|The server isn't on the local network, so it can't answer.
-The switch's management IP address|The switch forwards frames without being addressed.
-Its own IP address|This would only check for a duplicate.
?3|49|Which type of route does a router trust most?
+Directly connected|Its administrative distance is 0.
-Static|Its distance is 1.
-Internal EIGRP|Its distance is 90.
-OSPF|Its distance is 110.
?3|49|What does a routing protocol's metric do?
+Compares routes learned by the same protocol|The lowest metric wins.
-Compares routes from different protocols|Administrative distance does this.
-Counts packets sent on a route|This isn't what a metric is.
-Encrypts routing updates|Metrics aren't related to security.
?3|49|Which routing protocol is used between separate organizations on the internet?
+BGP|It is the exterior gateway protocol in use today.
-OSPF|This is used inside one organization.
-EIGRP|This is also an interior protocol.
-RIP|This is an old interior protocol.
?3|51|What metric does RIP use?
+Hop count|The limit is 15; 16 means unreachable.
-Bandwidth and delay|This is EIGRP's default.
-Cost based on bandwidth|This is OSPF.
-AS path length|This is one of BGP's attributes.
?3|50|R1 has an OSPF route to 10.40.0.0/16 and a static route to the same network with distance 200. The OSPF route disappears. What happens?
+The static route enters the routing table|It was waiting as a floating static route.
-Traffic to 10.40.0.0/16 is dropped until OSPF returns|This would be true with no backup.
-The static route is deleted too|It stays in the configuration.
-The static route's distance changes to 110|The distance stays as configured.
?3|50|A host route should send traffic for only 10.3.3.77 through 10.0.0.9. Which command does this?
+ip route 10.3.3.77 255.255.255.255 10.0.0.9|A /32 matches a single address.
-ip route 10.3.3.77 0.0.0.0 10.0.0.9|A mask of zeros isn't valid with this destination.
-ip route 10.3.3.0 255.255.255.0 10.0.0.9|This covers the whole /24.
-ip route 10.0.0.9 255.255.255.255 10.3.3.77|The destination and next hop are swapped.
?3|53|Which area must exist in an OSPF network that has more than one area?
+Area 0|It is the backbone, and other areas connect to it.
-Area 1|This number has no special meaning.
-Area 10|This number has no special meaning.
-Area 255|This number has no special meaning.
?3|53|What do OSPF routers in the same area share with each other?
+Link-state advertisements that build the same map|Each router then works out its own best paths.
-Only their complete routing tables|This describes distance-vector protocols such as RIP.
-Only their MAC address tables|These belong to switches.
-Their running configurations|Routing protocols don't exchange these.
?3|54|Which wildcard mask matches 10.6.32.0/19 in an OSPF network command?
+0.0.31.255|The mask is 255.255.224.0, and its inverse is 0.0.31.255.
-0.0.32.255|This isn't the inverse of a valid mask.
-0.0.15.255|This matches a /20.
-255.255.224.0|This is the subnet mask.
?3|54|Which command, entered on an interface, turns on OSPF there without a network command?
+ip ospf 1 area 0|It gives the process ID and the area.
-router ospf 1|This is a global command that opens OSPF settings.
-ip ospf cost 1|This only sets the cost.
-ospf enable area 0|This isn't a valid command.
?3|55|How should OSPF be set so that 1 Gbps and 10 Gbps links have different costs?
+auto-cost reference-bandwidth 10000|The costs become 10 and 1.
-auto-cost reference-bandwidth 100|This is the default, which gives both a cost of 1.
-ip ospf priority 10|Priority affects the DR election.
-ip ospf hello-interval 1|This changes a timer.
?3|55|Exhibit: OSPF chooses a path from R1 to the LAN behind R4. Which path is used?~Path A: R1 - R2 - R4, link costs 10 and 10\nPath B: R1 - R3 - R4, link costs 1 and 5\nPath C: R1 - R4, link cost 40\n(R4's LAN interface cost: 1)
+Path B|Its total is 1 + 5 + 1 = 7, the lowest.
-Path A|Its total is 21.
-Path C|It has the fewest hops, but its total is 41.
-All three|Only paths with equal cost are shared.
?3|55|What are OSPF's default hello and dead timers on an Ethernet link?
+10 and 40 seconds|The dead timer is four times the hello timer.
-5 and 15 seconds|These are EIGRP's usual hello and hold times.
-30 and 120 seconds|These apply to non-broadcast networks.
-60 and 180 seconds|These are CDP's timers.
?3|57|Which multicast address do OSPF routers use to reach only the DR and BDR?
+224.0.0.6|DROTHERs send their updates here.
-224.0.0.5|This reaches all OSPF routers.
-224.0.0.10|This is EIGRP.
-224.0.0.9|This is RIPv2.
?3|57|Two routers share a direct link set to ip ospf network point-to-point. How many DRs are elected?
+None|Point-to-point links don't need a DR.
-1|Broadcast networks elect one.
-2|A DR and BDR are elected only where needed.
-One per router|Each segment has at most one DR.
?3|57|A new router with OSPF priority 200 joins a LAN that already has a DR with priority 1. What happens?
+The existing DR stays|The election isn't repeated while the DR is working.
-The new router becomes DR at once|OSPF doesn't preempt.
-The new router becomes BDR and the old BDR leaves|An existing BDR also stays.
-Both act as DR|There is only one DR per segment.
?3|57|Which OSPF state means two routers have fully matching link-state databases?
+Full|The database exchange is complete.
-2-Way|They have only seen each other's hellos.
-Init|Only one side has seen a hello.
-Loading|They are still requesting missing details.
?3|57|Exhibit: R1 and R2 are connected on G0/0 but don't become OSPF neighbors. Why?~R1 G0/0: 10.0.12.1/30, area 0, hello 10, dead 40\nR2 G0/0: 10.0.12.2/30, area 0, hello 5, dead 20
+Their timers differ|Hello and dead timers must match.
-Their IP addresses differ|They must be different addresses in the same subnet, and they are.
-Their area is 0|Area 0 is correct and matches.
-Their mask is /30|Both use the same mask.
?3|56|A loopback interface 3.3.3.3/32 is added to a router already running OSPF, whose router ID is 192.168.1.1. When does the ID change to 3.3.3.3?
+After the OSPF process or router restarts|A router keeps its current ID until then.
-Immediately|The ID doesn't change while OSPF is running.
-When a new DR is elected|The election doesn't change router IDs.
-Never, because loopbacks can't be used|Loopbacks are preferred over physical interfaces.
?3|58|Which command shows OSPF neighbors and their states?
+show ip ospf neighbor|It lists each neighbor's ID, state, address and interface.
-show ip route ospf|This shows routes learned from OSPF.
-show ip protocols|This shows general settings of routing protocols.
-show cdp neighbors|This shows Cisco devices, not OSPF states.
?3|59|Hosts use an HSRP group as their gateway. Which address goes in their gateway setting?
+The virtual IP address|It stays the same whichever router is active.
-The active router's real IP address|This would stop working if that router failed.
-The standby router's real IP address|This would bypass the active router.
-The multicast address 224.0.0.2|HSRP version 1 routers use this for hellos.
?3|59|Two routers in an HSRP group have the same priority when they start together. Which one becomes active?
+The one with the higher IP address|This is the tie-breaker.
-The one with the lower IP address|HSRP prefers the higher one.
-The one with the lower MAC address|MAC addresses aren't compared.
-Neither|One always becomes active.
?3|59|The active HSRP router fails and the standby takes over. What does the new active router send to update the switches?
+A gratuitous ARP|Switches learn that the virtual MAC is now on another port.
-A DHCP Offer|This hands out addresses.
-A TCP reset|This closes a TCP connection.
-A BPDU with a lower cost|This is part of STP.
?3|67|Which IPv6 prefix makes a host route?
+/128|It matches exactly one address.
-/64|This is a normal LAN prefix.
-/32|This is a host route in IPv4.
-/0|This is the default route.
?3|67|Which IPv6 static route is a floating route behind OSPFv3?
+ipv6 route 2001:db8:5::/64 2001:db8:1::2 130|130 is higher than OSPF's 110.
-ipv6 route 2001:db8:5::/64 2001:db8:1::2|Its distance is 1, so it would be used first.
-ipv6 route 2001:db8:5::/64 2001:db8:1::2 90|90 is lower than 110, so it would be used first.
-ip route 2001:db8:5::/64 2001:db8:1::2 130|IPv6 routes start with ipv6 route.
?3|67|An IPv6 interface has only the command ipv6 enable. What address does it have?
+A link-local address|It is created automatically and works only on that link.
-A global unicast address|This must be configured or learned.
-A unique local address|This must also be configured.
-No address at all|The command creates one.
?3|33|Hosts in VLAN 10 use a Layer 3 switch as their gateway. Where is the gateway's IP address configured?
+On interface VLAN 10|The SVI is the Layer 3 interface for that VLAN.
-On each access port in VLAN 10|Access ports are Layer 2.
-Under vlan 10 configuration|This is for settings such as the name.
-On the trunk's native VLAN|This handles untagged frames.
?3|34|Exhibit: R1 routes between VLANs. Hosts in VLAN 20 can't reach their gateway. What is wrong?~interface g0/0.10\n encapsulation dot1q 10\n ip address 10.0.10.1 255.255.255.0\ninterface g0/0.20\n encapsulation dot1q 200\n ip address 10.0.20.1 255.255.255.0
+The second subinterface has the wrong VLAN number|It says 200 instead of 20.
-The subinterface numbers must be consecutive|Any numbers are allowed.
-Both subinterfaces need the same IP address|Each VLAN needs its own gateway address.
-Subinterfaces can't use a /24 mask|Any suitable mask works.
?3|106|Why should the STP root bridge and the active HSRP router for a VLAN be the same device?
+So traffic takes a direct path to its gateway|Otherwise frames may cross an extra link between switches.
-So HSRP can send BPDUs|HSRP and STP are separate protocols.
-Because HSRP won't start otherwise|It works, but less efficiently.
-So both routers can be active|One router is active for each group.
?3|18|A router receives a packet larger than the next link's MTU, and the Don't Fragment bit is set. What does it do?
+Drops it and reports back with an ICMP message|The sender can then use smaller packets.
-Splits it into fragments|The bit forbids this.
-Sends it anyway|The link can't carry it.
-Compresses it to fit|Routers don't do this by default.
?4|89|A company wants its web server at 10.1.1.80 always reachable from the internet at 203.0.113.80. Which NAT type fits?
+Static NAT|It permanently maps one inside address to one outside address.
-PAT with interface overload|By itself this is for connections started from inside.
-Dynamic NAT with a pool|The address could change.
-No NAT at all|10.1.1.80 is private and can't be reached from the internet directly.
?4|90|Which command creates a permanent one-to-one NAT mapping for this server?~Inside host: 10.1.1.80\nPublic address: 203.0.113.80
+ip nat inside source static 10.1.1.80 203.0.113.80|The inside local address comes first, then the inside global.
-ip nat inside source static 203.0.113.80 10.1.1.80|The addresses are reversed.
-ip nat pool WEB 10.1.1.80 203.0.113.80 netmask 255.255.255.0|A pool is a range for dynamic NAT.
-ip nat outside source list 1 pool WEB|This translates outside addresses.
?4|92|A dynamic NAT pool has 4 public addresses and no overload. Five inside hosts connect at once. What happens to the fifth?
+Its packets are dropped until an address is free|Each host needs its own address.
-It shares an address with the first host|This needs overload.
-It uses its private address on the internet|Private addresses aren't routed there.
-The router creates another public address|The pool size is fixed.
?4|91|Exhibit: which address does the outside web server see as the sender?~R1# show ip nat translations\nPro  Inside global        Inside local        Outside global\ntcp  198.51.100.4:50112   192.168.10.21:50112  203.0.113.60:443
+198.51.100.4|This is the inside global address.
-192.168.10.21|This is the host's private address.
-203.0.113.60|This is the web server itself.
-0.0.0.0|This isn't in the table.
?4|75|Which command makes a router get its time from the server 10.0.0.50?
+ntp server 10.0.0.50|The router becomes an NTP client of that server.
-ntp master 10|This makes the router itself a time source.
-clock set 10.0.0.50|This sets the clock by hand and takes a time, not an address.
-ntp peer 224.0.1.1|This is a multicast address, not the server.
?4|75|Why does accurate time matter when investigating a network problem?
+Log entries from different devices can be lined up|Then you can see what happened first.
-Routers can't forward packets without it|Forwarding doesn't need the clock.
-DNS names stop resolving after one minute|Ordinary DNS lookups don't depend on this.
-Switch ports change speed when the clock is wrong|Speed isn't related to time.
?4|77|Which DNS record tells other mail servers where to deliver a domain's email?
+MX|It names the domain's mail server.
-CNAME|This is an alias for another name.
-PTR|This maps an address to a name.
-NS|This names the domain's DNS servers.
?4|78|Which Windows command clears saved DNS answers on a PC?
+ipconfig /flushdns|It empties the PC's DNS cache.
-ipconfig /release|This gives up a DHCP address.
-nslookup|This sends a DNS query.
-arp -d|This clears saved MAC addresses.
?4|79|A DHCP pool is 192.168.3.0/24, and printers use .1 to .20 by hand. Which command keeps those out of the pool?
+ip dhcp excluded-address 192.168.3.1 192.168.3.20|It is entered in global configuration mode.
-network 192.168.3.21 255.255.255.0|This doesn't exclude addresses.
-default-router 192.168.3.1 192.168.3.20|This sets the clients' gateways.
-lease 20|This sets how long addresses are kept.
?4|79|Which command inside a DHCP pool gives clients their gateway?
+default-router|It is followed by the gateway's address.
-ip default-gateway|This is for a Layer 2 switch's own traffic.
-dns-server|This gives clients a DNS server.
-ip helper-address|This is an interface command for a relay.
?4|81|What does an SNMP manager query on a device to read one specific value, such as an interface's status?
+An OID|Each value in the MIB has its own object identifier.
-A VLAN ID|This identifies a VLAN.
-A stratum|This belongs to NTP.
-A facility|This is part of a Syslog message.
?4|83|Which Syslog severity is the most serious?
+0, emergency|It means the system is unusable.
-7, debugging|This is the least serious.
-1, alert|This is second.
-5, notification|This is a normal but notable event.
?4|87|How does active-mode FTP differ from TFTP?
+It uses TCP, with separate control and data connections|Control uses port 21 and data uses port 20.
-It uses UDP and has no login|This describes TFTP.
-It encrypts the password|Plain FTP sends it in clear text.
-It can only copy IOS images|FTP can transfer any file.
?4|93|Which two problems does QoS mainly manage? (Choose two.)
+Delay|Voice needs packets to arrive quickly.
+Jitter|This is variation in delay, which breaks up audio.
-Duplicate MAC addresses|This is a Layer 2 fault.
-Weak passwords|This is a security problem.
-Wrong subnet masks|This is a configuration mistake.
?5|97|Which goal of the CIA triad is broken when an attacker reads private files but changes nothing?
+Confidentiality|Only allowed people should be able to read the data.
-Integrity|This is broken when data is altered.
-Availability|This is broken when data or services can't be reached.
-Authentication|This isn't part of the triad.
?5|97|A server is flooded with TCP SYN messages and can't answer real users. What kind of attack is this?
+Denial of service|It uses up the server's resources.
-Phishing|This tricks a person into giving something away.
-Reconnaissance|This gathers information about a target.
-Spoofed web certificate|This would help someone impersonate a site.
?5|97|Someone follows an employee through a locked door without using a badge. What is this called?
+Tailgating|It defeats physical access control.
-Vishing|This uses phone calls.
-Pharming|This sends users to a fake website.
-Smishing|This uses text messages.
?5|97|Which port does RADIUS use for authentication?
+UDP 1812|Accounting uses UDP 1813.
-TCP 49|This is TACACS+.
-TCP 443|This is HTTPS.
-UDP 514|This is Syslog.
?5|9|Which commands require a password on the console port?~The device has no usernames configured.
+line console 0, password, login|login turns on the check for the line's password.
-line console 0, password, no login|no login lets anyone in.
-line vty 0 15, password, login|This protects remote access.
-enable secret on its own|This protects privileged mode, not the console login.
?5|9|What does service password-encryption do?
+Lightly scrambles plain-text passwords in the config|It uses type 7, which is easy to reverse.
-Turns every password into a strong one-way hash|enable secret does this for its own password.
-Encrypts Telnet sessions|Telnet stays unencrypted.
-Forces users to pick long passwords|This is a password-length setting.
?5|85|Which configuration restricts who can reach a router's vty lines by IP address?
+access-class with an ACL|It is applied under line vty.
-ip access-group on a loopback|This filters traffic through an interface.
-switchport port-security|This limits MAC addresses on a switch port.
-ip nat inside|This is for address translation.
?5|99|Exhibit: what happens when a third device sends traffic on this port?~interface f0/6\n switchport mode access\n switchport port-security\n switchport port-security maximum 2\n switchport port-security violation restrict
+Its traffic is dropped, and the violation is counted|Restrict keeps the port up for the first two devices.
-The port is err-disabled|This is shutdown mode.
-Its traffic is allowed|The maximum is 2.
-The first device is removed to make room|Addresses aren't swapped.
?5|99|Port security is refused on a port with the message "is a dynamic port". What should be done?
+Set the port to access or trunk mode by hand|Port security doesn't work on a dynamic port.
-Raise the maximum number of addresses|The number isn't the problem.
-Turn off STP|Port security works with STP.
-Give the port an IP address|This is a Layer 2 feature.
?5|101|Which DHCP messages does DHCP snooping always drop on an untrusted port?
+Offer and Ack|Only servers send these, and servers belong on trusted ports.
-Discover and Request|Clients send these, so they are checked and allowed.
-Discover only|Clients need to send this.
-None|Then a rogue server could answer clients.
?5|102|DHCP snooping is on globally, but nothing is being checked in VLAN 30. Which command is missing?
+ip dhcp snooping vlan 30|It must be turned on for each VLAN.
-ip dhcp pool VLAN30|This creates a server pool.
-ip dhcp snooping trust on all ports|This would remove the protection.
-ip helper-address 30|This isn't valid, and relays aren't the issue.
?5|103|What attack does Dynamic ARP Inspection mainly stop?
+ARP poisoning|An attacker sends false ARP replies to intercept traffic.
-MAC flooding|Port security limits this.
-VLAN hopping|Turning off DTP and changing the native VLAN help here.
-Password guessing|Strong passwords and lockouts help here.
?5|69|Which ACL line matches only the host 10.2.2.9?
+access-list 12 permit host 10.2.2.9|host means a wildcard mask of 0.0.0.0.
-access-list 12 permit 10.2.2.9 0.0.0.255|This matches all of 10.2.2.x.
-access-list 12 permit any|This matches everything.
-access-list 12 permit 10.2.2.0 0.0.0.15|This matches 10.2.2.0 to 10.2.2.15.
?5|69|Exhibit: ACL 7 is applied outbound toward the server LAN. Which PC is blocked?~access-list 7 permit 10.0.5.0 0.0.0.127\naccess-list 7 permit host 10.0.5.200
+10.0.5.150|It matches neither line, so the hidden deny drops it.
-10.0.5.100|Line 1 permits .0 to .127.
-10.0.5.200|Line 2 permits it.
-10.0.5.1|Line 1 permits it.
?5|69|How many ACLs can filter IPv4 traffic on one interface in one direction?
+One|A second one replaces the first.
-Two|You can have one inbound and one outbound.
-One per VLAN on the switch|The limit is per interface and direction.
-As many as needed|Combine the rules into one ACL.
?5|71|Which line stops 10.8.0.0/16 from sending DNS queries over UDP to any server?
+deny udp 10.8.0.0 0.0.255.255 any eq 53|DNS uses port 53, and it is the destination port.
-deny udp 10.8.0.0 0.0.255.255 eq 53 any|This matches a source port of 53.
-deny tcp 10.8.0.0 0.0.255.255 any eq 53|This doesn't match UDP.
-deny udp 10.8.0.0 0.0.255.255 any eq 67|This is the DHCP server port.
?5|71|Line 10 of an ACL is permit ip any any. Line 20 is deny tcp any any eq 23. Is Telnet blocked?
+No, line 10 matches first|Specific rules must come before general ones.
-Yes, deny always beats permit|The first match wins, whichever it is.
-Yes, the most specific line wins|Longest match is for routing, not ACLs.
-No, ACLs can't filter Telnet|An extended ACL can match TCP port 23.
?5|71|Where should an extended ACL usually be placed?
+Close to the source|Unwanted traffic is stopped before it crosses the network.
-Close to the destination|This is the advice for standard ACLs.
-On the DNS server|ACLs like this are applied on network devices.
-Only on switch trunks|They are normally used on routed interfaces.
?5|107|In IPsec tunnel mode with ESP, what is encrypted?
+The whole original packet|A new IP header is added in front.
-Only the original payload|This is transport mode.
-Only the new IP header|Routers must be able to read this.
-Nothing|This describes GRE alone.
?5|108|Why is GRE often used together with IPsec?
+GRE carries multicast such as OSPF, and IPsec encrypts it|Each fills the other's gap.
-GRE encrypts, and IPsec only adds a header|IPsec does the encrypting.
-IPsec can't work without GRE|IPsec works alone for unicast traffic.
-GRE makes IPsec packets smaller|GRE adds extra headers.
?5|115|Which part of WPA2-Enterprise checks each user's own login?
+A RADIUS server using 802.1X|Each person signs in with their own account or certificate.
-A single shared password|This is Personal mode.
-The AP's MAC address list|MAC filtering is easy to get around.
-The SSID|This is only the network's name.
?5|97|Which program teaches all employees to notice suspicious emails?
+User awareness|It is aimed at everyone and often includes fake phishing tests.
-Physical access control|This includes locks and badges.
-Accounting|This records what users do.
-Change management|This controls how systems are changed.
?6|118|Which task belongs to a device's data plane?
+Forwarding a packet out of an interface|This happens for every packet.
-Forming an OSPF neighbor|This is the control plane.
-Accepting an SSH login|This is the management plane.
-Building the routing table|This is the control plane.
?6|118|A switch's control plane decisions are moved to a central controller. What is this approach called?
+Software-defined networking|The controller programs the devices.
-Network address translation|This changes IP addresses.
-Link aggregation|This bundles links.
-Server virtualization|This runs several virtual servers on one machine.
?6|118|Which is a common southbound interface?
+NETCONF|A controller uses it to configure devices.
-A web dashboard for users|This is on the northbound side.
-SMTP|This sends email.
-DNS|This translates names.
?6|123|What does Cisco Catalyst Center (formerly DNA Center) do?
+Manages and automates a campus network from one place|It can also act as the controller for SD-Access.
-Runs virtual machines for employees|This is a hypervisor's job.
-Replaces the need for switches|It manages them.
-Provides public DNS|This isn't its purpose.
?6|123|What does VXLAN provide in SD-Access?
+The data plane tunnels of the overlay|It carries user traffic across the fabric.
-The control plane that tracks hosts|This is LISP.
-The physical cabling|This is part of the underlay.
-Login checks for users|ISE handles identity and policy.
?6|121|Which HTTP method usually reads data without changing it?
+GET|It matches Read in CRUD.
-POST|This normally creates something.
-PUT|This replaces or updates something.
-DELETE|This removes something.
?6|121|A script gets status code 201 from a REST API. What does this say?
+A new resource was created|It is a success code often returned after POST.
-The request was badly formed|This is 400.
-The resource moved to another address|This is a 3xx code such as 301.
-The server is too busy|This is 503.
?6|121|What does it mean that a REST API is stateless?
+Each request carries everything the server needs|The server doesn't rely on memory of earlier requests.
-It can only send one request in total|There is no such limit.
-It never returns data|GET requests return data.
-It works only when the device is powered off|The device must be running.
?6|122|Which part of an HTTP request usually carries an API token?
+The Authorization header|A common form is Bearer followed by the token.
-The TCP source port|This identifies the client's connection.
-The status code|This is in the response.
-The destination MAC address|This belongs to the Ethernet frame.
?6|122|Why is an access token that expires after an hour safer than a permanent password?
+A stolen token is useful only for a short time|It also doesn't reveal the user's password.
-It can never be stolen|It can be, so HTTPS is still needed.
-It needs no encryption|It should be sent over HTTPS.
-It works for every user at once|It is tied to one user or application.
?6|120|How many key-value pairs are at the top level of this JSON?~{\n  "name": "R7",\n  "up": true,\n  "ports": {\n    "g0/0": "10.0.0.1",\n    "g0/1": null\n  }\n}
+3|They are name, up and ports. The other two are inside ports.
-5|This counts the two inside the nested object.
-2|This counts only the simple values.
-1|The object has more than one key.
?6|120|Which data format uses indentation to show structure?
+YAML|Spaces matter, and Ansible playbooks use it.
-JSON|This uses braces and brackets; its spacing is optional.
-XML|This uses opening and closing tags.
-CSV|This uses commas and lines.
?6|120|In JSON, what is the difference between 10 and "10"?
+The first is a number and the second is a string|Quotes make a value text.
-None|A program may treat them very differently.
-The second is a boolean|Booleans are true and false.
-The first is invalid|Numbers are written without quotes.
?6|124|What does an Ansible inventory contain?
+The devices to manage|It can also hold groups and variables.
-The steps to run|This is a playbook.
-Past command output|Ansible doesn't store this in the inventory.
-A list of spare hardware|The word is used differently here.
?6|125|In Terraform, which command shows what would change without changing it?
+terraform plan|It gives a preview to review.
-terraform apply|This makes the changes.
-terraform destroy|This removes resources.
-terraform init|This prepares the working folder and downloads providers.
?6|119|Which describes generative AI?
+It creates new content such as text or code|It learns patterns and produces something new.
-It only sorts data into fixed groups|This is classification.
-It only forecasts future values|This is predictive AI.
-It follows hand-written if-then rules|This is ordinary automation.
?2|31|Which command shows one port's administrative mode, operational mode and native VLAN?
+show interfaces g0/1 switchport|It gives the port's full Layer 2 details.
-show vlan brief|This lists VLANs and their access ports.
-show ip interface g0/1|This shows IP settings.
-show mac address-table interface g0/1|This shows MAC addresses learned on the port.
?2|116|On a Cisco WLC, which QoS level is meant for voice traffic?
+Platinum|It is the highest of the four levels.
-Gold|This is meant for video.
-Silver|This is best effort, the default.
-Bronze|This is for background traffic.
?2|45|Two switches running Rapid STP are joined by a full-duplex link. Which link type do they use by default?
+Point-to-point|Full duplex means there are only two devices, so the ports can change state quickly.
-Shared|This is used for half-duplex links.
-Edge|This is for ports to end devices, set with PortFast.
-Virtual|This isn't a Rapid STP link type.
?3|51|In EIGRP, what is a feasible successor?
+A backup route known to be free of loops|It can take over right away if the best route fails.
-The best route to a network|This is the successor.
-A neighbor that has stopped sending hellos|This is a failed neighbor.
-The router with the highest priority|EIGRP doesn't elect a leading router.
?3|57|Two directly connected OSPF routers have the same router ID. What happens?
+They don't become neighbors|Each router ID must be unique.
-The one with the higher IP address picks a new ID|Router IDs don't change by themselves.
-They become neighbors but share no routes|They don't get that far.
-Both become the DR|There is no working neighbor relationship to elect one.
?3|24|What does traceroute show?
+The routers a packet passes through|It sends packets with a rising TTL and notes who replies.
-The MAC address of every device on the path|Those are visible only on each local link.
-The routing table of the destination|Only that device's own commands show this.
-The bandwidth of each link|It reports round-trip times, not bandwidth.
?5|100|What does errdisable recovery cause psecure-violation do?
+Brings ports back automatically after a wait|The default wait is 300 seconds.
-Stops port security from shutting ports|Ports are still shut after a violation.
-Deletes sticky MAC addresses|It doesn't change learned addresses.
-Sends an email to the administrator|The command doesn't send messages.`;
