export default function AdvancedCard({
  tool,
  customFlags,
  outputFormat,
  outputFile,
  onCustomFlagsChange,
  onOutputFormatChange,
  onOutputFileChange,
}) {
  return (
    <div className="panel p-6">
      <div className="text-xs uppercase tracking-widest text-[#86868b] font-semibold mb-4">Advanced Settings</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tool.outputFormats && tool.outputFormats.length > 0 && (
          <div className="flex flex-col gap-3">
            <div>
              <label htmlFor="output-format" className="block text-sm text-[#515154] mb-1.5 font-medium">Output Format</label>
              <select
                id="output-format"
                value={outputFormat}
                onChange={(e) => onOutputFormatChange(e.target.value)}
                className="w-full input-field text-sm bg-[#f5f5f7]"
              >
                <option value="">None</option>
                {tool.outputFormats.map(fmt => (
                  <option key={fmt.flag} value={fmt.flag}>{fmt.label} ({fmt.flag})</option>
                ))}
              </select>
            </div>
            {outputFormat && (
              <div>
                <label htmlFor="output-file" className="block text-sm text-[#515154] mb-1.5 font-medium">Output Filename or directory</label>
                <input
                  id="output-file"
                  type="text"
                  value={outputFile}
                  onChange={(e) => onOutputFileChange(e.target.value)}
                  placeholder="results.txt"
                  className="w-full input-field font-mono text-sm"
                />
              </div>
            )}
          </div>
        )}
        <div className="flex-1">
          <label htmlFor="custom-flags" className="block text-sm text-[#515154] mb-1.5 font-medium">Custom Flags</label>
          <textarea
            id="custom-flags"
            value={customFlags}
            onChange={(e) => onCustomFlagsChange(e.target.value)}
            placeholder="e.g. -v --random-agent"
            className="w-full input-field font-mono text-sm h-[104px] resize-none"
            aria-describedby="custom-flags-help"
          />
          <p id="custom-flags-help" className="mt-2 text-xs text-[#6e6e73]">Appended verbatim. Review custom shell syntax before running the command.</p>
        </div>
      </div>
    </div>
  );
}
