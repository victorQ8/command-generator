export const nmap = {
  name: 'Nmap',
  description: 'Network exploration and security auditing',
  category: 'network-scanning',
  options: [
    // === Scan Types ===
    { id: 'sS', label: 'TCP SYN Scan (-sS)', flag: '-sS', group: 'scan-type' },
    { id: 'sT', label: 'TCP Connect Scan (-sT)', flag: '-sT', group: 'scan-type' },
    { id: 'sU', label: 'UDP Scan (-sU)', flag: '-sU', group: 'scan-type' },
    { id: 'sN', label: 'TCP NULL Scan (-sN)', flag: '-sN', group: 'scan-type' },
    { id: 'sF', label: 'TCP FIN Scan (-sF)', flag: '-sF', group: 'scan-type' },
    { id: 'sX', label: 'Xmas Scan (-sX)', flag: '-sX', group: 'scan-type' },
    { id: 'sA', label: 'TCP ACK Scan (-sA)', flag: '-sA', group: 'scan-type' },

    // === Host Discovery ===
    { id: 'Pn', label: 'Skip Ping (-Pn)', flag: '-Pn' },
    { id: 'PS', label: 'TCP SYN Ping (-PS)', flag: '-PS', input: true, placeholder: '80,443' },
    { id: 'PA', label: 'TCP ACK Ping (-PA)', flag: '-PA', input: true, placeholder: '80,443' },
    { id: 'PU', label: 'UDP Ping (-PU)', flag: '-PU', input: true, placeholder: '53,161' },
    { id: 'PE', label: 'ICMP Echo Ping (-PE)', flag: '-PE' },
    { id: 'PR', label: 'ARP Ping (-PR)', flag: '-PR' },

    // === Port Specification ===
    { id: 'F', label: 'Fast Scan - Top 100 Ports (-F)', flag: '-F', disablesPortInput: true },
    { id: 'p-', label: 'All Ports (-p-)', flag: '-p-', disablesPortInput: true },
    { id: 'top-ports', label: 'Top Ports (--top-ports)', flag: '--top-ports', input: true, placeholder: '1000', disablesPortInput: true },

    // === Version & OS Detection ===
    { id: 'sV', label: 'Version Detection (-sV)', flag: '-sV' },
    { id: 'O', label: 'OS Detection (-O)', flag: '-O' },
    { id: 'A', label: 'Aggressive Scan (-A)', flag: '-A', conflicts: ['sV', 'O', 'script'] },
    { id: 'osscan-guess', label: 'Aggressive OS Guess (--osscan-guess)', flag: '--osscan-guess' },

    // === Timing Templates ===
    { id: 'T0', label: 'Paranoid Timing (-T0)', flag: '-T0', group: 'timing' },
    { id: 'T1', label: 'Sneaky Timing (-T1)', flag: '-T1', group: 'timing' },
    { id: 'T2', label: 'Polite Timing (-T2)', flag: '-T2', group: 'timing' },
    { id: 'T3', label: 'Normal Timing (-T3)', flag: '-T3', group: 'timing' },
    { id: 'T4', label: 'Aggressive Timing (-T4)', flag: '-T4', group: 'timing' },
    { id: 'T5', label: 'Insane Timing (-T5)', flag: '-T5', group: 'timing' },

    // === NSE Scripts ===
    { id: 'script-default', label: 'Default Scripts (--script=default)', flag: '--script=default' },
    { id: 'script-vuln', label: 'Vulnerability Scripts (--script=vuln)', flag: '--script=vuln' },
    { id: 'script-discovery', label: 'Discovery Scripts (--script=discovery)', flag: '--script=discovery' },
    { id: 'script-auth', label: 'Auth Scripts (--script=auth)', flag: '--script=auth' },
    { id: 'script-custom', label: 'Custom Script (--script)', flag: '--script', input: true, placeholder: 'http-title,banner' },

    // === Firewall/IDS Evasion ===
    { id: 'f', label: 'Fragment Packets (-f)', flag: '-f' },
    { id: 'mtu', label: 'Set MTU (--mtu)', flag: '--mtu', input: true, placeholder: '24' },
    { id: 'D', label: 'Decoy Scan (-D)', flag: '-D', input: true, placeholder: 'RND:10 or IP1,IP2' },
    { id: 'source-port', label: 'Source Port (--source-port)', flag: '--source-port', input: true, placeholder: '53' },
    { id: 'data-length', label: 'Append Random Data (--data-length)', flag: '--data-length', input: true, placeholder: '25' },
    { id: 'randomize-hosts', label: 'Randomize Target Order (--randomize-hosts)', flag: '--randomize-hosts' },
    { id: 'spoof-mac', label: 'Spoof MAC (--spoof-mac)', flag: '--spoof-mac', input: true, placeholder: '0 or AA:BB:CC:DD:EE:FF' },
    { id: 'badsum', label: 'Bad Checksums (--badsum)', flag: '--badsum' },

    // === Advanced Options ===
    { id: 'iL', label: 'Input from List (-iL)', flag: '-iL', input: true, placeholder: 'targets.txt' },
    { id: 'exclude', label: 'Exclude Hosts (--exclude)', flag: '--exclude', input: true, placeholder: '192.168.1.1,192.168.1.5' },
    { id: 'excludefile', label: 'Exclude File (--excludefile)', flag: '--excludefile', input: true, placeholder: 'exclude.txt' },
    { id: 'traceroute', label: 'Traceroute (--traceroute)', flag: '--traceroute' },
    { id: 'n', label: 'No DNS Resolution (-n)', flag: '-n' },
    { id: 'R', label: 'Force DNS Resolution (-R)', flag: '-R' },
    { id: 'dns-servers', label: 'DNS Servers (--dns-servers)', flag: '--dns-servers', input: true, placeholder: '8.8.8.8,8.8.4.4' },
    { id: 'system-dns', label: 'System DNS (--system-dns)', flag: '--system-dns' },
    { id: 'open', label: 'Show Only Open Ports (--open)', flag: '--open' },
    { id: 'reason', label: 'Display Reason (--reason)', flag: '--reason' },
    { id: 'packet-trace', label: 'Packet Trace (--packet-trace)', flag: '--packet-trace' },
    { id: 'iflist', label: 'List Interfaces (--iflist)', flag: '--iflist' },
    { id: 'e', label: 'Network Interface (-e)', flag: '-e', input: true, placeholder: 'eth0' },

    // === Output & Verbosity ===
    { id: 'v', label: 'Verbose (-v)', flag: '-v' },
    { id: 'vv', label: 'Very Verbose (-vv)', flag: '-vv' },
    { id: 'd', label: 'Debug (-d)', flag: '-d' },

    // === Performance ===
    { id: 'min-rate', label: 'Min Rate (--min-rate)', flag: '--min-rate', input: true, placeholder: '100' },
    { id: 'max-rate', label: 'Max Rate (--max-rate)', flag: '--max-rate', input: true, placeholder: '1000' },
    { id: 'min-parallelism', label: 'Min Parallelism (--min-parallelism)', flag: '--min-parallelism', input: true, placeholder: '10' },
    { id: 'max-parallelism', label: 'Max Parallelism (--max-parallelism)', flag: '--max-parallelism', input: true, placeholder: '100' },
    { id: 'max-retries', label: 'Max Retries (--max-retries)', flag: '--max-retries', input: true, placeholder: '3' },
    { id: 'host-timeout', label: 'Host Timeout (--host-timeout)', flag: '--host-timeout', input: true, placeholder: '30m' },
    { id: 'scan-delay', label: 'Scan Delay (--scan-delay)', flag: '--scan-delay', input: true, placeholder: '1s' },
  ],
  portField: true,
  outputFormats: [
    { flag: '-oN', label: 'Normal text' },
    { flag: '-oX', label: 'XML' },
    { flag: '-oG', label: 'Grepable' },
    { flag: '-oA', label: 'All major formats' },
    { flag: '-oS', label: 'Script-kiddie text' },
  ],
  examples: [
    'nmap -sV -p- 192.168.1.1',
    'nmap -A -T4 target.com',
    'nmap -sS -p 80,443 --script=vuln target.com',
    'nmap -Pn -sS --top-ports 1000 192.168.1.0/24',
    'nmap -sV -O --script=default -T4 example.com'
  ],
  conflictGroups: {
    'scan-type': 'Only one scan type can be selected at a time',
    'timing': 'Only one timing template can be selected'
  },
  validateTarget: (target) => {
    if (target.startsWith('http://') || target.startsWith('https://')) {
      return {
        valid: false,
        error: 'Nmap expects an IP address or hostname, not a URL.'
      };
    }
    return { valid: true };
  }
};
