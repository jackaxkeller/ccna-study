// A small simulated Cisco IOS command line. It understands the commands the labs need, with abbreviations.
// Templates: plain words are keywords; {a,b} is a choice; <ip> <n> <w> <if> <rest> are values.
// Everything before "|" names the setting, so entering it again replaces the old value.
{
const CONFIG = `hostname | <w>
enable secret | <w>
enable password | <w>
service password-encryption
service timestamps log datetime
banner motd | <rest>
username <w> | secret <w>
username <w> | privilege <n> secret <w>
username <w> | password <w>
ip domain-name | <w>
ip domain name | <w>
ip domain-lookup
ip domain lookup
ip name-server | <ip>
ip ssh version | <n>
ip default-gateway | <ip>
ip routing
ip route <ip> <ip> <ip>
ip route <ip> <ip> <ip> <n>
ip route <ip> <ip> <if>
ip dhcp excluded-address <ip>
ip dhcp excluded-address <ip> <ip>
ip dhcp snooping
ip dhcp snooping vlan <w>
ip dhcp snooping information option
ip arp inspection vlan <w>
ip nat inside source list <w> interface <if> overload
ip nat inside source static <ip> <ip>
ip nat pool <w> <ip> <ip> netmask <ip>
ip nat inside source list <w> pool <w> overload
ip nat inside source list <w> pool <w>
ipv6 unicast-routing
ipv6 route <w> <w>
access-list <n> {permit,deny} <rest>
ntp server <ip>
logging host <ip>
logging <ip>
logging trap | <w>
logging buffered | <n>
lldp run
cdp run
spanning-tree mode | {pvst,rapid-pvst}
spanning-tree vlan <w> | root {primary,secondary}
spanning-tree vlan <w> | priority <n>
spanning-tree portfast default
snmp-server community <w> {ro,rw}
crypto key generate rsa
crypto key generate rsa modulus <n>
crypto key generate rsa general-keys modulus <n>`;
const IF = `ip address | <ip> <ip>
ip address | dhcp
description | <rest>
shutdown
speed | {auto,10,100,1000}
duplex | {auto,full,half}
switchport
switchport mode | {access,trunk}
switchport access vlan | <n>
switchport voice vlan | <n>
switchport trunk native vlan | <n>
switchport trunk allowed vlan | <w>
switchport trunk encapsulation | dot1q
switchport nonegotiate
switchport port-security
switchport port-security maximum | <n>
switchport port-security mac-address sticky
switchport port-security violation | {shutdown,restrict,protect}
spanning-tree portfast
spanning-tree bpduguard | {enable,disable}
spanning-tree guard | {root,loop}
channel-group | <n> mode {active,passive,on,desirable,auto}
encapsulation dot1q | <n>
encapsulation dot1q | <n> native
ip nat inside
ip nat outside
ip access-group <w> {in,out}
ip helper-address <ip>
ip ospf <n> area <n>
ip ospf cost | <n>
ip dhcp snooping trust
ip arp inspection trust
ipv6 address <w>
ipv6 address <w> link-local
ipv6 enable
standby <n> ip | <ip>
standby <n> priority | <n>
standby <n> preempt
standby version | <n>
cdp enable
lldp transmit
lldp receive`;
const MODES = {
  config: CONFIG, 'config-if': IF, 'config-subif': IF, 'config-if-range': IF, 'config-vlan': `name | <w>`,
  'config-router': `network <ip> <ip> area <n>\npassive-interface <if>\npassive-interface default\nrouter-id | <ip>\ndefault-information originate\nauto-cost reference-bandwidth | <n>`,
  'dhcp-config': `network | <ip> <ip>\ndefault-router | <ip>\ndns-server | <ip>\ndns-server | <ip> <ip>\ndomain-name | <w>\nlease | <n>`,
  'config-line': `password | <w>\nlogin\nlogin local\ntransport input | {ssh,telnet,all,none}\nexec-timeout | <n> <n>\nlogging synchronous\naccess-class | <w> in`,
  'config-std-nacl': `{permit,deny} <rest>\n<n> {permit,deny} <rest>`, 'config-ext-nacl': `{permit,deny} <rest>\n<n> {permit,deny} <rest>`,
  open: `interface range <rest>\ninterface <rest>\nvlan <n>\nrouter ospf <n>\nip dhcp pool <w>\nline console <n>\nline vty <n> <n>\nip access-list standard <w>\nip access-list extended <w>`,
  exec: `show running-config\nshow startup-config\nshow ip interface brief\nshow ipv6 interface brief\nshow vlan brief\nshow interfaces trunk\nshow interfaces status\nshow ip route\nshow access-lists\nshow port-security\nshow etherchannel summary\nshow standby brief\nshow ip ospf neighbor\nshow ip dhcp binding\nshow ip nat translations\nshow ip dhcp snooping\nshow spanning-tree\nshow ntp status\nshow logging\nshow ip ssh\nshow version\nping <w>`,
  priv: `configure terminal\ncopy running-config startup-config\nwrite memory\nwrite\ndisable`, user: `enable`
};
const parseT = s => s.split('\n').map(l => ({ src: l, t: l.split(' ') }));
for (const k in MODES) MODES[k] = parseT(MODES[k]);
const IFNAMES = [['gigabitethernet', 'GigabitEthernet'], ['fastethernet', 'FastEthernet'], ['vlan', 'Vlan'], ['port-channel', 'Port-channel'], ['loopback', 'Loopback'], ['tunnel', 'Tunnel']];
const isIp = s => /^\d{1,3}(\.\d{1,3}){3}$/.test(s) && s.split('.').every(x => +x < 256);
function ifName(s) {
  const m = s.trim().toLowerCase().match(/^([a-z-]+)\s*(\d[\d/]*(?:\.\d+)?)$/); if (!m) return null;
  const n = IFNAMES.find(([k]) => k.startsWith(m[1])); return n ? n[1] + m[2] : null;
}
// Match words against one template. Returns the full command, or null. "part" allows an unfinished command.
function match(tpl, words, part) {
  const out = []; let i = 0, exact = 0, key = null;
  for (const t of tpl.t) {
    if (t === '|') { key = out.join(' '); continue; }
    if (i >= words.length) return part ? { line: out.join(' '), key, exact, tpl, next: t } : null;
    const w = words[i], lw = w.toLowerCase();
    if (t === '<rest>') { out.push(words.slice(i).join(' ')); i = words.length; continue; }
    if (t === '<ip>') { if (!isIp(w)) return null; out.push(w); }
    else if (t === '<n>') { if (!/^\d+$/.test(w)) return null; out.push(w); }
    else if (t === '<if>') { const n = ifName(w); if (!n) return null; out.push(n); }
    else if (t === '<w>') out.push(w);
    else { const o = (t[0] === '{' ? t.slice(1, -1).split(',') : [t]).filter(x => x.startsWith(lw)); if (!o.length) return null; const x = o.find(x => x === lw) || o[0]; if (x === lw) exact++; out.push(x); }
    i++;
  }
  if (i < words.length) return null;
  const line = out.join(' '); return { line, key: key ?? line, exact, tpl };
}
function find(list, words, part) {
  const hits = list.map(t => match(t, words, part)).filter(Boolean).sort((a, b) => b.exact - a.exact);
  if (!hits.length) return null;
  const top = hits.filter(h => h.exact === hits[0].exact && h.line !== hits[0].line);
  return top.length && !part ? { ambiguous: true } : hits[0];
}
const pad = (s, n) => String(s).padEnd(n);

class Device {
  constructor(o) {
    this.type = o.type || 'router'; this.ports = o.ports.map(ifName); this.up = (o.up || o.ports).map(ifName); this.extra = o.show || {}; this.reach = o.reach || (() => false);
    this.mode = 'user'; this.ctx = []; this.saved = null; this.cfg = new Map([['', new Map([['hostname', 'hostname ' + (o.name || 'Router')]])]]);
    for (const p of this.ports) this.cfg.set('interface ' + p, new Map(this.type === 'router' ? [['shutdown', 'shutdown']] : []));
    if (o.start) { this.mode = 'config'; for (const l of o.start.trim().split('\n')) { const r = this.run(l.trim()); if (r) console.warn('lab start:', l, r); } this.mode = 'user'; this.ctx = []; }
  }
  get host() { return this.cfg.get('').get('hostname').slice(9); }
  get prompt() { return this.host + ({ user: '>', priv: '#' }[this.mode] || `(${this.mode})#`); }
  sec(name) { return this.cfg.get(name) || new Map(); }
  has(sec, want) { const l = [...this.sec(sec).values()]; return want instanceof RegExp ? l.some(x => want.test(x)) : l.some(x => x.toLowerCase() === want.toLowerCase()); }
  vlans() { return ['1', ...[...this.cfg.keys()].filter(k => k.startsWith('vlan ')).map(k => k.slice(5))].filter((v, i, a) => a.indexOf(v) === i).sort((a, b) => a - b); }
  run(input) {
    let line = input.trim(); if (!line || line[0] === '!') return '';
    const conf = !['user', 'priv'].includes(this.mode);
    if (line.endsWith('?')) return this.help(line.slice(0, -1));
    let w = line.split(/\s+/); const first = w[0].toLowerCase();
    if (first === 'end' && conf) { this.mode = 'priv'; this.ctx = []; return ''; }
    if (first.length > 1 && 'exit'.startsWith(first)) { this.mode = conf ? (this.mode === 'config' ? 'priv' : 'config') : 'user'; this.ctx = []; return ''; }
    if (conf && first === 'do') return this.exec(w.slice(1), 'priv');
    return conf ? this.config(w) : this.exec(w, this.mode);
  }
  bad() { return "% Invalid input detected. Type ? to see what you can enter here."; }
  help(q) {
    const conf = !['user', 'priv'].includes(this.mode), list = conf ? [...MODES[this.mode], ...(this.mode === 'config' ? MODES.open : [])] : [...MODES[this.mode], ...MODES.exec];
    const words = q.trim().split(/\s+/).filter(Boolean), typing = words.length && !/\s$/.test(q), base = typing ? words.slice(0, -1) : words;
    const no = conf && base[0]?.toLowerCase() === 'no'; if (no) base.shift();
    const next = list.map(t => match(t, base, true)).filter(h => h?.next).map(h => h.next[0] === '{' ? h.next.slice(1, -1).split(',') : [h.next]).flat().filter(n => !typing || n.startsWith(words.at(-1).toLowerCase()));
    const label = { '<ip>': 'A.B.C.D (an address or mask)', '<n>': 'a number', '<w>': 'a word or value', '<if>': 'an interface, such as g0/1', '<rest>': 'the rest of the line' };
    const all = [...new Set(next)].map(n => label[n] || n); if (list.some(t => match(t, base))) all.push('<press Enter>');
    return all.length ? '  ' + all.join('\n  ') : this.bad();
  }
  complete(text) {
    const m = text.match(/^(.*?)(\S+)$/); if (!m) return text;
    const o = this.help(text).split('\n').map(s => s.trim()).filter(s => /^[a-z][\w-]*$/.test(s) && s.startsWith(m[2].toLowerCase())); return o.length === 1 ? m[1] + o[0] + ' ' : text;
  }
  exec(w, mode) {
    const h = find([...MODES[mode], ...MODES.exec], w);
    if (!h) return mode === 'user' && find(MODES.priv, w) ? '% Invalid input detected. This command needs privileged mode: type enable first.' : find(MODES.config, w) || find(MODES.open, w) ? '% Invalid input detected. That is a configuration command: enter configure terminal first.' : this.bad();
    if (h.ambiguous) return '% Ambiguous command: type a little more of it.';
    const c = h.line;
    if (c === 'enable') { this.mode = 'priv'; return ''; } if (c === 'disable') { this.mode = 'user'; return ''; }
    if (c === 'configure terminal') { this.mode = 'config'; return 'Enter configuration commands, one per line. Type end to finish.'; }
    if (/^(copy|write)/.test(c)) { this.saved = this.text(); return 'Building configuration...\n[OK]'; }
    if (mode === 'user' && /config/.test(c)) return '% Invalid input detected. This command needs privileged mode: type enable first.';
    if (c.startsWith('ping ')) { const ip = c.slice(5), ok = this.reach(this, ip); return `Sending 5, 100-byte ICMP Echos to ${ip}, timeout is 2 seconds:\n${ok ? '!!!!!' : '.....'}\nSuccess rate is ${ok ? 100 : 0} percent (${ok ? 5 : 0}/5)`; }
    if (this.extra[c]) return this.extra[c](this);
    return this.show(c);
  }
  config(w) {
    const no = w[0].toLowerCase() === 'no'; if (no) w = w.slice(1); if (!w.length) return this.bad();
    if (!no && find([...MODES.exec, ...MODES.priv], w) && !find([...MODES[this.mode], ...MODES.config, ...MODES.open], w)) return '% Invalid input detected. In configuration mode, put do in front of this command.';
    if (this.mode !== 'config') {
      const h = find(MODES[this.mode], w, no);
      if (h?.ambiguous) return '% Ambiguous command: type a little more of it.';
      if (h && (h.exact || h.line)) return this.ctx.map(s => this.apply(s, h, no)).find(Boolean) || '';
    }
    const o = find(MODES.open, w);
    if (o && !o.ambiguous) return this.open(o.line, no);
    const h = find(MODES.config, w, no);
    if (!h || !h.line) { return find(MODES['config-if'], w, no) ? '% Invalid input detected. That is an interface command: choose an interface first.' : this.bad(); }
    if (h.ambiguous) return '% Ambiguous command: type a little more of it.';
    this.mode = 'config'; this.ctx = [];
    if (h.line.startsWith('crypto key')) {
      if (no) return this.bad();
      if (/^hostname (Router|Switch)$/.test(this.cfg.get('').get('hostname'))) return '% Please define a hostname other than the default first.';
      if (!this.has('', /^ip domain[- ]name /)) return '% Please define a domain-name first.';
      this.cfg.get('').set('crypto key', h.line); return '% Generating RSA keys...\n[OK]';
    }
    return this.apply('', h, no);
  }
  apply(sec, h, no) {
    const s = this.cfg.get(sec);
    if (no) {
      const l = h.line; for (const [k, v] of [...s]) if (v === l || v.startsWith(l + ' ')) s.delete(k);
      if (l === 'hostname' || l.startsWith('hostname ')) s.set('hostname', `hostname ${this.type === 'router' ? 'Router' : 'Switch'}`);
      if (/^(switchport|ip domain[- ]lookup|cdp run|cdp enable|ip dhcp snooping information option)$/.test(l)) s.set(l.replace('domain lookup', 'domain-lookup'), 'no ' + l.replace('domain lookup', 'domain-lookup'));
      return '';
    }
    if (/^(switchport|ip domain[- ]lookup|cdp run|cdp enable|ip dhcp snooping information option)$/.test(h.line)) { s.delete(h.line.replace('domain lookup', 'domain-lookup')); return ''; }
    if (/^switchport/.test(h.line) && this.type === 'router') return this.bad();
    if (h.line.startsWith('ip address') && !sec.includes('Vlan') && this.type === 'switch' && !this.has(sec, 'no switchport')) return '% IP addresses may not be configured on L2 links. Use interface vlan instead.';
    if (h.line.startsWith('ip address') && sec.includes('.') && !this.has(sec, /^encapsulation/)) return '% Set encapsulation dot1q on this subinterface before its IP address.';
    const v = h.line.match(/^switchport (?:access|voice) vlan (\d+)/); let note = '';
    if (v && !this.vlans().includes(v[1])) { this.cfg.set('vlan ' + v[1], new Map()); note = `% Access VLAN does not exist. Creating vlan ${v[1]}`; }
    const po = h.line.match(/^channel-group (\d+)/); if (po && !this.cfg.has('interface Port-channel' + po[1])) { this.cfg.set('interface Port-channel' + po[1], new Map()); note = `Creating a port-channel interface Port-channel ${po[1]}`; }
    if (h.line === 'switchport port-security' && !this.has(sec, /^switchport mode (access|trunk)/)) return '% Command rejected: this is a dynamic port. Set switchport mode access first.';
    if (/^(permit|deny|\d+ (permit|deny))/.test(h.line) || h.line.startsWith('access-list')) { const e = this.acl(h.line, sec); if (e) return e; }
    s.set(h.key || h.line, h.line);
    if (sec.startsWith('interface Port-channel') && h.line.startsWith('switchport')) for (const [k, m] of this.cfg) if (k !== sec && this.has(k, new RegExp(`^channel-group ${sec.slice(22)} `))) m.set(h.key || h.line, h.line);
    return note;
  }
  acl(line, sec) { // basic syntax check of an access rule
    const m = line.match(/^(?:access-list (\d+) |\d+ )?(?:permit|deny) (.*)$/), n = m[1], ext = n ? +n > 99 && +n < 200 : sec.includes('extended'), a = m[2].split(' ');
    const addr = () => { const x = a.shift(); if (x === 'any') return true; if (x === 'host') return isIp(a.shift() || ''); if (!isIp(x || '')) return false; if (a.length && isIp(a[0])) { a.shift(); return true; } return !ext; };
    const port = () => { if (a[0] === 'eq') { a.shift(); return /^\w+$/.test(a.shift() || ''); } return true; };
    if (ext && !['ip', 'tcp', 'udp', 'icmp'].includes(a.shift())) return '% Invalid input. An extended rule needs ip, tcp, udp or icmp after permit or deny.';
    const ok = ext ? addr() && port() && addr() && port() && (!a.length || a[0] === 'log') : addr() && (!a.length || a[0] === 'log');
    return ok ? '' : ext ? '% Incomplete or invalid rule. Order: protocol, source, destination, then eq and a port if needed.' : '% Incomplete or invalid rule. Use an address with a wildcard mask, host and an address, or any.';
  }
  open(line, no) {
    let secs, mode, m;
    if ((m = line.match(/^interface range (.*)$/))) {
      secs = []; let pre = '';
      for (const part of m[1].split(',')) { const r = part.trim().match(/^(.*?)(\d+)\s*(?:-\s*(?:.*?)(\d+))?$/); if (!r) return this.bad(); pre = r[1] || pre; for (let i = +r[2]; i <= +(r[3] || r[2]); i++) secs.push(ifName(pre + i)); }
      mode = 'config-if-range';
    } else if ((m = line.match(/^interface (.*)$/))) { secs = [ifName(m[1])]; mode = secs[0]?.includes('.') ? 'config-subif' : 'config-if'; }
    if (secs) {
      for (const s of secs) if (!s || (/Ethernet/.test(s) && !this.ports.includes(s.split('.')[0])) || (s.includes('.') && this.type !== 'router')) return `% Invalid interface. This device has: ${this.ports.map(p => p.replace('igabitEthernet', '').replace('astEthernet', '')).join(', ')}`;
      secs = secs.map(s => 'interface ' + s);
    } else {
      secs = [line]; mode = line.startsWith('vlan') ? 'config-vlan' : line.startsWith('router') ? 'config-router' : line.startsWith('line') ? 'config-line' : line.startsWith('ip dhcp') ? 'dhcp-config' : line.includes('standard') ? 'config-std-nacl' : 'config-ext-nacl';
    }
    if (no) { for (const s of secs) if (!/Ethernet[\d/]+$/.test(s)) this.cfg.delete(s); this.mode = 'config'; this.ctx = []; return ''; }
    for (const s of secs) if (!this.cfg.has(s)) this.cfg.set(s, new Map());
    this.ctx = secs; this.mode = mode; return '';
  }
  text() {
    const g = [...this.cfg.get('').values()].filter(l => !l.startsWith('crypto')).map(l => l.replace(/^(enable secret|username \S+(?: privilege \d+)? secret) .*/, '$1 5 $$1$$mERr$$(hashed)'));
    const crypt = this.has('', 'service password-encryption'), hide = l => crypt ? l.replace(/^(.*password) (?!-).*/, '$1 7 0822455D0A16') : l;
    return [...g.map(hide), ...[...this.cfg].filter(([k]) => k).flatMap(([k, m]) => ['!', k, ...[...m.values()].map(l => ' ' + hide(l))]), '!', 'end'].join('\n');
  }
  ifs() { return [...this.cfg.keys()].filter(k => k.startsWith('interface ')).map(k => k.slice(10)); }
  isUp(i) { const p = i.split('.')[0]; return !this.has('interface ' + i, 'shutdown') && !this.has('interface ' + p, 'shutdown') && (!/Ethernet/.test(p) || this.up.includes(p)); }
  ipOf(i) { const m = [...this.sec('interface ' + i).values()].join('\n').match(/^ip address (\S+) (\S+)$/m); return m && [m[1], m[2]]; }
  show(c) {
    const short = n => n.replace('GigabitEthernet', 'Gi').replace('FastEthernet', 'Fa').replace('Port-channel', 'Po'), num = ip => ip.split('.').reduce((a, b) => a * 256 + +b, 0), ip = n => [24, 16, 8, 0].map(s => Math.floor(n / 2 ** s) % 256).join('.'), len = m => num(m).toString(2).replace(/0/g, '').length;
    const line = (i, r) => (this.sec('interface ' + i).size ? [...this.sec('interface ' + i).values()].map(l => l.match(r)).find(Boolean) : null);
    const trunk = i => this.has('interface ' + i, 'switchport mode trunk'), mem = i => this.has('interface ' + i, /^channel-group/);
    switch (c) {
      case 'show running-config': return 'Building configuration...\n\n' + this.text();
      case 'show startup-config': return this.saved || 'startup-config is not present';
      case 'show ip interface brief': return pad('Interface', 24) + pad('IP-Address', 17) + pad('Status', 24) + 'Protocol\n' + this.ifs().map(i => pad(i, 24) + pad(this.ipOf(i)?.[0] || 'unassigned', 17) + pad(this.has('interface ' + i, 'shutdown') ? 'administratively down' : this.isUp(i) ? 'up' : 'down', 24) + (this.isUp(i) ? 'up' : 'down')).join('\n');
      case 'show ipv6 interface brief': return this.ifs().map(i => `${pad(i, 24)}[${this.isUp(i) ? 'up/up' : 'down/down'}]\n` + ([...this.sec('interface ' + i).values()].filter(l => l.startsWith('ipv6 address')).map(l => '    ' + l.split(' ')[2].split('/')[0].toUpperCase()).join('\n') || '    unassigned')).join('\n');
      case 'show vlan brief': if (this.type === 'router') return this.bad(); return pad('VLAN', 6) + pad('Name', 20) + pad('Status', 10) + 'Ports\n' + this.vlans().map(v => pad(v, 6) + pad([...this.sec('vlan ' + v).values()][0]?.slice(5) || (v === '1' ? 'default' : 'VLAN' + v.padStart(4, 0)), 20) + pad('active', 10) + this.ports.filter(i => !trunk(i) && !mem(i) && (line(i, /^switchport access vlan (\d+)/)?.[1] || '1') === v).map(short).join(', ')).join('\n');
      case 'show interfaces trunk': { const t = this.ifs().filter(i => trunk(i) && !(mem(i) && /Eth/.test(i)) && (this.isUp(i))); return t.length ? pad('Port', 10) + pad('Mode', 8) + pad('Status', 12) + pad('Native', 8) + 'Allowed VLANs\n' + t.map(i => pad(short(i), 10) + pad('on', 8) + pad('trunking', 12) + pad(line(i, /native vlan (\d+)/)?.[1] || 1, 8) + (line(i, /allowed vlan (\S+)/)?.[1] || '1-4094')).join('\n') : '(no trunk ports are up)'; }
      case 'show interfaces status': return pad('Port', 9) + pad('Name', 20) + pad('Status', 13) + 'Vlan\n' + this.ports.map(i => pad(short(i), 9) + pad((line(i, /^description (.*)/)?.[1] || '').slice(0, 18), 20) + pad(this.has('interface ' + i, 'shutdown') ? 'disabled' : this.isUp(i) ? 'connected' : 'notconnect', 13) + (trunk(i) ? 'trunk' : line(i, /^switchport access vlan (\d+)/)?.[1] || 1)).join('\n');
      case 'show ip route': { const r = []; for (const i of this.ifs()) { const a = this.ipOf(i); if (a && this.isUp(i)) { const l = len(a[1]); r.push(`C     ${ip(num(a[0]) - num(a[0]) % 2 ** (32 - l))}/${l} is directly connected, ${i}`, `L     ${a[0]}/32 is directly connected, ${i}`); } }
        const st = [...this.cfg.get('').values()].map(l => l.match(/^ip route (\S+) (\S+) (\S+)(?: (\d+))?$/)).filter(Boolean).sort((a, b) => (a[4] || 1) - (b[4] || 1)), seen = new Set();
        const near = h => this.ifs().some(i => { const a = this.ipOf(i); return a && this.isUp(i) && isIp(h) && Math.floor(num(a[0]) / 2 ** (32 - len(a[1]))) === Math.floor(num(h) / 2 ** (32 - len(a[1]))); });
        for (const m of st) { const k = `${m[1]}/${len(m[2])}`; if (seen.has(k) || (isIp(m[3]) && !near(m[3]))) continue; seen.add(k); r.push(`${m[1] === '0.0.0.0' ? 'S*' : 'S '}    ${k} [${m[4] || 1}/0] via ${m[3]}`); }
        return 'Codes: C - connected, L - local, S - static, O - OSPF, * - default\n\n' + (r.concat(this.extra.routes?.(this) || []).join('\n') || '(no routes yet)'); }
      case 'show access-lists': { const g = {}; for (const l of this.cfg.get('').values()) { const m = l.match(/^access-list (\d+) (.*)/); if (m) (g[`${m[1] < 100 ? 'Standard' : 'Extended'} IP access list ${m[1]}`] ||= []).push(m[2]); } for (const [k, m] of this.cfg) if (k.startsWith('ip access-list')) g[`${k.includes('standard') ? 'Standard' : 'Extended'} IP access list ${k.split(' ')[3]}`] = [...m.values()]; return Object.entries(g).map(([k, v]) => k + '\n' + v.map((x, i) => `    ${/^\d/.test(x) ? '' : (i + 1) * 10 + ' '}${x}`).join('\n')).join('\n') || '(no access lists)'; }
      case 'show port-security': return pad('Port', 10) + pad('Max', 6) + pad('Violations', 12) + 'Action\n' + (this.ports.filter(i => this.has('interface ' + i, 'switchport port-security')).map(i => pad(short(i), 10) + pad(line(i, /maximum (\d+)/)?.[1] || 1, 6) + pad(0, 12) + (line(i, /violation (\w+)/)?.[1] || 'shutdown')).join('\n') || '(no secure ports)');
      case 'show etherchannel summary': { const g = {}; for (const i of this.ports) { const m = line(i, /^channel-group (\d+) mode (\w+)/); if (m) (g[m[1]] ||= { mode: m[2], p: [] }).p.push(i); } return pad('Group', 7) + pad('Port-channel', 15) + pad('Protocol', 10) + 'Ports\n' + (Object.entries(g).map(([n, x]) => pad(n, 7) + pad(`Po${n}(SU)`, 15) + pad(/active|passive/.test(x.mode) ? 'LACP' : x.mode === 'on' ? '-' : 'PAgP', 10) + x.p.map(i => short(i) + '(P)').join(' ')).join('\n') || '(no channels)'); }
      case 'show ip dhcp snooping': return `DHCP snooping is ${this.has('', 'ip dhcp snooping') ? 'enabled' : 'disabled'}\nVLANs: ${[...this.cfg.get('').values()].map(l => l.match(/^ip dhcp snooping vlan (.*)/)?.[1]).filter(Boolean).join(', ') || 'none'}\nTrusted ports: ${this.ports.filter(i => this.has('interface ' + i, 'ip dhcp snooping trust')).map(short).join(', ') || 'none'}`;
      case 'show ip ssh': return this.cfg.get('').has('crypto key') ? `SSH Enabled - version ${this.has('', 'ip ssh version 2') ? '2.0' : '1.99'}` : 'SSH Disabled - version 1.99\n%Please create RSA keys to enable SSH.';
      case 'show version': return `Cisco IOS Software (simulated for practice)\n${this.host} has ${this.ports.length} Ethernet interfaces`;
      default: return '(Nothing to show for this in this lab.)';
    }
  }
}
window.IOS = { Device, ifName, isIp };
}
