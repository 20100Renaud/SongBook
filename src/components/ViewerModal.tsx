import { useEffect, useState } from 'react'

interface ImageViewerModalProps {
  title: string
  pages: string[]
  onClose: () => void
}

export function ImageViewerModal({
  title,
  pages,
  onClose,
}: ImageViewerModalProps) {
  const [currentPage, setCurrentPage] = useState(0)

  useEffect(() => {
    setCurrentPage(0)
  }, [pages])

  useEffect(() => {
    if (pages.length === 0) return

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()

      if (e.key === 'ArrowRight') {
        setCurrentPage(page => Math.min(page + 1, pages.length - 1))
      }

      if (e.key === 'ArrowLeft') {
        setCurrentPage(page => Math.max(page - 1, 0))
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [pages, onClose])

  if (pages.length === 0) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center
        bg-black/80 backdrop-blur-sm p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-5xl
          h-[96vh] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3
          border-b border-stone-200 gap-3">

          <h2 className="text-base font-semibold text-stone-800 truncate">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="flex-shrink-0 w-9 h-9 rounded-lg
              text-stone-500 hover:bg-stone-100"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {/* Image */}
        <div className="flex-1 min-h-0 overflow-auto bg-stone-100
          flex items-center justify-center p-2">

          <img
            key={pages[currentPage]}
            src={pages[currentPage]}
            alt={`${title} - page ${currentPage + 1}`}
            className="max-w-full max-h-full object-contain"
          />
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6
          px-4 py-3 border-t border-stone-200">

          <button
            onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            className="px-4 py-2 rounded-lg bg-stone-100
              hover:bg-stone-200 disabled:opacity-30
              disabled:cursor-not-allowed"
          >
            ← Précédent
          </button>

          <span className="text-sm text-stone-600 tabular-nums">
            {currentPage + 1} / {pages.length}
          </span>

          <button
            onClick={() => setCurrentPage(p =>
              Math.min(pages.length - 1, p + 1)
            )}
            disabled={currentPage === pages.length - 1}
            className="px-4 py-2 rounded-lg bg-stone-100
              hover:bg-stone-200 disabled:opacity-30
              disabled:cursor-not-allowed"
          >
            Suivant →
          </button>
        </div>
      </div>
    </div>
  )
}