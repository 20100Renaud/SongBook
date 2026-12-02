import sheetsData from '../_sheets.json' with { type: 'json' }

interface SheetEntry {
  path: string
  category: string
  title: string
}

export const sheets: SheetEntry[] = sheetsData.sheets
