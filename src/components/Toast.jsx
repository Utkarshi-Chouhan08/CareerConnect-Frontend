function Toast({ message, type = 'success', onClose }) {
  if (!message) return null

  const styles =
    type === 'error'
      ? 'border-red-200 bg-red-50 text-red-800'
      : 'border-emerald-200 bg-emerald-50 text-emerald-800'

  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={`fixed right-4 top-4 z-50 flex max-w-sm items-start gap-4 rounded-xl border px-4 py-3 shadow-lg ${styles}`}
    >
      <p className="text-sm font-medium">{message}</p>
      <button type="button" onClick={onClose} aria-label="Close notification" className="text-lg leading-none opacity-70 hover:opacity-100">
        ×
      </button>
    </div>
  )
}

export default Toast
