const categoryLabels = {
  mysql: '🐬 MySQL',
  mssql: '🗄️ MSSQL',
  oracle: '🔶 Oracle',
  postgresql: '🐘 PostgreSQL',
  generic: '🌐 Generic',
  waf: '🛡️ WAF Bypass',
  custom: '⚙️ Custom'
};

export default function TamperScriptsCard({
  tool,
  selectedOptions,
  optionInputs,
  onOptionToggle,
  onOptionInput,
  isTamperDisabled,
}) {
  if (!tool.tampers) return null;

  const allTampers = Object.values(tool.tampers).flat();
  const handleKeyDown = (event, tamperId, disabled) => {
    if (disabled || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    onOptionToggle(tamperId);
  };

  return (
    <div className="panel p-6">
      <h3 className="mb-4 text-lg font-semibold text-[#1d1d1f]">
        Tamper Scripts
      </h3>

      <div className="space-y-4">
        {Object.entries(tool.tampers).map(([category, tampers]) => (
          <div key={category}>
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#6e6e73]">
              {categoryLabels[category] || category}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {tampers.map(tamper => {
                const disabled = isTamperDisabled(tamper, allTampers);
                const isActive = selectedOptions[tamper.id];
                return (
                  <div
                    key={tamper.id}
                    onClick={() => !disabled && onOptionToggle(tamper.id)}
                    onKeyDown={(event) => handleKeyDown(event, tamper.id, disabled)}
                    className={`option-toggle ${disabled ? 'disabled' : ''} ${isActive ? 'active' : ''}`}
                    title={tamper.description}
                    role="checkbox"
                    aria-checked={Boolean(isActive)}
                    aria-disabled={disabled}
                    tabIndex={disabled ? -1 : 0}
                  >
                    <div className={`text-sm font-medium ${isActive ? 'text-[#007aff]' : 'text-[#1d1d1f]'}`}>
                      {tamper.label}
                    </div>
                    {tamper.description && (
                      <div className="mt-1 text-xs text-[#6e6e73]">
                        {tamper.description}
                      </div>
                    )}
                    {tamper.input && isActive && (
                      <input
                        type="text"
                        value={optionInputs[tamper.id] || ''}
                        onChange={(e) => {
                          e.stopPropagation();
                          onOptionInput(tamper.id, e.target.value);
                        }}
                        onClick={(e) => e.stopPropagation()}
                        placeholder={tamper.placeholder || 'value'}
                        className="mt-2 w-full input-field text-sm"
                        aria-label={`${tamper.label} value`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
