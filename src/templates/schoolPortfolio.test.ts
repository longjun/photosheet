import { describe, expect, it } from 'vitest'
import { schoolPortfolio } from './schoolPortfolio'

describe('school portfolio template', () => {
  it('contains seven slots within the A4 page', () => {
    expect(schoolPortfolio.slots).toHaveLength(7)
    for (const slot of schoolPortfolio.slots) {
      expect(slot.x).toBeGreaterThanOrEqual(0)
      expect(slot.y).toBeGreaterThanOrEqual(0)
      expect(slot.x + slot.width).toBeLessThanOrEqual(schoolPortfolio.paper.width)
      expect(slot.y + slot.height).toBeLessThanOrEqual(schoolPortfolio.paper.height)
      expect(slot.y + slot.height + 2 + 5).toBeLessThanOrEqual(schoolPortfolio.paper.height)
    }
  })

  it('uses unique slot ids', () => {
    const ids = schoolPortfolio.slots.map((slot) => slot.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('vertically centers the complete layout including labels', () => {
    const top = Math.min(...schoolPortfolio.slots.map((slot) => slot.y))
    const bottom = Math.max(...schoolPortfolio.slots.map((slot) => slot.y + slot.height + 2 + 5))

    expect((top + bottom) / 2).toBe(schoolPortfolio.paper.height / 2)
  })
})
