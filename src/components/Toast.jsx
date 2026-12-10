export function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      id="toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-full bg-midnight-navy text-pure-white shadow-xl font-body text-body-md"
    >
      {message}
    </div>
  );
}
