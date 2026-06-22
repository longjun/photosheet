import { describe, expect, it } from 'vitest'
import { mmToPt, topToPdfY } from './mm'

describe('millimeter conversion', () => {
  it('converts A4 dimensions to PDF points', () => {
    expect(mmToPt(210)).toBeCloseTo(595.2756, 3)
    expect(mmToPt(297)).toBeCloseTo(841.8898, 3)
  })

  it('converts top-origin coordinates to PDF coordinates', () => {
    expect(topToPdfY(297, 10, 110)).toBeCloseTo(mmToPt(177), 6)
  })
})
