import { useMemo, useState } from 'react';
import { TOOLS } from './tools/index.js';
import Toast from './components/Toast.jsx';
import WarningBanner from './components/WarningBanner.jsx';
import TargetInput from './components/TargetInput.jsx';
import OptionsCard from './components/OptionsCard.jsx';
import TamperScriptsCard from './components/TamperScriptsCard.jsx';
import AdvancedCard from './components/AdvancedCard.jsx';
import { buildCommand, validatePortSpec, validateTarget } from './command.js';

function validateTargetForTool(input, tool) {
  const baseValidation = validateTarget(input);
  if (!baseValidation.valid) return baseValidation;

  const sanitized = baseValidation.sanitized;
  if (!tool.validateTarget) return { sanitized, valid: true };

  const toolValidation = tool.validateTarget(sanitized);
  if (!toolValidation.valid) {
    return {
      sanitized,
      valid: false,
      error: toolValidation.error || toolValidation.warning || 'Invalid target for this tool.',
    };
  }

  return { sanitized, valid: true, warning: toolValidation.warning };
}

export default function CommandGenerator() {
  // State
  const [selectedTool, setSelectedTool] = useState('nmap');
  const [selectedCategory, setSelectedCategory] = useState('network-scanning');
  const [target, setTarget] = useState('example.com');
  const [ports, setPorts] = useState('80,443');
  const [selectedOptions, setSelectedOptions] = useState({});
  const [optionInputs, setOptionInputs] = useState({});
  const [outputFile, setOutputFile] = useState('');
  const [outputFormat, setOutputFormat] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [customFlags, setCustomFlags] = useState('');

  const tool = TOOLS[selectedTool];

  // Categories definition
  const categories = {
    'network-scanning': { label: 'Network Scanning', icon: '🔍', description: 'Reconnaissance & Port Scanning' },
    'web-scanning': { label: 'Web Scanning', icon: '🌐', description: 'Vulnerability Detection' },
    'content-discovery': { label: 'Content Discovery', icon: '📂', description: 'Enumeration & Fuzzing' },
    'exploitation': { label: 'Exploitation', icon: '⚔️', description: 'Offensive Tools' }
  };

  const handleTargetChange = (value) => {
    setTarget(value);
  };

  const handlePortChange = (value) => {
    setPorts(value);
  };

  // Tool change handler
  const handleToolChange = (toolKey) => {
    setSelectedTool(toolKey);
    setSelectedOptions({});
    setOptionInputs({});
    setOutputFormat('');
    setCustomFlags('');
    setOutputFile('');

    const toolCategory = TOOLS[toolKey]?.category;
    if (toolCategory) {
      setSelectedCategory(toolCategory);
    }

    const toolDefaults = {
      nmap: { target: 'example.com', ports: '80,443' },
      nuclei: { target: 'https://example.com', ports: '' },
      dirb: { target: 'http://example.com', ports: '' },
      gobuster: { target: 'http://example.com', ports: '' },
      ffuf: { target: 'http://example.com/FUZZ', ports: '' },
      masscan: { target: '192.168.1.0/24', ports: '80,443' },
      nikto: { target: 'http://example.com', ports: '' },
      sqlmap: { target: 'http://example.com/page.php?id=1', ports: '' }
    };

    const defaults = toolDefaults[toolKey] || { target: 'example.com', ports: '' };
    setTarget(defaults.target);
    setPorts(defaults.ports);
  };

  // Category change handler
  const handleCategoryChange = (categoryKey, toolsInCategory) => {
    setSelectedCategory(categoryKey);
    const firstTool = toolsInCategory[0];
    if (firstTool) {
      handleToolChange(firstTool[0]);
    }
  };

  // Option handlers
  const handleOptionToggle = (optionId) => {
    const option = tool.options?.find(o => o.id === optionId) ||
                   (tool.tampers && Object.values(tool.tampers).flat().find(t => t.id === optionId));
    const newSelectedOptions = { ...selectedOptions };

    if (option?.group) {
      tool.options?.forEach(opt => {
        if (opt.group === option.group && opt.id !== optionId) {
          delete newSelectedOptions[opt.id];
        }
      });
    }

    if (newSelectedOptions[optionId]) {
      delete newSelectedOptions[optionId];
      setOptionInputs(prev => {
        const newInputs = { ...prev };
        delete newInputs[optionId];
        return newInputs;
      });
    } else {
      newSelectedOptions[optionId] = true;
    }

    setSelectedOptions(newSelectedOptions);
  };

  const handleOptionInput = (optionId, value) => {
    setOptionInputs(prev => ({
      ...prev,
      [optionId]: value
    }));
  };

  // Disabled checks
  const isOptionDisabled = (option) => {
    if (option.modeRequired) {
      const hasRequiredMode = option.modeRequired.some(modeId => selectedOptions[modeId]);
      if (!hasRequiredMode) return true;
    }

    if (option.conflicts) {
      const hasConflict = option.conflicts.some(conflictId => selectedOptions[conflictId]);
      if (hasConflict) return true;
    }

    const conflictingOption = tool.options?.find(opt =>
      selectedOptions[opt.id] &&
      opt.conflicts &&
      opt.conflicts.includes(option.id)
    );

    return !!conflictingOption;
  };

  const isTamperDisabled = (tamper, allTampers) => {
    if (selectedTool === 'sqlmap') {
      const customTamperUsed = selectedOptions['tamper-custom'] && optionInputs['tamper-custom'];
      if (customTamperUsed && !tamper.input) return true;

      if (tamper.id === 'tamper-custom') {
        const anyTamperSelected = allTampers.some(t => !t.input && selectedOptions[t.id]);
        if (anyTamperSelected) return true;
      }
    }

    if (tamper.group) {
      const conflictingTamper = allTampers.find(t =>
        t.group === tamper.group &&
        t.id !== tamper.id &&
        selectedOptions[t.id]
      );
      if (conflictingTamper) return true;
    }

    return false;
  };

  const portInputDisabled = Boolean(tool.options?.some((option) => (
    option.disablesPortInput && selectedOptions[option.id]
  )));
  const targetValidation = useMemo(() => validateTargetForTool(target, tool), [target, tool]);
  const portValidation = useMemo(() => validatePortSpec(ports), [ports]);

  const commandResult = useMemo(() => {
    if (!targetValidation.valid) return { command: '', errors: [] };
    if (tool.portField && !portInputDisabled && !portValidation.valid) {
      return { command: '', errors: [] };
    }

    return buildCommand({
      selectedTool,
      tool,
      target: targetValidation.sanitized,
      ports,
      selectedOptions,
      optionInputs,
      outputFormat,
      outputFile,
      customFlags,
      portInputDisabled,
    });
  }, [customFlags, optionInputs, outputFile, outputFormat, portInputDisabled, portValidation.valid, ports, selectedOptions, selectedTool, targetValidation, tool]);

  const warnings = useMemo(() => {
    const newWarnings = [];

    if (targetValidation.error || targetValidation.warning) {
      newWarnings.push(targetValidation.error || targetValidation.warning);
    }
    if (tool.portField && !portInputDisabled && !portValidation.valid) {
      newWarnings.push(portValidation.error);
    }
    newWarnings.push(...commandResult.errors);

    tool.options?.forEach(option => {
      if (option.group && selectedOptions[option.id]) {
        const sameGroupOptions = tool.options.filter(opt =>
          opt.group === option.group && opt.id !== option.id && selectedOptions[opt.id]
        );
        if (sameGroupOptions.length > 0) {
          const groupName = tool.conflictGroups?.[option.group] || option.group;
          newWarnings.push(`Conflict: ${groupName}`);
        }
      }
    });

    return [...new Set(newWarnings)];
  }, [commandResult.errors, portInputDisabled, portValidation, selectedOptions, targetValidation, tool]);

  const generatedCommand = commandResult.command;

  // Copy command
  const copyToClipboard = async () => {
    if (!generatedCommand) return;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(generatedCommand);
      setToastMessage('Command copied to clipboard.');
    } catch {
      setToastMessage('Copy failed. Select the command and copy it manually.');
    }
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <div className="min-h-screen text-[#1d1d1f] md:flex">
      <Toast show={showToast} message={toastMessage} />

      <aside className="w-full border-b border-[#e5e5ea] bg-[#f5f5f7] p-4 md:sticky md:top-0 md:h-screen md:w-72 md:flex-shrink-0 md:overflow-y-auto md:border-b-0 md:border-r custom-scrollbar">
        <div className="flex items-center gap-2 border-b border-[#e5e5ea] px-2 pb-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#007aff] font-mono text-xs font-bold text-white shadow-sm" aria-hidden="true">&gt;_</div>
          <span className="text-lg font-semibold tracking-tight">CommandGen</span>
        </div>

        <nav className="mt-5" aria-label="Tool categories">
          <div className="mb-3 px-2 text-xs font-semibold uppercase tracking-widest text-[#86868b]">Categories</div>
          <div className="grid grid-cols-2 gap-1 md:flex md:flex-col">
            {Object.entries(categories).map(([key, category]) => (
              <button
                type="button"
                key={key}
                className={`nav-item w-full text-left ${selectedCategory === key ? 'active' : ''}`}
                onClick={() => handleCategoryChange(key, Object.entries(TOOLS).filter(([, entry]) => entry.category === key))}
                aria-pressed={selectedCategory === key}
              >
                <span aria-hidden="true">{category.icon}</span>
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </nav>

        <nav className="mt-5" aria-label="Security tools">
          <div className="mb-3 px-2 text-xs font-semibold uppercase tracking-widest text-[#86868b]">Tools</div>
          <div className="flex flex-wrap gap-1 md:flex-col">
            {Object.entries(TOOLS).filter(([, entry]) => entry.category === selectedCategory).map(([key, entry]) => (
              <button
                type="button"
                key={key}
                className={`nav-item min-w-28 text-left md:w-full ${selectedTool === key ? 'active' : ''}`}
                onClick={() => handleToolChange(key)}
                aria-pressed={selectedTool === key}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 transition-opacity" style={{ opacity: selectedTool === key ? 1 : 0 }} aria-hidden="true"></span>
                <span className="font-mono text-xs">{entry.name || key.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </nav>
      </aside>

      <main className="min-w-0 flex-1 bg-[#f5f5f7] md:h-screen md:overflow-y-auto custom-scrollbar">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 pb-40 sm:p-6 sm:pb-32 lg:gap-8 lg:p-12 lg:pb-32">
          <header className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold tracking-tight">{tool.name || selectedTool.toUpperCase()}</h1>
            <p className="text-[#515154]">{tool.description || 'Configure options below to generate your command.'}</p>
          </header>

          <WarningBanner warnings={warnings} />

          <div className="grid grid-cols-1 gap-6">
            <TargetInput
              target={target}
              ports={ports}
              tool={tool}
              onTargetChange={handleTargetChange}
              onPortChange={handlePortChange}
              isPortDisabled={portInputDisabled}
            />

            <OptionsCard
              tool={tool}
              selectedOptions={selectedOptions}
              optionInputs={optionInputs}
              onOptionToggle={handleOptionToggle}
              onOptionInput={handleOptionInput}
              isOptionDisabled={isOptionDisabled}
            />

            {selectedTool === 'sqlmap' && (
              <TamperScriptsCard
                tool={tool}
                selectedOptions={selectedOptions}
                optionInputs={optionInputs}
                onOptionToggle={handleOptionToggle}
                onOptionInput={handleOptionInput}
                isTamperDisabled={isTamperDisabled}
              />
            )}

            <AdvancedCard
              tool={tool}
              outputFormat={outputFormat}
              outputFile={outputFile}
              customFlags={customFlags}
              onOutputFormatChange={setOutputFormat}
              onOutputFileChange={setOutputFile}
              onCustomFlagsChange={setCustomFlags}
            />
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#e5e5ea] bg-white/95 p-3 backdrop-blur-2xl md:left-72 sm:p-4 lg:p-6">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="terminal-output flex flex-1 items-center overflow-x-auto whitespace-nowrap px-4 py-3 font-mono text-sm text-[#1d1d1f] shadow-sm custom-scrollbar" aria-live="polite">
            <span className="mr-3 text-[#86868b]">$</span>
            {generatedCommand || 'Select required options to generate a command.'}
          </div>
          <button type="button" onClick={copyToClipboard} disabled={!generatedCommand} className="btn-primary whitespace-nowrap px-6 disabled:cursor-not-allowed disabled:opacity-50">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}
