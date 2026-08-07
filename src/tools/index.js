import { nmap } from './nmap.js';
import { nuclei } from './nuclei.js';
import { dirb } from './dirb.js';
import { gobuster } from './gobuster.js';
import { ffuf } from './ffuf.js';
import { masscan } from './masscan.js';
import { nikto } from './nikto.js';
import { sqlmap } from './sqlmap.js';

export const TOOLS = {
  nmap,
  nuclei,
  dirb,
  gobuster,
  ffuf,
  masscan,
  nikto,
  sqlmap
};

export default TOOLS;
