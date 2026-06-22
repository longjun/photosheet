export const POINTS_PER_MM = 2.834645669

export function mmToPt(mm: number): number {
  return mm * POINTS_PER_MM
}

export function topToPdfY(pageHeightMm: number, topMm: number, heightMm: number): number {
  return mmToPt(pageHeightMm - topMm - heightMm)
}
