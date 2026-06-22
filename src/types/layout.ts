export type SlotShape = 'circle' | 'rectangle'

export interface LayoutSlot {
  id: string
  name: string
  x: number
  y: number
  width: number
  height: number
  shape: SlotShape
}

export interface LayoutTemplate {
  id: string
  name: string
  paper: {
    width: number
    height: number
  }
  slots: LayoutSlot[]
}

export interface PhotoValue {
  blob: Blob
  previewUrl: string
  width: number
  height: number
}

export type PhotosBySlot = Record<string, PhotoValue | undefined>
