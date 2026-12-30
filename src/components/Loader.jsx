const Loader = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center w-full py-12"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-red-200 border-t-[#ff2625]" />
      <span className="sr-only">Loading...</span>
    </div>
  )
}

export default Loader
