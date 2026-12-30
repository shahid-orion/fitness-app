import { ChevronLeft, ChevronRight } from 'lucide-react'

const buildPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const pages = [1]
  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)

  if (start > 2) pages.push('...')
  for (let i = start; i <= end; i += 1) pages.push(i)
  if (end < totalPages - 1) pages.push('...')
  pages.push(totalPages)

  return pages
}

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null

  const pages = buildPageNumbers(currentPage, totalPages)

  return (
    <nav
      aria-label="Exercise pagination"
      className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white text-[#3a1212] hover:border-[#ff2625] hover:text-[#ff2625] disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {pages.map((page, idx) =>
        page === '...' ? (
          <span
            key={`ellipsis-${idx}`}
            className="px-2 text-gray-400 select-none"
          >
            &hellip;
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={currentPage === page ? 'page' : undefined}
            className={`h-10 min-w-[2.5rem] px-3 rounded-lg text-sm font-semibold transition cursor-pointer ${
              currentPage === page
                ? 'bg-[#ff2625] text-white shadow-sm'
                : 'border border-gray-300 bg-white text-[#3a1212] hover:border-[#ff2625] hover:text-[#ff2625]'
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white text-[#3a1212] hover:border-[#ff2625] hover:text-[#ff2625] disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </nav>
  )
}

export default Pagination
