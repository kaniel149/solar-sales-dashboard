import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { Lead } from '../types'

const tierColors = { 1: 'bg-red-500/20 text-red-400', 2: 'bg-yellow-500/20 text-yellow-400', 3: 'bg-gray-500/20 text-gray-400' }

export function LeadCard({ lead, onClick, isDragging }: { lead: Lead; onClick: () => void; isDragging?: boolean }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id: lead.id })
  const style = transform ? { transform: CSS.Translate.toString(transform) } : undefined

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      onClick={onClick}
      className={`bg-dark-700 rounded-lg p-3 cursor-pointer border border-dark-600 hover:border-dark-400 transition-all group min-h-[44px] touch-manipulation ${
        isDragging ? 'opacity-90 shadow-2xl ring-2 ring-brand-blue scale-105' : ''
      }`}
      dir="rtl"
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-dark-500 flex items-center justify-center text-xs font-bold text-brand-blue flex-shrink-0">
            {lead.company[0]}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white truncate">{lead.company}</div>
            <div className="text-[10px] text-dark-400">{lead.companyEn}</div>
          </div>
        </div>
        <span className={`text-[10px] px-1.5 py-0.5 rounded-full flex-shrink-0 ${tierColors[lead.tier]}`}>
          T{lead.tier}
        </span>
      </div>
      <div className="flex flex-wrap gap-1 mb-1.5">
        <span className="text-[10px] bg-dark-500 text-gray-300 px-1.5 py-0.5 rounded">{lead.category}</span>
        <span className="text-[10px] bg-dark-500 text-gray-300 px-1.5 py-0.5 rounded">{lead.mwp} MWp</span>
      </div>
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-dark-400">{lead.operator}</span>
        <span className="text-brand-green font-medium">₪{(lead.estimatedValue / 1000).toFixed(0)}K</span>
      </div>
    </div>
  )
}
