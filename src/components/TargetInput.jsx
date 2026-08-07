export default function TargetInput({
  target,
  ports,
  tool,
  onTargetChange,
  onPortChange,
  isPortDisabled,
}) {
  return (
    <div className="panel p-6">
      <div className="text-xs uppercase tracking-widest text-[#86868b] font-semibold mb-4 text-[#86868b]">Target Configuration</div>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <label htmlFor="target" className="block text-sm text-[#515154] mb-1.5 font-medium">Target URL / IP</label>
          <input
            id="target"
            type="text"
            value={target}
            onChange={(e) => onTargetChange(e.target.value)}
            className="w-full input-field font-mono text-sm"
            placeholder={tool.targetPlaceholder || "example.com"}
            autoComplete="off"
            spellCheck="false"
          />
        </div>
        {!isPortDisabled && (
          <div className="w-full md:w-48 relative">
            <label htmlFor="ports" className="block text-sm text-[#515154] mb-1.5 font-medium">Ports</label>
            <input
              id="ports"
              type="text"
              value={ports}
              onChange={(e) => onPortChange(e.target.value)}
              className="w-full input-field font-mono text-sm"
              placeholder="80,443 or 1-1000"
              inputMode="numeric"
            />
          </div>
        )}
      </div>
    </div>
  );
}
