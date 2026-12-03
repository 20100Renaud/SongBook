import sheetsData from '../sheets.json' with { type: 'json' }

export interface SheetEntry {
  title: string
  category: string
  pages: string[]
}

export const sheets: SheetEntry[] = sheetsData.sheets