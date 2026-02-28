import { Lead, STAGES } from '../types'

export function MetricsBar({ leads, vertical }: { leads: Lead[]; vertical?: boolean }) {
  const totalValue = leads.reduce((s, l) => s + l.estimatedValue, 0)
  const stageCounts = STAGES.map(s => ({
    ...s,
    count: leads.filter(l => l.stage === s.key).length
  }))
  const contacted = leads.filter(l => l.stage !== 'cold').length
  const signed = leads.filter(l => l.stage === 'signed').length
  const convRate = contacted > 0 ? Math.round((signed / contacted) * 100) : 0

  if (vertical) {
    return (
      <div className="px-4 py-3 border-b border-dark-700 space-y-2">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-dark-700 rounded-lg px-3 py-2.5 flex items-center justify-between">
            <span className="text-dark-400">Pipeline</span>
            <span className="text-brand-green font-bold">₪{(totalValue / 1000).toFixed(0)}K</span>
          </div>
          <div className="bg-dark-700 rounded-lg px-3 py-2.5 flex items-center justify-between">
            <span className="text-dark-400">המרה</span>
            <span className="text-brand-orange font-bold">{convRate}%</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-xs">
          {stageCounts.map(s => (
            <div key={s.key} className="bg-dark-700 rounded-lg px-3 py-2 flex items-center gap-2">
              <span>{s.emoji}</span>
              <span className="font-bold" style={{ color: s.color }}>{s.count}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 py-2 flex gap-3 overflow-x-auto text-xs border-b border-dark-700">
      <div className="flex-shrink-0 bg-dark-700 rounded-lg px-3 py-1.5 flex flex-col items-center min-w-[80px]">
        <span className="text-dark-400">Pipeline</span>
        <span className="text-brand-green font-bold">₪{(totalValue / 1000).toFixed(0)}K</span>
      </div>
      {stageCounts.map(s => (
        <div key={s.key} className="flex-shrink-0 bg-dark-700 rounded-lg px-3 py-1.5 flex flex-col items-center min-w-[56px]">
          <span className="text-dark-400">{s.emoji}</span>
          <span className="font-bold" style={{ color: s.color }}>{s.count}</span>
        </div>
      ))}
      <div className="flex-shrink-0 bg-dark-700 rounded-lg px-3 py-1.5 flex flex-col items-center min-w-[70px]">
        <span className="text-dark-400">המרה</span>
        <span className="text-brand-orange font-bold">{convRate}%</span>
      </div>
    </div>
  )
}
