const SAFE_SHELL_TOKEN = /^[A-Za-z0-9_@%+=:,./-]+$/;

export function shellQuote(value) {
  const text = String(value);
  if (text.length === 0) return "''";
  if (SAFE_SHELL_TOKEN.test(text)) return text;
  return `'${text.replaceAll("'", `'"'"'`)}'`;
}

export function isValidIPv4(value) {
  const [address, prefix, ...rest] = value.split('/');
  if (rest.length > 0) return false;

  const octets = address.split('.');
  if (octets.length !== 4) return false;
  if (!octets.every((octet) => /^\d{1,3}$/.test(octet) && Number(octet) <= 255)) {
    return false;
  }

  if (prefix === undefined) return true;
  return /^\d{1,2}$/.test(prefix) && Number(prefix) <= 32;
}

export function isValidHostname(value) {
  if (!value || value.length > 253 || /[\s/?#]/.test(value)) return false;
  if (value === 'localhost') return true;

  const hostname = value.endsWith('.') ? value.slice(0, -1) : value;
  const labels = hostname.split('.');
  return labels.length >= 2 && labels.every((label) => (
    label.length > 0 &&
    label.length <= 63 &&
    /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(label)
  ));
}

export function isValidHttpUrl(value) {
  if ([...value].some((character) => {
    const codePoint = character.codePointAt(0);
    return codePoint <= 32 || codePoint === 127;
  })) return false;
  try {
    const parsed = new URL(value);
    return ['http:', 'https:'].includes(parsed.protocol) && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export function validateTarget(value) {
  const target = value.trim();
  if (!target) {
    return { valid: false, error: 'Enter a target.' };
  }

  if (isValidIPv4(target) || isValidHostname(target) || isValidHttpUrl(target)) {
    return { valid: true, sanitized: target };
  }

  return {
    valid: false,
    error: 'Use a valid IPv4/CIDR, hostname, or HTTP(S) URL.',
  };
}

export function validatePortSpec(value) {
  const ports = value.trim();
  if (!ports) return { valid: true };

  for (const part of ports.split(',')) {
    const match = part.match(/^(\d+)(?:-(\d+))?$/);
    if (!match) {
      return { valid: false, error: 'Use ports such as 80, 80,443, or 1-1000.' };
    }

    const start = Number(match[1]);
    const end = match[2] === undefined ? start : Number(match[2]);
    if (start < 1 || start > 65535 || end < 1 || end > 65535 || start > end) {
      return { valid: false, error: 'Ports must be between 1 and 65535, with ranges in ascending order.' };
    }
  }

  return { valid: true };
}

export function buildCommand({
  selectedTool,
  tool,
  target,
  ports,
  selectedOptions,
  optionInputs,
  outputFormat,
  outputFile,
  customFlags,
  portInputDisabled,
}) {
  const errors = [];
  const args = [selectedTool];
  const quotedTarget = shellQuote(target.trim());

  let gobusterMode;
  if (selectedTool === 'gobuster') {
    gobusterMode = tool.options.find((option) => option.mode && selectedOptions[option.id]);
    if (!gobusterMode) errors.push('Select a Gobuster mode.');
  }

  for (const option of tool.options ?? []) {
    if (!option.required) continue;
    if (!selectedOptions[option.id] || !optionInputs[option.id]?.trim()) {
      errors.push(`${option.label} is required.`);
    }
  }

  if (outputFormat && !outputFile.trim()) {
    errors.push('Enter an output filename or directory.');
  }

  if (errors.length > 0) return { command: '', errors };

  if (selectedTool === 'gobuster') {
    args.push(gobusterMode.flag, gobusterMode.flag === 'dns' ? '-d' : '-u', quotedTarget);
  } else if (selectedTool === 'nuclei') {
    args.push('-u', quotedTarget);
  } else if (selectedTool === 'nikto') {
    args.push('-h', quotedTarget);
  } else if (selectedTool === 'sqlmap') {
    args.push('-u', quotedTarget);
  } else if (selectedTool === 'dirb') {
    args.push(quotedTarget);
  } else if (selectedTool === 'ffuf') {
    args.push('-u', quotedTarget);
  } else {
    args.push(quotedTarget);
  }

  if (tool.portField && ports.trim() && !portInputDisabled) {
    args.push('-p', shellQuote(ports.trim()));
  }

  if (selectedTool === 'sqlmap' && tool.tampers) {
    const selectedTampers = new Set();
    for (const tamper of Object.values(tool.tampers).flat()) {
      if (!selectedOptions[tamper.id]) continue;
      const value = tamper.input ? optionInputs[tamper.id]?.trim() : tamper.flag;
      if (value) {
        for (const name of value.split(',').map((item) => item.trim()).filter(Boolean)) {
          selectedTampers.add(name);
        }
      }
    }
    if (selectedTampers.size > 0) {
      args.push(`--tamper=${shellQuote([...selectedTampers].join(','))}`);
    }
  }

  for (const option of tool.options ?? []) {
    if (!selectedOptions[option.id] || option.mode) continue;

    if (option.input) {
      const value = optionInputs[option.id]?.trim();
      if (!value) continue;
      if (option.flag) args.push(option.flag);
      args.push(shellQuote(value));
    } else if (option.flag) {
      args.push(option.flag);
    }
  }

  if (outputFormat && outputFile.trim()) {
    args.push(outputFormat, shellQuote(outputFile.trim()));
  }

  const rawFlags = customFlags.trim();
  if (rawFlags) args.push(rawFlags);

  return { command: args.join(' '), errors: [] };
}
