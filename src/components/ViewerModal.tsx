
import { useEffect, useState } from 'react'

interface ImageViewerModalProps {
  title: string
  pages: string[]
  onClose: () => void
}

export function ViewerModal({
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

    const previousOverflow = document.body.style.overflow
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
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [pages, onClose])

  if (pages.length === 0) return null

  const hasMultiplePages = pages.length > 1

  return (
    <div
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
      onClick={onClose}
    >
      {/* Document */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        onClick={e => e.stopPropagation()}
      >
        <img
          key={pages[currentPage]}
          src={pages[currentPage]}
          alt={`${title} - page ${currentPage + 1}`}
          className="block w-auto h-auto max-w-full max-h-full object-contain"
        />
      </div>

      {/* Fermeture */}
      <button
        onClick={onClose}
        aria-label="Fermer"
        className="absolute top-4 right-4 z-20
          w-11 h-11 flex items-center justify-center
          rounded-full bg-black/50 text-white
          text-2xl hover:bg-black/75 transition-colors cursor-pointer"
      >
        ✕
      </button>

      {/* Navigation : uniquement si plusieurs pages */}
      {hasMultiplePages && (
        <div
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20
            flex items-center gap-5 px-4 py-2
            rounded-full bg-black/70 text-white backdrop-blur-sm"
          onClick={e => e.stopPropagation()}
        >
          <button
            onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
            disabled={currentPage === 0}
            aria-label="Page précédente"
            className="text-xl px-2 disabled:opacity-30"
          >
            ←
          </button>

          <span className="text-sm tabular-nums whitespace-nowrap">
            {currentPage + 1} / {pages.length}
          </span>

          <button
            onClick={() => setCurrentPage(p =>
              Math.min(pages.length - 1, p + 1)
            )}
            disabled={currentPage === pages.length - 1}
            aria-label="Page suivante"
            className="text-xl px-2 disabled:opacity-30"
          >
            →
          </button>
        </div>
      )}
    </div>
  )
}
