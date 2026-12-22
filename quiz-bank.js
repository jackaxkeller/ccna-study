// Multiple-choice versions of the course flashcards, for checkpoint and topic review exams.
// video.card|right answer (empty: use the card's own answer)|wrong|wrong|wrong|question (only if the card's own wording doesn't fit)
// The card number counts from 1 in that video's list in course.js.
window.QUIZ_TEXT = String.raw`1.2|To connect devices within the same LAN|To connect a LAN to the internet|To block traffic using rules|To give devices their IP addresses
1.3|To connect different networks and send traffic between them|To connect the PCs on one floor to each other|To store files that clients ask for|To boost a weak Wi-Fi signal
1.4|Yes, it depends on its role at that moment|No, a server is always a separate machine|Only if it has two network cards|Only if it runs a server version of Windows
1.6|It can recognize applications and block known attacks|It filters traffic without any rules|It only works in the cloud|It replaces the switches in a LAN
2.1|Reviewing something at growing intervals|Studying every topic for the same number of minutes|Reading each chapter twice in one day|Leaving a blank line between notes
2.2|Pulling an answer from memory strengthens it more|It takes less effort than reading|It lets you skip the hard topics|It means you never need to review again
2.4|Work through the overdue cards first|Delete the overdue cards|Reset every deck and start again|Add extra new cards to catch up
3.1|A free program that simulates Cisco devices|A tool that captures live traffic on your own network|The operating system on Cisco routers|A cable tester for Ethernet
3.3|Watch packets move one step at a time|Run the network at double speed|Connect to real Cisco routers|Save the network as a video
3.4|No, some real features are missing or behave differently|Yes, it runs the same software as the hardware|No, it can only show diagrams|Yes, but only for routers
4.1|RJ45|RJ11|LC|USB-C
4.3|100 meters|10 meters|328 meters|1,000 meters
4.5|All four pairs|One pair|Two pairs|Three pairs
4.6|Single-mode|Multimode|Either one, because they reach equally far|Neither, because fiber only works indoors
4.7|Adjusts which pins send and receive|Chooses the fastest speed both ends support|Sends power through the cable|Turns off ports nobody is using
5.1|Straight-through|Crossover|Rollover|Coaxial
5.2|Crossover|Straight-through|Rollover (console)|Serial DCE
5.4|The physical layer: cable, cable type and port|The DNS server address|The routing table|The web browser's settings
6.1|Each layer does one job, so parts can change separately|To make data travel faster|To encrypt the data several times|So that each layer can use a different cable
6.2|Physical, Data Link, Network, Transport, Application|Physical, Network, Data Link, Transport, Application|Application, Transport, Network, Data Link, Physical|Data Link, Physical, Transport, Network, Application
6.3|Port numbers|MAC addresses|IP addresses|Electrical signals
6.6|Each layer wraps the data with its own header|Data is scrambled so nobody can read it|Several cables are joined into one link|A router removes every header before forwarding
6.7|Segment, packet, frame|Packet, segment, frame|Frame, packet, segment|Bit, frame, packet|What are the data units at Layers 4, 3 and 2, in that order (with TCP)?
7.1|Physical, Data Link, Network, Transport, Session, Presentation, Application|Physical, Network, Data Link, Transport, Session, Presentation, Application|Physical, Data Link, Network, Session, Transport, Presentation, Application|Physical, Data Link, Transport, Network, Presentation, Session, Application
7.2|Session, Presentation and Application|Transport, Session and Presentation|Physical and Data Link|Network and Transport
7.3|The top: Layer 7|The bottom: Layer 1|Layer 2|Layer 3|A website shows an error page but ping works. Where in the OSI model do you look first?
7.4|Start at Layer 1 and work up|Start at Layer 7 and work down|Replace every cable first|Start with the newest device
8.1|With a console cable and a terminal program|With SSH to 192.168.1.1|With a web browser|With Remote Desktop
8.3|You are in privileged EXEC mode|You are in user EXEC mode|You are in global configuration mode|The router has no configuration
8.4|configure terminal|enable|setup config|interface global
8.5|Running is active in RAM; startup is saved and loads at boot|Running is saved in flash; startup is only in RAM|They are two names for the same file|Running is for routers; startup is for switches
8.7|It stores the password as a hash|It lets you use a shorter password|It removes the need for a password on the console|It works without entering configuration mode
9.1|hostname SW1|name SW1|set name SW1|device-name SW1
9.2|enable secret|enable password|Both work|Neither works until you reload
9.3|Enter the same command with no in front|Enter the same command with delete in front|Press Ctrl+Z|Enter undo
10.2|Detecting errors|Showing which VLAN the frame is in|Encrypting the data|Marking where the frame starts
10.3|48 bits|32 bits|64 bits|128 bits
10.4|The manufacturer|The VLAN|The country|The switch port
10.5|From the source MAC of each frame and the port it came in on|From the destination MAC of each frame|From the DHCP server|From the IP address in each packet
10.6|It floods it to all other ports in the VLAN|It drops it|It sends it back to the sender|It holds it until the device answers|What does a switch do with an unknown unicast frame?
11.1|Which MAC address belongs to this IP address|Which IP address belongs to this website name|Which router is the fastest|Which port is this device connected to
11.2|FFFF.FFFF.FFFF|0000.0000.0000|The router's MAC address|The target device's MAC address
11.3|The device was still using ARP to find the MAC address|The first ping is always sent to the wrong device|The DNS cache was empty|The switch blocks the first packet from every PC
11.4|ICMP|ARP|TCP|DHCP
11.5|show mac address-table|show ip route|show arp|show interfaces status
12.1|No learned device addresses yet|The addresses of all devices in the building|The IP address of each PC|The router's routes
12.2|An ARP request|A DNS query|A TCP SYN|A DHCP Discover|PC1 pings PC2 for the first time on the same LAN. What is sent before the ping?
12.3|Normally no, because it is unicast|Yes, always|Yes, but only to the router|No, because switches drop ARP replies
13.1|32|48|64|128
13.3|168|160|172|184
13.4|11001000|11000100|11010000|10101000
13.5|The first 24 bits are the network part|The network has 24 hosts|The last 24 bits are the network part|There are 24 subnets
13.8|The network address|The broadcast address|The default gateway|The loopback address
14.1|The broadcast address|The network address|The gateway address|A multicast address
14.2|2 to the power of host bits, minus 2|2 to the power of network bits, minus 2|Host bits times 2|2 to the power of host bits, plus 2
14.3|192.168.1.1 and 192.168.1.254|192.168.1.0 and 192.168.1.255|192.168.1.1 and 192.168.1.255|192.168.1.2 and 192.168.1.253
14.5|show ip interface brief|show version|show ip route|show vlan brief
14.7|The interface is turned off by the shutdown command|The cable is unplugged|The IP address is wrong|The interface has too many errors
15.1|Off; use no shutdown to turn them on|On|Off; they turn on when you plug in a cable|On, but only for the first interface
15.2|description followed by your text|note followed by your text|name followed by your text|banner followed by your text
15.4|Put do in front of the show command|Put run in front of the show command|Reload the router|You can't; you must exit first
16.1|Half: one direction at a time. Full: both at once|Half: 50 Mbps. Full: 100 Mbps|Half: two wires. Full: four wires|Half: for PCs. Full: for routers
16.2|Two ports agree on the best speed and duplex|A switch gives each port an IP address|Two routers choose the best route|A PC asks for its settings from a server
16.4|A slow link with errors and late collisions|A link that never comes up|Two devices with the same IP address|A port in the wrong VLAN|What does a duplex mismatch usually look like?
16.6|Damaged frames, often from a bad cable|Too many VLANs|A full MAC address table|A wrong default gateway
16.8|So nobody can plug in an unauthorized device|So the switch forwards faster|To save MAC addresses|So STP can run
17.2|Set it to match|Leave it on auto|Set it to half duplex|Shut it down|You set speed and duplex by hand on one end of a link. What should you do on the other end?
17.3|show interfaces followed by the interface name|show running-config|show ip route|show mac address-table
17.4|disabled|connected|notconnect|err-disabled|What does show interfaces status show for a port turned off with shutdown?
18.1|Drops by 1 at each router, which stops endless loops|Counts the seconds since the packet was sent|Shows how important the packet is|Shows the size of the packet
18.2|What is inside, such as TCP, UDP or ICMP|Which router to use next|Which IP version the sender prefers|The port number of the application
18.5|Splitting a packet that is too big for the link|Joining small packets into one|Resending a lost packet|Encrypting part of a packet
18.6|1,500 bytes|64 bytes|9,000 bytes|576 bytes
18.7|Only the IPv4 header|Only the data|The header and the data|The Ethernet frame
19.1|A router's list of known networks and how to reach them|A switch's list of MAC addresses and ports|A PC's list of website names|A list of users allowed to log in
19.2|show ip route|show routes all|show ip interface brief|show arp
19.3|A connected route and a local route|A static route and a default route|An OSPF route and a RIP route|A connected route and a default route
19.5|The most specific: the longest prefix length|The oldest route|The route with the shortest prefix length|The first one in the list
19.6|Drops it|Floods it to every interface|Sends it back to the sender|Holds it until a route appears
20.1|The router address a PC uses to reach other networks|The first PC on a LAN|The server that hands out IP addresses|The switch a PC is plugged into
20.2|The destination network, its mask, and a next hop or exit interface|The destination MAC address and VLAN|Only the next-hop address|The source network and its mask
20.3|ip route 192.168.4.0 255.255.255.0 10.0.0.2|ip route 10.0.0.2 192.168.4.0 255.255.255.0|route add 192.168.4.0 0.0.0.255 10.0.0.2|ip route 192.168.4.0 10.0.0.2 255.255.255.0
20.4|A route to 0.0.0.0/0, used when nothing more specific matches|The route with the lowest cost|A route to 255.255.255.255|The first route configured on the router
20.6|Replies have to get back|One route can carry only half the traffic|Routers use one route to test the other|A single route expires after a while
21.1|Yes, every router along the path needs a route|No, only the end routers need routes|No, the middle router copies its neighbors' routes|Only if it has a default gateway set
21.2|tracert followed by the destination IP|ipconfig /all|nslookup followed by the destination IP|netstat -r
21.3|The same ip route command with no in front|clear ip route|delete route followed by the network|shutdown on the exit interface
22.1|The routes on each router, and PC2's own gateway|PC1's network cable|PC1's DNS server|The switch's hostname
22.2|Its next hop can't be reached|Static routes are never shown there|The router needs more RAM|It is hidden until the config is saved
22.4|show ip route static|show static|show ip interface brief|show ip protocols
23.1|IP addresses|MAC addresses|Both|Neither|Which addresses stay the same from end to end, when NAT isn't used?
23.2|Its default gateway's|The remote server's|The DNS server's|The switch's
23.3|Removes it and builds a new frame for the next link|Forwards it unchanged|Changes only the FCS and forwards it|Puts it inside the new frame
23.4|No|Yes, both of them|Yes, only the source|Yes, only the destination
24.1|R1's MAC on PC1's network|PC4's MAC|The broadcast MAC|The switch's MAC
24.2|PC4's IP address|R1's IP address|The switch's IP address|The broadcast address|PC1 sends to PC4 through R1. What is the destination IP of the packet on the first link?
24.4|show interfaces|show ip route|show version|show clock
25.1|To fit addresses to each group, cut broadcasts and separate groups|To make the internet connection faster|To get more public addresses|To avoid using a router
25.2|Any prefix length, such as /26|Only the sizes /8, /16 and /24|More than 32 bits in an address|Two networks with the same address
25.3|126, 62, 30 and 14|128, 64, 32 and 16|254, 126, 62 and 30|62, 30, 14 and 6
25.4|255.255.255.224|255.255.255.192|255.255.255.240|255.255.255.248
25.5|It gives exactly 2 usable addresses|It gives 4 usable addresses|It is the only size routers support|It doesn't need any addresses
26.1|Doubles the subnets and halves the size of each|Halves the subnets and doubles the size of each|Adds one more usable host|Turns a public address into a private one|What is the effect of borrowing one host bit for the network part?
26.2|8|3|6|16
26.3|16|8|28|32
26.4|192.168.5.32/27|192.168.5.0/27|192.168.5.48/27|192.168.5.64/27
26.5|/26|/25|/27|/28
26.6|172.16.11.255|172.16.8.255|172.16.9.255|172.16.15.255
27.1|Variable Length Subnet Masks|Virtual LAN Subnet Management|Variable Layer Switching Mode|Verified Local Subnet Masks
27.2|The largest|The smallest|The one for router links|Any of them; order never matters
27.3|Right after the previous subnet's broadcast address|At the next multiple of 10|At the previous subnet's broadcast address|At the first address ending in .1
27.4|192.168.1.128|192.168.1.64|192.168.1.127|192.168.2.0
28.1|/26, /27, /28 and /30|/27, /28, /29 and /30|/25, /26, /27 and /28|/26, /28, /29 and /31|Sites need 60, 25 and 10 hosts, plus one router link. Which prefixes fit with the least waste?
28.3|The first or the last|The network address|The broadcast address|Always .100
28.4|Compare each one's network and broadcast addresses|Ping every address|Check that both use the same mask|Look at the MAC address table
29.1|All the devices that receive a broadcast sent by one of them|All the websites a company owns|All the devices with the same mask, anywhere|The devices connected to one access point's radio
29.2|Splits it, so broadcasts stay in their own VLAN|Makes it larger|Removes it completely|Encrypts it
29.4|VLAN 1|VLAN 0|VLAN 10|VLAN 1002
29.6|switchport mode access, then switchport access vlan 10|switchport mode trunk, then vlan 10|interface vlan 10, then no shutdown|vlan 10, then ip address
29.7|show vlan brief|show ip interface brief|show interfaces counters|show mac brief
30.1|Not by itself; VLANs need a router or Layer 3 switch|Yes, one of the cables is bad|Yes, the switch must be reloaded|No, they will connect after five minutes
30.2|Creates the VLAN automatically|Puts the port in VLAN 1|Shuts the port down for good|Turns the port into a trunk
30.3|The same subnet|The same MAC address|The same hostname|The same IP address
31.1|A port that carries several VLANs over one link|A port that only connects to a PC|The port with the highest speed|A port that is turned off for security
31.2|The open standard for tagging frames with their VLAN number|A Wi-Fi standard|The standard for Power over Ethernet|A way to bundle several links
31.4|The VLAN sent untagged on a trunk|The first VLAN you create|The VLAN used for phones|The VLAN with the most ports
31.5|switchport trunk allowed vlan 10,20|switchport access vlan 10,20|vlan trunk 10 20|switchport trunk native vlan 10,20
31.7|One router port with a subinterface for each VLAN|A small router mounted on a pole|A router with one cable for each VLAN|A switch that has no trunks
32.1|Links the subinterface to VLAN 10's tagged frames|Encrypts VLAN 10's traffic|Creates 10 subinterfaces|Sets the subinterface's IP address
32.2|The IP address on the router's VLAN 10 subinterface|The switch's VLAN 1 address|The address of another PC in VLAN 10|The router's internet address
32.3|no shutdown on the main physical interface|ip routing on the router|A hostname on the switch|A console password
32.4|That the VLAN exists on both switches and is allowed on the trunk|That the PCs have the same IP address|That the trunk cable is a console cable|That the router has a default route
33.1|A switch that can also route between networks|A switch with more than 48 ports|Two switches stacked together|A switch that only works with fiber
33.2|A virtual interface for a VLAN|A physical port for a phone|A trunk between two switches|A backup copy of a VLAN
33.3|ip routing|router enable|switchport routing|ip route on
33.4|Turns a switch port into a routed port|Shuts the port down|Turns the port into a trunk|Removes the port from the switch
34.1|A default route toward the router|A longer VLAN name|A second native VLAN|PortFast on every port
34.2|The IP address on interface vlan 20|The internet router's address|The address of the switch's console port|192.168.20.255|A Layer 3 switch routes between VLANs. Which gateway do PCs in VLAN 20 use?
34.3|That the VLAN exists and has an active port|That DNS is working|That the PCs use the same browser|That NTP is synchronized
35.1|Lets two Cisco switches negotiate a trunk|Shares VLAN lists between switches|Gives IP addresses to switches|Finds the shortest route
35.2|Desirable actively tries to form a trunk; auto waits|Auto actively tries to form a trunk; desirable waits|Desirable is for access ports only|They behave the same way
35.4|switchport nonegotiate|no vtp mode|shutdown dtp|switchport mode silent
35.5|Shares VLAN information between switches in a domain|Encrypts trunks|Combines links into one|Blocks loops
35.7|A switch with a higher revision number can overwrite everyone's VLANs|It sends passwords to every PC|It turns every port into a trunk|It disables spanning tree
36.2|show vtp status|show vlan brief|show dtp revision|show interfaces trunk
36.3|Transparent|Server|Client|Desirable
36.4|Change it to transparent mode, then change it back|Unplug it for ten seconds|Rename VLAN 1|Turn on PortFast
37.2|Broadcast frames circling a loop endlessly|Too many users visiting one website|A lightning strike on a cable|A router sending updates too slowly
37.3|They have no TTL field|They are encrypted|They are too small to be dropped|Switches save them for five minutes
37.4|It blocks some redundant ports|It slows every port down|It removes the extra cables from the config|It gives each frame a time limit
37.6|Lowest bridge ID: priority first, then MAC address|Highest bridge ID|The switch with the most ports|The switch that started first
37.7|32768, plus the VLAN number|4096, plus the VLAN number|0|100
37.8|The port with the best path to the root bridge|The first port on the switch|Any port on the root bridge|The port connected to the router
38.1|The one with the lowest MAC address|The one with the highest MAC address|The newest one|The one with the most VLANs
38.2|show spanning-tree|show root|show vlan brief|show etherchannel summary
38.3|One|None|Two|One per VLAN on each end
39.1|Blocking, listening, learning, forwarding|Listening, blocking, forwarding, learning|Discarding, learning, forwarding|Down, init, 2-way, full
39.2|15 seconds each|2 seconds each|20 seconds each|50 seconds each
39.3|A message switches send each other to run STP|A frame that carries user data|An alarm sent to the administrator|A table of MAC addresses
39.5|A separate spanning tree for each VLAN|One spanning tree for all VLANs|Spanning tree turned off on trunks|A faster kind of cable|What does Cisco's PVST+ run?
39.6|spanning-tree vlan 10 root primary|spanning-tree root vlan 10 first|vlan 10 root bridge|spanning-tree vlan 10 priority highest
40.1|Moves a port straight to forwarding|Doubles the port's speed|Shuts the port when a switch is connected|Sends BPDUs more often
40.2|On ports that connect to end devices|On links between switches|On every trunk between buildings|Only on the root bridge's uplinks
40.3|It could create a temporary loop|It would slow the link|It would delete VLANs|It stops the trunk from tagging
41.1|Shuts the port down (err-disabled)|Ignores it|Turns the port into a trunk|Makes the port the root port
41.2|Someone plugging their own switch into a wall port|Someone guessing a password|Someone unplugging a PC|Someone changing their IP address
41.4|BPDU Guard|BPDU Filter|They are equally safe|Neither works on user ports
41.5|Remove the cause, then shutdown and no shutdown|Wait 30 seconds|Clear the ARP table|Change the port's description
42.1|A switch on that port becoming the root bridge|A PC getting an IP address|A user logging in as root|A trunk from forming
42.2|The port is blocked as root-inconsistent|The port is err-disabled until you fix it|The switch reloads|The port becomes the new root port
42.3|No, it recovers by itself|Yes, with shutdown and no shutdown|Yes, by reloading the switch|Yes, by changing the VLAN|Does a port blocked by Root Guard need manual recovery?
43.1|A blocked port starting to forward when BPDUs stop arriving|A user plugging in a hub|An attacker guessing MAC addresses|A trunk losing its native VLAN
43.2|A unidirectional link|A wrong password|A duplicate IP address|A slow DNS server|What often makes a blocked port stop receiving BPDUs?
43.3|Puts it in a loop-inconsistent blocking state|Err-disables it for good|Moves it to VLAN 1|Makes it a designated port
44.1|spanning-tree vlan 10 root secondary|spanning-tree vlan 10 root primary|spanning-tree vlan 10 backup|spanning-tree secondary vlan 10 on
44.2|To share traffic across links|To use fewer VLANs|To make PCs start faster|Because each switch can hold only one VLAN
44.4|PortFast and BPDU Guard|Root Guard and Loop Guard|EtherChannel and VTP|BPDU Filter and Loop Guard
45.1|Classic STP can take up to 50 seconds to recover|Classic STP can't block loops|Classic STP works only with hubs|Classic STP needs a router
45.2|Discarding, learning, forwarding|Blocking, listening, forwarding|Active, standby, passive|Discarding, listening, blocking
45.3|A backup path to the root bridge|A port to an end device|The port with the lowest MAC address|A port that is shut down
45.5|A port to an end device that forwards immediately|A port to the internet|A port on the root bridge|A port that is always blocked
45.6|Yes, but that link falls back to classic STP behavior|No, one of them must be replaced|Yes, with full RSTP speed everywhere|Only over fiber
46.1|spanning-tree mode rapid-pvst|spanning-tree portfast|spanning-tree fast enable|rapid spanning-tree on
46.2|Point-to-point|Shared|Edge|Trunk
46.4|An alternate port that is blocking|A port with an alternate VLAN|A port blocked by an ACL|A port that has failed
47.1|STP blocks one of them|The switches use only the newest cable|Each cable then runs at half speed|The MAC table fills up
47.2|STP treats the bundle as a single link|It turns STP off|It gives each cable its own VLAN|It makes each frame smaller|How does EtherChannel let two switches use every cable between them?
47.3|LACP is open; PAgP is Cisco's|PAgP is open; LACP is Cisco's|Both are open|Both are Cisco's|Which statement about LACP and PAgP is right?
47.4|active + passive|passive + passive|active + desirable|auto + auto|Which of these pairs forms an LACP channel?
47.6|Forces the channel with no negotiation|Turns on LACP|Turns the port on|Lets the other side choose the protocol
48.1|channel-group 1 mode active|channel-group 1 mode on|port-channel 1 lacp|channel-group 1 mode auto
48.2|On interface port-channel 1|On only the first physical port|On VLAN 1|On the console line
48.3|show etherchannel summary|show port-channel list|show interfaces brief|show lacp vlan
49.1|Routers tell each other which networks they know|An administrator types each route by hand|PCs choose the path for each packet|Switches share their MAC tables
49.3|IGP: inside one organization. EGP: between organizations|IGP: between organizations. EGP: inside one|IGP: for IPv4. EGP: for IPv6|IGP: for switches. EGP: for routers
49.4|The number a protocol uses to compare its own routes|How much a router trusts a route's source|The number of routes in the table|A router's serial number
49.5|How trusted a route's source is|How far away the network is in kilometers|The number of routers on the path|How fast the link is
49.7|1, 110 and 120|0, 90 and 110|1, 90 and 100|5, 120 and 110
50.1|A static route with a raised AD, used as a backup|A static route that changes its next hop by itself|A route shared through OSPF|A static route with no next hop
50.2|ip route 10.9.0.0 255.255.0.0 10.0.0.2 111|ip route 10.9.0.0 255.255.0.0 10.0.0.2 1|ip route 10.9.0.0 255.255.0.0 10.0.0.2 90|ip route 10.9.0.0 255.255.0.0 10.0.0.2 backup|Which static route works as a backup to an OSPF route to the same network?
50.3|No, only the best route is shown|Yes, marked with F|Yes, below the main route|Yes, but only after a reload
51.1|Hop count|Bandwidth|Delay|Cost
51.2|It counts routers and ignores bandwidth|It always prefers the oldest link|It picks a path at random|It avoids fiber links
51.3|Sends subnet masks|Uses bandwidth as its metric|Works without routers|Supports more than 100 hops
51.4|Bandwidth and delay|Hop count|Reliability and load|Cost and priority
51.7|Stops routing messages but still advertises the network|Shuts the interface down|Hides the network from other routers|Makes the interface a backup
52.1|router eigrp 100|eigrp 100 enable|router eigrp as-100|ip eigrp start 100
52.2|0.0.0.255|255.255.255.0|0.0.255.255|0.0.0.24
52.4|D|E|O|S
53.1|Link state|Distance vector|Path vector|Hop count
53.2|A message describing a router's links|A list of blocked addresses|A router's password|A type of cable
53.4|Area 0|Area 1|Area 100|Any area with a DR
53.6|A router with interfaces in more than one area|A router that connects to the internet|The router with the highest priority|A router with only one interface
53.8|No|Yes|Only in area 0|Only on Ethernet
54.1|router ospf 1|ospf 1 start|ip ospf router 1|router ospf area 1
54.2|default-information originate|redistribute default all|ip route share|network 0.0.0.0 default
54.3|Ones with no OSPF routers on them|Every link between routers|Only loopback interfaces|The fastest ones
55.1|Reference bandwidth divided by interface bandwidth|Interface bandwidth divided by reference bandwidth|The number of routers on the path|Bandwidth plus delay
55.2|By default, fast links all have a cost of 1|OSPF doesn't start without it|It makes the links faster|It is needed for authentication
55.5|Down, Init, 2-Way, ExStart, Exchange, Loading, Full|Down, 2-Way, Init, Exchange, ExStart, Loading, Full|Init, Down, 2-Way, Loading, Exchange, ExStart, Full|Down, Init, ExStart, 2-Way, Loading, Exchange, Full
55.6|Hello 10 seconds, dead 40 seconds|Hello 30 seconds, dead 120 seconds|Hello 5 seconds, dead 15 seconds|Hello 2 seconds, dead 20 seconds
55.7|224.0.0.5|224.0.0.9|255.255.255.255|224.0.0.10
56.1|ip ospf 1 area 0|network ospf 1|router ospf 1|ospf enable area 0
56.2|Yes, so that costs are compared fairly|No, each should use its own fastest link|Only the DR needs it set|No, it must be different on each router
56.3|show ip ospf neighbor|show ip route|show ospf cost|show cdp neighbors
57.1|To cut down on messages between routers|To encrypt routing updates|To give out IP addresses|To choose the fastest cable
57.2|Highest interface priority, then highest router ID|Lowest interface priority, then lowest router ID|The router with the most routes|Lowest MAC address
57.3|The router will never be DR or BDR|The router will always be DR|OSPF is turned off|The router uses the default priority
57.5|No|Yes, always|Only if both have priority 1|Only in area 0
57.6|The router ID|The area|The hello timer|The subnet mask|Which of these must be different, not the same, on two OSPF neighbors?
57.8|No, that is normal|Yes, the MTU is wrong|Yes, the hello timers differ|Yes, there is no DR
58.1|The highest loopback IP, or else the highest active interface IP|The lowest IP on any interface|The router's MAC address|The first IP you configured
58.2|clear ip ospf process, or a reload|copy running-config startup-config|clear ip route|no shutdown
58.3|They don't become neighbors|They use the lower timer|They use the higher timer|They become neighbors, but slowly
59.1|The default gateway being a single point of failure|Loops between switches|Slow DNS answers|A shortage of public addresses
59.2|The virtual IP shared by the routers|The active router's own IP|The standby router's own IP|The switch's management IP
59.4|Active and standby|Master and backup|Primary and secondary DNS|Root and designated
59.6|Lets a higher-priority router take back the active role|Shares traffic equally|Stops routers from failing|Lowers a router's priority each day
59.7|100|1|110|32768
59.8|Load sharing across several routers|Encryption|Support for only one router|Longer cable runs
60.1|standby 1 ip 10.0.1.254|standby ip 1 10.0.1.254|hsrp 1 virtual 10.0.1.254|ip address 10.0.1.254 standby
60.2|Give it a higher priority than the other router|Give it a lower priority than the other router|Give it a lower IP address|Turn off the virtual IP
60.4|show standby brief|show hsrp active|show ip route|show redundancy vlan
61.1|Identify the application on a computer|Identify the computer on a network|Show which switch port to use|Show how fast the link is
61.2|TCP|UDP|IP|ICMP
61.3|SYN, SYN-ACK, ACK|ACK, SYN, SYN-ACK|SYN, ACK, FIN|HELLO, REPLY, OK
61.4|The receiver tells the sender how much it can handle|The router drops traffic over a limit|The sender encrypts large files|Both sides choose a port
61.6|22|21|23|25|Which port does SSH use?
61.7|53|67|69|80|Which port does DNS use?
61.8|443|80|110|514|Which port does HTTPS use?
62.1|Captures network traffic so you can look inside it|Blocks harmful traffic|Simulates Cisco routers|Tests internet speed
62.3|Each side sends FIN and gets an ACK|One side sends SYN twice|The router ends it after a minute|Both sides just stop sending
62.4|It can expose private data and may break policy or law|It uses up the network's IP addresses|It damages the cables|It turns off encryption
63.1|128|32|48|64
63.3|Remove leading zeros, and replace one run of zero groups with ::|Remove trailing zeros, and replace every zero with ::|Remove all zeros, and join the groups with dots|Remove the first group, and add ::1
63.4|Nobody could tell how many zeros each one stands for|It would make the address too short to send|Routers read :: as the end of the address|It is reserved for the loopback address
63.5|2001:DB8:0:1::AB|2001:DB8::1::AB|2001:DB8:0:1:AB|2001:DB8:0:1::AB00
63.7|ipv6 unicast-routing|ipv6 enable|ip routing v6|ipv6 forward on
64.1|ipv6 address 2001:db8:1::1/64|ip address 2001:db8:1::1/64|ipv6 address 2001:db8:1::1 255.255.255.0|ipv6 enable 2001:db8:1::1
64.2|Yes, that is called dual stack|No, one replaces the other|Only on Layer 2 switches|Yes, that is called NAT
64.4|It is the automatic link-local address|Another device has taken over the port|The router is infected|DHCP has failed
65.1|A public IPv6 address, reachable across the internet|A private address for internal use|An address that reaches every device|An address used only on one link
65.2|FD|FE80|FF|2001|What do unique local addresses in use today start with?
65.3|FE80; only the local link|FD; the whole company|2001; the whole internet|FF; every device
65.4|FF|FE|FD|2
65.6|One address on several devices; the nearest one gets the traffic|One address that reaches all devices|An address that changes each hour|An address used only for testing
65.8|::1|::|FE80::1|127::1
66.1|ipv6 address 2001:db8::/64 eui-64|ipv6 eui-64 enable|ipv6 address auto-mac|ipv6 address 2001:db8::1/64 mac
66.2|0212:34FF:FE56:789A|0012:34FF:FE56:789A|0212:3456:789A:FFFE|FFFE:0012:3456:789A
66.3|ipv6 enable|ipv6 unicast-routing|ipv6 address dhcp|ip address fe80
67.1|Finds a neighbor's MAC address and finds routers|Turns names into addresses|Encrypts IPv6 traffic|Translates IPv6 into IPv4
67.2|Neighbor Solicitation and Neighbor Advertisement|Network Setup and Network Address|Name Server and Name Answer|New Subnet and New Address
67.4|A device creates its own address from the router's prefix|A server gives each device an address|An administrator types each address|A router copies its own address to the PC
67.6|ipv6 route ::/0 2001:db8::1|ipv6 route 0.0.0.0/0 2001:db8::1|ip route ::/0 2001:db8::1|ipv6 route ::1/128 2001:db8::1
67.7|The exit interface|A MAC address|A second next hop|A VLAN number
68.1|ipv6 route 2001:db8:4::/64 2001:db8:12::2|ipv6 route 2001:db8:12::2 2001:db8:4::/64|ip route 2001:db8:4::/64 2001:db8:12::2|ipv6 route 2001:db8:4:: 255.255.255.0 2001:db8:12::2
68.2|show ipv6 route|show ip route|show ipv6 neighbors|show ipv6 table
68.3|Add a higher AD number at the end|Add the word backup at the end|Enter it before the main route|Use a shorter address
69.1|An ordered list of rules that permit or deny traffic|A list of users and passwords|A table of MAC addresses|A list of routes
69.2|It is dropped|It is permitted|It is sent to the default route|It is logged and permitted|What happens to traffic that matches no rule in an ACL?
69.3|Only the source IP address|Only the destination IP address|Source, destination and port|Only the port number
69.4|1-99 and 1300-1999|100-199 and 2000-2699|1-199|1000-1099
69.5|Close to the destination|Close to the source|On every router|On the switch nearest the internet
69.7|ip access-group 1 out|ip access-list 1 out|access-class 1 out|access-list 1 apply out|Which interface command applies ACL 1 to outgoing traffic?
70.1|deny host 10.0.1.5, then permit any|permit any, then deny host 10.0.1.5|permit host 10.0.1.5, then deny any|deny any, then permit host 10.0.1.5
70.2|Everything matches it, so later deny rules never run|The router moves it to the end|The router rejects the ACL|Only the first packet gets through
70.3|Applying it to an interface|Saving the config twice|Restarting the PCs|Giving it a number above 100
70.4|show access-lists|show ip route|show rules|show ip nat translations
71.1|Protocol, source and destination IP, and port numbers|Only the source IP address|MAC addresses and VLANs|User names and passwords
71.3|Close to the source|Close to the destination|Only on the internet router|In the middle of the path
71.4|Blocks Telnet to 10.0.2.10 from anywhere|Blocks SSH to 10.0.2.10 from anywhere|Blocks all traffic to 10.0.2.10|Blocks Telnet from 10.0.2.10
71.6|icmp|tcp|udp|ping
71.7|You can edit single lines, and the name explains the purpose|They are faster than numbered ACLs|They don't have a hidden deny at the end|They work without being applied
72.2|deny tcp 10.1.1.0 0.0.0.255 host 10.2.2.2 eq 443|deny udp 10.1.1.0 0.0.0.255 host 10.2.2.2 eq 443|deny tcp host 10.2.2.2 10.1.1.0 0.0.0.255 eq 443|deny tcp 10.1.1.0 255.255.255.0 host 10.2.2.2 eq 80
72.3|permit ip any any|deny ip any any|permit tcp host any|no deny any
72.4|Enter the ACL and type no 20|Type delete line 20|Remove the whole ACL; single lines can't be deleted|Type clear access-list 20
73.1|A neighbor's name, type, port and often its IP address|The path to every network|Which users are logged in|The passwords of nearby devices
73.2|CDP is Cisco's; LLDP is open|LLDP is Cisco's; CDP is open|Both are Cisco's|Both are open|Which is true of CDP and LLDP?
73.4|CDP every 60 seconds; LLDP every 30|CDP every 30 seconds; LLDP every 60|Both every 10 seconds|Both every 180 seconds|How often do CDP and LLDP send messages by default?
73.5|lldp run|lldp enable all|cdp run|ip lldp start
73.6|It gives away details about your equipment|It slows the internet down|It uses up IP addresses|It stops OSPF from working
74.1|show cdp neighbors|show neighbors cisco|show ip cdp|show interfaces neighbors
74.2|The neighbor's IP address and software version|The neighbor's password|The neighbor's routing table|Only a longer hostname|What extra information does show cdp neighbors detail give?
74.3|Yours|The neighbor's|The root bridge's|The router's internet port
74.4|no cdp enable|no cdp run|cdp disable port|shutdown cdp
75.1|Logs can be compared, and logins and certificates work|Packets travel faster|Switches learn MAC addresses|Routers choose shorter paths
75.2|Distance from the reference clock|The number of time servers|The time zone|How often the clock updates
75.3|UDP 123|TCP 123|UDP 53|UDP 161
75.4|ntp server 10.0.0.1|clock source 10.0.0.1|ntp master 10.0.0.1|time-server 10.0.0.1
75.6|UTC|The server's local time|US Eastern|The time zone of the client
76.1|clock set|time set|ntp set|set clock now
76.2|show ntp status|show clock zone|show time sync|show ntp server list
76.3|That is the server the device is synced to|That server is offline|That server has the wrong time|That server is the backup
77.1|Turns names into IP addresses|Gives IP addresses to devices|Turns IP addresses into MAC addresses|Encrypts web pages
77.3|A: name to IPv4. AAAA: name to IPv6|A: name to IPv6. AAAA: name to IPv4|A: for mail. AAAA: for websites|A: for one server. AAAA: for four servers
77.4|An alias that points one name to another|A record of a mail server|A name's IPv6 address|A record that blocks a name
77.5|nslookup|ipconfig|tracert|arp -a
77.6|Clears saved DNS answers on the PC|Gets a new IP address|Deletes the browser history|Restarts the DNS server
78.1|ip name-server 8.8.8.8|ip dns server 8.8.8.8|dns-server 8.8.8.8|ip host 8.8.8.8|Which global configuration command tells a router to use DNS server 8.8.8.8?
78.3|ip host PC1 192.168.0.101|ip name-server PC1 192.168.0.101|hostname PC1 192.168.0.101|dns add PC1 192.168.0.101
78.4|no ip domain lookup|no ip routing|no ip dns server|no logging console
79.1|Discover, Offer, Request, Acknowledge|Request, Offer, Discover, Acknowledge|Discover, Request, Offer, Acknowledge|Offer, Discover, Acknowledge, Request
79.3|The period a device may use its address|The price of a public address|The list of free addresses|A permanent address for a server
79.4|169.254.x.x|127.0.0.1|192.168.1.1|0.0.0.1|Which kind of address does a Windows PC give itself if DHCP fails?
79.5|Reserves addresses the server must not hand out|Blocks certain PCs from using DHCP|Deletes old leases|Sets the size of the pool
79.6|Forwards DHCP requests to a server on another network|Hands out addresses when the server is down|Checks for fake DHCP servers|Shortens leases
79.7|ip helper-address, on the interface facing the clients|ip helper-address, on the interface facing the server|ip dhcp pool, on the switch|ip dhcp relay, on each PC
80.1|ip dhcp pool LAN|dhcp create LAN|ip pool LAN dhcp|ip dhcp network LAN
80.2|default-router|default-gateway|ip route|gateway-server|In a DHCP pool, which command sets the clients' gateway?
80.4|show ip dhcp binding|show ip dhcp pool names|show arp|show ip dhcp conflict
81.1|The manager that collects data and the managed devices|The client and the DNS server|The sender and the firewall|The root and the backup
81.2|A numbered label for one piece of information|A password for a device|The name of a manager|A type of alarm
81.3|Get: the manager asks. Trap: the device reports by itself|Get: the device asks. Trap: the manager replies|Get: for routers. Trap: for switches|Get: encrypted. Trap: not encrypted
81.5|Agent UDP 161, manager UDP 162|Agent TCP 161, manager TCP 162|Agent UDP 162, manager UDP 161|Both UDP 514
81.6|It adds encryption and proper authentication|It is the only version that works with switches|It needs no setup|It uses shorter messages
82.1|A shared password used by SNMPv1 and v2c|A user's login name|The name of a VLAN|A list of routers
82.2|ro: read only. rw: read and change|ro: remote only. rw: remote and wired|ro: router. rw: router and WLC|ro: run once. rw: run weekly
82.4|They are defaults that attackers try first|They are too long|They work only with SNMPv3|They slow the manager down
83.1|Emergency|Debugging|Critical|Error|What is Syslog level 0 called?
83.2|Level 1|Level 5|They are equal|It depends on the device
83.3|The severity: Error|The number of the interface|How many times it happened|The severity: Informational
83.5|UDP 514|TCP 443|UDP 161|UDP 69
83.6|Levels 0 to 4|Levels 4 to 7|Only level 4|Levels 0 to 3
84.1|logging host 10.0.0.5|syslog server 10.0.0.5|logging trap 10.0.0.5|log send 10.0.0.5
84.2|Stops log messages from breaking up your typing|Sends logs to two servers at once|Matches the clock to the server|Saves logs every minute
84.3|terminal monitor|logging console|show ssh logs|debug all
85.1|SSH encrypts everything; Telnet shows passwords in plain text|SSH is faster; Telnet is limited to 10 Mbps|Telnet works only on switches|SSH needs no password
85.2|Virtual lines used for remote logins|Physical ports for phones|Lines in an ACL|Trunk ports between switches
85.4|crypto key generate rsa|ip ssh create key|crypto ssh rsa on|username key rsa
85.5|transport input ssh|transport input all|login ssh only|ip ssh version 2
85.6|Check logins against usernames stored on the device|Allow logins only from the console|Allow logins without a password|Check logins against a RADIUS server
86.1|username admin secret|username admin password|enable secret admin|login admin secret|Which command creates a user called admin with a hashed password? (The password itself comes next.)
86.2|Logs out an idle session after 5 minutes|Logs out an idle session after 5 seconds|Limits logins to 5 per day|Locks the device after 5 wrong passwords
86.4|Apply an ACL to the vty lines with access-class|Apply an ACL to the console with ip nat|Change the SSH hostname|Turn off all switch ports|How do you limit SSH logins to one admin network?
87.1|FTP uses TCP and logins; TFTP uses UDP with no login|FTP uses UDP; TFTP uses TCP and logins|FTP is encrypted; TFTP isn't|FTP is for Cisco; TFTP is for Windows
87.3|No|Yes, both|Only FTP|Only TFTP|Is FTP or TFTP encrypted?
87.5|Storage that holds the IOS image|Memory for the running config|A warning light|A type of cable
87.6|show version|show ios|show running-config|show flash version
88.1|copy tftp: flash:|copy flash: tftp:|tftp get flash|copy running-config tftp:
88.3|Save the config and reload|Turn off all interfaces|Delete the startup config|Nothing; it is used at once|You copied a new IOS image to flash and set it to load. What must you do before it is used?
88.4|That there is enough free space|That the MAC table is empty|That all users are logged out|That OSPF is running
89.1|Private addresses can't be used on the internet, and public IPv4 is scarce|It makes browsing faster|It is needed for switches to work|It gives each PC a name
89.2|10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16|10.0.0.0/8, 172.16.0.0/16 and 192.168.0.0/24|127.0.0.0/8, 169.254.0.0/16 and 224.0.0.0/4|11.0.0.0/8, 172.32.0.0/12 and 192.169.0.0/16
89.3|A fixed one-to-one match between two addresses|Many devices sharing one address|A pool of addresses given out as needed|A route that never changes
89.4|The device's real private address|The device's public address|The web server's address|The router's loopback address
89.5|The public address the device appears to have|The device's private address|The address of the DNS server|The address of the switch
90.1|ip nat inside and ip nat outside|ip nat in and ip nat out|nat local and nat global|ip access-group inside and outside
90.2|ip nat inside source static 10.0.0.10 203.0.113.10|ip nat outside source static 10.0.0.10 203.0.113.10|ip nat inside source static 203.0.113.10 10.0.0.10|ip route 10.0.0.10 203.0.113.10
90.3|show ip nat translations|show ip route|show nat table all|show access-lists|Which command shows current NAT translations?
91.1|Inside devices borrow public addresses from a pool|Each device has its own permanent public address|Public addresses are changed into names|Two routers share one address
91.2|New connections are dropped until an address is free|The oldest connection is closed|The router makes up a new address|Devices use their private addresses on the internet
91.3|Many devices share one public address, told apart by ports|Each device gets its own public address|Private addresses are encrypted|Ports on a switch are renamed
91.5|Chooses which inside addresses get translated|Blocks attackers|Chooses the outside interface|Sets the size of the pool
91.6|overload|static|pool|share
92.1|ip nat inside source list 1 interface g0/0 overload|ip nat inside source static 1 g0/0|ip nat pool 1 g0/0 overload|ip nat outside source list 1 interface g0/0
92.3|clear ip nat translation *|no ip nat|delete nat all|clear arp-cache
92.4|Many inside addresses share one global address with different ports|Each inside address has its own global address|The table is empty|Every entry uses port 80
93.1|A separate VLAN for phone traffic on the PC's port|A VLAN that records calls|The VLAN used for trunks|A Wi-Fi network for mobile phones
93.2|The PC plugs into the phone, and the phone into the switch|The phone plugs into the PC, and the PC into the switch|Both plug into a hub under the desk|They take turns using the cable
93.3|The switch powers a device through the network cable|Ethernet runs over power sockets|A backup battery for a switch|A way to turn off unused ports
93.5|Variation in delay|The total delay|Packets that never arrive|The speed of the link
93.6|Delay 150 ms, jitter 30 ms, loss 1%|Delay 500 ms, jitter 100 ms, loss 10%|Delay 30 ms, jitter 150 ms, loss 5%|Delay 1 second, jitter 1 ms, loss 0%|Which upper limits are recommended for good voice quality?
94.1|switchport access vlan 10, then switchport voice vlan 20|switchport access vlan 20, then switchport voice vlan 10|switchport trunk vlan 10,20|switchport voice vlan 10,20
94.3|The phone's|The PC's|Both|Neither
94.4|show power inline|show poe ports|show interfaces voice|show version
95.1|Working out which type of traffic a packet is|Dropping extra traffic|Putting packets in order of size|Encrypting important packets
95.3|PCP in the 802.1Q tag; DSCP in the IP header|DSCP in the 802.1Q tag; PCP in the IP header|Both in the TCP header|Both in the Ethernet FCS
95.4|Expedited Forwarding, used for voice|Best effort, used for email|Error Free, used for backups|Extra Filtering, used for guests
95.5|Always sends the priority queue first|Drops the oldest packets|Gives every queue the same share|Sends the largest packets first
95.6|Shaping holds extra traffic; policing drops or re-marks it|Policing holds extra traffic; shaping drops it|Shaping is for Wi-Fi; policing is for cables|They are the same
96.1|Matches a type of traffic|Says what to do with traffic|Applies a policy to an interface|Shows a map of the network
96.2|Says what to do with each class of traffic|Matches a type of traffic|Shows the company's security rules|Lists the routes for each class
96.4|0|46|34|7
97.1|Confidentiality, Integrity, Availability|Control, Identity, Access|Confidentiality, Internet, Authentication|Cost, Integrity, Accounting
97.2|A weakness|A way to use a weakness|Someone who might attack|A stolen password|In security, what is a vulnerability?
97.3|Overwhelming a system so real users can't use it|Stealing a password with a fake email|Reading traffic between two devices|Guessing passwords one by one
97.4|An attacker secretly sits between two devices|An attacker calls a user on the phone|An attacker floods a server|An attacker steals a laptop
97.6|Using different types, such as something you know and have|Using two different passwords|Changing the password each month|Using a very long password
97.7|Authentication, Authorization, Accounting|Access, Authentication, Auditing|Authentication, Availability, Accounting|Authorization, Allocation, Access
98.2|Only on systems you own or have written permission to test|On any public website|On any network you can connect to|Whenever you don't damage anything|When is it OK to use security testing tools such as those in Kali Linux?
98.3|The switch floods frames, so an attacker may see them|The switch shuts down for good|The attacker becomes the root bridge|The switch deletes its VLANs|What can an attacker gain by filling a switch's MAC address table?
98.4|Uses up every address so real devices can't get one|Gives users a wrong gateway|Steals the DHCP server's password|Slows down DNS
99.1|The source MAC address of frames|The destination IP address of packets|The user's password|The length of the cable
99.2|One|Two|Eight|No limit|How many MAC addresses does port security allow on a port by default?
99.3|Shutdown, restrict and protect|Shutdown, block and forward|Permit, deny and log|Guard, filter and restrict|What are the three port security violation modes?
99.4|Restrict also logs and counts violations|Protect also shuts the port|Restrict lets the bad traffic through|Protect also sends an email|How do the port security modes restrict and protect differ?
99.5|One the switch learns and adds to its running config|One that can never be removed|One that is shared by two PCs|The switch's own MAC address|In port security, what is a sticky MAC address?
100.1|switchport port-security|port-security enable all|switchport security on|mac port-security
100.2|switchport port-security maximum 2|switchport port-security limit mac 2|switchport maximum mac 2|port-security allow 2|How do you allow 2 MAC addresses on a port with port security?
100.3|switchport port-security mac-address sticky|switchport port-security sticky on|mac address-table sticky|switchport sticky mac|How do you turn on sticky learning for port security?
101.1|An unauthorized server that gives out wrong settings|A DHCP server that is switched off|A backup DHCP server|A DHCP server on a router
101.2|Server messages are accepted only on trusted ports|It encrypts DHCP messages|It blocks all DHCP traffic|It gives each PC a static address
101.3|Ones leading toward the real DHCP server|All user ports|Ports with printers|Ports that are shut down|Which ports should be trusted for DHCP snooping?
101.4|No, all are untrusted|Yes, all are trusted|Only the first port is|Only access ports are|Once DHCP snooping is on, are ports trusted by default?
101.5|A record of each client's MAC, IP, VLAN and port|A list of blocked websites|A list of the server's free addresses|A table of routes|What is the DHCP snooping binding table?
102.1|ip dhcp snooping, then ip dhcp snooping vlan 1|ip dhcp pool 1, then ip dhcp snooping on|snooping enable, then vlan 1|ip dhcp snooping trust, then vlan 1|Which two commands turn on DHCP snooping for VLAN 1?
102.2|ip dhcp snooping trust|ip dhcp trust all|switchport trust dhcp|ip arp inspection trust|How do you trust an uplink port for DHCP snooping?
102.3|Trusting the port toward the DHCP server|Restarting the PCs|Turning on PortFast|Adding a default route|Clients stop getting addresses after you turn on DHCP snooping. What did you probably miss?
103.1|Sending false ARP messages to redirect traffic|Guessing an administrator's password|Filling the MAC address table|Pretending to be a DNS server
103.2|The DHCP snooping binding table|The routing table|The list of local users|The spanning tree|Which table does DAI normally compare ARP messages with?
103.3|They need an ARP ACL or a trusted port|They are always allowed|They must be turned off|They need a longer lease|With DAI on, what do devices with static IPs need?
103.5|Snooping builds the table DAI checks|Snooping encrypts ARP messages|DAI gives out IP addresses|DAI is a part of the DHCP server
104.1|ip arp inspection vlan 1|ip arp vlan 1 inspect|arp guard vlan 1|ip dhcp snooping vlan 1
104.2|ip arp inspection trust|ip arp trust port|ip dhcp snooping trust|no ip arp
104.3|show ip arp inspection interfaces|show arp|show ip dhcp snooping binding|show port-security
105.1|Connects end devices such as PCs and access points|Moves traffic quickly between buildings|Connects the company to the internet|Joins the data center's servers to the cloud
105.2|Joins access switches together|Connects PCs directly|Stores backups|Provides Wi-Fi
105.4|Core and distribution combined|Access and core removed|Two core switches in every closet|Two separate internet links
105.5|Every leaf switch connects to every spine switch|Every leaf switch connects to every other leaf|Every PC connects to every switch|All switches connect in one long line
105.7|Every device connects directly to every other device|All devices connect to one central device|Devices connect in a ring|Only Wi-Fi devices are used
106.1|So traffic goes straight to its gateway|So the devices can share a password|So fewer VLANs are needed|So STP can be turned off
106.2|Lower its STP priority and raise its HSRP priority|Raise its STP priority and lower its HSRP priority|Raise both priorities|Lower both priorities
106.3|STP: lower. HSRP: higher|STP: higher. HSRP: lower|Both: higher|Both: lower
106.4|Make each one root and active for half of the VLANs|Turn one of them off at night|Put all VLANs on both with equal priority|Use one for wired and one for Wi-Fi only
107.1|A dedicated private connection between two sites|A rented laptop|A shared Wi-Fi link|A VPN from a phone
107.3|An encrypted tunnel over the internet between two offices|A private cable between two offices|A connection for one traveling user|A website for employees
107.4|A secure connection from one device to the company network|A tunnel between two routers|A link to two internet providers|A dedicated line to a home
107.5|IPsec|OSPF|SNMP|FTP
107.7|If one provider fails, the other keeps you online|It halves the cost|It removes the need for a firewall|It gives every PC two addresses
108.1|Wraps packets inside other packets|Compresses files|Finds the shortest route|Blocks unwanted traffic
108.2|No|Yes, always|Yes, but only the passwords|Only over fiber
108.3|Its own IP address, a source and a destination|A MAC address and a VLAN|A phone number and a password|Only a name
108.4|That each router can reach the other's public address|That both routers have the same hostname|That the PCs use DHCP|That both LANs use the same subnet|A GRE tunnel stays down. What should you check first?
109.1|A software computer with its own operating system|A computer with no operating system|A picture of a computer|A very small laptop
109.2|Type 1 runs on hardware; Type 2 runs on top of an OS|Type 1 runs on top of an OS; Type 2 runs on hardware|Type 1 is free; Type 2 is paid|Type 1 is for Linux; Type 2 is for Windows
109.3|Better use of hardware, lower cost and easier recovery|It removes the need for backups|It makes each server faster than before|It needs no software licenses
109.5|Rented infrastructure, a rented app platform, and ready-to-use software|Ready-to-use software, rented infrastructure, and a rented app platform|Internet, private and shared networks|Installed, public and secure software|What are IaaS, PaaS and SaaS, in that order?
109.6|SaaS|PaaS|IaaS|On-premises
110.1|A package holding an app and everything it needs|A physical box for servers|A full computer with its own OS|A folder for backups
110.2|It shares the host's OS kernel|It includes a full OS|It needs its own hardware|It can't be moved|How is a container different from a virtual machine?
110.5|Manages many containers across servers|Creates virtual machines on a laptop|Scans for viruses|Monitors routers
110.6|VMs|Containers|They are the same|Neither isolates anything
111.1|Virtual Routing and Forwarding|Variable Route Filter|Virtual Redundant Firewall|Verified Router Function
111.2|Gives one router several separate routing tables|Joins several routers into one|Copies routes to a backup router|Encrypts a routing table
111.4|Yes, because their routing tables are separate|No, addresses must always be unique|Only if NAT is off|Only with IPv6
111.5|Both divide one device into separate parts|Both encrypt traffic|Both speed up routing|Both need Wi-Fi
112.1|Type 2|Type 1|Type 3|It isn't a hypervisor
112.2|Host: your real computer. Guest: the virtual machine|Host: the virtual machine. Guest: your real computer|Host: the server. Guest: the user|Host: Windows. Guest: Linux
112.3|A saved state you can return to|A photo of the screen|A faster kind of disk|A copy of the installer
113.1|Devices share the same radio channel|Wi-Fi has only one antenna|Routers are half duplex|Encryption needs two steps
113.2|CSMA/CA|CSMA/CD|STP|CAPWAP
113.4|1, 6 and 11|1, 2 and 3|1, 4 and 8|3, 6 and 9
113.5|802.11n, 802.11ac and 802.11ax|802.11a, 802.11b and 802.11g|802.11ac, 802.11n and 802.11ax|802.1Q, 802.1X and 802.3
113.6|SSID: the network name. BSSID: one AP radio's MAC address|SSID: the password. BSSID: the network name|SSID: one AP's MAC address. BSSID: the network name|SSID: for guests. BSSID: for staff
113.7|Several access points sharing one SSID|One access point with several passwords|Two phones connected directly|A cable between two access points
114.1|Autonomous, lightweight and cloud-managed|Small, medium and large|Wired, wireless and mixed|Root, designated and backup
114.2|Controls many lightweight APs from one place|Gives power to one AP|Connects a building to the internet|Tests the strength of a password
114.3|The protocol and tunnels between an AP and its WLC|A type of encryption for web pages|A standard for Wi-Fi channels|The software on an autonomous AP
114.5|A trunk|An access port|A routed port|A console port
114.6|An access port|A trunk|A routed port|A mirror port
114.7|An AP can switch traffic locally if it loses its WLC|An AP can change its own power cable|An AP that works without any configuration|A WLC that runs on a phone
115.1|Anyone within range can receive the signal|Wi-Fi cables are easy to cut|Wireless is slower|Access points have no passwords
115.2|No, it can be cracked quickly|Yes, with a long password|Yes, but only at home|Yes, it is the newest standard
115.3|AES in CCMP mode|TKIP with RC4|WEP keys|SHA-1
115.5|Personal: one shared password. Enterprise: individual logins|Personal: individual logins. Enterprise: one shared password|Personal: no password. Enterprise: one password|Personal: for phones. Enterprise: for PCs
115.7|Supplicant, authenticator and authentication server|Client, router and firewall|Active, standby and virtual|Manager, agent and database
116.1|Admin access and communication with other systems|Carrying guest traffic only|Powering access points|Backing up the internet link
116.2|Connect each wireless LAN to a VLAN|Change the Wi-Fi channel|Move APs between floors|Give each user a password
116.3|Several ports combined into one link|A delay between APs|A list of guests|A backup power supply
116.4|WPA2 with PSK|WPA2 with 802.1X|Open|Web authentication with user accounts
116.5|Platinum|Gold|Silver|Bronze|Which default WLC QoS level is for voice?
117.1|All the VLANs for its wireless networks|Only VLAN 1|Only the guest VLAN|No VLANs, because it is an access port
117.2|The IP address of its WLC|The Wi-Fi password|The AP's channel|The time zone
117.3|The WLAN's VLAN and that DHCP serves it|The WLC's hostname|The user's email password|The length of the SSID
117.4|Use separate SSIDs mapped to different VLANs|Give guests a longer password for the same SSID|Turn the Wi-Fi off at lunch|Put guests on channel 6
118.1|Fewer mistakes, faster changes and consistent settings|No need for passwords or backups|Cheaper cables and less power|Networks that never need changes
118.2|The part that forwards traffic|The part that decides routes|The part used to log in|The part that stores backups
118.3|The part that decides how to forward|The part that forwards traffic|The part used to log in|The power supply
118.5|A central system that programs many devices|A person who approves changes|A remote control for a switch|A cable tester
118.6|Northbound: to apps. Southbound: to network devices|Northbound: to network devices. Southbound: to apps|Northbound: to the internet. Southbound: to the LAN|Northbound: for reading. Southbound: for backups
119.1|Software that learns patterns from data|Software that follows only fixed rules|A robot that installs cables|A faster type of processor
119.2|Supervised uses labeled examples|Unsupervised uses labeled examples|Supervised needs no data|Unsupervised needs a teacher|What is the main difference between supervised and unsupervised learning?
119.3|AI that creates new content|AI that only sorts emails|AI that powers a generator|AI that forecasts from past data
119.4|AI that forecasts from past data|AI that writes new text|AI that follows a fixed script|AI that needs no data
119.6|A confident but wrong answer|A slow answer|A picture made by AI|An answer in another language
120.1|Turning data into a standard format programs can share|Numbering devices in order|Making a file smaller|Sending data over a serial cable
120.3|A list (array)|A comment|A number|An object
120.4|Numbers, true, false and null|Names of keys|All text|Dates and names
120.6|Indentation|Capital letters|Curly braces|Closing tags
120.7|The extra comma|The missing quotes around 10|The curly braces|The quotes around vlan
121.1|A way for programs to talk to each other|A type of cable|A password manager|A programming language
121.2|Create, Read, Update, Delete|Copy, Run, Undo, Deploy|Connect, Read, Upload, Disconnect|Create, Replace, Upload, Delete
121.3|GET reads; POST creates|POST reads; GET creates|PUT reads; DELETE creates|GET reads; DELETE creates
121.4|Success, client error, server error|Server error, success, client error|Success, server error, client error|Waiting, success, failure|What do HTTP status codes starting with 2, 4 and 5 mean, in that order?
121.5|Not found|Not allowed|Not logged in properly|Created|What does HTTP status code 404 mean?
122.1|Sending a username and password with each request|Logging in once a year|Using a fingerprint|Sending no credentials
122.2|No, anyone can decode it|Yes, and it is very strong|Yes, but only for passwords|Only when used with JSON
122.3|A temporary pass sent with requests|A permanent admin password|A type of firewall|A physical key card
122.5|Giving an app limited access without sharing your password|Sharing your password safely|Encrypting a whole disk|Logging in without the internet
123.1|Cisco's controller-based solution for campus LANs|Cisco's SDN solution for data centers|A memory card for routers|A type of VPN client
123.2|Catalyst Center|APIC|vManage|Packet Tracer
123.3|The physical network of devices and links|The virtual network built on top|The list of users|The cables under the floor only
123.4|A virtual network built on top, using tunnels|The physical devices and links|A backup of the network|A diagram of the network
123.6|Cisco's SDN solution for data centers|Cisco's solution for campus LANs|A free network simulator|A Wi-Fi standard
124.1|Devices slowly becoming different from the standard|A router moving to another room|A clock running slowly|A config file getting smaller
124.3|Nothing extra is installed on the managed device|No administrator is needed|No password is used|It works without a network
124.4|Playbooks, in YAML|Manifests, in XML|Recipes, in Ruby|Playbooks, in JSON only
124.5|Ansible pushes; Puppet and Chef usually pull|Puppet and Chef push; Ansible pulls|All three only pull|Ansible and Chef pull; Puppet pushes
125.1|Describing servers and networks in text files a tool builds|Writing code by hand on each server|Printing the network diagram|A building made for programmers
125.2|Creating and removing infrastructure|Monitoring network traffic|Writing web pages|Testing passwords
125.3|Write, plan, apply|Plan, test, delete|Pull, build, run|Apply, plan, write
125.4|Shows what would change without changing it|Makes the changes at once|Deletes old servers|Writes the code for you
125.5|Declarative|Procedural|Both equally|Neither
126.1|Basic setup, VLANs, IP addresses, routing, services, security|Security, routing, Wi-Fi, VLANs, basic setup|Wi-Fi, services, routing, IP addresses, basic setup|Routing, basic setup, security, VLANs, IP addresses|Which order makes sense for building a new network?
126.2|You know which change caused a problem|It is required by the device|It saves the config automatically|It makes the network faster
126.3|Save the config|Turn it off|Clear the logs|Change its hostname
126.4|The port and VLAN|The DNS records|The NAT translations|The syslog level|In the final lab, PCs get no address. Which of these is a sensible first check?
126.5|IP plan, VLAN list, connections and changes|Only the passwords|The price of each device|The names of the video chapters`;
