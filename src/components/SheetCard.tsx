interface SheetCardProps {
  title: string
  category: string
  onClick: () => void
}

export function SheetCard({
  title,
  category,
  onClick,
}: SheetCardProps) {
  const isAccords = category.toLowerCase() === 'accords'

  return (
    <button
      onClick={onClick}
      className="group text-left bg-white rounded-xl border border-stone-200 p-6
        hover:shadow-lg hover:border-stone-300 transition-all
        duration-200 cursor-pointer w-full"
    >
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-12 h-16 rounded-lg
          flex items-center justify-center text-3xl
          transition-colors
          ${isAccords
            ? 'bg-amber-50 group-hover:bg-amber-100'
            : 'bg-stone-100 group-hover:bg-amber-50'
          }`}
        >
          {isAccords ? '🎸' : '🎼'}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-stone-800 truncate">
            {title}
          </h3>

          <span className="inline-block mt-2 text-xs px-2 py-1
            rounded-full bg-stone-100 text-stone-500">
            {category}
          </span>
        </div>
      </div>
    </button>
  )
}