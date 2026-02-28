import { Stage, STAGES } from '../types'

interface Props {
  search: string; onSearch: (v: string) => void
  filterTier: number | null; onFilterTier: (v: number | null) => void
  filterCategory: string | null; onFilterCategory: (v: string | null) => void
  filterStage: Stage | null; onFilterStage: (v: Stage | null) => void
  categories: string[]
  vertical?: boolean
}

export function Filters({ search, onSearch, filterTier, onFilterTier, filterCategory, onFilterCategory, filterStage, onFilterStage, categories, vertical }: Props) {
  const sel = "bg-dark-600 text-sm rounded-lg px-3 py-2.5 text-white border border-dark-500 focus:border-brand-blue outline-none min-h-[44px]"

  if (vertical) {
    return (
      <div className="space-y-2" dir="rtl">
        <input
          type="text"
          placeholder="🔍 חיפוש..."
          value={search}
          onChange={e => onSearch(e.target.value)}
          className={`${sel} w-full`}
        />
        <select value={filterTier ?? ''} onChange={e => onFilterTier(e.target.value ? Number(e.target.value) : null)} className={`${sel} w-full`}>
          <option value="">כל הטיירים</option>
          <option value="1">Tier 1</option>
          <option value="2">Tier 2</option>
          <option value="3">Tier 3</option>
        </select>
        <select value={filterCategory ?? ''} onChange={e => onFilterCategory(e.target.value || null)} className={`${sel} w-full`}>
          <option value="">כל הקטגוריות</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={filterStage ?? ''} onChange={e => onFilterStage((e.target.value || null) as Stage | null)} className={`${sel} w-full`}>
          <option value="">כל השלבים</option>
          {STAGES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
        </select>
      </div>
    )
  }

  return (
    <div className="px-4 py-2 flex flex-wrap gap-2 border-b border-dark-700">
      <input
        type="text"
        placeholder="🔍 חיפוש..."
        value={search}
        onChange={e => onSearch(e.target.value)}
        className={`${sel} flex-1 min-w-[120px]`}
      />
      <select value={filterTier ?? ''} onChange={e => onFilterTier(e.target.value ? Number(e.target.value) : null)} className={sel}>
        <option value="">כל הטיירים</option>
        <option value="1">Tier 1</option>
        <option value="2">Tier 2</option>
        <option value="3">Tier 3</option>
      </select>
      <select value={filterCategory ?? ''} onChange={e => onFilterCategory(e.target.value || null)} className={sel}>
        <option value="">כל הקטגוריות</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select value={filterStage ?? ''} onChange={e => onFilterStage((e.target.value || null) as Stage | null)} className={sel}>
        <option value="">כל השלבים</option>
        {STAGES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
      </select>
    </div>
  )
}
