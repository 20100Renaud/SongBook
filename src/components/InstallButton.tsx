import { useState, useEffect } from 'react'
import { Download } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => void
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function InstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setShowButton(true)
    }

    window.addEventListener('beforeinstallprompt', handler)

    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleClick = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      setShowButton(false)
    }
    setDeferredPrompt(null)
  }

  if (!showButton) return null

  return (
    <button
  onClick={handleClick}
  className="fixed top-6 right-6 z-50 flex items-center gap-2
            bg-indigo-500 text-white px-6 py-3 rounded-full
            shadow-lg font-semibold hover:bg-indigo-600
            transition-colors"
>
  <Download size={20} />
  Installer l'app
</button>
  )
}
