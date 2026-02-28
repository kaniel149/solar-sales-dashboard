export type Stage = 'cold' | 'contacted' | 'meeting' | 'proposal' | 'negotiation' | 'signed'

export interface Activity {
  id: string
  type: 'call' | 'email' | 'whatsapp' | 'meeting' | 'note'
  text: string
  date: string
}

export interface Lead {
  id: number
  company: string
  companyEn: string
  category: string
  mwp: string
  operator: string
  status: string
  contact: string
  phone: string
  email: string
  notes: string
  tier: 1 | 2 | 3
  stage: Stage
  estimatedValue: number
  activities: Activity[]
}

export const STAGES: { key: Stage; label: string; emoji: string; color: string }[] = [
  { key: 'cold', label: 'Cold ❄️', emoji: '❄️', color: '#60A5FA' },
  { key: 'contacted', label: 'Contacted 📧', emoji: '📧', color: '#A78BFA' },
  { key: 'meeting', label: 'Meeting 📅', emoji: '📅', color: '#FBBF24' },
  { key: 'proposal', label: 'Proposal 📝', emoji: '📝', color: '#EA580C' },
  { key: 'negotiation', label: 'Negotiation 🤝', emoji: '🤝', color: '#F472B6' },
  { key: 'signed', label: 'Signed ✅', emoji: '✅', color: '#16A34A' },
]
