export const ffuf = {
  name: 'ffuf',
  description: 'Fast web fuzzer',
  category: 'content-discovery',
  options: [
    { id: 'wordlist', label: 'Wordlist (-w)', flag: '-w', input: true, placeholder: '/path/to/wordlist.txt' },
    { id: 'threads', label: 'Threads (-t 200)', flag: '-t 200' },
    { id: 'match-status', label: 'Match Status (-mc)', flag: '-mc', input: true, placeholder: '200,204,301' },
    { id: 'filter-status', label: 'Filter Status (-fc)', flag: '-fc', input: true, placeholder: '404' },
    { id: 'filter-size', label: 'Filter Size (-fs)', flag: '-fs', input: true, placeholder: '4242' },
    { id: 'extensions', label: 'Extensions (-e)', flag: '-e', input: true, placeholder: '.php,.html' },
    { id: 'recursion', label: 'Recursion (-recursion)', flag: '-recursion' },
    { id: 'rate', label: 'Rate Limit (-rate 100)', flag: '-rate 100' },
  ],
  portField: false,
  outputFormats: [{ flag: '-o', label: 'Report file' }],
  examples: [
    'ffuf -u http://example.com/FUZZ -w wordlist.txt',
    'ffuf -u http://example.com/FUZZ -w wordlist.txt -mc 200',
    'ffuf -u http://example.com/FUZZ -w wordlist.txt -fc 404 -t 200'
  ]
};
