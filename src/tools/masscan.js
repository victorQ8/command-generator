import { isValidIPv4 } from '../command.js';

export const masscan = {
  name: 'Masscan',
  description: 'Fast port scanner',
  category: 'network-scanning',
  options: [
    { id: 'rate', label: 'Rate (--rate)', flag: '--rate', input: true, placeholder: '1000' },
    { id: 'banner', label: 'Banner Grabbing (--banners)', flag: '--banners' },
    { id: 'exclude', label: 'Exclude (--exclude)', flag: '--exclude', input: true, placeholder: '192.168.1.1' },
    { id: 'interface', label: 'Interface (--interface)', flag: '--interface', input: true, placeholder: 'eth0' },
    { id: 'top-ports', label: 'Top Ports (--top-ports)', flag: '--top-ports', input: true, placeholder: '100' },
  ],
  portField: true,
  outputFormats: [
    { flag: '-oL', label: 'List' },
    { flag: '-oX', label: 'XML' },
    { flag: '-oG', label: 'Grepable' },
    { flag: '-oJ', label: 'JSON' },
  ],
  examples: [
    'masscan 192.168.1.0/24 -p1-65535 --rate 1000',
    'masscan 10.0.0.1 -p80,443 --banners',
    'masscan 10.0.0.0/8 -p80 --rate 10000'
  ],
  validateTarget: (target) => {
    if (!isValidIPv4(target)) {
      return {
        valid: false,
        error: 'Masscan requires an IPv4 address or IPv4 CIDR range.'
      };
    }
    return { valid: true };
  }
};
