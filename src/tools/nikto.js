export const nikto = {
  name: 'Nikto',
  description: 'Web server scanner',
  category: 'web-scanning',
  options: [
    { id: 'ssl', label: 'SSL (-ssl)', flag: '-ssl' },
    { id: 'port', label: 'Custom Port (-port)', flag: '-port', input: true, placeholder: '8443' },
    { id: 'evasion', label: 'Evasion (-evasion)', flag: '-evasion', input: true, placeholder: '1' },
    { id: 'plugins', label: 'Plugins (-Plugins)', flag: '-Plugins', input: true, placeholder: 'plugin_name' },
    { id: 'tuning', label: 'Tuning (-Tuning)', flag: '-Tuning', input: true, placeholder: '1,2,3' },
    { id: 'timeout', label: 'Timeout (-timeout)', flag: '-timeout', input: true, placeholder: '10' },
  ],
  portField: false,
  outputFormats: [{ flag: '-o', label: 'Report file' }],
  examples: [
    'nikto -h http://example.com',
    'nikto -h https://example.com -ssl',
    'nikto -h http://example.com -Tuning 1,2,3'
  ]
};
