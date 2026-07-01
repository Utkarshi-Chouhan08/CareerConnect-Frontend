function Loader() {
  return (
    <div className="flex w-full items-center justify-center p-8" role="status" aria-live="polite">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      <span className="sr-only">Loading...</span>
    </div>
  )
}

export default Loader
