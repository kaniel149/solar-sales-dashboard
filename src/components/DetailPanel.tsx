import { useState } from 'react'
import { Lead, Stage, STAGES, Activity } from '../types'

const activityIcons = { call: '📞', email: '📧', whatsapp: '💬', meeting: '📅', note: '📝' }

export function DetailPanel({ lead, onClose, onUpdate }: { lead: Lead; onClose: () => void; onUpdate: (l: Lead) => void }) {
  const [newActivity, setNewActivity] = useState('')
  const [actType, setActType] = useState<Activity['type']>('note')

  function addActivity() {
    if (!newActivity.trim()) return
    const a: Activity = {
      id: Date.now().toString(),
      type: actType,
      text: newActivity.trim(),
      date: new Date().toISOString().split('T')[0],
    }
    onUpdate({ ...lead, activities: [...lead.activities, a] })
    setNewActivity('')
  }

  function changeStage(stage: Stage) {
    onUpdate({ ...lead, stage })
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <div className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-dark-800 z-50 shadow-2xl overflow-y-auto animate-slide-in border-l border-dark-600" dir="rtl">
        <div className="sticky top-0 bg-dark-800/95 backdrop-blur border-b border-dark-700 p-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">{lead.company}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-dark-600 hover:bg-dark-500 flex items-center justify-center transition">✕</button>
        </div>

        <div className="p-4 space-y-4">
          {/* Company Info */}
          <div className="bg-dark-700 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-dark-500 flex items-center justify-center text-xl font-bold text-brand-blue">{lead.company[0]}</div>
              <div>
                <div className="font-semibold text-white">{lead.company}</div>
                <div className="text-sm text-dark-400">{lead.companyEn}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm mt-3">
              <div><span className="text-dark-400">קטגוריה: </span><span className="text-gray-200">{lead.category}</span></div>
              <div><span className="text-dark-400">MWp: </span><span className="text-gray-200">{lead.mwp}</span></div>
              <div><span className="text-dark-400">מפעיל: </span><span className="text-gray-200">{lead.operator}</span></div>
              <div><span className="text-dark-400">Tier: </span><span className="text-gray-200">{lead.tier}</span></div>
              <div><span className="text-dark-400">איש קשר: </span><span className="text-gray-200">{lead.contact}</span></div>
              <div><span className="text-dark-400">שווי: </span><span className="text-brand-green font-semibold">₪{lead.estimatedValue.toLocaleString()}</span></div>
            </div>
            {lead.notes && (
              <div className="text-sm text-gray-300 bg-dark-600 rounded-lg p-2 mt-2">{lead.notes}</div>
            )}
          </div>

          {/* Stage Selector */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 mb-2">שלב</h3>
            <div className="flex flex-wrap gap-1.5">
              {STAGES.map(s => (
                <button
                  key={s.key}
                  onClick={() => changeStage(s.key)}
                  className={`text-xs px-3 py-1.5 rounded-lg transition font-medium ${
                    lead.stage === s.key
                      ? 'ring-2 ring-offset-1 ring-offset-dark-800'
                      : 'bg-dark-600 text-gray-400 hover:text-white'
                  }`}
                  style={lead.stage === s.key ? { backgroundColor: s.color + '33', color: s.color, ['--tw-ring-color' as string]: s.color } : {}}
                >
                  {s.emoji} {s.key}
                </button>
              ))}
            </div>
          </div>

          {/* Activity Log */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 mb-2">יומן פעילות</h3>
            <div className="space-y-2 mb-3">
              {lead.activities.length === 0 && <p className="text-xs text-dark-400">אין פעילות עדיין</p>}
              {lead.activities.map(a => (
                <div key={a.id} className="bg-dark-700 rounded-lg p-2.5 flex gap-2 items-start">
                  <span className="text-sm">{activityIcons[a.type]}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-200">{a.text}</p>
                    <p className="text-[10px] text-dark-400 mt-0.5">{a.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <select value={actType} onChange={e => setActType(e.target.value as Activity['type'])} className="bg-dark-600 text-xs rounded-lg px-2 py-2 text-white border border-dark-500">
                <option value="note">📝 הערה</option>
                <option value="call">📞 שיחה</option>
                <option value="email">📧 מייל</option>
                <option value="whatsapp">💬 WhatsApp</option>
                <option value="meeting">📅 פגישה</option>
              </select>
              <input
                value={newActivity}
                onChange={e => setNewActivity(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addActivity()}
                placeholder="הוסף פעילות..."
                className="flex-1 bg-dark-600 text-sm rounded-lg px-3 py-2 text-white border border-dark-500 focus:border-brand-blue outline-none"
              />
              <button onClick={addActivity} className="bg-brand-blue text-white text-sm px-3 py-2 rounded-lg hover:bg-blue-700 transition">+</button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
        .animate-slide-in { animation: slideIn 0.25s ease-out; }
      `}</style>
    </>
  )
}
