export const gobuster = {
  name: 'Gobuster',
  description: 'Directory/file & DNS busting tool',
  category: 'content-discovery',
  options: [
    { id: 'mode-dir', label: 'Directory Mode (dir)', flag: 'dir', mode: true, group: 'mode' },
    { id: 'mode-dns', label: 'DNS Mode (dns)', flag: 'dns', mode: true, group: 'mode' },
    { id: 'mode-vhost', label: 'VHost Mode (vhost)', flag: 'vhost', mode: true, group: 'mode' },
    { id: 'wordlist', label: 'Wordlist (-w)', flag: '-w', input: true, placeholder: '/path/to/wordlist.txt', required: true },
    { id: 'threads', label: 'Threads (-t 50)', flag: '-t 50' },
    { id: 'extensions', label: 'Extensions (-x)', flag: '-x', input: true, placeholder: 'php,html,txt', modeRequired: ['mode-dir'] },
    { id: 'status', label: 'Status Codes (-s)', flag: '-s', input: true, placeholder: '200,204,301,302,307', modeRequired: ['mode-dir'] },
    { id: 'useragent', label: 'User Agent (-a)', flag: '-a', input: true, placeholder: 'Custom-Agent' },
    { id: 'follow', label: 'Follow Redirects (-r)', flag: '-r', modeRequired: ['mode-dir'] },
  ],
  portField: false,
  outputFormats: [{ flag: '-o', label: 'Text' }],
  examples: [
    'gobuster dir -u http://example.com -w wordlist.txt',
    'gobuster dns -d example.com -w wordlist.txt',
    'gobuster dir -u http://example.com -w wordlist.txt -x php,html -t 50'
  ],
  conflictGroups: {
    'mode': 'Only one mode can be selected at a time'
  }
};
