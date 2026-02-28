import { Lead } from './types'

function v(mwp: string): number {
  const n = parseFloat(mwp.replace(/[^0-9.]/g, '')) || 5
  return Math.round(n * 55000)
}

const raw: Omit<Lead, 'stage' | 'estimatedValue' | 'activities'>[] = [
  { id:1, company:'עזריאלי', companyEn:'Azrieli', category:'נדל"ן ציבורי', mwp:'~50', operator:'נופר', status:'Cold', contact:'VP Sustainability', phone:'-', email:'-', notes:'פורטפוליו קניונים + לוגיסטיקה. ESG reporting ל-TASE', tier:1 },
  { id:2, company:'אמות', companyEn:'Amot', category:'נדל"ן ציבורי', mwp:'~40', operator:'נופר/אנלייט', status:'Cold', contact:'VP Assets', phone:'-', email:'-', notes:'פארקי משרדים הרצליה, פ"ת', tier:1 },
  { id:3, company:'מליסרון', companyEn:'Melisron', category:'נדל"ן ציבורי', mwp:'~30', operator:'דוראל/נופר', status:'Cold', contact:'VP Engineering', phone:'-', email:'-', notes:'קניוני עופר', tier:1 },
  { id:4, company:'גב-ים', companyEn:'Gav-Yam', category:'נדל"ן ציבורי', mwp:'~25', operator:'אנלייט', status:'Cold', contact:'COO', phone:'-', email:'-', notes:'פארקי הייטק ב"ש, חיפה', tier:1 },
  { id:5, company:'BIG מרכזי קניות', companyEn:'BIG', category:'קניונים', mwp:'~30', operator:'נופר', status:'Cold', contact:'VP Engineering', phone:'-', email:'-', notes:'~40 מרכזים, גגות ענקיים שטוחים', tier:1 },
  { id:6, company:'שופרסל', companyEn:'Shufersal', category:'לוגיסטיקה/ריטייל', mwp:'~25', operator:'נופר/דוראל', status:'Cold', contact:'VP Logistics', phone:'-', email:'-', notes:'מרכז שוהם + 300 סניפים', tier:1 },
  { id:7, company:'דיפלומט', companyEn:'Diplomat', category:'לוגיסטיקה', mwp:'~20', operator:'נופר', status:'Cold', contact:'VP Operations', phone:'-', email:'-', notes:'מרכזי הפצה ענקיים', tier:1 },
  { id:8, company:'הראל', companyEn:'Harel Insurance', category:'משקיע', mwp:'~50', operator:'שונים', status:'Cold', contact:'Head of Infra Investments', phone:'-', email:'-', notes:'צריך פיקוח על נכסי אנרגיה מושקעים', tier:1 },
  { id:9, company:'התנועה הקיבוצית', companyEn:'Kibbutz Movement', category:'קיבוצים', mwp:'~200', operator:'שונים', status:'Cold', contact:'ראש אגף כלכלה', phone:'-', email:'-', notes:'מאות קיבוצים. כניסה מרכזית = scale', tier:1 },
  { id:10, company:'מ.א. אשכול', companyEn:'Eshkol Regional', category:'מועצה אזורית', mwp:'~30', operator:'שונים', status:'Cold', contact:'ראש מועצה / מנהל אנרגיה', phone:'-', email:'-', notes:'ריכוז קיבוצים + מבני ציבור בנגב', tier:1 },
  { id:11, company:'מ.א. רמת הנגב', companyEn:'Ramat Negev', category:'מועצה אזורית', mwp:'~40', operator:'שונים', status:'Cold', contact:'מנהל אנרגיה', phone:'-', email:'-', notes:'אזור הסולאר הגדול בישראל', tier:1 },
  { id:12, company:'מבנה', companyEn:'Mivne', category:'נדל"ן ציבורי', mwp:'~25', operator:'Energia Yeruka', status:'Design Partner', contact:'רותם הראל', phone:'✅', email:'✅', notes:'ALREADY IN. 15K/mo enSight → us', tier:1 },
  { id:13, company:'אלוני חץ', companyEn:'Alony Hetz', category:'נדל"ן', mwp:'~20', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'חפיפה עם אמות (חברת בת)', tier:2 },
  { id:14, company:'ריט 1', companyEn:'REIT1', category:'נדל"ן', mwp:'~15', operator:'נופר', status:'Cold', contact:'-', phone:'-', email:'-', notes:'לוגיסטיקה + מסחרי', tier:2 },
  { id:15, company:'בריטיש ישראל', companyEn:'British Israel', category:'נדל"ן', mwp:'~15', operator:'דוראל', status:'Cold', contact:'-', phone:'-', email:'-', notes:'קבוצת IDB', tier:2 },
  { id:16, company:'סלע נדל"ן', companyEn:'Sella', category:'נדל"ן', mwp:'~10', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מסחרי + לוגיסטיקה', tier:2 },
  { id:17, company:'AFI Properties', companyEn:'AFI Properties', category:'נדל"ן', mwp:'~10', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'קניוני AFI', tier:2 },
  { id:18, company:'שטראוס', companyEn:'Strauss', category:'תעשייה', mwp:'~15', operator:'אנלייט', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מפעלים שדרות, אחיהוד', tier:2 },
  { id:19, company:'אסם-נסטלה', companyEn:'Osem', category:'תעשייה', mwp:'~10', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מפעלים שדרות, חולון', tier:2 },
  { id:20, company:'אלקטרה', companyEn:'Electra', category:'תעשייה', mwp:'~15', operator:'עצמי+שותפים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'גם בונה סולאר לאחרים', tier:2 },
  { id:21, company:'שפיר', companyEn:'Shapir', category:'תעשייה', mwp:'~10', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מפעלים + מחצבות', tier:2 },
  { id:22, company:'ICL כימיקלים', companyEn:'ICL', category:'תעשייה', mwp:'~20', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מפעלי ים המלח', tier:2 },
  { id:23, company:'טבע', companyEn:'Teva', category:'תעשייה', mwp:'~15', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'לחץ ESG גלובלי', tier:2 },
  { id:24, company:'ויקטורי', companyEn:'Victory', category:'ריטייל', mwp:'~10', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מרכזי הפצה', tier:2 },
  { id:25, company:'מנורה', companyEn:'Menora', category:'משקיע', mwp:'~30', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'תשתיות אנרגיה', tier:2 },
  { id:26, company:'מגדל', companyEn:'Migdal', category:'משקיע', mwp:'~30', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'משקיע מוסדי', tier:2 },
  { id:27, company:'כלל', companyEn:'Clal', category:'משקיע', mwp:'~20', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'השקעות אלטרנטיביות', tier:2 },
  { id:28, company:'הפניקס', companyEn:'Phoenix', category:'משקיע', mwp:'~20', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'תשתיות', tier:2 },
  { id:29, company:'עיריית ת"א', companyEn:'Tel Aviv Municipality', category:'רשות מקומית', mwp:'~15', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'"עיר ירוקה"', tier:2 },
  { id:30, company:'עיריית חיפה', companyEn:'Haifa Municipality', category:'רשות מקומית', mwp:'~10', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'בתי ספר, מבני ציבור', tier:2 },
  { id:31, company:'עיריית ב"ש', companyEn:'Beer Sheva Municipality', category:'רשות מקומית', mwp:'~10', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'עיר סולארית', tier:2 },
  { id:32, company:'IDB Group', companyEn:'IDB Group', category:'פיננסי/נדל"ן', mwp:'~20', operator:'שונים', status:'Cold', contact:'-', phone:'-', email:'-', notes:'קבוצה מגוונת', tier:2 },
  { id:33, company:'קיבוץ להבות הבשן', companyEn:'Lehavot HaBashan', category:'קיבוץ', mwp:'~5', operator:'נופר', status:'Cold', contact:'-', phone:'-', email:'-', notes:'צפון', tier:3 },
  { id:34, company:'קיבוץ ניר עוז', companyEn:'Nir Oz', category:'קיבוץ', mwp:'~8', operator:'אנלייט', status:'Cold', contact:'-', phone:'-', email:'-', notes:'נגב', tier:3 },
  { id:35, company:'קיבוץ רביבים', companyEn:'Revivim', category:'קיבוץ', mwp:'~10', operator:'דוראל', status:'Cold', contact:'-', phone:'-', email:'-', notes:'נגב', tier:3 },
  { id:36, company:'קיבוץ יגור', companyEn:'Yagur', category:'קיבוץ', mwp:'~5', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'חיפה', tier:3 },
  { id:37, company:'קיבוץ עין חרוד', companyEn:'Ein Harod', category:'קיבוץ', mwp:'~5', operator:'נופר', status:'Cold', contact:'-', phone:'-', email:'-', notes:'עמק יזרעאל', tier:3 },
  { id:38, company:'קיבוץ מעגן מיכאל', companyEn:'Maagan Michael', category:'קיבוץ', mwp:'~4', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'חוף', tier:3 },
  { id:39, company:'קיבוץ שדה בוקר', companyEn:'Sde Boker', category:'קיבוץ', mwp:'~15', operator:'אנלייט', status:'Cold', contact:'-', phone:'-', email:'-', notes:'נגב', tier:3 },
  { id:40, company:'מ.א. מגידו', companyEn:'Megido Regional', category:'מועצה', mwp:'~15', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'גגות מבני ציבור', tier:3 },
  { id:41, company:'דלתא גליל', companyEn:'Delta Galil', category:'תעשייה', mwp:'~5', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מחסנים', tier:3 },
  { id:42, company:'נטו', companyEn:'Neto', category:'לוגיסטיקה', mwp:'~5', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מזון', tier:3 },
  { id:43, company:'אשטרום', companyEn:'Ashtrom', category:'נדל"ן/לוגיסטיקה', mwp:'~20', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'פארקים תעשייתיים', tier:3 },
  { id:44, company:'עיריית ירושלים', companyEn:'Jerusalem Municipality', category:'רשות', mwp:'~10', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מבני ציבור', tier:3 },
  { id:45, company:'עיריית רחובות', companyEn:'Rehovot Municipality', category:'רשות', mwp:'~5', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'מבני ציבור', tier:3 },
  { id:46, company:'עיריית ראשל"צ', companyEn:'Rishon LeZion', category:'רשות', mwp:'~8', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'תכנית סולאר פעילה', tier:3 },
  { id:47, company:'עיריית פ"ת', companyEn:'Petah Tikva', category:'רשות', mwp:'~5', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'אזור תעשייה', tier:3 },
  { id:48, company:'עיריית נתניה', companyEn:'Netanya Municipality', category:'רשות', mwp:'~5', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'חוף', tier:3 },
  { id:49, company:'אלטשולר שחם', companyEn:'Altshuler Shaham', category:'משקיע', mwp:'~15', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'קרן אנרגיה מתחדשת', tier:3 },
  { id:50, company:'מור השקעות', companyEn:'More Investments', category:'משקיע', mwp:'~10', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'תשתיות', tier:3 },
  { id:51, company:'הלמן אלדובי', companyEn:'Helman Aldubi', category:'משקיע', mwp:'~10', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'פרויקטים סולאריים', tier:3 },
  { id:52, company:'קרן אינפרא', companyEn:'Infra Fund', category:'משקיע', mwp:'~20', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'קרן תשתיות ייעודית', tier:3 },
  { id:53, company:'ים סוף אנרגיה', companyEn:'Red Sea Energy', category:'תעשייה', mwp:'~5', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'נמל אילת', tier:3 },
  { id:54, company:'מרכז השלטון המקומי', companyEn:'Local Gov Center', category:'umbrella', mwp:'N/A', operator:'-', status:'Cold', contact:'-', phone:'-', email:'-', notes:'ארגון גג → כניסה ל-54 מועצות', tier:3 },
]

export function getInitialLeads(): Lead[] {
  const saved = localStorage.getItem('solar-leads')
  if (saved) {
    try { return JSON.parse(saved) } catch {}
  }
  return raw.map(r => ({
    ...r,
    stage: r.id === 12 ? 'meeting' as const : 'cold' as const,
    estimatedValue: r.mwp === 'N/A' ? 25000 : v(r.mwp),
    activities: r.id === 12 ? [
      { id: '1', type: 'meeting' as const, text: 'פגישת היכרות עם רותם הראל — עוברים מ-enSight', date: '2026-02-20' },
      { id: '2', type: 'note' as const, text: 'Design partner — 15K/mo', date: '2026-02-25' },
    ] : [],
  }))
}

export function saveLeads(leads: Lead[]) {
  localStorage.setItem('solar-leads', JSON.stringify(leads))
}
