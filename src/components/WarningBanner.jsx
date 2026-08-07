export default function WarningBanner({ warnings }) {
  if (warnings.length === 0) return null;

  const hasError = warnings.some((warning) => !warning.startsWith('Tip:'));

  return (
    <div role={hasError ? 'alert' : 'status'} className={`rounded-lg border p-4 ${
      hasError
        ? 'border-red-300 bg-red-50 text-red-900'
        : 'border-amber-300 bg-amber-50 text-amber-950'
    }`}>
      <div className="flex items-start">
        <span className="text-xl mr-2">⚠️</span>
        <div className="flex-1">
          <p className="font-semibold mb-2">
            {hasError ? 'Validation Errors' : 'Warnings'}
          </p>
          <ul className="text-sm space-y-1">
            {warnings.map((warning, idx) => (
              <li key={idx}>• {warning}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
