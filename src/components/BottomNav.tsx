interface Props {
  activeView: 'board' | 'metrics' | 'filters'
  onChangeView: (v: 'board' | 'metrics' | 'filters') => void
  onOpenFilters: () => void
  hasActiveFilters: boolean
  leadCount: number
}

export function BottomNav({ activeView, onChangeView, onOpenFilters, hasActiveFilters, leadCount }: Props) {
  const items = [
    { key: 'board' as const, icon: '📋', label: 'Board' },
    { key: 'metrics' as const, icon: '📊', label: 'Metrics' },
    { key: 'filters' as const, icon: '🔍', label: 'Filters' },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-dark-800/95 backdrop-blur border-t border-dark-600 safe-area-bottom">
      <div className="flex items-stretch">
        {items.map(item => (
          <button
            key={item.key}
            onClick={() => {
              if (item.key === 'filters') {
                onOpenFilters()
              } else {
                onChangeView(item.key)
              }
            }}
            className={`flex-1 flex flex-col items-center justify-center py-2 min-h-[56px] transition relative ${
              activeView === item.key ? 'text-brand-blue' : 'text-dark-400'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="text-[10px] mt-0.5">{item.label}</span>
            {item.key === 'filters' && hasActiveFilters && (
              <span className="absolute top-1.5 right-1/2 translate-x-3 w-2 h-2 rounded-full bg-brand-orange" />
            )}
            {item.key === 'board' && (
              <span className="absolute top-1 right-1/2 translate-x-4 text-[9px] text-dark-400">{leadCount}</span>
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
