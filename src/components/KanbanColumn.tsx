import { useDroppable } from '@dnd-kit/core'
import { Lead } from '../types'
import { LeadCard } from './LeadCard'

interface Props {
  stage: { key: string; label: string; emoji: string; color: string }
  leads: Lead[]
  onSelectLead: (l: Lead) => void
}

export function KanbanColumn({ stage, leads, onSelectLead }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.key })

  return (
    <div
      ref={setNodeRef}
      className={`flex-shrink-0 w-[85vw] sm:w-[300px] snap-center flex flex-col rounded-xl transition-colors ${
        isOver ? 'bg-dark-600/50 ring-2 ring-brand-blue/30' : 'bg-dark-800/50'
      }`}
    >
      <div className="px-3 py-2.5 flex items-center justify-between border-b border-dark-700">
        <div className="flex items-center gap-2">
          <span className="text-sm">{stage.emoji}</span>
          <span className="text-sm font-semibold text-gray-200" style={{ direction: 'rtl' }}>{stage.label.split(' ')[0]}</span>
        </div>
        <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: stage.color + '22', color: stage.color }}>
          {leads.length}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-2 kanban-col max-h-[calc(100vh-280px)]">
        {leads.map(lead => (
          <LeadCard key={lead.id} lead={lead} onClick={() => onSelectLead(lead)} />
        ))}
        {leads.length === 0 && (
          <div className="text-center py-8 text-dark-400 text-xs">גרור לידים לכאן</div>
        )}
      </div>
    </div>
  )
}
