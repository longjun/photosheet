import { PDFDocument } from 'pdf-lib'
import { describe, expect, it } from 'vitest'
import { schoolPortfolio } from '../templates/schoolPortfolio'
import { createPdf } from './pdf'

describe('PDF generation', () => {
  it('creates a single A4 page', async () => {
    const bytes = await createPdf(schoolPortfolio, {})
    const document = await PDFDocument.load(bytes)
    const pages = document.getPages()

    expect(pages).toHaveLength(1)
    expect(pages[0].getWidth()).toBeCloseTo(595.2756, 3)
    expect(pages[0].getHeight()).toBeCloseTo(841.8898, 3)
  })
})
