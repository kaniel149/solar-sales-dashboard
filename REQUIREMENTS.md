# Solar OS Sales Dashboard — Requirements

## Purpose
Sales pipeline dashboard for Solar OS Mivne product. Track leads from cold → signed.
Hebrew RTL, dark theme, single-page React app.

## Pipeline Stages (Kanban columns)
1. **Cold** ❄️ — identified, no contact yet
2. **Contacted** 📧 — outreach sent
3. **Meeting** 📅 — meeting scheduled/done
4. **Proposal** 📝 — proposal sent
5. **Negotiation** 🤝 — in talks
6. **Signed** ✅ — deal closed

## Lead Card (each card shows)
- Company name + logo placeholder
- Category (נדל"ן, תעשייה, קיבוץ, מועצה, משקיע)
- Estimated MWp
- Solar operator (נופר, אנלייט, דוראל, etc.)
- Contact person + role
- Last action + date
- Estimated deal value (₪)
- Priority tag (Tier 1/2/3)

## Top Metrics Bar
- Total pipeline value (₪)
- Leads per stage (counts)
- Conversion rate (contacted → meeting → signed)
- Active leads this week
- Next actions due

## Features
- Drag & drop between stages
- Click card → full detail panel (slide-in from left, RTL)
- Add activity log per lead (call, email, WhatsApp, meeting notes)
- Filter by: tier, category, operator, stage
- Search
- Timeline view (when was each action)

## Tech
- React + TypeScript + Vite + Tailwind
- RTL Hebrew
- Dark theme (Solar OS brand: #1E40AF blue, #EA580C orange, #16A34A green)
- Local storage for data (JSON)
- Port 8891

## Data
- Import initial data from PIPELINE_DATA.md (54 leads, 3 tiers)
- All 54 leads start as "Cold" except Mivne (#12) which is "Meeting"

## Design
- Clean, professional, Notion/Linear vibes
- Kanban board as main view
- Compact cards, expand on click
- Smooth animations
- Mobile responsive
