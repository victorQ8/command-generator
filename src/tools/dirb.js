export const dirb = {
  name: 'Dirb',
  description: 'Web content scanner',
  category: 'content-discovery',
  options: [
    { id: 'wordlist', label: 'Custom Wordlist', flag: '', input: true, placeholder: '/path/to/wordlist.txt' },
    { id: 'silent', label: 'Silent Mode (-S)', flag: '-S' },
    { id: 'case-insensitive', label: 'Case Insensitive (-i)', flag: '-i' },
    { id: 'extensions', label: 'Extensions (-X)', flag: '-X', input: true, placeholder: '.php,.html,.txt' },
    { id: 'http-method', label: 'HTTP Method (-M)', flag: '-M', input: true, placeholder: 'POST' },
    { id: 'cookies', label: 'Cookies (-c)', flag: '-c', input: true, placeholder: 'SESSION=value' },
    { id: 'user-agent', label: 'User Agent (-a)', flag: '-a', input: true, placeholder: 'Custom-Agent' },
  ],
  portField: false,
  outputFormats: [{ flag: '-o', label: 'Text' }],
  examples: [
    'dirb http://example.com',
    'dirb http://example.com wordlist.txt',
    'dirb http://example.com -X .php,.html'
  ]
};
