import { useState, useEffect } from 'react'
import { Download } from "lucide-react";


interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function InstallButton() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null)

  const [platform, setPlatform] = useState<'ios' | 'android' | 'other'>('other')
  const [installed, setInstalled] = useState(false)
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => {
    const ua = navigator.userAgent

    const isIOS =
      /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

    const isAndroid = /Android/i.test(ua)

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      ('standalone' in navigator && navigator.standalone === true)

    setPlatform(isIOS ? 'ios' : isAndroid ? 'android' : 'other')
    setInstalled(standalone)

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault()
      setDeferredPrompt(event as BeforeInstallPromptEvent)
    }

    const handleInstalled = () => {
      setInstalled(true)
      setDeferredPrompt(null)
      setShowHelp(false)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    window.addEventListener('appinstalled', handleInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  const handleClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice

      if (outcome === 'accepted') {
        setInstalled(true)
      }

      setDeferredPrompt(null)
      return
    }

    setShowHelp(value => !value)
  }

  if (installed) return null

  // Sur les autres navigateurs, on conserve le bouton
  // uniquement lorsque le navigateur propose l'installation.
  if (platform === 'other' && !deferredPrompt) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {showHelp && (
        <div className="bg-white rounded-xl shadow-xl border
          border-stone-200 p-4 max-w-xs text-sm text-stone-700">

          <p className="font-semibold mb-2">
            Installer SongBook
          </p>

          {platform === 'ios' ? (
            <p>
              1. Appuie sur le bouton <strong>Partager</strong>
              {' '}dans Safari (le carré avec une flèche vers le haut).
              <br /><br />
              2. Sélectionne <strong>Sur l'écran d'accueil</strong>.
              <br /><br />
              3. Appuie sur <strong>Ajouter</strong>.
            </p>
          ) : (
            <p>
              Dans le menu de ton navigateur (⋮), sélectionne
              <strong> Installer l'application </strong>
              ou <strong> Ajouter à l'écran d'accueil </strong>.
            </p>
          )}
        </div>
      )}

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
    </div>
  )
}


