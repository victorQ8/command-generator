import assert from 'node:assert/strict';
import test from 'node:test';

import {
  buildCommand,
  isValidIPv4,
  shellQuote,
  validatePortSpec,
  validateTarget,
} from '../src/command.js';
import { TOOLS } from '../src/tools/index.js';

function commandFor(selectedTool, overrides = {}) {
  return buildCommand({
    selectedTool,
    tool: TOOLS[selectedTool],
    target: 'example.com',
    ports: '',
    selectedOptions: {},
    optionInputs: {},
    outputFormat: '',
    outputFile: '',
    customFlags: '',
    portInputDisabled: false,
    ...overrides,
  });
}

test('validates IPv4 addresses and CIDR bounds', () => {
  assert.equal(isValidIPv4('192.168.1.1'), true);
  assert.equal(isValidIPv4('10.0.0.0/8'), true);
  assert.equal(isValidIPv4('999.999.999.999/99'), false);
  assert.equal(isValidIPv4('192.168.1.0/33'), false);
});

test('rejects malformed or whitespace-bearing targets', () => {
  assert.equal(validateTarget('https://example.com/path').valid, true);
  assert.equal(validateTarget('http://example.com; touch /tmp/example').valid, false);
  assert.equal(validateTarget('not a host').valid, false);
});

test('validates port values and ascending ranges', () => {
  assert.equal(validatePortSpec('80,443,8000-8100').valid, true);
  assert.equal(validatePortSpec('0').valid, false);
  assert.equal(validatePortSpec('65536').valid, false);
  assert.equal(validatePortSpec('100-10').valid, false);
});

test('quotes shell-sensitive structured values', () => {
  assert.equal(shellQuote('example.com'), 'example.com');
  assert.equal(shellQuote('https://example.com/?a=1&b=2'), "'https://example.com/?a=1&b=2'");
  assert.equal(shellQuote("value'with-quote"), "'value'\"'\"'with-quote'");
});

test('uses the correct Nikto target flag', () => {
  assert.equal(commandFor('nikto', { target: 'https://example.com' }).command, 'nikto -h https://example.com');
});

test('enforces scanner-specific target types', () => {
  assert.equal(TOOLS.nmap.validateTarget('https://example.com').valid, false);
  assert.equal(TOOLS.nmap.validateTarget('example.com').valid, true);
  assert.equal(TOOLS.masscan.validateTarget('example.com').valid, false);
  assert.equal(TOOLS.masscan.validateTarget('192.168.1.0/24').valid, true);
});

test('requires a Gobuster mode and wordlist', () => {
  const result = commandFor('gobuster', { target: 'https://example.com' });
  assert.equal(result.command, '');
  assert.deepEqual(result.errors, ['Select a Gobuster mode.', 'Wordlist (-w) is required.']);
});

test('builds Gobuster directory and DNS commands correctly', () => {
  const common = {
    selectedOptions: { 'mode-dir': true, wordlist: true },
    optionInputs: { wordlist: '/tmp/words.txt' },
  };
  assert.equal(
    commandFor('gobuster', { target: 'https://example.com', ...common }).command,
    'gobuster dir -u https://example.com -w /tmp/words.txt',
  );
  assert.equal(
    commandFor('gobuster', {
      target: 'example.com',
      selectedOptions: { 'mode-dns': true, wordlist: true },
      optionInputs: { wordlist: '/tmp/words.txt' },
    }).command,
    'gobuster dns -d example.com -w /tmp/words.txt',
  );
});

test('quotes SQLMap URLs and de-duplicates tamper names', () => {
  const result = commandFor('sqlmap', {
    target: 'https://example.com/item?id=1&sort=asc',
    selectedOptions: {
      'tamper-mssql-plus2concat': true,
      'tamper-oracle-plus2concat': true,
    },
  });
  assert.equal(
    result.command,
    "sqlmap -u 'https://example.com/item?id=1&sort=asc' --tamper=plus2concat",
  );
});

test('tool schemas have unique IDs and structured output formats', () => {
  for (const [toolName, tool] of Object.entries(TOOLS)) {
    const items = [...(tool.options ?? []), ...Object.values(tool.tampers ?? {}).flat()];
    const ids = items.map((item) => item.id);
    assert.equal(new Set(ids).size, ids.length, `${toolName} has duplicate option IDs`);
    for (const format of tool.outputFormats ?? []) {
      assert.equal(typeof format.flag, 'string', `${toolName} output format is missing a flag`);
      assert.equal(typeof format.label, 'string', `${toolName} output format is missing a label`);
    }
  }
});

test('SQLMap does not expose the nonexistent --keep-alive flag', () => {
  const flags = TOOLS.sqlmap.options.map((option) => option.flag);
  assert.equal(flags.includes('--keep-alive'), false);
  assert.equal(flags.includes('--no-keep-alive'), true);
});
