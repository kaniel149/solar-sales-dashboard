import { useState, useEffect, useMemo } from 'react'
import { DndContext, DragEndEvent, DragStartEvent, DragOverlay, PointerSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core'
import { Lead, Stage, STAGES } from './types'
import { getInitialLeads, saveLeads } from './data'
import { KanbanColumn } from './components/KanbanColumn'
import { LeadCard } from './components/LeadCard'
import { DetailPanel } from './components/DetailPanel'
import { MetricsBar } from './components/MetricsBar'
import { Filters } from './components/Filters'
import { BottomNav } from './components/BottomNav'

export default function App() {
  const [leads, setLeads] = useState<Lead[]>(getInitialLeads)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [activeId, setActiveId] = useState<number | null>(null)
  const [search, setSearch] = useState('')
  const [filterTier, setFilterTier] = useState<number | null>(null)
  const [filterCategory, setFilterCategory] = useState<string | null>(null)
  const [filterStage, setFilterStage] = useState<Stage | null>(null)
  const [mobileView, setMobileView] = useState<'board' | 'metrics' | 'filters'>('board')
  const [filtersOpen, setFiltersOpen] = useState(false)

  useEffect(() => { saveLeads(leads) }, [leads])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
  )

  const filtered = useMemo(() => {
    return leads.filter(l => {
      if (search && !l.company.includes(search) && !l.companyEn.toLowerCase().includes(search.toLowerCase()) && !l.notes.includes(search)) return false
      if (filterTier && l.tier !== filterTier) return false
      if (filterCategory && l.category !== filterCategory) return false
      if (filterStage && l.stage !== filterStage) return false
      return true
    })
  }, [leads, search, filterTier, filterCategory, filterStage])

  const categories = useMemo(() => [...new Set(leads.map(l => l.category))].sort(), [leads])

  const hasActiveFilters = !!(search || filterTier || filterCategory || filterStage)

  function handleDragStart(e: DragStartEvent) {
    setActiveId(e.active.id as number)
  }

  function handleDragEnd(e: DragEndEvent) {
    setActiveId(null)
    const { active, over } = e
    if (!over) return
    const stage = over.id as Stage
    if (!STAGES.find(s => s.key === stage)) return
    setLeads(prev => prev.map(l => l.id === active.id ? { ...l, stage } : l))
  }

  function updateLead(updated: Lead) {
    setLeads(prev => prev.map(l => l.id === updated.id ? updated : l))
    setSelectedLead(updated)
  }

  function clearFilters() {
    setSearch(''); setFilterTier(null); setFilterCategory(null); setFilterStage(null)
  }

  const activeLead = activeId ? leads.find(l => l.id === activeId) : null

  return (
    <div className="min-h-screen bg-dark-900 pb-16 md:pb-0">
      <header className="sticky top-0 z-30 bg-dark-800/95 backdrop-blur border-b border-dark-600">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-blue flex items-center justify-center">
              <span className="text-sm font-bold">☀️</span>
            </div>
            <h1 className="text-lg font-bold text-white hidden sm:block">Solar OS</h1>
            <span className="text-dark-400 hidden sm:inline">|</span>
            <span className="text-sm text-gray-400 hidden sm:inline">Sales Pipeline</span>
          </div>
          <div className="flex items-center gap-2">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`md:hidden text-xs px-2.5 py-1.5 rounded-lg transition flex items-center gap-1 ${
                filtersOpen ? 'bg-brand-blue text-white' : 'bg-dark-600 text-dark-400 hover:text-white'
              }`}
            >
              🔍 סינון
              {hasActiveFilters && <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />}
            </button>
            <button
              onClick={() => { localStorage.removeItem('solar-leads'); setLeads(getInitialLeads()); }}
              className="text-xs text-dark-400 hover:text-white transition px-2 py-1 rounded hover:bg-dark-600"
            >
              איפוס
            </button>
          </div>
        </div>
        {/* Metrics: always visible on desktop, toggled on mobile via bottom nav */}
        <div className="hidden md:block">
          <MetricsBar leads={leads} />
        </div>
        {mobileView === 'metrics' && (
          <div className="md:hidden">
            <MetricsBar leads={leads} vertical />
          </div>
        )}
        {/* Filters: always visible on desktop */}
        <div className="hidden md:block">
          <Filters
            search={search} onSearch={setSearch}
            filterTier={filterTier} onFilterTier={setFilterTier}
            filterCategory={filterCategory} onFilterCategory={setFilterCategory}
            filterStage={filterStage} onFilterStage={setFilterStage}
            categories={categories}
          />
        </div>
      </header>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex flex-col">
          <div className="flex-1 bg-black/50" onClick={() => setFiltersOpen(false)} />
          <div className="bg-dark-800 border-t border-dark-600 rounded-t-2xl p-4 space-y-3 animate-slide-up">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold text-white">סינון</h3>
              <div className="flex gap-2">
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="text-xs text-brand-orange">נקה הכל</button>
                )}
                <button onClick={() => setFiltersOpen(false)} className="w-8 h-8 rounded-lg bg-dark-600 flex items-center justify-center text-white">✕</button>
              </div>
            </div>
            <Filters
              search={search} onSearch={setSearch}
              filterTier={filterTier} onFilterTier={setFilterTier}
              filterCategory={filterCategory} onFilterCategory={setFilterCategory}
              filterStage={filterStage} onFilterStage={setFilterStage}
              categories={categories}
              vertical
            />
          </div>
        </div>
      )}

      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex gap-3 p-4 overflow-x-auto min-h-[calc(100vh-180px)] snap-x snap-mandatory md:snap-none" style={{ direction: 'ltr' }}>
          {STAGES.map(stage => (
            <KanbanColumn
              key={stage.key}
              stage={stage}
              leads={filtered.filter(l => l.stage === stage.key)}
              onSelectLead={setSelectedLead}
            />
          ))}
        </div>
        <DragOverlay>
          {activeLead ? <LeadCard lead={activeLead} onClick={() => {}} isDragging /> : null}
        </DragOverlay>
      </DndContext>

      {selectedLead && (
        <DetailPanel
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdate={updateLead}
        />
      )}

      {/* Mobile bottom navigation */}
      <BottomNav
        activeView={mobileView}
        onChangeView={setMobileView}
        onOpenFilters={() => setFiltersOpen(true)}
        hasActiveFilters={hasActiveFilters}
        leadCount={filtered.length}
      />
    </div>
  )
}
