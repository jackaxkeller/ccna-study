// The course: # section, @number|YouTube id|seconds|day|title|description, then that video's cards as question|answer (\n is a line break).
// Card ids come from their position, so add new cards at the END of a video's list to keep people's progress.
window.COURSE_TEXT = String.raw`#Network basics
@1|H8W9oMNSuwo|1826|Day 1|Network Devices|Meet the main building blocks of a network: clients, servers, switches, routers and firewalls, and what each one is for.
What is a network?|Two or more devices connected so they can share data and services.
What is the job of a switch?|To connect devices within the same LAN, such as the PCs and printers on one floor.
What is the job of a router?|To connect different networks and send traffic between them, such as an office LAN and the internet.
Can the same computer be both a client and a server?|Yes. It depends on its role at that moment: asking for a service (client) or providing one (server).
What does a firewall do?|Allows or blocks traffic based on rules. It can sit at the network edge or run as software on a PC.
What does "next-generation" mean for a firewall (NGFW)?|It does more than check addresses and ports. It can recognize applications and block known attacks.
Why does a switch usually have many more ports than a router?|A switch connects lots of end devices. A router only needs a port for each network it joins.
@2|6Atw8oMtVTA|896|Day 1 Extra|Anki Flashcards|How to use Anki flashcards alongside the course so you remember earlier topics as you go. You can do the same with the decks on this site.
What is spaced repetition?|Reviewing something at growing intervals, just before you would forget it.
Why test yourself instead of rereading notes?|Pulling an answer from memory strengthens it far more than seeing it again.
You got a card right, but only after a long struggle. Which grade fits?|Hard. Save Easy for answers that come instantly.
What should you do if you miss a few days of reviews?|Work through the overdue cards first, then add new ones again.
@3|a1Im6GYaSno|918|Day 1 Lab|Packet Tracer Introduction|A first look at Cisco Packet Tracer, the free network simulator used for the course's labs.
What is Cisco Packet Tracer?|A free program that simulates Cisco routers, switches and PCs, so you can practice without real equipment.
What is a .pkt file?|A saved Packet Tracer lab. Open it in Packet Tracer to load the network.
What does simulation mode in Packet Tracer let you do?|Watch packets move one step at a time and open them to see what is inside.
Is Packet Tracer exactly the same as real Cisco equipment?|No. It supports most CCNA-level commands, but some real features are missing or behave differently.
@4|ieTH5lVhNaY|2152|Day 2|Interfaces and Cables|The cables and ports that join a network: copper, fiber, connectors and Ethernet standards.
What connector is on a normal Ethernet cable?|RJ45, with 8 pins.
What does UTP stand for?|Unshielded Twisted Pair. The wires are twisted in pairs to reduce interference.
What is the maximum length of a UTP Ethernet cable?|100 meters.
What speeds do 10BASE-T, 100BASE-T and 1000BASE-T mean?|10 Mbps, 100 Mbps and 1,000 Mbps (1 Gbps). The T means twisted pair.
How many wire pairs does Gigabit copper Ethernet use?|All four pairs. 10 and 100 Mbps Ethernet use only two.
Single-mode or multimode fiber for a link between distant buildings?|Single-mode. It has a narrower core and carries light much farther.
What does Auto MDI-X do?|Adjusts which pins send and receive, so straight-through and crossover cables both work.
What is an SFP?|A small removable module that lets a switch or router port accept a fiber (or copper) connection.
@5|K6Qt23sY68Y|333|Day 2 Lab|Connecting Devices|Practice picking the right cable and connecting devices together in Packet Tracer.
Without Auto MDI-X, which cable connects a PC to a switch?|Straight-through.
Without Auto MDI-X, which cable connects two switches?|Crossover, because they are the same kind of device.
Two buildings are 3 km apart. Which cable type fits?|Single-mode fiber. Copper stops at 100 m and multimode reaches only a few hundred meters.
A new link light won't come on. What is the first thing to check?|The physical layer: cable seated, correct cable type, undamaged, and the port turned on.
@6|yM-XNq9ADlI|2562|Day 3|How the TCP/IP model works|How data travels through the layers of the TCP/IP model, and why networking is split into layers at all.
Why is networking split into layers?|Each layer does one job, so parts can change or be troubleshot separately. Wi-Fi can replace Ethernet without changing your browser.
What are the layers of the five-layer TCP/IP model, bottom to top?|Physical, Data Link, Network, Transport, Application
What does the Transport layer add that the Network layer doesn't?|Port numbers, so data reaches the right application, plus reliability if TCP is used.
What does the Data Link layer handle?|Delivery across one link, such as from your PC to the next switch or router, using MAC addresses.
What does the Network layer handle?|Delivery from the original sender to the final destination across networks, using IP addresses.
What is encapsulation?|Each layer wraps the data from the layer above with its own header.
Name the data unit at Layers 4, 3 and 2.|Segment (TCP), packet, frame.
@7|7nmYoL0t2tU|485|Day 3 Lab|OSI Model|Look at the OSI model's layers in action by inspecting traffic in Packet Tracer.
What are the 7 OSI layers, bottom to top?|Physical, Data Link, Network, Transport, Session, Presentation, Application
Which OSI layers does TCP/IP combine into its Application layer?|Session, Presentation and Application (5, 6 and 7).
A website shows an error page but ping works. Which end of the OSI model do you check?|The top: Layer 7. Successful ping shows Layers 1 to 3 are working.
What is "bottom-up" troubleshooting?|Start at Layer 1 (cable, link light) and work up until you find the fault.
@8|IYbtai7Nu2g|1866|Day 4|Intro to the CLI|Your first look at the Cisco IOS command line: how to connect, move between modes, protect access and save your work.
How do you connect to a new Cisco device with no IP address?|With a console cable and a terminal program such as PuTTY.
What are the default PuTTY serial settings for Cisco?|9600 baud, 8 data bits, no parity, 1 stop bit.
What does the prompt Router# tell you?|You are in privileged EXEC mode.
Which command enters global configuration mode?|configure terminal (conf t for short)
What is the difference between running-config and startup-config?|Running is active now, in RAM. Startup is saved and loads at boot.
How do you save your configuration?|copy running-config startup-config, or write memory.
Why choose enable secret over enable password?|It stores the password as a hash instead of readable text.
What does service password-encryption do?|Lightly scrambles plain-text passwords in the config. It is weak, but stops someone reading them over your shoulder.
@9|SDocmq1c05s|626|Day 4 Lab|Basic Device Security|Practice naming a device and protecting it with passwords in Packet Tracer.
Which command renames a switch to SW1?|hostname SW1 (in global configuration mode)
If both enable password and enable secret are set, which one works?|enable secret.
How do you remove a setting you configured by mistake?|Enter the same command with no in front.
Which command shows the active configuration?|show running-config
#Ethernet switching and IP addresses
@10|u2n762WG0Vo|2293|Day 5|Ethernet LAN Switching (Part 1)|What is inside an Ethernet frame, and how switches learn where devices are.
What are the main parts of an Ethernet frame?|Preamble and SFD, destination MAC, source MAC, type or length, data, and FCS.
What is the FCS at the end of a frame for?|Detecting errors. A damaged frame is dropped.
How long is a MAC address?|48 bits (6 bytes), written as 12 hexadecimal digits.
What does the first half of a MAC address identify?|The manufacturer. It is called the OUI.
How does a switch fill its MAC address table?|From the source MAC of each frame, matched with the port it came in on.
What is an unknown unicast frame, and what happens to it?|A frame for one device whose MAC isn't in the table. The switch floods it to all other ports in the VLAN.
How long does a Cisco switch keep an unused dynamic MAC entry by default?|5 minutes (300 seconds).
@11|5q1pqdmdPjo|2021|Day 6|Ethernet LAN Switching (Part 2)|How ARP finds a MAC address from an IP address, how ping works, and how to read a switch's MAC table.
What question does ARP answer?|"Which MAC address belongs to this IP address on my network?"
What destination MAC does an ARP request use?|FFFF.FFFF.FFFF, the broadcast address. Everyone on the LAN receives it.
Why does the first ping sometimes fail when the rest work?|The device was still using ARP to find the MAC address.
Which protocol does ping use?|ICMP: echo request and echo reply.
Which command shows a switch's MAC address table?|show mac address-table
Which command clears learned MAC addresses on a switch?|clear mac address-table dynamic
What is the minimum Ethernet frame size?|64 bytes (without the preamble). Smaller payloads are padded.
@12|Ig0dSaOQDI8|629|Day 6 Lab|Analyzing Ethernet Switching|Watch ARP and MAC learning happen step by step in Packet Tracer.
A switch was just turned on. What is in its MAC address table?|No learned device addresses yet. It learns as devices send frames.
PC1 pings PC2 for the first time. What is sent before the ping?|An ARP request to find PC2's MAC address.
Does the switch flood the ARP reply?|Normally no. It is unicast, and the switch learned the requester's port from the ARP request.
How do you see the ARP table on a Windows PC and a Cisco router?|Windows: arp -a\nCisco: show arp
@13|3ROdsfEUuhs|2421|Day 7|IPv4 Addressing (Part 1)|The basics of IPv4 addresses: binary, octets, prefix lengths and address classes.
How many bits are in an IPv4 address?|32, in four octets of 8 bits.
What are the bit values in one octet?|128, 64, 32, 16, 8, 4, 2, 1
Convert 10101000 to decimal.|168 (128 + 32 + 8)
Convert 200 to binary.|11001000 (128 + 64 + 8)
What does /24 mean?|The first 24 bits are the network part. The mask is 255.255.255.0.
What are the first-octet ranges of classes A, B and C?|A: 1–126 (127 is loopback)\nB: 128–191\nC: 192–223
What are the default masks for classes A, B and C?|A: /8\nB: /16\nC: /24
What is an address with all host bits set to 0?|The network address. It names the network and can't be given to a device.
@14|FiAatRd84XI|1842|Day 8|IPv4 Addressing (Part 2)|Work out how many hosts fit in a network and its first and last addresses, then set IP addresses on a router.
What is an address with all host bits set to 1?|The broadcast address: it reaches every device on that network.
How do you calculate usable hosts?|2 to the power of host bits, minus 2.
For 192.168.1.0/24, what are the first and last usable addresses?|192.168.1.1 and 192.168.1.254
Which commands give a router interface the address 10.0.0.1/24 and turn it on?|ip address 10.0.0.1 255.255.255.0\nno shutdown
Which command quickly shows interface IPs and status?|show ip interface brief
In that output, what do "Status" and "Protocol" mean?|Status is Layer 1 (is the port physically up?). Protocol is Layer 2 (is the link working?).
What does "administratively down" mean?|The interface is turned off by the shutdown command.
@15|e1jbvyMeS5I|606|Day 8 Lab|Configuring IP Addresses|Practice putting IP addresses on router interfaces and testing them.
Are Cisco router interfaces on or off by default?|Off. Use no shutdown to turn them on.
How do you add a note to an interface saying what it connects to?|description followed by your text, in interface mode.
You set an IP on a PC but can't ping the router. Name two PC settings to check.|The IP address and the subnet mask. They must put the PC in the router's network.
How do you check an IP setting on the router without leaving config mode?|Put do in front, such as do show ip interface brief.
@16|cCqluocfQe0|1948|Day 9|Switch Interfaces|Switch port settings: speed, duplex, interface status and error counters.
What is the difference between half and full duplex?|Half: send or receive, not both at once. Full: both at the same time.
What is autonegotiation?|Two ports agree on the best speed and duplex they both support.
Are Cisco switch ports on or off by default?|On. They show as "notconnect" until something is plugged in.
What is a duplex mismatch, and what does it look like?|One side is full and the other half. The link works but is slow, with errors and late collisions.
Which command shows port status, VLAN, duplex and speed in one table?|show interfaces status
What does a rising CRC error count usually suggest?|Damaged frames, often from a bad cable or interference.
How do you configure ports 1 to 12 at once?|interface range fastethernet0/1 - 12
Why shut down unused switch ports?|So nobody can plug in an unauthorized device.
@17|rzDb5DoBKRk|714|Day 9 Lab|Configuring Interfaces|Practice setting speed, duplex and descriptions, and shutting unused ports.
Which commands set a port to 100 Mbps, full duplex?|speed 100\nduplex full
If you set speed and duplex by hand on one end, what about the other?|Set it to match, or you risk a mismatch.
Which command checks one interface in detail, including errors?|show interfaces followed by the interface name.
What status does a disabled port show in show interfaces status?|disabled
@18|aQB22y4liXA|1811|Day 10|IPv4 Header|What each field in the IPv4 header does as a packet crosses a network.
What does the TTL field do?|Drops by 1 at each router. At 0 the packet is discarded, which stops endless loops.
What does the Protocol field tell the receiver?|What is inside: 1 is ICMP, 6 is TCP, 17 is UDP, 89 is OSPF.
What is the smallest and largest IPv4 header size?|20 bytes and 60 bytes.
What is the DSCP field used for?|QoS: marking traffic, such as voice, for priority.
What is fragmentation?|Splitting a packet that is too big for the link (over the MTU) into smaller pieces.
What is the usual MTU on Ethernet?|1,500 bytes.
What does the header checksum protect?|Only the IPv4 header, not the data inside.
#Routing and subnetting
@19|aHwAm8GYbn8|1860|Day 11 (part 1)|Routing Fundamentals|What routing is, and how a router uses its routing table to choose where to send a packet.
What is a routing table?|A router's list of known networks and how to reach each one.
Which command shows the routing table?|show ip route
Which two routes appear automatically when you address and enable an interface?|A connected route (C) for the network and a local route (L) for the interface's own address.
What prefix length does a local route have?|/32, because it matches exactly one address.
Which route wins if several match a destination?|The most specific: the longest prefix length.
What does a router do with a packet that matches no route?|Drops it.
Switches flood unknown destinations. Do routers?|No. A router drops a packet if it has no matching route.
@20|YCv4-_sMvYE|2264|Day 11 (part 2)|Static Routing|Teach a router about distant networks by typing routes in by hand, including a default route.
What is a default gateway?|The router address a PC uses to reach other networks.
What does a static route need?|The destination network, its mask, and the next-hop address or exit interface.
Write a static route to 192.168.4.0/24 through 10.0.0.2.|ip route 192.168.4.0 255.255.255.0 10.0.0.2
What is a default route?|A route to 0.0.0.0/0, used when nothing more specific matches. It often points to the internet.
Write a default route through 203.0.113.1.|ip route 0.0.0.0 0.0.0.0 203.0.113.1
Why do routers need a route in both directions?|Replies have to get back. With only a one-way route, ping fails.
What code marks a static route in the routing table?|S (S* for a static default route).
@21|XHxOtIav2k8|749|Day 11 Lab 1|Configuring Static Routes|Practice adding static routes so PCs in different networks can reach each other.
Three routers sit in a row. Does the middle one need a route to each end's LAN?|Yes. Every router along the path needs a route to the destination, and one back to the source.
How do you find which hop is failing on Windows?|tracert followed by the destination IP.
Which command removes a wrong static route?|The same ip route command with no in front.
You added a second, corrected static route. Is the old one replaced?|No. Both stay in the config. Remove the wrong one.
@22|3z8YGEVFTiA|585|Day 11 Lab 2|Troubleshooting Static Routes|Find and fix broken static routes, the way you would on a real ticket.
PC1 can ping its gateway but not PC2 in another network. Where do you look?|Routing: the routes on each router, and PC2's own gateway.
A static route isn't in show ip route though you typed it. Why might that be?|Its next hop can't be reached, or its exit interface is down.
Which three mistakes commonly break a static route?|Wrong destination network, wrong mask, or wrong next hop.
How do you see only the static routes?|show ip route static, or show running-config and look for ip route.
@23|4YrYV2io3as|1213|Day 12|The Life of a Packet|Follow one packet across several routers and see which addresses change along the way.
Which addresses stay the same end to end: IP or MAC?|IP addresses (unless NAT is used). MAC addresses change at each router.
A PC sends to a remote network. Whose MAC does it look up with ARP?|Its default gateway's.
What does a router do with the old Ethernet frame?|Removes it, checks the packet's destination IP, then builds a new frame for the next link.
Do switches change the MAC addresses in frames they forward?|No. Only the routers build new frames.
What source MAC is on a frame leaving a router?|The router's own outgoing interface MAC.
@24|bfsEqDeHbpI|936|Day 12 Lab|Life of a Packet|Predict the MAC and IP addresses at each step, then check them in Packet Tracer.
PC1 sends to PC4 through R1. What is the destination MAC on the first frame?|R1's MAC on PC1's network.
What is the destination IP on that same frame's packet?|PC4's IP address, not the router's.
On the last link, whose MAC is the destination?|The destination PC's.
How do you see a router interface's MAC address?|show interfaces, on the line with "address is".
@25|bQ8sdpGQu8c|1734|Day 13|Subnetting (Part 1)|Why networks are divided, and how to split one into smaller subnets.
Why subnet a network?|To fit addresses to each group's size, cut broadcasts and separate groups.
What does CIDR allow?|Any prefix length, such as /26, instead of only the class sizes /8, /16 and /24.
How many usable hosts in a /25, /26, /27 and /28?|126, 62, 30 and 14
What is the mask for a /27?|255.255.255.224
Why use a /30 between two routers?|It gives exactly 2 usable addresses, one for each router.
What is a /31 used for?|Point-to-point links. It has 2 addresses, and both are used because no network or broadcast address is needed.
What is a /32?|A single address. It is used for one specific host in a route.
@26|IGhd-0di0Qo|1487|Day 14|Subnetting (Part 2)|More subnetting practice: finding subnets quickly and sizing them for a number of hosts.
What does borrowing a bit do?|Moves one host bit to the network part. That doubles the subnets and halves the size of each.
How many subnets do you get from 3 borrowed bits?|8 (2 to the power of 3).
What is the block size of a /28?|16, so subnets start at 0, 16, 32, 48 and so on.
What subnet is 192.168.5.57/27 in?|192.168.5.32/27. Blocks go up in 32s, and 57 is between 32 and 63.
You need 45 hosts in a subnet. Which prefix fits best?|/26, with 62 usable. A /27 has only 30.
What is the broadcast address of 172.16.8.0/22?|172.16.11.255. The block size in the third octet is 4 (8 to 11).
@27|z-JqCedc9EI|1433|Day 15|Subnetting (Part 3 - VLSM)|Use different subnet sizes in one network so you waste fewer addresses (VLSM).
What does VLSM stand for?|Variable Length Subnet Masks: different subnet sizes within one network.
In VLSM, which subnet do you assign first?|The largest. Then work down to the smallest.
Where does the next subnet start?|At the address right after the previous subnet's broadcast address.
Subnet 1 is 192.168.1.0/25. Where does the next one start?|192.168.1.128
Why is one size for every subnet wasteful?|A two-router link would get as many addresses as a big office.
@28|Rn_E1Qv8--I|899|Day 15 Lab|Subnetting (VLSM)|Design a VLSM addressing plan and configure it.
Sites need 60, 25 and 10 hosts, plus one router link. Which prefixes?|/26, /27, /28 and /30
Start at 10.1.1.0 for those four subnets. What are their network addresses?|10.1.1.0/26\n10.1.1.64/27\n10.1.1.96/28\n10.1.1.112/30
Which usable address do admins often give the router?|The first or the last. Either works if you stay consistent.
How do you check that two subnets don't overlap?|Write out each one's network and broadcast addresses. The ranges must not cross.
#VLANs
@29|cjFzOnm6u1g|1425|Day 16|VLANs (Part 1)|What VLANs are, why companies use them, and how to put ports in one.
What is a broadcast domain?|All the devices that receive a broadcast sent by one of them.
What does a VLAN do to a broadcast domain?|Splits it. Broadcasts stay inside their own VLAN.
Give a real-world reason to use VLANs.|Keeping guest Wi-Fi, phones and finance PCs apart on the same switches.
Which VLAN are all ports in by default?|VLAN 1.
How do you create VLAN 10 and name it SALES?|vlan 10\nname SALES
Which commands put a port in VLAN 10?|switchport mode access\nswitchport access vlan 10
Which command lists VLANs and their ports?|show vlan brief
Which VLANs exist by default and can't be deleted?|1 and 1002–1005.
@30|-tq7f3xtyLQ|662|Day 16 Lab|VLANs (Part 1)|Practice creating VLANs and assigning ports to them.
Two PCs in different VLANs can't ping each other. Is that a fault?|Not by itself. VLANs need a router or Layer 3 switch between them.
You assign a port to a VLAN that doesn't exist. What does the switch do?|Creates the VLAN automatically (on Cisco switches in their default mode).
What must PCs in the same VLAN also share?|The same subnet, such as 10.0.0.0/26.
How do you assign several ports to one VLAN quickly?|Use interface range, then the switchport access commands.
@31|Jl9OOzNaBDU|2401|Day 17|VLANs (Part 2)|Carry many VLANs over one cable with trunk ports, and route between VLANs with one router.
What is a trunk port?|A port that carries traffic for several VLANs over one link.
What is 802.1Q?|The open standard for tagging frames with their VLAN number.
How large is the 802.1Q tag?|4 bytes, with 12 bits for the VLAN number.
What is the native VLAN?|The VLAN sent untagged on a trunk. It must match on both ends.
Which command limits a trunk to VLANs 10 and 20?|switchport trunk allowed vlan 10,20
What does the word add do in switchport trunk allowed vlan add 30?|Adds VLAN 30 to the list. Without add, you would replace the whole list.
What is router on a stick?|One physical router port with a subinterface for each VLAN, connected to a trunk.
Which command shows trunks and their allowed VLANs?|show interfaces trunk
@32|iRkFE_lpYgc|1403|Day 17 Lab|VLANs (Part 2)|Practice building trunks and a router on a stick.
What does encapsulation dot1q 10 do on a subinterface?|Links the subinterface to VLAN 10's tagged frames.
What address should VLAN 10's PCs use as their gateway?|The IP address on the router's VLAN 10 subinterface.
You set up subinterfaces but nothing works. What is easily forgotten?|no shutdown on the main physical interface.
PCs in one VLAN fail across a trunk, but others work. What should you check?|That the VLAN exists on both switches and is allowed on the trunk.
@33|OkPB028l2eE|1952|Day 18|VLANs (Part 3)|Route between VLANs inside a Layer 3 (multilayer) switch.
What is a multilayer switch?|A switch that can also route between networks.
What is an SVI?|A virtual interface for a VLAN, such as interface vlan 10. It can be that VLAN's gateway.
Which command turns on routing on a Layer 3 switch?|ip routing
What does no switchport do?|Turns a switch port into a routed port that can have its own IP address.
Name two things needed for an SVI to be up.|The VLAN exists, and at least one of its ports is up. The SVI must also not be shut down.
Why is a Layer 3 switch often better than router on a stick?|It is faster. Traffic between VLANs doesn't have to share one router link.
@34|MQcCr3QW1vE|1519|Day 18 Lab|VLANs (Part 3)|Practice routing between VLANs with a multilayer switch.
PCs reach other VLANs but not the internet. What might the Layer 3 switch need?|A default route toward the router.
What gateway do PCs in VLAN 20 use now?|The IP address on interface vlan 20.
An SVI shows down/down. What do you check first?|That the VLAN exists and has an active port in it.
How do you check that the switch is routing?|show ip route. You should see connected routes for the VLANs.
@35|JtQV_0Sjszg|2254|Day 19|DTP/VTP|Two Cisco protocols that manage trunks (DTP) and VLAN lists (VTP), and why many teams turn them off.
What does DTP do?|Lets two Cisco switches negotiate whether a link becomes a trunk.
What is the difference between dynamic desirable and dynamic auto?|Desirable actively tries to form a trunk. Auto waits for the other side to ask.
Two ports are both dynamic auto. What forms?|An access link. Neither side asks for a trunk.
Which command stops DTP on a port?|switchport nonegotiate
What does VTP do?|Shares VLAN information between switches in the same VTP domain.
What are the three main VTP modes?|Server, client and transparent.
Why can VTP be dangerous?|Adding a switch with a higher revision number can overwrite everyone's VLANs.
@36|ngTns2vF_44|1127|Day 19 Lab|DTP/VTP|See DTP and VTP working in Packet Tracer.
Which command shows a port's trunk mode and DTP status?|show interfaces followed by the port, then switchport.
Which command shows the VTP mode and revision number?|show vtp status
Which VTP mode passes updates along but doesn't apply them?|Transparent.
What is a safe way to reset a switch's VTP revision number before adding it?|Change it to transparent mode, or change its domain name, then change it back.
#Spanning tree and EtherChannel
@37|j-bK-EFt9cY|2319|Day 20|Spanning Tree Protocol (Part 1)|Why loops between switches are dangerous, and how Spanning Tree Protocol prevents them.
Why connect switches with more than one link?|Redundancy: if one link fails, another can take over.
What is a broadcast storm?|Broadcast frames circling a loop endlessly until the network is overwhelmed.
Why don't looped Ethernet frames expire?|Ethernet frames have no TTL field, unlike IP packets.
How does STP stop loops?|It blocks some redundant ports, and unblocks them if the active path fails.
What is the root bridge?|The switch STP uses as its center. All of its ports normally forward.
How is the root bridge chosen?|Lowest bridge ID: lowest priority first, then lowest MAC address.
What is the default STP priority on a Cisco switch?|32768, plus the VLAN number.
What is a root port?|The one port on each non-root switch with the best path to the root bridge.
@38|Ev9gy7B5hx0|1135|Day 20 Lab|Analyzing STP|Work out the root bridge and port roles in a network, then check your answers.
Every switch has the default priority. Which becomes root?|The one with the lowest MAC address, often the oldest switch.
Which command shows the root bridge and port roles?|show spanning-tree
How many designated ports does each link have?|One. The other end is a root port or is blocking.
What is the classic STP cost of 100 Mbps and 1 Gbps links?|19 and 4
@39|nWpldCc8msY|2538|Day 21|Spanning Tree Protocol (Part 2)|How a port moves through STP's states, how long it takes, and how to choose the root bridge yourself.
What are the classic STP states a port passes through to forward?|Blocking, listening, learning, forwarding.
How long do listening and learning last by default?|15 seconds each. That 30-second wait is why a plugged-in PC can seem slow to connect.
What is a BPDU?|A message switches send each other to run STP, every 2 seconds by default.
How long does a switch wait without BPDUs before it reacts?|20 seconds (the max age timer).
What does PVST+ mean?|Cisco runs a separate spanning tree for each VLAN.
How do you make a switch the root for VLAN 10?|spanning-tree vlan 10 root primary
What amount must STP priority change in?|Steps of 4096.
@40|zqzppl4LOwk|1054|Day 21 (part 1)|PortFast (STP Toolkit)|Let PCs connect immediately by skipping STP's waiting time.
What does PortFast do?|Moves a port straight to forwarding, skipping listening and learning.
Where should you use PortFast?|On ports that connect to end devices, such as PCs and printers.
Why not use PortFast on a link to another switch?|It could create a temporary loop.
How do you turn on PortFast for one port?|spanning-tree portfast (in interface mode)
A PC gets a 169.254 address at startup, then works later. How might PortFast help?|The port may still be waiting on STP when the PC asks for DHCP. PortFast removes that wait.
@41|jfC_AeJnuhY|1464|Day 21 (part 2)|BPDU Guard & BPDU Filter (STP Toolkit)|Protect user ports from switches being plugged in, and learn how BPDU Filter differs.
What does BPDU Guard do when it receives a BPDU?|Shuts the port down (err-disabled).
Which everyday event does BPDU Guard protect against?|Someone plugging their own switch into a wall port.
What does BPDU Filter do?|Stops a port sending BPDUs. If enabled directly on the port, it ignores incoming ones too, which can allow loops.
Which is safer on user ports: BPDU Guard or BPDU Filter?|BPDU Guard. It blocks the risky connection instead of hiding it.
How do you bring back an err-disabled port?|Remove the cause, then use shutdown followed by no shutdown.
@42|2XE_PgkvSic|1184|Day 21 (part 3)|Root Guard (STP Toolkit)|Stop another switch from taking over as root bridge.
What does Root Guard prevent?|A switch connected to that port becoming the root bridge.
What happens when a better (superior) BPDU arrives on a Root Guard port?|The port is blocked, in a "root-inconsistent" state.
Does a Root Guard port need manual recovery?|No. It recovers by itself when the superior BPDUs stop.
Where would you use Root Guard?|On ports facing switches you don't control, such as a customer's.
@43|uJ5_Klha0ig|1129|Day 21 (part 4)|Loop Guard (STP Toolkit)|Prevent loops caused by a link that only works in one direction.
What problem does Loop Guard protect against?|A blocked port starting to forward because it stopped receiving BPDUs.
What often causes that?|A unidirectional link: traffic works one way only, such as with a damaged fiber pair.
What does Loop Guard do to the port?|Puts it in a "loop-inconsistent" blocking state until BPDUs return.
Can Loop Guard and Root Guard be used on the same port?|No. They do opposite jobs, and turning one on disables the other.
@44|5rpaeJNig2o|1029|Day 21 Lab|Configuring STP (PVST+)|Practice choosing root bridges and turning on PortFast and BPDU Guard.
How do you make SW2 the backup root for VLAN 10?|spanning-tree vlan 10 root secondary
Why use different root bridges for different VLANs?|To share traffic: each VLAN blocks a different link.
How do you set STP priority by hand?|spanning-tree vlan 10 priority 4096 (or another multiple of 4096)
Which two features usually go together on PC ports?|PortFast and BPDU Guard.
@45|EpazNsLlPps|2581|Day 22|Rapid Spanning Tree Protocol|A faster version of STP, with new port roles and states.
Why was Rapid STP created?|Classic STP can take up to 50 seconds to recover. Rapid STP usually takes seconds or less.
What are the three RSTP port states?|Discarding, learning, forwarding.
What is an alternate port?|A backup path to the root bridge, ready to take over immediately.
What is a backup port?|A backup for a designated port on the same shared segment. It is rare today because it needs a hub.
What is an RSTP edge port?|A port to an end device that forwards immediately, like PortFast.
Do RSTP and classic STP work together?|Yes, but the link to the older switch falls back to classic STP behavior.
What are the RSTP costs of 1 Gbps and 10 Gbps links?|20,000 and 2,000 (long method).
@46|YG7r4XHy2JU|1190|Day 22 Lab|Rapid STP|Identify Rapid STP roles and link types in a lab.
How do you turn on Cisco's Rapid STP?|spanning-tree mode rapid-pvst
What link type does a full-duplex switch link have?|Point-to-point.
What link type does a half-duplex link, such as to a hub, have?|Shared.
In show spanning-tree, what does "Altn BLK" mean?|An alternate port that is blocking: a standby path to the root.
@47|xuo69Joy_Nc|2493|Day 23|EtherChannel|Combine several cables between switches into one faster, more reliable link.
Why doesn't adding a second cable between switches double the speed?|STP blocks one of them to prevent a loop.
How does EtherChannel fix that?|STP treats the bundle as a single link, so every cable is used.
Name the two negotiation protocols and who owns them.|LACP is the open standard. PAgP is Cisco's own.
Which LACP mode pairs form a channel?|active + active, or active + passive. passive + passive doesn't.
Which PAgP mode pairs form a channel?|desirable + desirable, or desirable + auto. auto + auto doesn't.
What does mode on do?|Forces the channel with no negotiation. Both ends must be on.
What must match on all ports in the bundle?|Speed, duplex, access or trunk mode, and VLAN settings.
Does one file transfer use all the links at once?|No. Each conversation stays on one link; different conversations are spread out.
@48|8gKF2fMMjA8|1503|Day 23 Lab|Configuring EtherChannel|Practice building EtherChannels with LACP, PAgP and static mode.
Which command adds ports to channel 1 using LACP?|channel-group 1 mode active
Where do you configure the trunk once the bundle exists?|On interface port-channel 1. The settings pass to its ports.
Which command gives a quick summary of EtherChannels?|show etherchannel summary
In that summary, what do SU and P mean?|SU: Layer 2 channel in use. P: that port is bundled.
#Dynamic routing
@49|xSTgb8JLkvs|2678|Day 24|Dynamic Routing|How routers can learn routes from each other, and how they choose between them.
What is dynamic routing?|Routers tell each other which networks they know and update automatically.
What happens to dynamic routes when a link fails?|They are removed, and another path is used if there is one.
What is the difference between an IGP and an EGP?|IGP: used inside one organization, such as OSPF.\nEGP: used between organizations, such as BGP.
What is a metric?|The number a protocol uses to compare its own routes. Lower is better.
What is administrative distance (AD)?|How trusted a route's source is. Lower wins.
AD or metric: which is compared first?|AD, when the routes come from different sources. Metric compares routes from the same protocol.
What are the ADs of static, OSPF and RIP routes?|1, 110 and 120
What is ECMP?|Equal-cost multipath: sharing traffic over routes with the same cost.
@50|KuKC0G3LZc8|1400|Day 24 Lab|Floating Static Routes|Set up a backup route that only takes over when the main one fails.
What is a floating static route?|A static route with a raised AD, so it is used only if the better route disappears.
Make this a backup to OSPF:\nip route 10.9.0.0 255.255.0.0 10.0.0.2|Add an AD above 110:\nip route 10.9.0.0 255.255.0.0 10.0.0.2 111
Will a floating static route show in show ip route while the main route works?|No. Only the best route is shown.
How can you test a floating route?|Shut down the main link, then check show ip route.
@51|N8PiZDld6Zc|2622|Day 25|RIP & EIGRP|Two routing protocols: simple RIP, and Cisco's faster EIGRP.
What metric does RIP use?|Hop count, with a maximum of 15.
Why can RIP pick a slow path?|It counts routers and ignores bandwidth.
What does RIPv2 do that RIPv1 doesn't?|Sends subnet masks, so it supports VLSM.
What does EIGRP base its metric on by default?|Bandwidth (the slowest link) and delay.
What must match for EIGRP routers to become neighbors?|The autonomous system (AS) number, among other settings.
What does no auto-summary do?|Stops routes being summarized to their class (A, B or C) size.
What does passive-interface do?|Stops sending routing messages out of an interface, while still advertising its network.
@52|ffnJ5oBIObY|1574|Day 25 Lab|Configuring EIGRP|Practice configuring EIGRP between routers.
How do you start EIGRP with AS number 100?|router eigrp 100
What wildcard mask matches a /24?|0.0.0.255
Which command shows EIGRP neighbors?|show ip eigrp neighbors
What code marks EIGRP routes in the routing table?|D
@53|pvuaoJ9YzoI|2380|Day 26|OSPF Part 1|The basics of OSPF: how routers build a map of the network, and what areas are.
What type of protocol is OSPF?|Link state: each router builds a full map of its area and works out the best paths.
What is an LSA?|A link-state advertisement: a message describing a router's links.
What is the LSDB?|The link-state database: the map built from all the LSAs.
Which area must other areas connect to?|Area 0, the backbone.
Why split OSPF into areas?|To keep the database and calculations small in large networks.
What is an ABR?|An area border router: it has interfaces in more than one area.
What does network 10.0.0.0 0.0.0.255 area 0 do?|Turns on OSPF in area 0 for interfaces with addresses in 10.0.0.0/24.
Does the OSPF process ID need to match between routers?|No. It only matters on that one router.
@54|LeLRWjfylcs|1327|Day 26 Lab|Configuring OSPF (1)|Practice turning on OSPF and sharing a default route.
How do you start OSPF with process ID 1?|router ospf 1
How do you share your default route with other OSPF routers?|default-information originate
Which interfaces should be passive in OSPF?|Ones with no OSPF routers on them, such as user LANs.
Which command shows the OSPF router ID and settings summary?|show ip protocols
@55|VtzfTA21ht0|2215|Day 27|OSPF Part 2|How OSPF calculates cost and how neighbors move to the full state.
How is OSPF cost calculated?|Reference bandwidth divided by interface bandwidth. The default reference is 100 Mbps.
Why raise the reference bandwidth?|By default, 100 Mbps, 1 Gbps and 10 Gbps links all have a cost of 1.
How do you set the reference to 100 Gbps?|auto-cost reference-bandwidth 100000
How do you set one interface's cost by hand?|ip ospf cost followed by a number.
What are the OSPF neighbor states in order?|Down, Init, 2-Way, ExStart, Exchange, Loading, Full
What are the default hello and dead timers on Ethernet?|Hello 10 seconds, dead 40 seconds.
What multicast address do OSPF hellos use?|224.0.0.5
@56|UEyQW-EcnY8|1330|Day 27 Lab|Configuring OSPF (2)|Practice changing OSPF costs and reading its status.
How do you turn OSPF on directly on an interface?|ip ospf 1 area 0
Should every router use the same reference bandwidth?|Yes, so that costs are compared fairly.
Which command shows OSPF neighbors and their state?|show ip ospf neighbor
Which command shows cost, timers and area for an interface?|show ip ospf interface
@57|3ew26ujkiDI|2873|Day 28|OSPF Part 3|OSPF network types, the DR and BDR, and what must match for neighbors to form.
Why does OSPF use a DR on Ethernet?|To cut down on messages. Routers sync with the DR and BDR instead of everyone.
How is the DR chosen?|Highest interface priority, then highest router ID.
What does OSPF priority 0 mean?|The router will never be DR or BDR.
What is the default OSPF interface priority?|1
Do point-to-point links elect a DR?|No. There are only two routers.
Name four things that must match for OSPF neighbors.|Area, subnet and mask, hello and dead timers, and authentication. Router IDs must be different.
Neighbors are stuck in ExStart or Exchange. What is a common cause?|Different MTU settings on the two ends.
Two regular (DROTHER) routers stay in 2-Way with each other. Is that a problem?|No, that is normal. They become Full only with the DR and BDR.
@58|Goekjm3bK5o|1285|Day 28 Lab|Configuring OSPF (3)|Find and fix OSPF neighbor problems.
What does OSPF use as the router ID if you don't set one?|The highest loopback IP, or else the highest IP on an active interface.
You changed the router ID but nothing happened. What is needed?|clear ip ospf process, or a reload.
R1's hello timer is 5 and R2's is 10. What happens?|They don't become neighbors.
What does a serial link need on its DCE side, in older equipment?|A clock rate.
@59|43WnpwQMolo|2425|Day 29|First Hop Redundancy Protocols|Keep users online when their default gateway router fails.
What problem does an FHRP solve?|The default gateway being a single point of failure.
What address do PCs use as their gateway with HSRP?|The virtual IP shared by the routers.
Which FHRPs are Cisco-only, and which is open?|HSRP and GLBP are Cisco's. VRRP is open.
What are the two main router roles in HSRP?|Active (handling traffic) and standby (ready to take over).
What are the roles called in VRRP?|Master and backup.
What does preemption do?|Lets a higher-priority router take back the active role when it returns.
What is the default HSRP priority?|100. The highest wins.
What does GLBP add?|Load sharing: several routers forward traffic for the same subnet at once.
@60|uho5Z2nFhb8|1321|Day 29 Lab|Configuring HSRP|Practice configuring HSRP on two routers.
Which command sets virtual IP 10.0.1.254 for group 1?|standby 1 ip 10.0.1.254
How do you make a router the preferred active one?|standby 1 priority 110 (anything higher than the other router's)
How do you turn on preemption?|standby 1 preempt
Which command shows which router is active?|show standby brief
#TCP, UDP and IPv6
@61|LIEACBqlntY|2039|Day 30|TCP & UDP|How TCP and UDP deliver data to applications, and which well-known ports to memorize.
What do port numbers do?|Identify the application, so one computer can run many network services at once.
Which protocol numbers its data and resends what is lost?|TCP.
What is the TCP three-way handshake?|SYN, SYN-ACK, ACK
What is TCP flow control?|The receiver tells the sender how much it can handle, using the window size.
Name two things that suit UDP.|Voice or video calls, and quick queries such as DNS.
Which ports do FTP, SSH, Telnet and SMTP use?|FTP 20 and 21\nSSH 22\nTelnet 23\nSMTP 25
Which ports do DNS, DHCP, TFTP and HTTP use?|DNS 53\nDHCP 67 and 68\nTFTP 69\nHTTP 80
Which ports do POP3, SNMP, HTTPS and Syslog use?|POP3 110\nSNMP 161 and 162\nHTTPS 443\nSyslog 514
@62|pJKFahkqMU8|675|Day 30 Lab|Wireshark Demo (TCP/UDP)|See real TCP and UDP traffic in Wireshark.
What does Wireshark do?|Captures network traffic so you can look inside each packet.
In a TCP capture, which three packets come first?|SYN, SYN-ACK, ACK
How does a TCP connection close normally?|Each side sends FIN and gets an ACK.
Why is capturing other people's traffic without permission a problem?|It can expose private data, and may break company policy or the law.
@63|ZNuXyOXae5U|2366|Day 31|IPv6 Part 1|Why IPv6 exists, and how to read, shorten and configure its addresses.
How many bits are in an IPv6 address?|128, in 8 groups of 4 hexadecimal digits.
What values can one hexadecimal digit have?|0–9 and A–F, which is 0 to 15.
What two rules shorten an IPv6 address?|Remove leading zeros in each group, and replace one run of all-zero groups with ::
Why can you use :: only once?|With two, nobody could tell how many zeros each one stands for.
Shorten 2001:0DB8:0000:0001:0000:0000:0000:00AB|2001:DB8:0:1::AB
What is the usual prefix length for an IPv6 LAN?|/64
Which command lets a router forward IPv6?|ipv6 unicast-routing
@64|BdsIahtrWIA|1082|Day 31 Lab|Configuring IPv6 (Part 1)|Practice adding IPv6 addresses to a router.
How do you give an interface 2001:DB8:1::1/64?|ipv6 address 2001:db8:1::1/64
Can an interface have IPv4 and IPv6 at the same time?|Yes. That is called dual stack.
Which command lists IPv6 addresses on interfaces?|show ipv6 interface brief
An FE80 address appeared that you didn't type. Why?|It is the automatic link-local address.
@65|BrTMMOXFhDU|2373|Day 32|IPv6 Part 2|The types of IPv6 address and what each is for.
What is a global unicast address?|A public IPv6 address, reachable across the internet. They currently start with 2 or 3.
What is a unique local address?|A private IPv6 address for internal use. They start with FD.
What does a link-local address start with, and how far does it reach?|FE80. Only the local link; routers don't forward it.
What do multicast addresses start with?|FF
Which addresses mean "all nodes" and "all routers"?|FF02::1 and FF02::2
What is an anycast address?|One address on several devices. Traffic goes to the nearest one.
What is modified EUI-64?|A way to build the last 64 bits from the MAC: insert FFFE in the middle and flip the 7th bit.
What is the IPv6 loopback address?|::1
@66|Zfhpd7dl6QI|1262|Day 32 Lab|Configuring IPv6 (Part 2)|Practice EUI-64 and other IPv6 address types.
How do you use EUI-64 on an interface?|ipv6 address 2001:db8::/64 eui-64
MAC 0012.3456.789A becomes which EUI-64 ending?|0212:34FF:FE56:789A
How do you get IPv6 working with only a link-local address?|ipv6 enable
Can two interfaces on one router have the same link-local address?|Yes, because it only matters on each separate link.
@67|rwkHfsWQwy8|2631|Day 33|IPv6 Part 3|How IPv6 devices find neighbors and addresses, and how IPv6 static routes work.
What does NDP do?|Replaces ARP: it finds a neighbor's MAC address, and it also finds routers.
What do NS and NA stand for?|Neighbor Solicitation (the question) and Neighbor Advertisement (the answer).
What do RS and RA do?|Router Solicitation asks for a router. Router Advertisement gives the prefix and gateway.
What is SLAAC?|A device creates its own IPv6 address from the prefix in a router's advertisement.
What is Duplicate Address Detection?|A device checks that no one else has an address before using it.
Write an IPv6 default route through 2001:db8::1.|ipv6 route ::/0 2001:db8::1
What must you add if the next hop is a link-local address?|The exit interface, because the same address could exist on any link.
@68|WSBEVFANMmc|1157|Day 33 Lab|Configuring IPv6 (Part 3)|Practice IPv6 static routes, including a backup route.
Write a route to 2001:db8:4::/64 through 2001:db8:12::2.|ipv6 route 2001:db8:4::/64 2001:db8:12::2
Which command shows the IPv6 routing table?|show ipv6 route
How do you make an IPv6 static route a backup?|Add a higher AD number at the end.
IPv6 routes are correct but nothing is forwarded. What was forgotten?|ipv6 unicast-routing
#Access lists and network services
@69|z023_eRUtSo|2811|Day 34|Standard ACLs|Filter traffic by who sent it, using standard access control lists.
What is an ACL?|An ordered list of rules that permit or deny traffic.
What happens to traffic that matches no rule?|It is dropped by the hidden "deny any" at the end.
What does a standard ACL check?|Only the source IP address.
Which numbers are used for standard ACLs?|1–99 and 1300–1999
Where should a standard ACL usually go?|Close to the destination, so it doesn't block more than intended.
What do in and out mean when applying an ACL?|in: traffic entering the router on that interface.\nout: traffic leaving it.
Which command applies ACL 1 to outgoing traffic?|ip access-group 1 out
How many ACLs can one interface have?|One per direction for each protocol, such as one IPv4 in and one IPv4 out.
@70|sJ8PXmiAkvs|1621|Day 34 Lab|Standard ACLs|Practice writing and applying standard ACLs.
Block host 10.0.1.5 but allow everyone else. Which two rules?|deny host 10.0.1.5\npermit any
You put permit any first. What goes wrong?|Everything matches it, so later deny rules never run.
An ACL is written but does nothing. What was forgotten?|Applying it to an interface with ip access-group.
Which command shows ACL rules and how often they matched?|show access-lists
@71|dUttKY_CNXE|2455|Day 35|Extended ACLs|Filter more precisely by destination, protocol and port with extended ACLs.
What can an extended ACL match?|Protocol, source and destination IP, and port numbers.
Which numbers are used for extended ACLs?|100–199 and 2000–2699
Where should an extended ACL usually go?|Close to the source, so unwanted traffic is dropped early.
What does this do?\ndeny tcp any host 10.0.2.10 eq 23|Blocks Telnet to 10.0.2.10 from anywhere.
Which protocol word matches all IP traffic?|ip
Which do you match for a ping: tcp, udp or icmp?|icmp
What is an advantage of named ACLs?|The name explains the purpose, and you can edit single lines by number.
@72|1cuMzWBrEYs|1328|Day 35 Lab|Extended ACLs|Practice writing extended ACLs for real requirements.
Allow a LAN to browse HTTPS on one server only. What three details do you need?|The LAN's address and wildcard, the server's address, and TCP port 443.
Write a rule blocking 10.1.1.0/24 from HTTPS on 10.2.2.2.|deny tcp 10.1.1.0 0.0.0.255 host 10.2.2.2 eq 443
What should follow your deny rules if other traffic must work?|permit ip any any
How do you delete line 20 of a named ACL?|Enter the ACL and type no 20.
@73|_hnMZBzXRRk|2363|Day 36|CDP & LLDP|Discover which devices are connected to each other, using CDP and LLDP.
What do CDP and LLDP tell you?|A neighbor's name, type, port, and often its IP address.
Which is Cisco-only and which is open?|CDP is Cisco's. LLDP is open.
Which is on by default on Cisco devices?|CDP. LLDP usually has to be turned on.
How often does each send messages, and how long are they kept?|CDP: every 60 seconds, kept 180.\nLLDP: every 30 seconds, kept 120.
How do you turn on LLDP?|lldp run
Why turn off CDP on ports facing strangers?|It gives away details about your equipment.
@74|4s8qqL7R9W8|1477|Day 36 Lab|CDP & LLDP|Use CDP and LLDP to map an unknown network.
Which command lists CDP neighbors?|show cdp neighbors
What does adding detail show you?|More, including the neighbor's IP address and software version.
In show cdp neighbors, whose port is "Local Intrfce"?|Yours. "Port ID" is the neighbor's.
How do you turn off CDP on one port?|no cdp enable
@75|qGJaJx7OfUo|2566|Day 37|NTP|Why every device needs the right time, and how NTP keeps clocks in sync.
Why does accurate time matter on a network?|Logs from different devices can be compared, and logins and certificates work properly.
What does NTP stratum mean?|Distance from the reference clock. Lower is closer and more trusted.
What port does NTP use?|UDP 123
Which command points a router to an NTP server at 10.0.0.1?|ntp server 10.0.0.1
How does ntp master help if there is no internet?|It makes the router itself a time source for others.
What time zone does NTP send?|UTC. Each device applies its own time zone setting.
What does ntp update-calendar do?|Updates the device's hardware clock from NTP time.
@76|Miys7Ft9wWI|1148|Day 37 Lab|NTP|Practice setting up NTP servers and clients.
How do you set the time by hand on a Cisco device?|clock set, in privileged EXEC mode.
How do you check whether NTP is synchronized?|show ntp status
In show ntp associations, what does * mean?|That is the server the device is synced to.
How do you set the time zone to US Eastern?|clock timezone EST -5
@77|4C6eeQes4cs|1811|Day 38|DNS|How names turn into IP addresses, and how to use DNS on Windows and Cisco devices.
What does DNS do?|Turns names into IP addresses.
What port does DNS use?|53, usually over UDP. TCP is used for larger answers.
What are A and AAAA records?|A: name to IPv4. AAAA: name to IPv6.
What is a CNAME record?|An alias that points one name to another name.
Which Windows command tests DNS lookups?|nslookup followed by the name.
What does ipconfig /flushdns do?|Clears saved DNS answers on the PC. It helps after a site's address has changed.
Does a router need DNS set up to forward a user's DNS traffic?|No. It just forwards packets like any others.
@78|7D_FapNrRUM|1051|Day 38 Lab|DNS|Practice configuring DNS on routers and PCs.
How do you tell a router to use DNS server 8.8.8.8?|ip name-server 8.8.8.8
What does ip dns server do?|Lets the router answer DNS queries from clients.
How do you add a fixed name on a router?|ip host PC1 192.168.0.101
A mistyped command makes the router hang on a lookup. What stops that?|no ip domain lookup
@79|hzkleGAC2_Y|2222|Day 39|DHCP|How devices get their IP settings automatically.
What are the four DHCP messages in order?|Discover, Offer, Request, Acknowledge (DORA).
Which ports does DHCP use?|Server UDP 67, client UDP 68.
What is a DHCP lease?|The period a device may use its address before renewing.
Which address does a PC use if DHCP fails?|169.254.x.x (APIPA).
What does ip dhcp excluded-address do?|Reserves addresses the server must not hand out, such as for routers and printers.
What does a DHCP relay agent do?|Forwards DHCP requests to a server on another network.
Which command sets up the relay, and where?|ip helper-address, on the interface facing the clients.
@80|cgMsoIQB9Wk|1069|Day 39 Lab|DHCP|Practice setting up a router as a DHCP server, relay and client.
How do you create a DHCP pool called LAN?|ip dhcp pool LAN
Which command in the pool sets the clients' gateway?|default-router followed by the IP.
How does a router get its own address from DHCP?|ip address dhcp on the interface.
Which command shows the addresses a router has handed out?|show ip dhcp binding
@81|HXu0Ifj0oWU|1761|Day 40|SNMP|Monitor network devices from one place with SNMP.
What are the two sides of SNMP?|The manager (NMS) that collects data, and the managed devices with agents.
What is an OID?|A numbered label for one piece of information, such as an interface's status.
What is the difference between Get and Trap?|Get: the manager asks.\nTrap: the device reports an event by itself.
How is an Inform different from a Trap?|The manager confirms it received an Inform.
Which ports does SNMP use?|Agent UDP 161, manager UDP 162.
Why is SNMPv3 preferred?|It adds encryption and proper authentication. Earlier versions send community strings in plain text.
@82|v8WxIytUdS4|817|Day 40 Lab|SNMP|Practice configuring SNMP communities.
What is a community string?|A shared password used by SNMPv1 and v2c.
What do ro and rw mean?|ro: read only. rw: read and change.
Write a read-only community called Look1.|snmp-server community Look1 ro
Why avoid the strings public and private?|They are well-known defaults that attackers try first.
@83|RaQPSKQ4J5A|1678|Day 41|Syslog|Understand the messages network devices record, and where they can be sent.
What are the 8 Syslog levels, 0 to 7?|Emergency, Alert, Critical, Error, Warning, Notice, Informational, Debugging
Which is more serious: level 1 or level 5?|Level 1.
Read this message: %LINK-3-UPDOWN. What is the 3?|The severity: Error.
Where can a Cisco device send log messages?|The console, remote sessions, its own memory (buffer) and a Syslog server.
What port does Syslog use?|UDP 514
You set the level to warning (4). What is logged?|Levels 0 to 4.
How is Syslog different from SNMP?|Syslog only records messages. SNMP can also be asked for data and change settings.
@84|-R_CYM6Wm-Y|843|Day 41 Lab|Syslog|Practice sending logs to a server and controlling what appears on screen.
How do you send logs to server 10.0.0.5?|logging host 10.0.0.5
What does logging synchronous do?|Stops log messages from breaking up the command you are typing.
You are connected by SSH and see no logs. Which command helps?|terminal monitor
How do you add dates and times to log messages?|service timestamps log datetime
@85|AvgYqI2qSD4|1867|Day 42|SSH|Manage devices remotely and securely with SSH.
Why replace Telnet with SSH?|SSH encrypts everything. Telnet shows passwords in plain text.
What are the vty lines?|Virtual lines used for remote logins by SSH or Telnet.
What two names must be set before making RSA keys?|A hostname (not the default) and a domain name.
Which command makes the RSA keys?|crypto key generate rsa
How do you allow only SSH on the vty lines?|transport input ssh
What does login local mean?|Check logins against usernames stored on the device.
How does a Layer 2 switch get an address for remote access?|On an SVI, with ip default-gateway for reaching other networks.
@86|QnHq7iCOtTc|950|Day 42 Lab|SSH|Practice locking down the console and setting up SSH.
Which command creates an admin user with a hashed password?|username admin secret followed by the password.
What does exec-timeout 5 0 do?|Logs out an idle session after 5 minutes.
How do you force SSH version 2?|ip ssh version 2
How do you limit SSH to one admin network?|Apply an ACL to the vty lines with access-class.
@87|50hcfsoBf4Q|1855|Day 43|FTP & TFTP|Move files, such as Cisco software images, with FTP and TFTP.
How are FTP and TFTP different?|FTP uses TCP and logins. TFTP uses UDP, has no login and is very simple.
Which ports do they use?|FTP: TCP 21 for control and 20 for data (active mode).\nTFTP: UDP 69.
Is either one encrypted?|No. SFTP and FTPS are secure options.
What is active versus passive FTP?|Active: the server opens the data connection.\nPassive: the client does, which works better through firewalls.
What is flash on a Cisco device?|Storage that holds the IOS software image.
Which command shows the current IOS version?|show version
@88|W9PLvA2wZ28|936|Day 43 Lab|FTP & TFTP|Practice upgrading a router's software using file transfers.
Which command copies a file from a TFTP server to flash?|copy tftp: flash:
How do you choose which IOS image loads?|boot system flash: followed by the filename.
What must you do before the new image is used?|Save the config and reload.
What should you check before copying a big image?|That there is enough free space: show flash.
@89|2TZCfTgopeg|1930|Day 44|NAT (Part 1)|Why private addresses need translating to reach the internet, and how static NAT does it.
Why is NAT needed?|Private addresses can't be used on the internet, and public IPv4 addresses are scarce.
What are the private IPv4 ranges?|10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16
What is static NAT?|A fixed one-to-one match between a private and a public address.
What is an inside local address?|The device's real private address.
What is an inside global address?|The public address the device appears to have from outside.
Does static NAT save public addresses?|No. Each inside device needs its own.
@90|vir6n_NVZFw|852|Day 44 Lab|Static NAT|Practice configuring static NAT.
Which commands mark the inside and outside interfaces?|ip nat inside\nip nat outside
Map 10.0.0.10 to 203.0.113.10.|ip nat inside source static 10.0.0.10 203.0.113.10
Which command shows current translations?|show ip nat translations
NAT is configured but nothing is translated. What is easily missed?|Marking the interfaces as inside and outside.
@91|kILDNs4KjYE|1780|Day 45|NAT (part 2)|Share public addresses among many devices with dynamic NAT and PAT.
What is dynamic NAT?|Inside devices borrow public addresses from a pool, first come first served.
What happens when the pool is empty?|New connections are dropped until an address is free.
What is PAT (NAT overload)?|Many devices share one public address, told apart by port numbers.
Which type does a home router use?|PAT.
What does the ACL do in a NAT configuration?|Chooses which inside addresses get translated. It isn't blocking traffic here.
Which word turns dynamic NAT into PAT?|overload
@92|vNs1xxiwGJs|901|Day 45 Lab|Dynamic NAT|Practice dynamic NAT and PAT.
Share the outside interface's address using ACL 1.|ip nat inside source list 1 interface g0/0 overload
How do you create a NAT pool?|ip nat pool, then a name, first address, last address and netmask.
How do you clear active translations?|clear ip nat translation *
How can you tell PAT is working from the translations table?|Many inside addresses share one global address with different ports.
@93|H6FKJMiiL6E|1953|Day 46|QoS (Part 1)|How IP phones connect and get power, and why some traffic needs priority.
What is a voice VLAN?|A separate VLAN for phone traffic on the same port as a PC.
How do a phone and a PC share one switch port?|The PC plugs into the phone, and the phone plugs into the switch.
What is PoE?|Power over Ethernet: the switch powers a device through the network cable.
Name the four things QoS manages.|Bandwidth, delay, jitter and loss.
What is jitter?|Variation in delay. It makes calls sound choppy.
What are the recommended limits for voice quality?|One-way delay 150 ms or less, jitter 30 ms or less, loss 1% or less.
@94|kGX76QNIjsE|1218|Day 46 Lab|Voice VLANs|Practice setting up a voice VLAN.
Which commands put a PC in VLAN 10 and its phone in VLAN 20?|switchport access vlan 10\nswitchport voice vlan 20
Is a port with a voice VLAN a trunk?|No. It is still treated as an access port, though voice frames are tagged.
Whose traffic is tagged: the phone's or the PC's?|The phone's.
Which command shows PoE status?|show power inline
@95|4vurfhVjcMM|2506|Day 47|QoS (Part 2)|How routers and switches mark, queue and limit traffic.
What is classification in QoS?|Working out which type of traffic a packet is.
What is marking?|Setting a value in the packet or frame that shows its priority.
Where are the PCP and DSCP marks?|PCP is in the 802.1Q tag (Layer 2). DSCP is in the IP header (Layer 3).
What does DSCP EF mean?|Expedited Forwarding (46): used for voice.
What does LLQ do?|Always sends the priority queue first, which suits voice.
What is the difference between shaping and policing?|Shaping holds extra traffic back and sends it later. Policing drops or re-marks it.
What is a trust boundary?|The point where the network starts trusting QoS marks, often the IP phone or access switch.
@96|63tD4t8189k|941|Day 47 Lab|QoS|Practice classifying and marking traffic.
What does a class-map do?|Matches a type of traffic.
What does a policy-map do?|Says what to do with each class, such as mark it or reserve bandwidth.
Which command applies a policy to an interface?|service-policy input or output, followed by its name.
Which DSCP value is best effort (the default)?|0
#Security
@97|VvFuieyTTSw|2320|Day 48|Security Fundamentals|The core ideas of security: threats, common attacks, passwords and access control.
What is the CIA triad?|Confidentiality, Integrity, Availability
What is the difference between a vulnerability, an exploit and a threat?|Vulnerability: a weakness.\nExploit: a way to use it.\nThreat: the real possibility that it will be used.
What is a DoS attack?|Overwhelming a system so real users can't use it.
What is a man-in-the-middle attack?|An attacker secretly sits between two devices to read or change traffic.
What is social engineering?|Tricking people, for example with a fake "IT support" call.
What makes authentication multi-factor?|Using different types: something you know, have or are.
What do the three As in AAA stand for?|Authentication, Authorization, Accounting
RADIUS or TACACS+: which is open, and which is Cisco's?|RADIUS is the open standard. TACACS+ came from Cisco.
@98|EBs47-0ZD-A|625|Day 48 Lab|Kali Linux Demo|See a security testing toolkit in action, so you understand how attacks work.
What is Kali Linux?|A Linux system packed with security testing tools.
When is it OK to use such tools?|Only on systems you own or have written permission to test.
What does flooding a switch's MAC table achieve?|A full table makes the switch flood frames, so an attacker may see others' traffic.
What does a DHCP exhaustion attack do?|Uses up every address so real devices can't get one.
@99|sHN3jOJIido|2068|Day 49|Port Security|Control which devices can use a switch port.
What does port security check?|The source MAC address of frames entering the port.
How many MACs are allowed by default?|One.
What are the three violation modes?|Shutdown (default), restrict and protect.
How are restrict and protect different?|Both drop the bad traffic. Restrict also logs it and counts it.
What is a sticky MAC address?|One the switch learns automatically and adds to its running config.
Which port modes allow port security?|Static access or static trunk, not dynamic.
Name one attack it helps stop.|MAC flooding, because it limits the MACs on a port.
@100|zZwhrxKeGj8|1023|Day 49 Lab|Port Security|Practice port security and recover a disabled port.
Which command turns port security on?|switchport port-security
How do you allow 2 MAC addresses?|switchport port-security maximum 2
How do you turn on sticky learning?|switchport port-security mac-address sticky
Which command shows a port's security status and violations?|show port-security interface, followed by the port.
@101|qYYeg2kz1yE|1703|Day 50|DHCP Snooping|Block fake DHCP servers.
What is a rogue DHCP server?|An unauthorized one that can give users a wrong gateway or DNS server.
How does DHCP snooping stop it?|Server messages are accepted only on trusted ports.
Which ports should be trusted?|Ones leading toward the real DHCP server, such as uplinks.
Are ports trusted by default?|No. All are untrusted once it is on.
What is the binding table?|A record of each client's MAC, IP, VLAN and port.
What does rate limiting DHCP on a port prevent?|Someone flooding the server with requests.
@102|YMom_e545H4|941|Day 50 Lab|DHCP Snooping|Practice turning on DHCP snooping.
Which two commands turn it on for VLAN 1?|ip dhcp snooping\nip dhcp snooping vlan 1
How do you trust an uplink port?|ip dhcp snooping trust, in interface mode.
Clients stop getting addresses after you turn it on. What did you probably miss?|Trusting the port toward the DHCP server.
Which command shows the learned clients?|show ip dhcp snooping binding
@103|HwbTKaIvL6s|1970|Day 51|Dynamic ARP Inspection|Stop attackers from faking ARP messages.
What is ARP spoofing?|Sending false ARP messages so traffic for another device goes to the attacker.
What does DAI compare ARP messages with?|The DHCP snooping binding table, or an ARP ACL.
What about devices with static IPs?|They aren't in the binding table, so they need an ARP ACL or a trusted port.
Which ports are usually trusted for DAI?|Ones to other switches and routers.
Why does DAI usually need DHCP snooping?|Snooping builds the table DAI checks.
@104|oLF2mbmYMAk|1253|Day 51 Lab|Dynamic ARP Inspection|Practice turning on Dynamic ARP Inspection.
How do you turn on DAI for VLAN 1?|ip arp inspection vlan 1
How do you trust a port for DAI?|ip arp inspection trust
Which command shows DAI's trust state for ports?|show ip arp inspection interfaces
What extra checks can ip arp inspection validate do?|Compare source MAC, destination MAC and IP details inside the ARP message.
#Network design, WAN and cloud
@105|PvyEcLhmNBk|1686|Day 52|LAN Architectures|How office and data center networks are laid out.
What does the access layer do?|Connects end devices such as PCs, phones and access points.
What does the distribution layer do?|Joins access switches together, and often routes between VLANs.
What does the core layer do?|Moves traffic quickly between distribution areas in large networks.
What is a two-tier (collapsed core) design?|Core and distribution combined. It suits smaller networks.
What is a spine-leaf design?|Every leaf switch connects to every spine switch. It is used in data centers.
What does SOHO mean?|Small office/home office. One box often acts as router, switch, firewall and Wi-Fi.
What is a full mesh?|Every device connects directly to every other device.
@106|BgIEhyoETgU|1151|Day 52 Lab|STP & FHRP Synchronization|Make spanning tree and gateway redundancy agree, so traffic takes the best path.
Why should the STP root and the active HSRP router be the same device?|So traffic goes straight to its gateway instead of taking an extra hop.
How do you make a switch STP root and HSRP active for VLAN 10?|Lower its STP priority and raise its HSRP priority.
In STP, is lower or higher priority better? And in HSRP?|STP: lower. HSRP: higher.
How do you share load between two distribution switches?|Make each one root and active for half of the VLANs.
@107|BW3fQgdf4-w|2254|Day 53|WAN Architectures|How companies connect distant sites, and how VPNs keep traffic private.
What is a leased line?|A dedicated private connection between two sites.
What is MPLS used for by companies?|Connecting many sites through a provider's shared network, with traffic kept separate.
What is a site-to-site VPN?|An encrypted tunnel over the internet between two offices.
What is a remote-access VPN?|A secure connection from one person's device to the company network.
What protocol suite usually secures site-to-site VPNs?|IPsec.
What do single-homed and dual-homed mean?|One connection to one ISP, versus two connections to one ISP.
Why use two different ISPs?|If one provider fails, the other keeps you online.
@108|_MMuU5viinM|1324|Day 53 Lab|GRE Tunnels|Practice building a GRE tunnel between two sites.
What does a GRE tunnel do?|Wraps packets inside other packets, so two sites act as if directly linked.
Does GRE encrypt data?|No. It is often combined with IPsec for that.
What does a tunnel interface need?|Its own IP address, a tunnel source and a tunnel destination.
The tunnel won't come up. What should you check first?|That each router can reach the other's public address.
@109|_S3greGajJA|2321|Day 54 (part 1)|Virtualization & Cloud|How one physical server runs many virtual ones, and what cloud services are.
What is a virtual machine?|A software computer with its own operating system, sharing physical hardware.
What is the difference between Type 1 and Type 2 hypervisors?|Type 1 runs directly on hardware, as in data centers. Type 2 runs on top of an OS, such as VirtualBox.
Why do companies use virtualization?|Better use of hardware, lower cost, and easy backup and recovery.
Name three traits of cloud computing.|Any three: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
What are IaaS, PaaS and SaaS?|Rented infrastructure, a rented app platform, and ready-to-use software.
What kind of service is Microsoft 365?|SaaS.
What are the four cloud deployment models?|Private, community, public and hybrid.
@110|K731pAS22Aw|813|Day 54 (part 2)|Containers|A lighter option than virtual machines: containers.
What is a container?|A package holding an app and everything it needs to run.
How is it different from a VM?|It shares the host's OS kernel instead of including a full OS.
What are the benefits of containers?|They start fast, are small and run the same way anywhere.
What is Docker?|A popular tool for building and running containers.
What does Kubernetes do?|Manages many containers automatically across servers.
Which gives stronger isolation: VMs or containers?|VMs, because each has its own OS.
@111|Ge4644KUvh4|1083|Day 54 (part 3)|VRF|Split one router into several separate virtual routers.
What does VRF stand for?|Virtual Routing and Forwarding.
What does a VRF do?|Gives one router several separate routing tables.
Who commonly uses VRFs?|Service providers, to keep customers' traffic apart.
Can two VRFs use the same IP range?|Yes, because their routing tables are separate.
How is a VRF like a VLAN?|A VLAN divides a switch at Layer 2. A VRF divides a router at Layer 3.
How do you ping inside a VRF called CUST1?|ping vrf CUST1 followed by the address.
@112|swqADfQk2jM|523|Day 54 Lab|Oracle VirtualBox|Install VirtualBox and run a virtual machine on your own PC.
What type of hypervisor is VirtualBox?|Type 2. It runs on top of your operating system.
What is the difference between host and guest?|Host: your real computer. Guest: the virtual machine.
What is a snapshot?|A saved state you can return to if something breaks.
What does bridged networking do for a VM?|Puts it on your real network with its own IP address.
#Wireless
@113|zuYiktLqNYQ|2157|Day 55|Wireless Fundamentals|How Wi-Fi works: radio waves, channels, standards and types of wireless network.
Why is Wi-Fi half duplex?|Devices share the same radio channel, so only one should send at a time.
What method do Wi-Fi devices use to avoid collisions?|CSMA/CA: listen first, and wait if the channel is busy.
What are the main Wi-Fi bands?|2.4 GHz, 5 GHz and 6 GHz.
Which channels don't overlap in the 2.4 GHz band (US)?|1, 6 and 11
Which standards are Wi-Fi 4, 5 and 6?|802.11n, 802.11ac and 802.11ax
What is the difference between an SSID and a BSSID?|SSID: the network name.\nBSSID: the unique MAC address of one access point's radio.
What is an ESS?|Several access points sharing one SSID, so users can roam.
What is a wireless mesh?|Access points that pass traffic to each other by radio when cabling is hard.
@114|uX1h0F6wpBY|2301|Day 56|Wireless Architectures|The different ways to manage access points, from one at a time to a central controller.
What are the three broad AP types?|Autonomous (self-managed), lightweight (controller-managed) and cloud-managed.
What does a WLC do?|Controls many lightweight APs from one place.
What is CAPWAP?|The protocol and tunnels between an AP and its WLC.
Which CAPWAP tunnel is always encrypted by default?|The control tunnel. Data tunnel encryption is optional.
What kind of switch port does an autonomous AP with several SSIDs need?|A trunk, since each SSID can map to a VLAN.
What kind of port does a lightweight AP in local mode need?|An access port. Client traffic goes through the tunnel to the WLC.
What is FlexConnect?|A mode where an AP can switch traffic locally if it loses its WLC.
@115|wHXKo9So5y8|2033|Day 57|Wireless Security|Keep Wi-Fi private with authentication and encryption.
Why does wireless need encryption more than wired?|Anyone within range can receive the signal.
Is WEP safe to use?|No. It can be cracked quickly.
Which encryption does WPA2 use?|AES in CCMP mode.
Which encryption does WPA3 use?|AES in GCMP mode is the answer the CCNA looks for. In practice many WPA3-Personal networks still use CCMP.
What are Personal and Enterprise modes?|Personal: one shared password.\nEnterprise: individual logins with 802.1X.
What is SAE in WPA3?|A safer way of using a password that resists offline guessing.
What are the three roles in 802.1X?|Supplicant (client), authenticator (AP or switch) and authentication server (often RADIUS).
@116|r9o6GFI87go|2798|Day 58|Wireless Configuration|Set up wireless networks on a controller through its web page.
What is a WLC's management interface for?|Admin access and communication with other systems.
What do dynamic interfaces on a WLC do?|Connect each wireless LAN to a VLAN.
What is a LAG on a WLC?|Several ports combined into one link, like EtherChannel.
Which WLC security choice uses one shared password?|WPA2 with PSK.
What are the four default QoS levels on a WLC?|Platinum (voice), Gold (video), Silver (best effort), Bronze (background).
Which connections can you use to manage a WLC?|HTTPS or HTTP, SSH or Telnet, and the console.
@117|Il8ev78fcqw|1048|Day 58 Lab|Wireless LANs|Practice creating wireless networks on a controller.
What must the switch port to the WLC carry?|All the VLANs for its wireless networks, so it is a trunk.
What does DHCP option 43 tell an AP?|The IP address of its WLC.
Users see the SSID but get no IP address. What do you check?|The WLAN's interface and VLAN, and that DHCP serves that VLAN.
How do you separate guests from staff on Wi-Fi?|Use separate SSIDs mapped to different VLANs.
#Automation and AI
@118|4tsBgMCPVuc|2007|Day 59 (part 1)|Intro to Network Automation|Why networks are being automated, and how controllers change the way they are run.
What are three benefits of network automation?|Fewer mistakes, faster changes and consistent settings.
What is the data plane?|The part that forwards traffic.
What is the control plane?|The part that decides how to forward, such as OSPF and STP.
What is the management plane?|The part used to access and configure the device, such as SSH.
What is a controller in SDN?|A central system that programs many devices.
What are northbound and southbound interfaces?|Northbound: controller to apps and scripts.\nSouthbound: controller to network devices.
@119|Fn_kAv35W5A|2509|Day 59 (part 2)|AI & Machine Learning|What AI and machine learning are, and how they help run networks.
What is machine learning?|Software that learns patterns from data instead of following only fixed rules.
What is the difference between supervised and unsupervised learning?|Supervised uses labeled examples. Unsupervised finds patterns by itself.
What is generative AI?|AI that creates new content, such as text, code or images.
What is predictive AI?|AI that forecasts from past data, such as warning that a link will fill up.
Give a way AI helps a network team.|Spotting unusual traffic, predicting failures or suggesting fixes.
What is an AI "hallucination"?|A confident but wrong answer. Always check AI-generated configs.
@120|nohde2-QNJ4|1736|Day 60|JSON, XML, & YAML|The three text formats that programs use to exchange data.
What is data serialization?|Turning data into a standard format so different programs can share it.
What does JSON look like?|Key and value pairs in curly braces:\n{"name": "SW1", "vlan": 10}
What are square brackets for in JSON?|A list (array), such as [10, 20, 30].
Which JSON values don't need quotes?|Numbers, true, false and null.
What does XML look like?|Tags around values, such as <name>SW1</name>
What matters in YAML that doesn't in JSON?|Indentation. Spaces at the start of a line show structure.
What is wrong with {"vlan": 10,}?|The extra comma. JSON doesn't allow one after the last item.
@121|Luei0p-2h10|1905|Day 61|REST APIs|How programs talk to a network controller over HTTP.
What is an API?|A way for programs to talk to each other.
What does CRUD stand for?|Create, Read, Update, Delete
Which HTTP verb reads data, and which creates it?|GET reads. POST creates.
What do status codes starting 2, 4 and 5 mean?|2xx success, 4xx client error, 5xx server error.
What do 401, 403 and 404 mean?|401: not logged in properly.\n403: not allowed.\n404: not found.
What does "stateless" mean in REST?|Each request stands alone; the server doesn't remember earlier ones.
@122|bmqr_xpt6sc|1755|Day 61 (part 2)|REST API Authentication|Ways to prove who you are to an API.
What is basic authentication?|Sending a username and password with each request.
Is Base64 encryption?|No. Anyone can decode it, so use HTTPS.
What is a bearer token?|A temporary pass sent with requests. Whoever holds it gets access.
What is an API key?|A long-lived code that identifies an app or user.
What does OAuth 2.0 allow?|Giving an app limited access without sharing your password.
Why use HTTPS with any of these?|To encrypt the credentials on their way.
@123|7HhWCeXDTpA|1699|Day 62|Software-Defined Networking|Cisco's controller-based networks for offices, data centers and WANs.
What is SD-Access?|Cisco's controller-based solution for campus LANs.
What is the controller for SD-Access called?|Catalyst Center (formerly DNA Center).
What is an underlay?|The physical network of devices and links.
What is an overlay?|A virtual network built on top, using tunnels such as VXLAN.
What is the fabric?|The underlay and overlay together.
What is ACI?|Cisco's SDN solution for data centers.
What is intent-based networking?|You say what you want, and the controller works out the configuration.
@124|Kog9gHTjALI|1293|Day 63 (part 1)|Ansible, Puppet, & Chef|Tools that configure many devices for you: Ansible, Puppet and Chef.
What is configuration drift?|Devices slowly becoming different from the standard through one-off changes.
What do configuration management tools do?|Keep many devices set up the same way from central files.
What does agentless mean?|Nothing extra is installed on the managed device. Ansible works this way.
What are Ansible's instruction files called, and in what format?|Playbooks, in YAML.
Which push settings and which pull them?|Ansible pushes. Puppet and Chef agents usually pull.
What are Puppet's and Chef's files called?|Puppet: manifests. Chef: recipes and cookbooks.
@125|VAwUaffejWU|1349|Day 63 (part 2)|Terraform|Create infrastructure from code with Terraform.
What is infrastructure as code?|Describing servers and networks in text files that a tool then builds.
What is Terraform mainly for?|Creating and removing infrastructure (provisioning), especially in the cloud.
What are the three main Terraform steps?|Write, plan, apply
What does terraform plan do?|Shows what would change without changing it.
Procedural or declarative: which is Terraform?|Declarative. You describe the end result, not each step.
What is Terraform's state file?|A record of what it has built, used to work out what to change.
#Final review
@126|2p7-MluKAgE|9530|Final lab|Mega lab: complete network configuration|Bring everything together by configuring a complete network. Save this one until you have finished the rest.
In what order is a new network usually built?|Basic setup, then VLANs and trunks, IP addresses and redundancy, routing, services, security, and Wi-Fi.
Why test after each stage?|If something breaks, you know which change caused it.
What should you do before leaving any device?|Save the config: copy running-config startup-config.
You finish and PCs get no address. List a sensible checking order.|Port and VLAN, trunk, gateway interface, helper address, DHCP pool, then DHCP snooping trust.
What should you write down as you go?|IP plan, VLAN list, what connects where, and any changes made.`;
