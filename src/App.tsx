import { useState, useMemo } from 'react'
import { sheets } from './lib/sheets'
import { SheetCard } from './components/SheetCard'
import { ViewerModal } from './components/ViewerModal'
import { InstallButton } from './components/InstallButton'

export default function App() {
  const [selectedSheet, setSelectedSheet] =
    useState<(typeof sheets)[number] | null>(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')

  const categories = useMemo(() => {
    const cats = sheets.map((s) => s.category).filter((c) => c !== '')
    return ['Tous', ...Array.from(new Set(cats))]
  }, [])

  const filtered = useMemo(() => {
    return sheets.filter((s) => {
      const matchCategory =
        category === '' || category === 'Tous' || s.category === category
      const matchSearch = s.title.toLowerCase().includes(search.toLowerCase())
      return matchCategory && matchSearch
    })
  }, [search, category])

  const partitionCount = sheets.filter(
    (sheet) => sheet.category === 'Partitions'
  ).length

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="bg-white border-b border-stone-200">
        <div className="flex max-w-6xl mx-auto px-6 py-6">
          <span className="w-20 text-6xl">🎵</span>
          <div className="">
            <h1 className="text-3xl font-bold text-stone-800"> SongBook</h1>
            <p className="text-stone-500 mt-1">
              {partitionCount} partition{partitionCount > 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <InstallButton />
      </header>

      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Rechercher une partition..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 rounded-lg border border-stone-300
                      focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat === 'Tous' ? '' : cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer
                  ${category === (cat === 'Tous' ? '' : cat)
                    ? 'bg-indigo-500 text-white'
                    : 'bg-white text-stone-600 border border-indigo-300 hover:bg-indigo-100'
                  }`}
              >
                {cat === '' || cat === 'Tous' ? 'Tous' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 pb-8">
        {filtered.length === 0 ? (
          <p className="text-stone-400 text-center py-12">
            Aucune partition trouvée.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((sheet) => (
              <SheetCard
                key={`${sheet.category}-${sheet.title}`}
                title={sheet.title}
                category={sheet.category}
                onClick={() => setSelectedSheet(sheet)}
              />
            ))}
          </div>
        )}
      </main>

      <ViewerModal
        title={selectedSheet?.title ?? ''}
        pages={selectedSheet?.pages ?? []}
        onClose={() => setSelectedSheet(null)}
      />
    </div>
  )
}
