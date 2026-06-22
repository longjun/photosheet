import { Fragment } from 'react'
import type { LayoutTemplate, PhotosBySlot } from '../types/layout'

interface SheetPreviewProps {
  template: LayoutTemplate
  photos: PhotosBySlot
}

export function SheetPreview({ template, photos }: SheetPreviewProps) {
  return (
    <div className="sheet-frame">
      <div className="sheet" aria-label="A4 排版预览">
        {template.slots.map((slot) => {
          const photo = photos[slot.id]
          return (
            <Fragment key={slot.id}>
              <div
                className={`sheet-slot ${slot.shape === 'circle' ? 'is-circle' : ''} ${photo ? 'has-photo' : ''}`}
                style={{
                  left: `${(slot.x / template.paper.width) * 100}%`,
                  top: `${(slot.y / template.paper.height) * 100}%`,
                  width: `${(slot.width / template.paper.width) * 100}%`,
                  height: `${(slot.height / template.paper.height) * 100}%`,
                }}
              >
                {photo ? <img src={photo.previewUrl} alt={slot.name} /> : <span>{slot.name}</span>}
              </div>
              {photo && (
                <span
                  className="sheet-slot-label"
                  style={{
                    left: `${(slot.x / template.paper.width) * 100}%`,
                    top: `${((slot.y + slot.height + 2) / template.paper.height) * 100}%`,
                    width: `${(slot.width / template.paper.width) * 100}%`,
                    height: `${(5 / template.paper.height) * 100}%`,
                  }}
                >
                  {slot.name}
                </span>
              )}
            </Fragment>
          )
        })}
      </div>
      <div className="sheet-caption"><span>A4</span><span>210 × 297 mm</span></div>
    </div>
  )
}
