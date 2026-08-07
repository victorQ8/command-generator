export default function OptionsCard({
  tool,
  selectedOptions,
  optionInputs,
  onOptionToggle,
  onOptionInput,
  isOptionDisabled,
}) {
  const handleKeyDown = (event, optionId, disabled) => {
    if (disabled || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    onOptionToggle(optionId);
  };

  return (
    <div className="panel p-6">
      <div className="text-xs uppercase tracking-widest text-[#86868b] font-semibold mb-4">Configuration Options</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {tool.options.map(option => {
          const disabled = isOptionDisabled(option);
          const isActive = selectedOptions[option.id];
          return (
            <div
              key={option.id}
              onClick={() => !disabled && onOptionToggle(option.id)}
              onKeyDown={(event) => handleKeyDown(event, option.id, disabled)}
              className={`option-toggle ${disabled ? 'disabled' : ''} ${isActive ? 'active' : ''}`}
              role="checkbox"
              aria-checked={Boolean(isActive)}
              aria-disabled={disabled}
              tabIndex={disabled ? -1 : 0}
            >
              <div className="flex-1">
                <div className={`text-sm font-medium ${isActive ? 'text-[#007aff]' : 'text-[#1d1d1f]'}`}>
                  {option.label}{option.required ? ' (required)' : ''}
                </div>
                {option.input && isActive && (
                  <input
                    type="text"
                    value={optionInputs[option.id] || ''}
                    onChange={(e) => {
                      e.stopPropagation();
                      onOptionInput(option.id, e.target.value);
                    }}
                    onClick={(e) => e.stopPropagation()}
                    placeholder={option.placeholder || 'value'}
                    className="mt-2 w-full input-field text-sm"
                    aria-label={`${option.label} value`}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
