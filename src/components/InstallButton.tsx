
import { useState, useEffect } from 'react'
import {
  Download,
  SquareArrowUpExit,
  X,
  Share2,
  Copy,
  Check,
} from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

type Platform = 'ios' | 'android' | 'other'

function detectPlatform(): Platform {
  if (typeof navigator === 'undefined') return 'other'

  const ua = navigator.userAgent

  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

  const isAndroid = /Android/i.test(ua)

  return isIOS ? 'ios' : isAndroid ? 'android' : 'other'
}

function detectInstalled(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false
  }

  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    ('standalone' in navigator && navigator.standalone === true)
  )
}

export function InstallButton() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null)

  const [platform] = useState<Platform>(detectPlatform)

  const [installed, setInstalled] = useState(detectInstalled)

  const [showHelp, setShowHelp] = useState(false)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  useEffect(() => {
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
    if (installed) {
      setCopied(false)
      setCopyError(false)
      setShowHelp(true)
      return
    }

    if (deferredPrompt) {
      await deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice

      if (outcome === 'accepted') {
        setInstalled(true)
      }

      setDeferredPrompt(null)
      return
    }

    setShowHelp(true)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setCopyError(false)
    } catch {
      setCopyError(true)
      setCopied(false)
    }
  }

  if (platform === 'other' && !deferredPrompt && !installed) {
    return null
  }

  const TEST_INSTALLED = false

  return (
    <>
      {/* Bouton Installer / Partager */}
      <button
        onClick={handleClick}
        className="absolute top-4 right-6 z-40
          flex items-center gap-2
          bg-indigo-500 text-white px-5 py-3 rounded-full
          shadow-lg font-semibold hover:bg-indigo-600
          transition-colors cursor-pointer"
      >
        {(installed || TEST_INSTALLED) ? (
          <>
            <Share2 size={20} />
            Partager
          </>
        ) : (
          <>
            <Download size={20} />
            Installer l'app
          </>
        )}
      </button>

      {/* Overlay et notice */}
      {showHelp && (
        <div className="fixed inset-0 z-50
          flex items-center justify-center
          bg-stone-900/20 backdrop-blur-sm p-4">

          <div className="relative bg-white rounded-xl shadow-xl
            border border-stone-200 p-6 max-w-xs w-full
            text-sm text-stone-700">

            {/* Croix de fermeture */}
            <button
              onClick={() => setShowHelp(false)}
              className="absolute top-3 right-3
                text-stone-400 hover:text-stone-800
                transition-colors cursor-pointer"
              aria-label="Fermer"
              title="Fermer"
            >
              <X size={20} />
            </button>

            {(installed || TEST_INSTALLED) ? (
              <>
                <p className="font-semibold text-base mb-3 pr-6">
                  Partager SongBook
                </p>

                <p className="mb-5">
                  Faire découvrir SongBook en partageant
                  le lien de l'application.
                </p>

                <button
                  onClick={handleCopy}
                  className="w-full flex items-center justify-center
                    gap-2 bg-indigo-500 text-white px-4 py-3
                    rounded-lg font-semibold hover:bg-indigo-600
                    transition-colors cursor-pointer"
                >
                  <span
                    key={copied ? 'success' : 'copy'}
                    className="inline-flex items-center gap-2
                      animate-copy-feedback"
                  >
                    {copied ? (
                      <>
                        <Check size={18} />
                        Lien copié !
                      </>
                    ) : (
                      <>
                        <Copy size={18} />
                        Copier le lien
                      </>
                    )}
                  </span>
                </button>

                {copyError && (
                  <p className="text-red-500 text-xs mt-3">
                    Impossible de copier le lien.
                    Vérifiez les autorisations du navigateur.
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="font-semibold text-base mb-4 pr-6">
                  Installer SongBook
                </p>

                {platform === 'ios' ? (
                  <p>
                    Sur iPhone et iPad, ouvrir SongBook dans Safari
                    pour pouvoir l'installer.

                    <br /><br />

                    1. Appuyer sur le bouton
                    {' '}
                    <SquareArrowUpExit size={18} className="inline" />
                    {' '}dans Safari.

                    <br /><br />

                    2. Sélectionner
                    {' '}
                    <strong>Sur l'écran d'accueil</strong>.

                    <br /><br />

                    3. Appuyer sur <strong>Ajouter</strong>.
                  </p>
                ) : (
                  <p>
                    Dans le menu du navigateur (⋮), sélectionner
                    <strong> Installer l'application </strong>
                    ou <strong> Ajouter à l'écran d'accueil </strong>.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
