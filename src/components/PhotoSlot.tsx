import { useRef } from 'react'
import type { LayoutSlot, PhotoValue } from '../types/layout'

interface PhotoSlotProps {
  index: number
  slot: LayoutSlot
  photo?: PhotoValue
  onSelect: (slot: LayoutSlot, file: File) => void
  onRemove: (slotId: string) => void
}

export function PhotoSlot({ index, slot, photo, onSelect, onRemove }: PhotoSlotProps) {
  const input = useRef<HTMLInputElement>(null)

  function handleFile(file?: File) {
    if (file) onSelect(slot, file)
    if (input.current) input.current.value = ''
  }

  return (
    <article className={`photo-card ${photo ? 'is-complete' : ''}`}>
      <button className="photo-card-main" type="button" onClick={() => input.current?.click()}>
        <span className="slot-number">{photo ? '✓' : index + 1}</span>
        <span className={`slot-thumbnail ${slot.shape === 'circle' ? 'is-circle' : ''}`}>
          {photo ? <img src={photo.previewUrl} alt="" /> : <span>＋</span>}
        </span>
        <span className="slot-copy">
          <strong>{slot.name}</strong>
          <small>{slot.width} × {slot.height} mm · {photo ? '点击重新选择' : 'JPG 或 PNG'}</small>
        </span>
      </button>
      {photo && (
        <button className="remove-button" type="button" onClick={() => onRemove(slot.id)} aria-label={`移除${slot.name}`}>移除</button>
      )}
      <input
        ref={input}
        className="visually-hidden"
        type="file"
        accept="image/jpeg,image/png"
        onChange={(event) => handleFile(event.target.files?.[0])}
      />
    </article>
  )
}
