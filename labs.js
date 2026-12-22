// The labs. cli: configure a simulated device. ticket: diagnose a user's problem. sim: interactive drills.
// v lists the course video numbers a lab goes with. A task's need lists [section, exact line or pattern]; not lists lines that must be gone.
{
const G = 'interface GigabitEthernet0/', F = 'interface FastEthernet0/';
const each = (nums, line) => nums.map(n => [F + n, line]);
const CLI = [
{ id: 'first-switch', v: [8, 9], title: 'Set up a brand-new switch', about: 'Name it, protect it and save your work.', story: 'A new switch has arrived for the front office. Before it goes in the rack, give it a name and basic protection.', map: ['Your laptop', 'console cable', 'New switch'],
  dev: { type: 'switch', name: 'Switch', ports: ['f0/1', 'f0/2', 'f0/3', 'f0/4', 'g0/1'], up: [] },
  tasks: [{ t: 'Name the switch SW-OFFICE', need: [['', 'hostname SW-OFFICE']], a: 'enable\nconfigure terminal\nhostname SW-OFFICE' },
    { t: 'Set a hashed password for privileged mode (choose any password)', need: [['', /^enable secret /]], a: 'enable secret YourPassword' },
    { t: 'Scramble plain-text passwords in the config', need: [['', 'service password-encryption']], a: 'service password-encryption' },
    { t: 'Add a login warning with banner motd', need: [['', /^banner motd /]], a: 'banner motd #Authorized staff only#' },
    { t: 'Save the configuration', ok: d => d.saved && d.saved.includes('SW-OFFICE') && d.saved.includes('banner motd'), a: 'end\ncopy running-config startup-config' }],
  why: 'If you skip the save, a power cut wipes all of this. Check what is saved with show startup-config.' },
{ id: 'interfaces', v: [14, 15, 17, 19], title: 'Bring a router online', about: 'Give two interfaces addresses and turn them on.', story: 'A small office has a new router. One side faces the staff network, the other faces the internet provider. Nothing works yet because the interfaces have no addresses and are turned off.', map: ['Staff PCs', '192.168.10.0/24', 'R1', '203.0.113.0/30', 'Provider'],
  dev: { name: 'R1', ports: ['g0/0', 'g0/1'], reach: (d, ip) => (ip === '192.168.10.50' && d.isUp('GigabitEthernet0/0') && d.ipOf('GigabitEthernet0/0')?.[0] === '192.168.10.1') || (ip === '203.0.113.1' && d.isUp('GigabitEthernet0/1') && d.ipOf('GigabitEthernet0/1')?.[0] === '203.0.113.2') },
  tasks: [{ t: 'Give G0/0 the address 192.168.10.1/24', need: [[G + '0', 'ip address 192.168.10.1 255.255.255.0']], a: 'enable\nconfigure terminal\ninterface g0/0\nip address 192.168.10.1 255.255.255.0' },
    { t: 'Turn on G0/0', not: [[G + '0', 'shutdown']], a: 'interface g0/0\nno shutdown' },
    { t: 'Give G0/1 the address 203.0.113.2/30 and turn it on', need: [[G + '1', 'ip address 203.0.113.2 255.255.255.252']], not: [[G + '1', 'shutdown']], a: 'interface g0/1\nip address 203.0.113.2 255.255.255.252\nno shutdown' },
    { t: 'Describe what G0/1 connects to', need: [[G + '1', /^description /]], a: 'interface g0/1\ndescription Link to provider' }],
  why: 'Check with show ip interface brief: both should be up/up. Then try ping 203.0.113.1.' },
{ id: 'static-routes', v: [20, 21, 50], title: 'Connect a branch office', about: 'Add a static route, a default route and a backup.', story: 'Head office (R1) needs to reach the branch network 10.20.0.0/24, and everything else should go to the internet. There is also a slower backup link to the branch.', map: ['HQ LAN', 'R1', '10.0.12.2', 'Branch router', '10.20.0.0/24'],
  dev: { name: 'R1', ports: ['g0/0', 'g0/1', 'g0/2'], start: 'interface g0/0\nip address 10.0.12.1 255.255.255.252\nno shutdown\ninterface g0/1\nip address 203.0.113.2 255.255.255.252\nno shutdown\ninterface g0/2\nip address 10.0.99.1 255.255.255.252\nno shutdown', reach: (d, ip) => (ip.startsWith('10.20.0.') && d.has('', 'ip route 10.20.0.0 255.255.255.0 10.0.12.2')) || (ip === '8.8.8.8' && d.has('', 'ip route 0.0.0.0 0.0.0.0 203.0.113.1')) },
  tasks: [{ t: 'Add a static route to 10.20.0.0/24 through 10.0.12.2', need: [['', 'ip route 10.20.0.0 255.255.255.0 10.0.12.2']], a: 'enable\nconfigure terminal\nip route 10.20.0.0 255.255.255.0 10.0.12.2' },
    { t: 'Add a default route to the provider at 203.0.113.1', need: [['', 'ip route 0.0.0.0 0.0.0.0 203.0.113.1']], a: 'ip route 0.0.0.0 0.0.0.0 203.0.113.1' },
    { t: 'Add a backup route to the branch through 10.0.99.2 with an administrative distance of 5', need: [['', 'ip route 10.20.0.0 255.255.255.0 10.0.99.2 5']], a: 'ip route 10.20.0.0 255.255.255.0 10.0.99.2 5' }],
  why: 'Run show ip route: the backup does not appear, because the main route has the lower distance. Now shut down g0/0 and look again.' },
{ id: 'vlans', v: [29, 30], title: 'Separate Sales from HR', about: 'Create two VLANs and assign ports.', story: 'HR has asked that Sales PCs stop sharing their network. Ports 1 and 2 are Sales; ports 3 and 4 are HR.', map: ['Sales PCs', 'F0/1–2', 'SW1', 'F0/3–4', 'HR PCs'],
  dev: { type: 'switch', name: 'SW1', ports: ['f0/1', 'f0/2', 'f0/3', 'f0/4', 'f0/5', 'g0/1'], up: ['f0/1', 'f0/2', 'f0/3', 'f0/4'] },
  tasks: [{ t: 'Create VLAN 10 named SALES', need: [['vlan 10', 'name SALES']], a: 'enable\nconfigure terminal\nvlan 10\nname SALES' },
    { t: 'Create VLAN 20 named HR', need: [['vlan 20', 'name HR']], a: 'vlan 20\nname HR' },
    { t: 'Make F0/1 and F0/2 access ports in VLAN 10', need: [...each([1, 2], 'switchport mode access'), ...each([1, 2], 'switchport access vlan 10')], a: 'interface range f0/1 - 2\nswitchport mode access\nswitchport access vlan 10' },
    { t: 'Make F0/3 and F0/4 access ports in VLAN 20', need: [...each([3, 4], 'switchport mode access'), ...each([3, 4], 'switchport access vlan 20')], a: 'interface range f0/3 - 4\nswitchport mode access\nswitchport access vlan 20' },
    { t: 'Turn off the unused port F0/5', need: [[F + 5, 'shutdown']], a: 'interface f0/5\nshutdown' }],
  why: 'Check with show vlan brief. In a real office each VLAN would also have its own subnet.' },
{ id: 'trunks', v: [31, 32, 36], title: 'Carry VLANs between two floors', about: 'Build a trunk and limit what it carries.', story: 'Sales and HR now have people on both floors. The link between the two switches must carry VLANs 10 and 20, and nothing else.', map: ['Floor 1 PCs', 'SW1', 'G0/1 trunk', 'SW2', 'Floor 2 PCs'],
  dev: { type: 'switch', name: 'SW1', ports: ['f0/1', 'f0/2', 'g0/1'], start: 'vlan 10\nname SALES\nvlan 20\nname HR\nvlan 99\nname NATIVE' },
  tasks: [{ t: 'Make G0/1 a trunk', need: [[G + '1', 'switchport mode trunk']], a: 'enable\nconfigure terminal\ninterface g0/1\nswitchport mode trunk' },
    { t: 'Allow only VLANs 10 and 20', need: [[G + '1', /^switchport trunk allowed vlan (10,20|20,10)$/]], a: 'switchport trunk allowed vlan 10,20' },
    { t: 'Set the native VLAN to 99, which nobody uses', need: [[G + '1', 'switchport trunk native vlan 99']], a: 'switchport trunk native vlan 99' },
    { t: 'Stop the port negotiating trunks (DTP)', need: [[G + '1', 'switchport nonegotiate']], a: 'switchport nonegotiate' }],
  why: 'Check with show interfaces trunk. SW2 needs matching settings, especially the native VLAN.' },
{ id: 'router-on-a-stick', v: [31, 32, 33], title: 'Let two VLANs talk', about: 'Route between VLANs with one router link.', story: 'HR needs to reach a printer in Sales. Set up one router interface to act as the gateway for both VLANs.', map: ['VLAN 10 + 20', 'SW1', 'trunk', 'R1 G0/0'],
  dev: { name: 'R1', ports: ['g0/0', 'g0/1'], up: ['g0/0'] },
  tasks: [{ t: 'Turn on the physical interface G0/0', not: [[G + '0', 'shutdown']], a: 'enable\nconfigure terminal\ninterface g0/0\nno shutdown' },
    { t: 'Create G0/0.10 for VLAN 10 with address 192.168.10.1/24', need: [[G + '0.10', 'encapsulation dot1q 10'], [G + '0.10', 'ip address 192.168.10.1 255.255.255.0']], a: 'interface g0/0.10\nencapsulation dot1q 10\nip address 192.168.10.1 255.255.255.0' },
    { t: 'Create G0/0.20 for VLAN 20 with address 192.168.20.1/24', need: [[G + '0.20', 'encapsulation dot1q 20'], [G + '0.20', 'ip address 192.168.20.1 255.255.255.0']], a: 'interface g0/0.20\nencapsulation dot1q 20\nip address 192.168.20.1 255.255.255.0' }],
  why: 'PCs in VLAN 10 now use 192.168.10.1 as their gateway, and VLAN 20 uses 192.168.20.1. See both with show ip route.' },
{ id: 'stp', v: [40, 41, 44], title: 'Faster, safer user ports', about: 'Use PortFast, BPDU Guard and a chosen root bridge.', story: 'Users complain that PCs take half a minute to get online each morning. Last month someone also plugged a home switch into a wall port. Fix both.', map: ['User PCs', 'F0/1–2', 'SW1 (root)', 'G0/1', 'Other switches'],
  dev: { type: 'switch', name: 'SW1', ports: ['f0/1', 'f0/2', 'g0/1'], start: 'vlan 10\nname USERS\ninterface range f0/1 - 2\nswitchport mode access\nswitchport access vlan 10\ninterface g0/1\nswitchport mode trunk' },
  tasks: [{ t: 'Turn on PortFast on F0/1 and F0/2', need: each([1, 2], 'spanning-tree portfast'), a: 'enable\nconfigure terminal\ninterface range f0/1 - 2\nspanning-tree portfast' },
    { t: 'Turn on BPDU Guard on the same ports', need: each([1, 2], 'spanning-tree bpduguard enable'), a: 'spanning-tree bpduguard enable' },
    { t: 'Leave PortFast off the trunk G0/1', not: [[G + '1', 'spanning-tree portfast']], after: 0, a: 'interface g0/1\nno spanning-tree portfast' },
    { t: 'Make SW1 the root bridge for VLAN 10', need: [['', /^spanning-tree vlan 10 (root primary|priority (0|4096|8192|12288|16384|20480|24576))$/]], a: 'spanning-tree vlan 10 root primary' }],
  why: 'If someone plugs a switch into F0/1 now, the port shuts itself down instead of risking a loop.' },
{ id: 'etherchannel', v: [47, 48], title: 'Double the link between switches', about: 'Bundle two cables with LACP.', story: 'The link between two switches is full at busy times. A second cable was added, but spanning tree blocks it. Bundle them.', map: ['SW1', 'G0/1 + G0/2', 'SW2'],
  dev: { type: 'switch', name: 'SW1', ports: ['g0/1', 'g0/2', 'f0/1'] },
  tasks: [{ t: 'Put G0/1 and G0/2 in channel group 1 using LACP active mode', need: [[G + '1', 'channel-group 1 mode active'], [G + '2', 'channel-group 1 mode active']], a: 'enable\nconfigure terminal\ninterface range g0/1 - 2\nchannel-group 1 mode active' },
    { t: 'Make the port-channel a trunk', need: [['interface Port-channel1', 'switchport mode trunk']], a: 'interface port-channel 1\nswitchport mode trunk' }],
  why: 'Check with show etherchannel summary: SU and P mean the bundle and its ports are working.' },
{ id: 'ospf', v: [53, 54, 56], title: 'Share routes with OSPF', about: 'Turn on OSPF, protect user networks and share a default route.', story: 'The company now has several routers, and typing static routes everywhere is getting out of hand. Move R1 to OSPF.', map: ['Users 10.1.1.0/24', 'R1', '10.0.12.0/30', 'R2'],
  dev: { name: 'R1', ports: ['g0/0', 'g0/1'], start: 'interface g0/0\nip address 10.0.12.1 255.255.255.252\nno shutdown\ninterface g0/1\nip address 10.1.1.1 255.255.255.0\nno shutdown\nip route 0.0.0.0 0.0.0.0 10.0.12.2',
    show: { 'show ip ospf neighbor': d => (d.has('router ospf 1', 'network 10.0.12.0 0.0.0.3 area 0') || d.has(G + '0', 'ip ospf 1 area 0')) && !d.has('router ospf 1', 'passive-interface GigabitEthernet0/0') ? 'Neighbor ID   Pri  State      Dead Time  Address     Interface\n2.2.2.2         1  FULL/DR    00:00:36   10.0.12.2   GigabitEthernet0/0' : '(no OSPF neighbors)', routes: d => d.has('router ospf 1', 'network 10.0.12.0 0.0.0.3 area 0') ? ['O     10.2.2.0/24 [110/2] via 10.0.12.2'] : [] } },
  tasks: [{ t: 'Start OSPF process 1 with router ID 1.1.1.1', need: [['router ospf 1', 'router-id 1.1.1.1']], a: 'enable\nconfigure terminal\nrouter ospf 1\nrouter-id 1.1.1.1' },
    { t: 'Turn on OSPF in area 0 for 10.0.12.0/30', need: [['router ospf 1', 'network 10.0.12.0 0.0.0.3 area 0']], a: 'network 10.0.12.0 0.0.0.3 area 0' },
    { t: 'Turn on OSPF in area 0 for 10.1.1.0/24', need: [['router ospf 1', 'network 10.1.1.0 0.0.0.255 area 0']], a: 'network 10.1.1.0 0.0.0.255 area 0' },
    { t: 'Stop sending OSPF messages to users on G0/1', need: [['router ospf 1', 'passive-interface GigabitEthernet0/1']], not: [['router ospf 1', 'passive-interface GigabitEthernet0/0']], a: 'passive-interface g0/1' },
    { t: 'Share the default route with the other routers', need: [['router ospf 1', 'default-information originate']], a: 'default-information originate' }],
  why: 'Check show ip ospf neighbor: FULL means R1 and R2 have the same map. show ip route now has a route marked O.' },
{ id: 'hsrp', v: [59, 60], title: 'Keep the gateway alive', about: 'Set up a shared gateway address with HSRP.', story: 'Last week one router failed and the whole floor lost internet. A second router is ready. Set R1 up as the main one.', map: ['PCs use 10.1.1.254', 'R1 (active)', '+', 'R2 (standby)'],
  dev: { name: 'R1', ports: ['g0/0', 'g0/1'], start: 'interface g0/0\nip address 10.1.1.1 255.255.255.0\nno shutdown', show: { 'show standby brief': d => d.has(G + '0', /^standby 1 ip/) ? `Interface  Grp  Pri  P State    Active   Standby    Virtual IP\nGi0/0      1    ${pri(d).toString().padEnd(4)} ${d.has(G + '0', 'standby 1 preempt') ? 'P' : ' '} ${pri(d) > 100 ? 'Active   local    10.1.1.2 ' : 'Standby  10.1.1.2 local    '}  10.1.1.254` : '(HSRP is not configured)' } },
  tasks: [{ t: 'On G0/0, create HSRP group 1 with virtual IP 10.1.1.254', need: [[G + '0', 'standby 1 ip 10.1.1.254']], a: 'enable\nconfigure terminal\ninterface g0/0\nstandby 1 ip 10.1.1.254' },
    { t: 'Make R1 preferred: R2 has the default priority of 100', ok: d => pri(d) > 100, a: 'standby 1 priority 110' },
    { t: 'Let R1 take over again when it comes back', need: [[G + '0', 'standby 1 preempt']], a: 'standby 1 preempt' }],
  why: 'PCs keep one gateway address, 10.1.1.254, whichever router is working. Check with show standby brief.' },
{ id: 'ipv6', v: [63, 64, 67, 68], title: 'Add IPv6 beside IPv4', about: 'Turn on IPv6 routing, addresses and a default route.', story: 'The provider now offers IPv6. Add it to R1 without disturbing IPv4.', map: ['2001:db8:1::/64', 'R1', '2001:db8:ff::/64', 'Provider'],
  dev: { name: 'R1', ports: ['g0/0', 'g0/1'], start: 'interface g0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown\ninterface g0/1\nip address 203.0.113.2 255.255.255.252\nno shutdown' },
  tasks: [{ t: 'Let the router forward IPv6', need: [['', 'ipv6 unicast-routing']], a: 'enable\nconfigure terminal\nipv6 unicast-routing' },
    { t: 'Give G0/0 the address 2001:db8:1::1/64', need: [[G + '0', 'ipv6 address 2001:db8:1::1/64']], a: 'interface g0/0\nipv6 address 2001:db8:1::1/64' },
    { t: 'Give G0/1 the address 2001:db8:ff::2/64', need: [[G + '1', 'ipv6 address 2001:db8:ff::2/64']], a: 'interface g0/1\nipv6 address 2001:db8:ff::2/64' },
    { t: 'Add an IPv6 default route through 2001:db8:ff::1', need: [['', 'ipv6 route ::/0 2001:db8:ff::1']], a: 'ipv6 route ::/0 2001:db8:ff::1' }],
  why: 'Running both versions at once is called dual stack. Check with show ipv6 interface brief.' },
{ id: 'acl', v: [69, 70, 71, 72], title: 'Keep guests out of the file server', about: 'Write and apply an extended access list.', story: 'Guest Wi-Fi (192.168.50.0/24) can currently reach the company file server at 10.1.1.20. Block that, but let guests use the internet.', map: ['Guests', 'G0/1', 'R1', 'G0/0', 'File server'],
  dev: { name: 'R1', ports: ['g0/0', 'g0/1'], start: 'interface g0/0\nip address 10.1.1.1 255.255.255.0\nno shutdown\ninterface g0/1\nip address 192.168.50.1 255.255.255.0\nno shutdown' },
  tasks: [{ t: 'In ACL 100, deny all IP traffic from 192.168.50.0/24 to host 10.1.1.20', need: [['', /^access-list 100 deny ip 192\.168\.50\.0 0\.0\.0\.255 (host 10\.1\.1\.20|10\.1\.1\.20 0\.0\.0\.0)$/]], a: 'enable\nconfigure terminal\naccess-list 100 deny ip 192.168.50.0 0.0.0.255 host 10.1.1.20' },
    { t: 'After that, permit everything else', ok: d => { const l = [...d.sec('').values()].filter(x => x.startsWith('access-list 100')); return l.length > 1 && / deny /.test(l[0]) && l.at(-1) === 'access-list 100 permit ip any any'; }, a: 'access-list 100 permit ip any any' },
    { t: 'Apply it to traffic coming in on G0/1', need: [[G + '1', 'ip access-group 100 in']], a: 'interface g0/1\nip access-group 100 in' }],
  why: 'Order matters: if permit came first, the deny line would never be reached. If you get it wrong, enter no access-list 100 and start the list again.' },
{ id: 'dhcp', v: [79, 80], title: 'Hand out addresses automatically', about: 'Make a router the DHCP server for an office.', story: 'A new branch has no server. Let its router give PCs their IP settings, keeping the first ten addresses for printers and equipment.', map: ['Branch PCs', '192.168.30.0/24', 'R1 192.168.30.1'],
  dev: { name: 'R1', ports: ['g0/0'], start: 'interface g0/0\nip address 192.168.30.1 255.255.255.0\nno shutdown', show: { 'show ip dhcp binding': d => d.has('ip dhcp pool BRANCH', 'network 192.168.30.0 255.255.255.0') ? 'IP address       Hardware address    Lease expiration   Type\n192.168.30.' + (d.has('', 'ip dhcp excluded-address 192.168.30.1 192.168.30.10') ? '11' : '2 ') + '    0050.7966.6801      tomorrow           Automatic' : '(no addresses handed out)' } },
  tasks: [{ t: 'Reserve 192.168.30.1 to 192.168.30.10', need: [['', 'ip dhcp excluded-address 192.168.30.1 192.168.30.10']], a: 'enable\nconfigure terminal\nip dhcp excluded-address 192.168.30.1 192.168.30.10' },
    { t: 'Create a pool called BRANCH for 192.168.30.0/24', need: [['ip dhcp pool BRANCH', 'network 192.168.30.0 255.255.255.0']], a: 'ip dhcp pool BRANCH\nnetwork 192.168.30.0 255.255.255.0' },
    { t: 'Give clients the gateway 192.168.30.1', need: [['ip dhcp pool BRANCH', 'default-router 192.168.30.1']], a: 'default-router 192.168.30.1' },
    { t: 'Give clients the DNS server 8.8.8.8', need: [['ip dhcp pool BRANCH', /^dns-server 8\.8\.8\.8/]], a: 'dns-server 8.8.8.8' }],
  why: 'A user who gets an address but no websites often has a pool missing its gateway or DNS server. Check with show ip dhcp binding.' },
{ id: 'ssh', v: [85, 86], title: 'Manage a switch securely', about: 'Replace Telnet with SSH.', story: 'An audit found the switch still accepts Telnet, which shows passwords to anyone listening. Move it to SSH.', map: ['Admin PC', 'SSH, port 22', 'SW1'],
  dev: { type: 'switch', name: 'SW1', ports: ['f0/1', 'g0/1'], start: 'interface vlan 1\nip address 192.168.1.2 255.255.255.0\nline vty 0 15\npassword cisco\nlogin\ntransport input telnet' },
  tasks: [{ t: 'Set the domain name to corp.example', need: [['', /^ip domain[- ]name corp\.example$/]], a: 'enable\nconfigure terminal\nip domain-name corp.example' },
    { t: 'Create RSA keys', ok: d => d.sec('').has('crypto key'), a: 'crypto key generate rsa modulus 2048' },
    { t: 'Allow only SSH version 2', need: [['', 'ip ssh version 2']], a: 'ip ssh version 2' },
    { t: 'Create a user called admin with a hashed password', need: [['', /^username admin (privilege \d+ )?secret /]], a: 'username admin secret YourPassword' },
    { t: 'On vty lines 0 to 15, check logins against local users', need: [['line vty 0 15', 'login local']], a: 'line vty 0 15\nlogin local' },
    { t: 'On the same lines, accept only SSH', need: [['line vty 0 15', 'transport input ssh']], a: 'transport input ssh' }],
  why: 'Check with show ip ssh. On real equipment, keep your current session open until a new SSH login works.' },
{ id: 'nat', v: [89, 91, 92], title: 'Share one public address', about: 'Set up PAT so an office can get online.', story: 'Thirty staff have private addresses and the provider gave you one public address. Let everyone share it.', map: ['192.168.1.0/24', 'G0/0 inside', 'R1', 'G0/1 outside', 'Internet'],
  dev: { name: 'R1', ports: ['g0/0', 'g0/1'], start: 'interface g0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown\ninterface g0/1\nip address 203.0.113.2 255.255.255.252\nno shutdown\nip route 0.0.0.0 0.0.0.0 203.0.113.1', show: { 'show ip nat translations': d => d.has(G + '0', 'ip nat inside') && d.has(G + '1', 'ip nat outside') && d.has('', /^ip nat inside source list 1/) ? 'Pro  Inside global        Inside local         Outside global\ntcp  203.0.113.2:50112    192.168.1.21:50112   198.51.100.7:443\ntcp  203.0.113.2:50340    192.168.1.34:50340   198.51.100.7:443' : '(no translations)' } },
  tasks: [{ t: 'Mark G0/0 as inside and G0/1 as outside', need: [[G + '0', 'ip nat inside'], [G + '1', 'ip nat outside']], a: 'enable\nconfigure terminal\ninterface g0/0\nip nat inside\ninterface g0/1\nip nat outside' },
    { t: 'Use ACL 1 to match 192.168.1.0/24', need: [['', 'access-list 1 permit 192.168.1.0 0.0.0.255']], a: 'exit\naccess-list 1 permit 192.168.1.0 0.0.0.255' },
    { t: 'Translate that list to G0/1’s address, shared by everyone', need: [['', 'ip nat inside source list 1 interface GigabitEthernet0/1 overload']], a: 'ip nat inside source list 1 interface g0/1 overload' }],
  why: 'See show ip nat translations: two PCs share 203.0.113.2, told apart by port number. Your home router does the same.' },
{ id: 'port-security', v: [99, 100], title: 'Lock down a reception port', about: 'Limit a port to the one device that belongs there.', story: 'The port behind reception is easy for visitors to reach. Only the reception PC should work on it.', map: ['Reception PC', 'F0/1', 'SW1'],
  dev: { type: 'switch', name: 'SW1', ports: ['f0/1', 'f0/2', 'g0/1'] },
  tasks: [{ t: 'Make F0/1 an access port', need: [[F + 1, 'switchport mode access']], a: 'enable\nconfigure terminal\ninterface f0/1\nswitchport mode access' },
    { t: 'Turn on port security', need: [[F + 1, 'switchport port-security']], a: 'switchport port-security' },
    { t: 'Have the switch remember the PC’s MAC address (sticky)', need: [[F + 1, 'switchport port-security mac-address sticky']], a: 'switchport port-security mac-address sticky' },
    { t: 'Drop and log strangers’ traffic without shutting the port', need: [[F + 1, 'switchport port-security violation restrict']], a: 'switchport port-security violation restrict' }],
  why: 'The default action, shutdown, is stricter but means a helpdesk ticket every time. Check with show port-security.' },
{ id: 'dhcp-snooping', v: [101, 102, 103, 104], title: 'Stop fake DHCP and ARP', about: 'Use DHCP snooping and Dynamic ARP Inspection.', story: 'Someone plugged a home router into the office network and it gave PCs bad settings. Make sure that can’t happen again. The real DHCP server is through G0/1.', map: ['User PCs', 'F0/1–2', 'SW1', 'G0/1', 'DHCP server'],
  dev: { type: 'switch', name: 'SW1', ports: ['f0/1', 'f0/2', 'g0/1'], start: 'vlan 10\nname USERS\ninterface range f0/1 - 2\nswitchport mode access\nswitchport access vlan 10' },
  tasks: [{ t: 'Turn on DHCP snooping', need: [['', 'ip dhcp snooping']], a: 'enable\nconfigure terminal\nip dhcp snooping' },
    { t: 'Turn it on for VLAN 10', need: [['', 'ip dhcp snooping vlan 10']], a: 'ip dhcp snooping vlan 10' },
    { t: 'Trust G0/1 for DHCP', need: [[G + '1', 'ip dhcp snooping trust']], not: [[F + 1, 'ip dhcp snooping trust'], [F + 2, 'ip dhcp snooping trust']], a: 'interface g0/1\nip dhcp snooping trust' },
    { t: 'Turn on ARP inspection for VLAN 10 and trust G0/1 for it', need: [['', 'ip arp inspection vlan 10'], [G + '1', 'ip arp inspection trust']], a: 'exit\nip arp inspection vlan 10\ninterface g0/1\nip arp inspection trust' }],
  why: 'If you forget to trust the uplink, nobody gets an address. That is the most common mistake with this feature.' },
{ id: 'monitoring', v: [75, 76, 83, 84], title: 'Make logs useful', about: 'Set the time with NTP and send logs to a server.', story: 'After an outage, nobody could work out what happened first because every device’s clock was wrong and the logs were gone. Fix R1.', map: ['R1', 'NTP 10.0.0.10', 'Syslog 10.0.0.20'],
  dev: { name: 'R1', ports: ['g0/0'], start: 'interface g0/0\nip address 10.0.0.1 255.255.255.0\nno shutdown', show: { 'show ntp status': d => d.has('', 'ntp server 10.0.0.10') ? 'Clock is synchronized, stratum 3, reference is 10.0.0.10' : 'Clock is unsynchronized' } },
  tasks: [{ t: 'Get the time from 10.0.0.10', need: [['', 'ntp server 10.0.0.10']], a: 'enable\nconfigure terminal\nntp server 10.0.0.10' },
    { t: 'Put the date and time on log messages', need: [['', 'service timestamps log datetime']], a: 'service timestamps log datetime' },
    { t: 'Send logs to 10.0.0.20', need: [['', /^logging (host )?10\.0\.0\.20$/]], a: 'logging host 10.0.0.20' },
    { t: 'Send only warnings and worse (levels 0 to 4)', need: [['', /^logging trap (4|warnings?)$/]], a: 'logging trap warnings' }],
  why: 'Now events from many devices line up by time, and they survive a reboot because they are stored elsewhere.' },
{ id: 'fix-vlan', v: [30, 32, 34], title: 'Fix it: moved desk, no network', about: 'Find two mistakes on a switch port.', story: 'Ticket: "I moved to desk 12 and nothing works." Desk 12 is on F0/3. The user is in Accounting, VLAN 30. Find what is wrong and fix it.', map: ['Desk 12', 'F0/3', 'SW1'], broken: true,
  dev: { type: 'switch', name: 'SW1', ports: ['f0/1', 'f0/2', 'f0/3', 'f0/4', 'g0/1'], start: 'vlan 10\nname SALES\nvlan 30\nname ACCOUNTING\ninterface range f0/1 - 4\nswitchport mode access\nswitchport access vlan 30\ninterface f0/3\nswitchport access vlan 10\nshutdown\ninterface g0/1\nswitchport mode trunk' },
  tasks: [{ t: 'Get F0/3 working at Layer 1', not: [[F + 3, 'shutdown']], a: 'show interfaces status shows F0/3 is disabled.\n\nenable\nconfigure terminal\ninterface f0/3\nno shutdown' },
    { t: 'Put F0/3 in the right VLAN', need: [[F + 3, 'switchport access vlan 30']], a: 'show vlan brief shows F0/3 in VLAN 10.\n\ninterface f0/3\nswitchport access vlan 30' }],
  why: 'Always look before you change: show interfaces status and show vlan brief would have found both in seconds.' },
{ id: 'fix-routing', v: [22, 24, 58], title: 'Fix it: branch unreachable', about: 'Find a bad static route and a downed link.', story: 'Ticket: "Nobody can reach the branch file server at 10.20.0.10." The branch router is at 10.0.12.2 through G0/0. A change was made last night.', map: ['HQ', 'R1', '10.0.12.0/30', 'Branch', '10.20.0.10'], broken: true,
  dev: { name: 'R1', ports: ['g0/0', 'g0/1'], start: 'interface g0/0\nip address 10.0.12.1 255.255.255.252\ndescription Link to branch\ninterface g0/1\nip address 10.1.1.1 255.255.255.0\nno shutdown\nip route 10.20.0.0 255.255.255.0 10.0.21.2', reach: (d, ip) => { const u = d.isUp('GigabitEthernet0/0'); return u && (ip === '10.0.12.2' || (ip === '10.20.0.10' && d.has('', 'ip route 10.20.0.0 255.255.255.0 10.0.12.2'))); } },
  tasks: [{ t: 'Bring up the link to the branch', not: [[G + '0', 'shutdown']], a: 'show ip interface brief shows G0/0 is administratively down.\n\nenable\nconfigure terminal\ninterface g0/0\nno shutdown' },
    { t: 'Add the correct route to 10.20.0.0/24', need: [['', 'ip route 10.20.0.0 255.255.255.0 10.0.12.2']], a: 'show running-config shows the next hop is 10.0.21.2, with two digits swapped.\n\nip route 10.20.0.0 255.255.255.0 10.0.12.2' },
    { t: 'Remove the wrong route', not: [['', 'ip route 10.20.0.0 255.255.255.0 10.0.21.2']], a: 'no ip route 10.20.0.0 255.255.255.0 10.0.21.2' }],
  why: 'Prove the fix with ping 10.20.0.10. A new static route does not replace a wrong one, so clean up after yourself.' }
];
function pri(d) { return +([...d.sec(G + '0').values()].join('\n').match(/standby 1 priority (\d+)/)?.[1] || 100); }

const ipcfg = (ip, mask, gw, dns, dhcp) => `Ethernet adapter Ethernet:\n   DHCP Enabled. . . . . . . : ${dhcp ? 'Yes' : 'No'}\n   IPv4 Address. . . . . . . : ${ip}\n   Subnet Mask . . . . . . . : ${mask}\n   Default Gateway . . . . . : ${gw}\n${dhcp && dhcp !== true ? `   DHCP Server . . . . . . . : ${dhcp}\n` : ''}   DNS Servers . . . . . . . : ${dns}`;
const ok = ip => `Reply from ${ip}: bytes=32 time=2ms TTL=64\nReply from ${ip}: bytes=32 time=1ms TTL=64\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)`, lost = `Request timed out.\nRequest timed out.\nPackets: Sent = 4, Received = 0, Lost = 4 (100% loss)`;
const TICKETS = [
{ id: 'ticket-dns', v: [77, 78], title: 'Ticket: “The internet is down”', about: 'Websites fail for one user. Work out why.', who: 'Dana, Marketing', story: 'No websites open, but my desk phone and the shared drive are fine.', cmds: { 'ipconfig /all': ipcfg('192.168.1.44', '255.255.255.0', '192.168.1.1', '192.168.1.250', '192.168.1.5'), 'ping 192.168.1.1': ok('192.168.1.1'), 'ping 8.8.8.8': ok('8.8.8.8'), 'ping example.com': 'Ping request could not find host example.com. Please check the name and try again.', 'nslookup example.com': 'DNS request timed out.\n*** Request to 192.168.1.250 timed-out', 'nslookup example.com 8.8.8.8': 'Server:  dns.google\nAddress:  8.8.8.8\n\nNon-authoritative answer:\nName:    example.com' },
  opts: ['The network cable is faulty', 'The default gateway is wrong', 'The DNS server isn’t answering', 'The website is down'], a: 2, why: 'Pinging 8.8.8.8 works, so the cable, gateway and internet are fine. Only names fail, and another DNS server answers. Check DNS server 192.168.1.250, or whether DHCP is giving out the wrong DNS address.' },
{ id: 'ticket-apipa', v: [79, 80, 30], title: 'Ticket: “Nothing works since I moved desks”', about: 'A strange IP address is the clue.', who: 'Luis, Finance', story: 'I plugged in at my new desk this morning. No email, no shared drive, nothing. The people around me are fine.', cmds: { 'ipconfig /all': ipcfg('169.254.83.107', '255.255.0.0', '(none)', '(none)', true), 'ipconfig /renew': 'An error occurred while renewing interface Ethernet:\nunable to contact your DHCP server. Request has timed out.', 'ping 127.0.0.1': ok('127.0.0.1'), 'ping 192.168.1.1': 'PING: transmit failed. General failure.' },
  opts: ['The PC can’t reach a DHCP server from this port', 'The DNS server is down', 'The PC has a virus', 'The internet provider has an outage'], a: 0, why: 'A 169.254 address means DHCP didn’t answer. Neighbors work, so the server is probably fine. Check this wall port: is it patched in, turned on and in the right VLAN?' },
{ id: 'ticket-gateway', v: [20, 14], title: 'Ticket: “I can print but can’t browse”', about: 'Local works, remote doesn’t.', who: 'Priya, Design', story: 'The printer next to me works. Anything outside the office doesn’t. IT set this PC up by hand last week.', cmds: { 'ipconfig /all': ipcfg('192.168.1.60', '255.255.255.0', '192.168.1.245', '8.8.8.8', false), 'ping 192.168.1.30 (printer)': ok('192.168.1.30'), 'ping 192.168.1.245': 'Reply from 192.168.1.60: Destination host unreachable.', 'ping 192.168.1.254': ok('192.168.1.254'), 'ping 8.8.8.8': 'Reply from 192.168.1.60: Destination host unreachable.', 'ask a coworker for their gateway': 'Their PC shows: Default Gateway . . . : 192.168.1.254' },
  opts: ['The subnet mask is wrong', 'The printer is blocking traffic', 'The DNS server is down', 'The default gateway was typed wrong'], a: 3, why: 'The gateway is set to .245 but the router is .254. Local traffic doesn’t need a gateway, so printing still works. Correct it, or better, switch the PC to DHCP.' },
{ id: 'ticket-rogue', v: [101, 102], title: 'Ticket: “Half the floor lost the network”', about: 'Several PCs have settings from somewhere else.', who: 'Sam, office manager', story: 'About half of us lost everything after lunch. The company network is 10.20.0.0/24. Someone did bring in a little box to improve the Wi-Fi…', cmds: { 'ipconfig /all (broken PC)': ipcfg('192.168.0.103', '255.255.255.0', '192.168.0.1', '192.168.0.1', '192.168.0.1'), 'ipconfig /all (working PC)': ipcfg('10.20.0.51', '255.255.255.0', '10.20.0.1', '10.20.0.10', '10.20.0.10'), 'arp -a (broken PC)': 'Internet Address      Physical Address\n192.168.0.1           c0-ff-ee-12-34-56', 'ping 10.20.0.10 (broken PC)': lost },
  opts: ['The real DHCP server ran out of addresses', 'A rogue DHCP server is handing out settings', 'The switch has failed', 'The DNS records are wrong'], a: 1, why: 'The broken PC got its settings from 192.168.0.1, which isn’t yours: it’s the home router someone plugged in. Remove it, renew the PCs’ addresses, and turn on DHCP snooping.' },
{ id: 'ticket-duplex', v: [16, 17], title: 'Ticket: “File copies are painfully slow”', about: 'The link works, just badly. Read the switch port.', who: 'Alex, Engineering', story: 'My old workstation takes an hour to copy what used to take a minute. It never fully disconnects.', cmds: { 'ping 10.1.1.20': 'Reply from 10.1.1.20: time=3ms\nRequest timed out.\nReply from 10.1.1.20: time=88ms\nPackets: Sent = 4, Received = 3, Lost = 1 (25% loss)', 'show interfaces f0/7 (switch)': 'FastEthernet0/7 is up, line protocol is up\n  Half-duplex, 100Mb/s\n  1842 input errors, 1790 CRC\n  963 late collisions', 'check the PC’s network adapter': 'Speed & Duplex: 100 Mbps Full Duplex (set by hand)', 'show interfaces f0/8 (switch, neighbor)': 'FastEthernet0/8 is up, line protocol is up\n  Full-duplex, 100Mb/s\n  0 input errors, 0 CRC\n  0 late collisions' },
  opts: ['A duplex mismatch', 'The file server is full', 'The wrong VLAN', 'A DHCP problem'], a: 0, why: 'The PC is fixed at full duplex and the switch fell back to half. That causes late collisions and errors. Set both ends to auto, or both to the same values.' },
{ id: 'ticket-errdisabled', v: [99, 100, 41], title: 'Ticket: “My port died when I plugged in my laptop”', about: 'A security feature did its job.', who: 'Robin, Reception', story: 'I swapped the desk PC for my own laptop for a minute. Now neither of them works.', cmds: { 'look at the port light': 'The link light is off, even with the original PC and a new cable.', 'show interfaces status (switch)': 'Port   Name        Status        Vlan\nFa0/1  Reception   err-disabled  10\nFa0/2  Meeting rm  connected     10', 'show port-security interface f0/1 (switch)': 'Port Security        : Enabled\nPort Status          : Secure-shutdown\nViolation Mode       : Shutdown\nMaximum MAC Addresses: 1\nSecurity Violation Count : 1' },
  opts: ['The cable was damaged', 'The switch needs replacing', 'Port security shut the port down', 'The PC’s network card failed'], a: 2, why: 'Only one MAC address is allowed, and the laptop was a second one. Reconnect the approved PC, then enter shutdown and no shutdown on the port. If laptops are allowed there, change the policy first.' }
];
const SIMS = [
{ id: 'subnetting', v: [13, 14, 25, 26, 27, 28], title: 'Subnetting trainer', about: 'Endless questions with worked answers.', goal: 10, unit: 'correct answers' },
{ id: 'mac-table', v: [10, 11, 12], title: 'Be the switch', about: 'Decide where each frame goes and watch the MAC table fill.', goal: 8, unit: 'correct decisions' },
{ id: 'packet-journey', v: [23, 24, 6, 7], title: 'Follow a packet', about: 'Fill in the addresses at each hop between two offices.', goal: 3, unit: 'hops' },
{ id: 'route-picker', v: [19, 49], title: 'Be the router', about: 'Choose the route a packet will take.', goal: 8, unit: 'correct routes' },
{ id: 'root-bridge', v: [37, 38, 39], title: 'Elect the root bridge', about: 'Compare priorities and MAC addresses.', goal: 5, unit: 'correct elections' },
{ id: 'acl-check', v: [69, 71], title: 'Be the firewall', about: 'Read a rule list and permit or deny each packet.', goal: 8, unit: 'correct decisions' }
];
const LIST = [...CLI.map(l => ({ ...l, kind: 'cli' })), ...TICKETS.map(l => ({ ...l, kind: 'ticket' })), ...SIMS.map(l => ({ ...l, kind: 'sim' }))];

/* ---------- running a lab ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), R = n => Math.floor(Math.random() * n), choose = a => a[R(a.length)], mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kept = { get(k) { try { return JSON.parse(sessionStorage.getItem('lab-' + k)) || []; } catch { return []; } }, set(k, v) { try { sessionStorage.setItem('lab-' + k, JSON.stringify(v)); } catch { } } };
const taskDone = (d, t) => t.ok ? !!t.ok(d) : (t.need || []).every(([s, l]) => d.has(s, l)) && (t.not || []).every(([s, l]) => !d.has(s, l));
function progress(lab, d) { const r = lab.tasks.map(t => taskDone(d, t)); return r.map((x, i) => x && (lab.tasks[i].after === undefined || r[lab.tasks[i].after])); }
const diagram = m => `<div class="net">${m.map(x => `<span>${esc(x)}</span>`).join('<i></i>')}</div>`;

function cli(lab, el, done) {
  let d = new IOS.Device(lab.dev), log = [], hist = [], at = 0, won = false;
  el.innerHTML = `<p class="lead">${esc(lab.story)}</p>${diagram(lab.map)}<div class="bench"><section><h2>Tasks</h2><ol class="tasks" id="tasks"></ol></section>
  <section><div class="term" id="term"><pre id="out" aria-live="polite"></pre><form id="cmd"><label for="line" id="prompt"></label><input id="line" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Command"></form></div>
  <p class="soft small">Type a command and press Enter. ? shows what fits next, Tab finishes a word, and the up arrow repeats a command. ${lab.broken ? 'Start with show commands.' : 'New here? Start with enable, then configure terminal.'}</p><div class="row"><button class="line" id="reset">Start over</button></div></section></div><div id="won"></div>`;
  const $ = s => el.querySelector(s), out = $('#out'), line = $('#line');
  const draw = () => { const r = progress(lab, d); $('#tasks').querySelectorAll('li').forEach((li, i) => { li.className = r[i] ? 'ok' : ''; li.querySelector('.state').textContent = r[i] ? 'Done' : 'To do'; }); $('#prompt').textContent = d.prompt; if (r.every(Boolean) && !won) { won = true; $('#won').innerHTML = `<div class="result"><h2>Lab complete</h2><p>${esc(lab.why)}</p></div>`; done(); } };
  $('#tasks').innerHTML = lab.tasks.map(t => `<li><div><span class="state soft"></span>${esc(t.t)}</div><details><summary>Show me how</summary><pre>${esc(t.a)}</pre></details></li>`).join('');
  const enter = (c, quiet) => { const p = d.prompt, res = d.run(c); log.push(p + ' ' + c + (res ? '\n' + res : '')); if (c.trim()) hist.push(c); at = hist.length; if (!quiet) { out.textContent = log.slice(-80).join('\n'); draw(); $('#term').scrollTop = 1e6; } };
  for (const c of kept.get(lab.id)) enter(c, true);
  out.textContent = log.slice(-80).join('\n'); draw(); $('#term').scrollTop = 1e6;
  $('#cmd').onsubmit = e => { e.preventDefault(); e.stopPropagation(); for (const c of line.value.split('\n')) enter(c); line.value = ''; kept.set(lab.id, hist); };
  line.onkeydown = e => { if (e.key === 'Tab' && line.value && !e.shiftKey) { e.preventDefault(); line.value = d.complete(line.value); } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); at = Math.max(0, Math.min(hist.length, at + (e.key === 'ArrowUp' ? -1 : 1))); line.value = hist[at] || ''; } else if (e.key === '?') { e.preventDefault(); log.push(d.prompt + ' ' + line.value + '?\n' + d.help(line.value)); out.textContent = log.slice(-80).join('\n'); $('#term').scrollTop = 1e6; } };
  line.onpaste = e => { const t = e.clipboardData.getData('text'); if (/\n/.test(t.trim())) { e.preventDefault(); for (const c of t.trim().split(/\r?\n/)) enter(c.trim()); kept.set(lab.id, hist); } };
  $('#term').onclick = () => { if (!String(getSelection())) line.focus(); };
  $('#reset').onclick = () => { kept.set(lab.id, []); cli(lab, el, done); el.querySelector('#line').focus(); };
}
function ticket(lab, el, done) {
  const used = new Set(), names = Object.keys(lab.cmds);
  el.innerHTML = `<blockquote><p>${esc(lab.story)}</p><footer>${esc(lab.who)}</footer></blockquote><h2>Investigate</h2><p class="soft">Choose what to check. Use as few steps as you can.</p><div class="row picks" id="cmds">${names.map((c, i) => `<button class="line" data-c="${i}">${esc(c)}</button>`).join('')}</div><div class="term"><pre id="out" aria-live="polite">C:\\&gt;</pre></div><h2>What is the cause?</h2><div class="opts" id="opts">${lab.opts.map((o, i) => `<button class="line" data-o="${i}">${esc(o)}</button>`).join('')}</div><div id="won" aria-live="polite"></div>`;
  const out = el.querySelector('#out');
  el.querySelector('#cmds').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; const c = names[b.dataset.c]; used.add(c); b.classList.add('used'); out.textContent = (used.size > 1 ? out.textContent.replace(/C:\\>$/, '') : '') + `C:\\> ${c}\n${lab.cmds[c]}\n\nC:\\>`; out.parentNode.scrollTop = 1e6; };
  el.querySelector('#opts').onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; const right = +b.dataset.o === lab.a; b.classList.add(right ? 'right' : 'wrong'); el.querySelector('#won').innerHTML = right ? `<div class="result"><h2>Solved${used.size ? ` with ${used.size} check${used.size > 1 ? 's' : ''}` : ''}</h2><p>${esc(lab.why)}</p></div>` : `<div class="result"><p>Not that one. ${used.size < 2 ? 'Run another check or two before deciding.' : 'Compare what works with what fails.'}</p></div>`; if (right) { el.querySelectorAll('[data-o]').forEach(x => x.disabled = true); done(); } };
}

/* ---------- drills: each makes a question {html, opts | input, right, why} ---------- */
const num = ip => ip.split('.').reduce((a, b) => a * 256 + +b, 0), ipOf = n => [24, 16, 8, 0].map(s => Math.floor(n / 2 ** s) % 256).join('.'), maskOf = p => ipOf(2 ** 32 - 2 ** (32 - p)), netOf = (ip, p) => ipOf(Math.floor(num(ip) / 2 ** (32 - p)) * 2 ** (32 - p));
function subnetQ() {
  const p = choose([24, 25, 26, 26, 27, 27, 28, 28, 29, 30, 20, 22]), ip = `${choose(['192.168', '10.' + R(200), '172.' + (16 + R(16))])}.${R(256)}.${1 + R(254)}`, net = netOf(ip, p), size = 2 ** (32 - p), last = ipOf(num(net) + size - 1), oct = p > 24 ? 4 : 3, block = p > 24 ? size : size / 256;
  const how = p === 24 ? 'A /24 covers the whole last octet, 0 to 255.' : `A /${p} mask is ${maskOf(p)}. The block size in octet ${oct} is 256 − ${maskOf(p).split('.')[oct - 1]} = ${block}. ${ip.split('.')[oct - 1]} falls in the block starting at ${net.split('.')[oct - 1]}.`;
  return choose([
    () => ({ html: `What is the network address of <b>${ip}/${p}</b>?`, input: net, why: `${how} Network: ${net}` }),
    () => ({ html: `What is the broadcast address for <b>${ip}/${p}</b>?`, input: last, why: `${how} The broadcast is the last address in the block: ${last}` }),
    () => ({ html: `How many usable hosts does a <b>/${p}</b> have?`, input: String(size - 2), why: `${32 - p} host bits: 2^${32 - p} − 2 = ${(size - 2).toLocaleString()}` }),
    () => ({ html: `Write <b>/${p}</b> as a subnet mask.`, input: maskOf(p), why: `${p} ones from the left: ${maskOf(p)}` }),
    () => { const h = choose([5, 10, 20, 29, 50, 60, 100, 120, 200]); let q = 30; while (2 ** (32 - q) - 2 < h) q--; return { html: `You need room for <b>${h} hosts</b>. What is the smallest subnet that fits? (Answer like /24)`, input: '/' + q, why: `/${q} gives ${2 ** (32 - q) - 2} usable. A /${q + 1} gives only ${Math.max(0, 2 ** (31 - q) - 2)}.` }; }
  ])();
}
const PCS = ['A', 'B', 'C', 'D'], macs = { A: '00aa.1111.000a', B: '00bb.2222.000b', C: '00cc.3333.000c', D: '00dd.4444.000d' };
function macQ(st) {
  st.table ||= {}; if (st.pend) { st.table[st.pend] = 1 + PCS.indexOf(st.pend); st.pend = null; } if (Object.keys(st.table).length === 4) st.table = {};
  const s = choose(PCS), broadcast = R(6) === 0, t = choose(PCS.filter(p => p !== s)), known = !broadcast && st.table[t]; st.pend = s;
  const opts = ['Flood out of every port except ' + (1 + PCS.indexOf(s)), ...PCS.filter(p => p !== s).map(p => `Send only out of port ${1 + PCS.indexOf(p)}`)];
  return { html: `<div class="net">${PCS.map((p, i) => `<span${p === s ? ' class="hot"' : ''}>PC ${p}<br><small>port ${i + 1}</small></span>`).join('<i></i>')}</div><div class="scroll"><table><caption>MAC address table</caption><tr><th>MAC address</th><th>Port</th></tr>${Object.keys(st.table).map(p => `<tr><td>${macs[p]} (PC ${p})</td><td>${st.table[p]}</td></tr>`).join('') || '<tr><td colspan="2">Empty</td></tr>'}</table></div>PC ${s} sends a frame to <b>${broadcast ? 'ffff.ffff.ffff (broadcast)' : `${macs[t]} (PC ${t})`}</b>. What does the switch do?`, opts, right: known ? opts.indexOf(`Send only out of port ${1 + PCS.indexOf(t)}`) : 0, why: `${broadcast ? 'Broadcasts always go to everyone.' : known ? `PC ${t} is in the table on port ${known}.` : `PC ${t} isn’t in the table, so the switch floods.`} It also learns that PC ${s} is on port ${1 + PCS.indexOf(s)}.` };
}
function routeQ() {
  const a = [10, 1 + R(250), 1 + R(250), 1 + R(250)], dst = a.join('.'), hops = mix(['10.0.0.1', '10.0.1.1', '10.0.2.1', '10.0.3.1', '10.0.4.1']);
  const real = mix([8, 16, 24, 26]).slice(0, 1 + R(3)), rows = real.map(p => ({ p, n: netOf(dst, p), hit: true })), odd = (a[2] + 7) % 256;
  rows.push({ p: 24, n: `10.${a[1]}.${odd}.0` }, { p: 0, n: '0.0.0.0', hit: true }); if (R(2)) rows.push({ p: 28, n: netOf(`10.${a[1]}.${a[2]}.${(a[3] + 64) % 256}`, 28) });
  const list = mix(rows).slice(0, 6), best = list.filter(r => r.hit).sort((x, y) => y.p - x.p)[0];
  return { html: `A packet arrives for <b>${dst}</b>. Which route does the router use?`, opts: list.map((r, i) => `${r.n}/${r.p} via ${hops[i % 5]}`), right: list.indexOf(best), why: best.p ? `${best.n}/${best.p} covers ${netOf(dst, best.p)} to ${ipOf(num(best.n) + 2 ** (32 - best.p) - 1)}, and it is the longest prefix that matches.` : 'No specific route matches, so the default route is used.' };
}
function rootQ() {
  const same = R(3) === 0, pr = mix([4096, 24576, 28672, 32768]), sw = [1, 2, 3].map(i => ({ n: 'SW' + i, p: same ? 32768 : choose([pr[0], pr[1], 32768]), m: `00${(16 + R(200)).toString(16)}.${(4096 + R(50000)).toString(16)}.${(4096 + R(50000)).toString(16)}` }));
  const best = [...sw].sort((a, b) => a.p - b.p || (a.m < b.m ? -1 : 1))[0], tie = sw.filter(s => s.p === best.p).length > 1;
  return { html: `<div class="scroll"><table><tr><th>Switch</th><th>Priority</th><th>MAC address</th></tr>${sw.map(s => `<tr><td>${s.n}</td><td>${s.p}</td><td>${s.m}</td></tr>`).join('')}</table></div>Which switch becomes the root bridge?`, opts: sw.map(s => s.n), right: sw.indexOf(best), why: tie ? `The lowest priority (${best.p}) is shared, so the lowest MAC address wins: ${best.m}.` : `${best.n} has the lowest priority, ${best.p}. The MAC address only matters in a tie.` };
}
const RULES = [
  { r: [['deny', 'tcp', '192.168.50.0/24', '10.1.1.20/32', 443], ['permit', 'tcp', '192.168.50.0/24', '0.0.0.0/0', 443], ['permit', 'udp', '192.168.50.0/24', '0.0.0.0/0', 53]] },
  { r: [['permit', 'tcp', '10.5.0.10/32', '10.1.1.0/24', 22], ['deny', 'tcp', '0.0.0.0/0', '10.1.1.0/24', 22], ['permit', 'ip', '0.0.0.0/0', '0.0.0.0/0', 0]] },
  { r: [['deny', 'icmp', '10.5.0.0/24', '10.1.1.20/32', 0], ['permit', 'tcp', '10.5.0.0/24', '10.1.1.20/32', 80], ['permit', 'icmp', '10.5.0.0/24', '10.1.1.0/24', 0]] }];
const PORT = { 443: 'HTTPS (443)', 22: 'SSH (22)', 53: 'DNS (53)', 80: 'HTTP (80)' }, inNet = (ip, c) => { const [n, p] = c.split('/'); return +p === 0 || netOf(ip, +p) === netOf(n, +p); };
const say = c => c === '0.0.0.0/0' ? 'any' : c.endsWith('/32') ? 'host ' + c.slice(0, -3) : c.slice(0, -3) + ' 0.0.0.255';
function aclQ() {
  const { r } = choose(RULES), base = choose(r), src = choose([base[2] === '0.0.0.0/0' ? '172.16.4.9' : base[2].endsWith('/32') ? base[2].slice(0, -3) : base[2].replace(/0\/24$/, 5 + R(200)), '172.16.4.9', '10.5.0.' + (11 + R(50))]), dst = choose(['10.1.1.20', '10.1.1.33', '198.51.100.7']), proto = choose([base[1] === 'ip' ? 'tcp' : base[1], 'tcp']), port = proto === 'tcp' ? choose([base[4] && base[1] === 'tcp' ? base[4] : 443, 443, 22]) : proto === 'udp' ? 53 : 0;
  const i = r.findIndex(x => (x[1] === 'ip' || x[1] === proto) && inNet(src, x[2]) && inNet(dst, x[3]) && (!x[4] || x[4] === port)), allow = i >= 0 && r[i][0] === 'permit';
  return { html: `<pre>${r.map((x, k) => `${(k + 1) * 10} ${x[0]} ${x[1]} ${say(x[2])} ${say(x[3])}${x[4] ? ' eq ' + x[4] : ''}`).join('\n')}</pre>Packet: <b>${proto.toUpperCase()}</b> from <b>${src}</b> to <b>${dst}</b>${port ? `, ${PORT[port]}` : ' (ping)'}`, opts: ['Permit', 'Deny'], right: allow ? 0 : 1, why: i < 0 ? 'No line matches, so the hidden “deny any” at the end drops it.' : `Line ${(i + 1) * 10} is the first match, and it says ${r[i][0]}. Nothing after it is checked.` };
}
const MAKE = { subnetting: subnetQ, 'mac-table': macQ, 'route-picker': routeQ, 'root-bridge': rootQ, 'acl-check': aclQ };
function sim(lab, el, done) {
  if (lab.id === 'packet-journey') return journey(lab, el, done);
  let good = 0, q, st = {}, won = false;
  el.innerHTML = `<p class="soft" id="score"></p><div class="drill"><div id="q"></div><form id="a"></form><div id="why" aria-live="polite"></div></div>`;
  const $ = s => el.querySelector(s), form = $('#a');
  const next = () => { q = MAKE[lab.id](st); $('#q').innerHTML = q.html; $('#why').innerHTML = ''; $('#score').textContent = `${good} of ${lab.goal} ${lab.unit}${won ? '. Lab complete; keep going as long as you like.' : ''}`; form.innerHTML = q.opts ? `<div class="opts">${q.opts.map((o, i) => `<button type="button" class="line" data-o="${i}">${esc(o)}</button>`).join('')}</div>` : `<div class="row"><input id="ans" autocomplete="off" aria-label="Your answer" style="max-width:260px"><button class="main">Check</button></div>`; $('#ans')?.focus({ preventScroll: true }); };
  const mark = right => { if (right) good++; if (good >= lab.goal && !won) { won = true; done(); } $('#score').textContent = `${good} of ${lab.goal} ${lab.unit}${won ? '. Lab complete.' : ''}`; $('#why').innerHTML = `<div class="result"><p><b>${right ? 'Correct.' : 'Not quite.'}</b> ${esc(q.why)}</p><button class="main" id="nextq">Next question</button></div>`; $('#nextq').onclick = next; $('#nextq').focus({ preventScroll: true }); form.querySelectorAll('button,input').forEach(b => b.disabled = true); };
  form.onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; const i = +b.dataset.o; b.classList.add(i === q.right ? 'right' : 'wrong'); form.querySelector(`[data-o="${q.right}"]`).classList.add('right'); mark(i === q.right); };
  form.onsubmit = e => { e.preventDefault(); e.stopPropagation(); if (q.opts) return; const v = $('#ans').value.replace(/[\s,]/g, ''); if (v) mark(v === q.input || (q.input[0] === '/' && '/' + v === q.input)); };
  next();
}
function journey(lab, el, done) {
  const M = { 'PC1': 'PC1’s MAC', 'R1a': 'R1 G0/0’s MAC', 'R1b': 'R1 G0/1’s MAC', 'R2a': 'R2 G0/0’s MAC', 'R2b': 'R2 G0/1’s MAC', 'PC2': 'PC2’s MAC' }, I = ['10.1.1.10 (PC1)', '10.0.12.1 (R1)', '10.0.12.2 (R2)', '10.2.2.20 (PC2)'];
  const hops = [['PC1 → R1', 'PC1', 'R1a', 'PC2 is on another network, so PC1 sends the frame to its default gateway, R1. The packet inside is still addressed to PC2.'], ['R1 → R2', 'R1b', 'R2a', 'R1 removed the old frame and built a new one for this link. The IP addresses have not changed.'], ['R2 → PC2', 'R2b', 'PC2', 'R2 is directly connected to PC2’s network, so it uses ARP to find PC2’s MAC address and delivers the frame.']];
  let h = 0; const sel = (id, name, o) => `<label>${name}<select id="${id}"><option value="">Choose</option>${o.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('')}</select></label>`;
  const draw = () => {
    el.innerHTML = `<p class="lead">PC1 opens a file on PC2 in another office. Fill in the addresses on the frame as it crosses each link.</p><div class="net">${['PC1', 'R1', 'R2', 'PC2'].map((n, i) => `<span class="${i === h || i === h + 1 ? 'hot' : ''}">${n}</span>`).join('<i></i>')}</div><h2>Hop ${h + 1} of 3: ${hops[h][0]}</h2><form id="a"><div class="pair">${sel('sm', 'Source MAC', Object.entries(M))}${sel('dm', 'Destination MAC', Object.entries(M))}${sel('si', 'Source IP', I.map((t, i) => [i, t]))}${sel('di', 'Destination IP', I.map((t, i) => [i, t]))}</div><button class="main" style="margin-top:14px">Check this hop</button></form><div id="why" aria-live="polite"></div>`;
    el.querySelector('#a').onsubmit = e => {
      e.preventDefault(); e.stopPropagation(); const v = i => el.querySelector('#' + i).value, bad = [[v('sm') !== hops[h][1], 'source MAC'], [v('dm') !== hops[h][2], 'destination MAC'], [v('si') !== '0', 'source IP'], [v('di') !== '3', 'destination IP']].filter(x => x[0]).map(x => x[1]);
      el.querySelector('#why').innerHTML = bad.length ? `<div class="result"><p><b>Check the ${bad.join(' and ')}.</b> MAC addresses only cover this one link. IP addresses name the original sender and final receiver.</p></div>` : `<div class="result"><p><b>Correct.</b> ${hops[h][3]}</p>${h < 2 ? '<button class="main" id="nexth">Next hop</button>' : '<p>The packet arrived. The MAC addresses were different on each of the three links; the IP addresses never changed.</p><button class="line" id="nexth">Do it again</button>'}</div>`;
      if (!bad.length) { if (h === 2) done(); el.querySelector('#nexth').onclick = () => { h = (h + 1) % 3; draw(); }; }
    };
  };
  draw();
}
window.LABS = { list: LIST, mount: (lab, el, done) => ({ cli, ticket, sim })[lab.kind](lab, el, done), progress, MAKE };
}
