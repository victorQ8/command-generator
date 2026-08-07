export default function Toast({ show, message }) {
  if (!show) return null;

  return (
    <div className="fixed right-4 top-4 z-[60] rounded-lg bg-[#1d1d1f] px-6 py-3 text-white shadow-lg" role="status" aria-live="polite">
      {message}
    </div>
  );
}
