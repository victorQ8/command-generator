export const nuclei = {
  name: 'Nuclei',
  description: 'Vulnerability scanner based on templates',
  category: 'web-scanning',
  options: [
    // === Target Options ===
    { id: 'list', label: 'Target List (-l)', flag: '-l', input: true, placeholder: '/path/to/targets.txt' },
    { id: 'exclude-hosts', label: 'Exclude Hosts (-eh)', flag: '-eh', input: true, placeholder: '192.168.1.1,example.com' },
    { id: 'resume', label: 'Resume Scan (-resume)', flag: '-resume', input: true, placeholder: 'resume.cfg' },
    { id: 'scan-all-ips', label: 'Scan All IPs (-sa)', flag: '-sa' },

    // === Templates ===
    { id: 'new-templates', label: 'New Templates Only (-nt)', flag: '-nt' },
    { id: 'automatic-scan', label: 'Automatic Scan (-as)', flag: '-as' },
    { id: 'templates', label: 'Custom Templates (-t)', flag: '-t', input: true, placeholder: 'http/cves/,ssl/' },
    { id: 'template-url', label: 'Template URL (-turl)', flag: '-turl', input: true, placeholder: 'https://example.com/template.yaml' },
    { id: 'workflows', label: 'Workflows (-w)', flag: '-w', input: true, placeholder: '/path/to/workflow.yaml' },
    { id: 'validate', label: 'Validate Templates (-validate)', flag: '-validate' },

    // === Filtering: Author & Tags ===
    { id: 'author', label: 'Author Filter (-a)', flag: '-a', input: true, placeholder: 'pdteam,geeknik' },
    { id: 'tags', label: 'Include Tags (-tags)', flag: '-tags', input: true, placeholder: 'cve,xss,sqli' },
    { id: 'exclude-tags', label: 'Exclude Tags (-etags)', flag: '-etags', input: true, placeholder: 'dos,intrusive' },
    { id: 'template-id', label: 'Template ID (-id)', flag: '-id', input: true, placeholder: 'CVE-2021-44228' },
    { id: 'exclude-id', label: 'Exclude Template ID (-eid)', flag: '-eid', input: true, placeholder: 'generic-*' },

    // === Filtering: Severity (mutually exclusive for simplicity, though nuclei allows multiple) ===
    { id: 'severity-critical', label: 'Critical (-s critical)', flag: '-s critical', group: 'severity' },
    { id: 'severity-high', label: 'High (-s high)', flag: '-s high', group: 'severity' },
    { id: 'severity-medium', label: 'Medium (-s medium)', flag: '-s medium', group: 'severity' },
    { id: 'severity-low', label: 'Low (-s low)', flag: '-s low', group: 'severity' },
    { id: 'severity-info', label: 'Info (-s info)', flag: '-s info', group: 'severity' },
    { id: 'severity-unknown', label: 'Unknown (-s unknown)', flag: '-s unknown', group: 'severity' },

    // === Filtering: Protocol Type ===
    { id: 'type-http', label: 'HTTP Templates (-pt http)', flag: '-pt http', group: 'protocol-type' },
    { id: 'type-dns', label: 'DNS Templates (-pt dns)', flag: '-pt dns', group: 'protocol-type' },
    { id: 'type-tcp', label: 'TCP Templates (-pt tcp)', flag: '-pt tcp', group: 'protocol-type' },
    { id: 'type-ssl', label: 'SSL Templates (-pt ssl)', flag: '-pt ssl', group: 'protocol-type' },
    { id: 'type-headless', label: 'Headless Templates (-pt headless)', flag: '-pt headless', group: 'protocol-type' },

    // === Output Options ===
    { id: 'silent', label: 'Silent Mode (-silent)', flag: '-silent' },
    { id: 'verbose', label: 'Verbose (-v)', flag: '-v' },
    { id: 'no-color', label: 'No Color (-nc)', flag: '-nc' },
    { id: 'jsonl', label: 'JSONL Output (-j)', flag: '-j' },
    { id: 'markdown-export', label: 'Markdown Export (-me)', flag: '-me', input: true, placeholder: '/path/to/report/' },
    { id: 'sarif-export', label: 'SARIF Export (-se)', flag: '-se', input: true, placeholder: 'output.sarif' },
    { id: 'json-export', label: 'JSON Export (-je)', flag: '-je', input: true, placeholder: 'output.json' },
    { id: 'store-resp', label: 'Store Responses (-sresp)', flag: '-sresp' },
    { id: 'store-resp-dir', label: 'Store Response Dir (-srd)', flag: '-srd', input: true, placeholder: '/path/to/responses/' },
    { id: 'no-meta', label: 'No Metadata (-nm)', flag: '-nm' },
    { id: 'timestamp', label: 'Timestamps (-ts)', flag: '-ts' },

    // === Configuration ===
    { id: 'config', label: 'Config File (-config)', flag: '-config', input: true, placeholder: '/path/to/config.yaml' },
    { id: 'header', label: 'Custom Headers (-H)', flag: '-H', input: true, placeholder: 'X-API-Key: value' },
    { id: 'var', label: 'Custom Variables (-V)', flag: '-V', input: true, placeholder: 'key=value' },
    { id: 'follow-redirects', label: 'Follow Redirects (-fr)', flag: '-fr' },
    { id: 'follow-host-redirects', label: 'Follow Host Redirects (-fhr)', flag: '-fhr' },
    { id: 'disable-redirects', label: 'Disable Redirects (-dr)', flag: '-dr', conflicts: ['follow-redirects', 'follow-host-redirects'] },
    { id: 'max-redirects', label: 'Max Redirects (-mr)', flag: '-mr', input: true, placeholder: '10' },
    { id: 'resolvers', label: 'Custom Resolvers (-r)', flag: '-r', input: true, placeholder: '/path/to/resolvers.txt' },
    { id: 'system-resolvers', label: 'System Resolvers (-sr)', flag: '-sr' },
    { id: 'passive', label: 'Passive Mode (-passive)', flag: '-passive' },
    { id: 'force-http2', label: 'Force HTTP/2 (-fh2)', flag: '-fh2' },
    { id: 'env-vars', label: 'Enable Env Vars (-ev)', flag: '-ev' },

    // === Rate Limiting ===
    { id: 'rate-limit', label: 'Rate Limit (-rl)', flag: '-rl', input: true, placeholder: '150' },
    { id: 'bulk-size', label: 'Bulk Size (-bs)', flag: '-bs', input: true, placeholder: '25' },
    { id: 'concurrency', label: 'Concurrency (-c)', flag: '-c', input: true, placeholder: '25' },
    { id: 'headless-bulk-size', label: 'Headless Bulk Size (-hbs)', flag: '-hbs', input: true, placeholder: '10' },
    { id: 'headless-concurrency', label: 'Headless Concurrency (-headc)', flag: '-headc', input: true, placeholder: '10' },
    { id: 'payload-concurrency', label: 'Payload Concurrency (-pc)', flag: '-pc', input: true, placeholder: '25' },

    // === Optimization ===
    { id: 'timeout', label: 'Timeout (-timeout)', flag: '-timeout', input: true, placeholder: '10' },
    { id: 'retries', label: 'Retries (-retries)', flag: '-retries', input: true, placeholder: '1' },
    { id: 'max-host-error', label: 'Max Host Errors (-mhe)', flag: '-mhe', input: true, placeholder: '30' },
    { id: 'no-mhe', label: 'Disable Max Host Errors (-nmhe)', flag: '-nmhe', conflicts: ['max-host-error'] },
    { id: 'stop-at-first-match', label: 'Stop at First Match (-spm)', flag: '-spm' },
    { id: 'stream', label: 'Stream Mode (-stream)', flag: '-stream' },
    { id: 'no-httpx', label: 'Disable HTTPx Probing (-nh)', flag: '-nh' },

    // === Headless ===
    { id: 'headless', label: 'Enable Headless (-headless)', flag: '-headless' },
    { id: 'page-timeout', label: 'Page Timeout (-page-timeout)', flag: '-page-timeout', input: true, placeholder: '20' },
    { id: 'show-browser', label: 'Show Browser (-sb)', flag: '-sb' },
    { id: 'system-chrome', label: 'Use System Chrome (-sc)', flag: '-sc' },

    // === Fuzzing/DAST ===
    { id: 'dast', label: 'Enable DAST (-dast)', flag: '-dast' },
    { id: 'fuzzing-type', label: 'Fuzzing Type (-ft)', flag: '-ft', input: true, placeholder: 'replace,prefix,postfix,infix' },
    { id: 'fuzzing-mode', label: 'Fuzzing Mode (-fm)', flag: '-fm', input: true, placeholder: 'multiple,single' },
    { id: 'fuzz-aggression', label: 'Fuzz Aggression (-fa)', flag: '-fa', input: true, placeholder: 'low,medium,high' },

    // === Interactsh ===
    { id: 'no-interactsh', label: 'Disable Interactsh (-ni)', flag: '-ni' },
    { id: 'interactsh-server', label: 'Interactsh Server (-iserver)', flag: '-iserver', input: true, placeholder: 'oast.pro' },
    { id: 'interactsh-token', label: 'Interactsh Token (-itoken)', flag: '-itoken', input: true, placeholder: 'token' },

    // === Debug ===
    { id: 'debug', label: 'Debug Mode (-debug)', flag: '-debug' },
    { id: 'debug-req', label: 'Debug Requests (-dreq)', flag: '-dreq' },
    { id: 'debug-resp', label: 'Debug Responses (-dresp)', flag: '-dresp' },
    { id: 'proxy', label: 'Proxy (-p)', flag: '-p', input: true, placeholder: 'http://127.0.0.1:8080' },
    { id: 'trace-log', label: 'Trace Log (-tlog)', flag: '-tlog', input: true, placeholder: 'trace.log' },
    { id: 'error-log', label: 'Error Log (-elog)', flag: '-elog', input: true, placeholder: 'error.log' },

    // === Statistics ===
    { id: 'stats', label: 'Show Statistics (-stats)', flag: '-stats' },
    { id: 'stats-json', label: 'Statistics JSON (-sj)', flag: '-sj' },
    { id: 'stats-interval', label: 'Stats Interval (-si)', flag: '-si', input: true, placeholder: '5' },

    // === Update ===
    { id: 'update', label: 'Update Nuclei (-up)', flag: '-up' },
    { id: 'update-templates', label: 'Update Templates (-ut)', flag: '-ut' },
    { id: 'disable-update-check', label: 'Disable Update Check (-duc)', flag: '-duc' },
  ],
  portField: false,
  outputFormats: [
    { flag: '-o', label: 'Text' },
    { flag: '-json-export', label: 'JSON' },
    { flag: '-jsonl-export', label: 'JSON Lines' },
    { flag: '-sarif-export', label: 'SARIF' },
    { flag: '-markdown-export', label: 'Markdown directory' },
  ],
  examples: [
    'nuclei -u https://example.com',
    'nuclei -l targets.txt -s critical,high',
    'nuclei -u https://example.com -tags cve,xss -o output.txt',
    'nuclei -u https://example.com -t http/cves/ -t ssl -json-export results.json',
    'nuclei -l hosts.txt -nt -c 50 -rl 200',
    'nuclei -u https://example.com -as -passive -silent',
    'nuclei -u https://example.com -headless -sb -page-timeout 30',
    'nuclei -l targets.txt -dast -fa high -proxy http://127.0.0.1:8080'
  ],
  conflictGroups: {
    'severity': 'Only one severity level at a time',
    'protocol-type': 'Only one protocol type filter at a time'
  },
  validateTarget: (target) => {
    if (!target.startsWith('http://') && !target.startsWith('https://')) {
      return {
        valid: true,
        warning: 'Tip: Nuclei usually works best with a full HTTP(S) URL.'
      };
    }
    return { valid: true };
  }
};
