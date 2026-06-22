import { useCallback, useState } from 'react'
import Cropper, { type Area, type Point } from 'react-easy-crop'
import type { LayoutSlot, PhotoValue } from '../types/layout'
import { cropImage } from '../utils/cropImage'

interface CropDialogProps {
  sourceUrl: string
  slot: LayoutSlot
  onCancel: () => void
  onConfirm: (photo: PhotoValue) => void
}

export function CropDialog({ sourceUrl, slot, onCancel, onConfirm }: CropDialogProps) {
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [area, setArea] = useState<Area | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const completeCrop = useCallback((_: Area, pixels: Area) => setArea(pixels), [])

  async function confirm() {
    if (!area || saving) return
    setSaving(true)
    setError('')
    try {
      const result = await cropImage(sourceUrl, area, rotation, slot.shape)
      onConfirm({ ...result, previewUrl: URL.createObjectURL(result.blob) })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : '图片处理失败，请重试。')
      setSaving(false)
    }
  }

  return (
    <div className="dialog-backdrop" role="presentation">
      <section className="crop-dialog" role="dialog" aria-modal="true" aria-labelledby="crop-title">
        <header className="dialog-header">
          <div>
            <span className="eyebrow">调整照片</span>
            <h2 id="crop-title">{slot.name}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onCancel} aria-label="关闭">×</button>
        </header>

        <div className="crop-stage">
          <Cropper
            image={sourceUrl}
            crop={crop}
            zoom={zoom}
            rotation={rotation}
            aspect={slot.width / slot.height}
            cropShape={slot.shape === 'circle' ? 'round' : 'rect'}
            showGrid={slot.shape !== 'circle'}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={completeCrop}
          />
        </div>

        <div className="crop-controls">
          <label>
            <span>缩放</span>
            <input type="range" min="1" max="3" step="0.01" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} />
          </label>
          <div className="rotation-control">
            <span>旋转</span>
            <button type="button" className="secondary-button" onClick={() => setRotation((value) => (value + 90) % 360)}>
              ↻ 旋转 90°
            </button>
          </div>
        </div>

        {error && <p className="error-message" role="alert">{error}</p>}
        <footer className="dialog-actions">
          <button className="secondary-button" type="button" onClick={onCancel}>取消</button>
          <button className="primary-button" type="button" disabled={!area || saving} onClick={confirm}>
            {saving ? '处理中…' : '使用这张照片'}
          </button>
        </footer>
      </section>
    </div>
  )
}
