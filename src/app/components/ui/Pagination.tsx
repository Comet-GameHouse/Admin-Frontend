import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Button from './Button'
import cn from '@lib/cn'

export type PaginationProps = {
  /** Current page number (1-indexed) */
  currentPage: number
  /** Total number of pages */
  totalPages: number
  /** Total number of items */
  totalItems?: number
  /** Number of items per page */
  itemsPerPage?: number
  /** Callback when page changes */
  onPageChange: (page: number) => void
  /** Callback when items per page changes */
  onItemsPerPageChange?: (itemsPerPage: number) => void
  /** Available items per page options */
  itemsPerPageOptions?: number[]
  /** Show first/last page buttons */
  showFirstLast?: boolean
  /** Show items per page selector */
  showItemsPerPage?: boolean
  /** Maximum number of page buttons to show */
  maxVisiblePages?: number
  /** Custom className */
  className?: string
  /** Show page info text */
  showInfo?: boolean
  /** Disable pagination */
  disabled?: boolean
}

/**
 * Pagination Component
 * A flexible pagination component with page navigation and optional items per page selector
 */
function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  itemsPerPageOptions = [10, 20, 50, 100],
  showFirstLast = true,
  showItemsPerPage = false,
  maxVisiblePages = 7,
  className,
  showInfo = false,
  disabled = false,
}: PaginationProps) {
  // Calculate visible page range
  const getVisiblePages = () => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const half = Math.floor(maxVisiblePages / 2)
    let start = Math.max(1, currentPage - half)
    let end = Math.min(totalPages, start + maxVisiblePages - 1)

    // Adjust start if we're near the end
    if (end - start < maxVisiblePages - 1) {
      start = Math.max(1, end - maxVisiblePages + 1)
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  }

  const visiblePages = getVisiblePages()
  const isFirstPage = currentPage === 1
  const isLastPage = currentPage === totalPages

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage && !disabled) {
      onPageChange(page)
    }
  }

  const handleItemsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newItemsPerPage = parseInt(e.target.value, 10)
    if (onItemsPerPageChange) {
      onItemsPerPageChange(newItemsPerPage)
    }
  }

  // Calculate display info
  const startItem = totalItems ? (currentPage - 1) * (itemsPerPage || 10) + 1 : undefined
  const endItem = totalItems
    ? Math.min(currentPage * (itemsPerPage || 10), totalItems)
    : undefined

  if (totalPages <= 1 && !showItemsPerPage) {
    return null
  }

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {/* Items per page selector */}
      {showItemsPerPage && onItemsPerPageChange && (
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <span>Items per page:</span>
          <div className="relative flex items-center overflow-hidden rounded-lg border border-slate-700 bg-slate-900 transition duration-200 focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/50">
            <select
              value={itemsPerPage}
              onChange={handleItemsPerPageChange}
              disabled={disabled}
              className="relative z-10 h-10 w-full cursor-pointer appearance-none bg-transparent pl-4 pr-10 text-sm text-slate-100 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {itemsPerPageOptions.map((option) => (
                <option key={option} value={option} className="bg-slate-900">
                  {option}
                </option>
              ))}
            </select>
            <FontAwesomeIcon
              icon="chevron-down"
              className="pointer-events-none absolute right-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>
      )}

      {/* Page info */}
      {showInfo && totalItems !== undefined && (
        <div className="text-sm text-slate-400">
          Showing {startItem} to {endItem} of {totalItems} items
        </div>
      )}

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          {/* First page button */}
          {showFirstLast && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(1)}
              disabled={isFirstPage || disabled}
              aria-label="First page"
            >
              <FontAwesomeIcon icon="angles-left" className="h-3 w-3" />
            </Button>
          )}

          {/* Previous page button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={isFirstPage || disabled}
            aria-label="Previous page"
          >
            <FontAwesomeIcon icon="chevron-left" className="h-3 w-3" />
          </Button>

          {/* Page number buttons */}
          <div className="flex items-center gap-1">
            {visiblePages[0] > 1 && (
              <>
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={disabled}
                  className={cn(
                    'h-8 min-w-[2rem] rounded-lg border border-slate-700 bg-slate-800 px-3 text-sm font-medium text-slate-300 transition-all duration-150',
                    !disabled && 'hover:border-cyan-500 hover:bg-slate-700 hover:text-cyan-100',
                    disabled && 'cursor-not-allowed opacity-50',
                  )}
                  aria-label="Page 1"
                >
                  1
                </button>
                {visiblePages[0] > 2 && <span className="px-2 text-slate-500">...</span>}
              </>
            )}

            {visiblePages.map((page) => {
              const isActive = page === currentPage
              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  disabled={disabled}
                  className={cn(
                    'h-8 min-w-[2rem] rounded-lg border px-3 text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'border-cyan-500 bg-cyan-500/20 text-cyan-100'
                      : 'border-slate-700 bg-slate-800 text-slate-300',
                    !isActive && !disabled && 'hover:border-cyan-500 hover:bg-slate-700 hover:text-cyan-100',
                    disabled && 'cursor-not-allowed opacity-50',
                  )}
                  aria-label={`Page ${page}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {page}
                </button>
              )
            })}

            {visiblePages[visiblePages.length - 1] < totalPages && (
              <>
                {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
                  <span className="px-2 text-slate-500">...</span>
                )}
                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={disabled}
                  className={cn(
                    'h-8 min-w-[2rem] rounded-lg border border-slate-700 bg-slate-800 px-3 text-sm font-medium text-slate-300 transition-all duration-150',
                    !disabled && 'hover:border-cyan-500 hover:bg-slate-700 hover:text-cyan-100',
                    disabled && 'cursor-not-allowed opacity-50',
                  )}
                  aria-label={`Page ${totalPages}`}
                >
                  {totalPages}
                </button>
              </>
            )}
          </div>

          {/* Next page button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={isLastPage || disabled}
            aria-label="Next page"
          >
            <FontAwesomeIcon icon="chevron-right" className="h-3 w-3" />
          </Button>

          {/* Last page button */}
          {showFirstLast && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(totalPages)}
              disabled={isLastPage || disabled}
              aria-label="Last page"
            >
              <FontAwesomeIcon icon="angles-right" className="h-3 w-3" />
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

export default Pagination

