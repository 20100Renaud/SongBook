interface SheetCardProps {
  title: string
  category: string
  active: boolean
  onClick: () => void
}

export function SheetCard({
  title,
  category,
  active,
  onClick,
}: SheetCardProps) {
  const isAccords = category.toLowerCase() === 'accords'
  const [artist, songTitle] = title.split(' - ')

  return (
    <button
      onClick={onClick}
      className={`group text-left rounded-xl border p-2
        transition-all duration-200 cursor-pointer w-full
        hover:shadow-lg
        ${isAccords
          ? active
            ? 'bg-red-50 border-red-400 hover:border-red-500'
            : 'bg-white border-red-200 hover:border-red-300'
          : active
            ? 'bg-blue-50 border-blue-400 hover:border-blue-500'
            : 'bg-white border-blue-200 hover:border-blue-300'
        }`}
    >
      <div className="flex items-start gap-4">
        {/* Icône */}
        <div
          className={`flex-shrink-0 w-12 h-12 rounded-lg
            flex items-center justify-center text-3xl
            transition-colors
            ${isAccords
              ? 'bg-red-100 group-hover:bg-red-200'
              : 'bg-blue-100 group-hover:bg-blue-200'
            }`}
        >
          {isAccords ? '🎶' : '📜'}
        </div>

        {/* Titre et artiste */}
        <div className="flex-1 flex flex-col justify-between min-w-0 self-stretch">
          <h3 className="font-semibold text-stone-800 truncate">
            {songTitle || category}
          </h3>

          {artist && (
            <p className="text-sm text-stone-500 truncate">
              {artist}
            </p>
          )}
        </div>

        {/* Badge catégorie */}
        <span
          className={`flex-shrink-0 text-xs px-2 py-1 rounded-full
            transition-colors
            ${isAccords
              ? 'bg-red-100 text-red-700 group-hover:bg-red-200'
              : 'bg-blue-100 text-blue-700 group-hover:bg-blue-200'
            }`}
        >
          {category}
        </span>
      </div>
    </button>
  )
}