import { useEffect, useRef } from 'react'
import { Viewer } from '@react-pdf-viewer/core'
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout'
import '@react-pdf-viewer/core/lib/styles/index.css'
import '@react-pdf-viewer/default-layout/lib/styles/index.css'

interface PdfViewerModalProps {
  fileUrl: string | null
  onClose: () => void
}

export function PdfViewerModal({ fileUrl, onClose }: PdfViewerModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const defaultLayoutPluginInstance = defaultLayoutPlugin()

  useEffect(() => {
    if (fileUrl) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [fileUrl])

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onClose])

  if (!fileUrl) return null

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60
          backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === modalRef.current) onClose()
      }}
    >
      <div className="
        bg-white rounded-2xl shadow-2xl w-full
        max-h-[98vh] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
          <h2 className="text-lg font-semibold text-stone-800">
            {fileUrl.split('/').pop()?.replace('.pdf', '')}
          </h2>
          <button
            onClick={onClose}
            className="
              w-8 h-8 flex items-center justify-center rounded-lg
              text-stone-400 hover:text-stone-700 hover:bg-stone-100
              transition-colors"
          >
            ✕
          </button>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 overflow-auto bg-stone-100">
          <Viewer
            fileUrl={fileUrl}
            plugins={[defaultLayoutPluginInstance]}
          />
        </div>
      </div>
    </div>
  )
}
