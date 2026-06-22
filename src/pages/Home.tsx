import { useEffect, useMemo, useRef, useState } from 'react'
import { CropDialog } from '../components/CropDialog'
import { PhotoSlot } from '../components/PhotoSlot'
import { SheetPreview } from '../components/SheetPreview'
import { schoolPortfolio } from '../templates/schoolPortfolio'
import type { LayoutSlot, PhotosBySlot } from '../types/layout'

interface CropTarget {
  slot: LayoutSlot
  sourceUrl: string
}

export function Home() {
  const [photos, setPhotos] = useState<PhotosBySlot>({})
  const [cropTarget, setCropTarget] = useState<CropTarget | null>(null)
  const [message, setMessage] = useState('')
  const [exporting, setExporting] = useState(false)
  const photosRef = useRef(photos)

  const completed = schoolPortfolio.slots.filter((slot) => photos[slot.id]).length
  const allComplete = completed === schoolPortfolio.slots.length
  const progress = useMemo(() => `${completed} / ${schoolPortfolio.slots.length}`, [completed])

  useEffect(() => {
    photosRef.current = photos
  }, [photos])

  useEffect(() => () => {
    Object.values(photosRef.current).forEach((photo) => photo && URL.revokeObjectURL(photo.previewUrl))
  }, [])

  function selectPhoto(slot: LayoutSlot, file: File) {
    setMessage('')
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setMessage('仅支持 JPG、JPEG 和 PNG 图片。')
      return
    }
    setCropTarget({ slot, sourceUrl: URL.createObjectURL(file) })
  }

  function closeCrop() {
    if (cropTarget) URL.revokeObjectURL(cropTarget.sourceUrl)
    setCropTarget(null)
  }

  function savePhoto(photo: NonNullable<PhotosBySlot[string]>) {
    if (!cropTarget) return
    const slotId = cropTarget.slot.id
    setPhotos((current) => {
      const previous = current[slotId]
      if (previous) URL.revokeObjectURL(previous.previewUrl)
      return { ...current, [slotId]: photo }
    })
    closeCrop()
  }

  function removePhoto(slotId: string) {
    setPhotos((current) => {
      const next = { ...current }
      const photo = next[slotId]
      if (photo) URL.revokeObjectURL(photo.previewUrl)
      delete next[slotId]
      return next
    })
  }

  async function exportPdf() {
    if (!allComplete || exporting) return
    setExporting(true)
    setMessage('')
    try {
      const { downloadPdf } = await import('../utils/pdf')
      await downloadPdf(schoolPortfolio, photos)
      setMessage('PDF 已生成。打印时请选择“实际尺寸”或 100% 比例。')
    } catch {
      setMessage('PDF 生成失败，请刷新页面后重试。')
    } finally {
      setExporting(false)
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="/" aria-label="评价手册照片模板首页">
          <span className="brand-mark">P</span>
          <span>评价手册照片模板</span>
        </a>
        <div className="privacy-pill"><span>●</span> 照片仅在本地处理</div>
      </header>

      <section className="workspace">
        <div className="editor-panel">
          <div className="panel-heading">
            <div>
              <span className="step-label">01 · 添加照片</span>
              <h2>准备 7 张照片</h2>
            </div>
            <span className="progress-count">{progress}</span>
          </div>

          <div className="progress-track"><span style={{ width: `${(completed / schoolPortfolio.slots.length) * 100}%` }} /></div>
          {message && <p className="status-message" role="status">{message}</p>}

          <div className="photo-list">
            {schoolPortfolio.slots.map((slot, index) => (
              <PhotoSlot
                key={slot.id}
                index={index}
                slot={slot}
                photo={photos[slot.id]}
                onSelect={selectPhoto}
                onRemove={removePhoto}
              />
            ))}
          </div>
        </div>

        <aside className="preview-panel">
          <div className="preview-heading">
            <div>
              <span className="step-label">02 · 实时预览</span>
              <h2>评价手册照片模板</h2>
            </div>
          </div>
          <SheetPreview template={schoolPortfolio} photos={photos} />
          <button className="export-button" type="button" disabled={!allComplete || exporting} onClick={exportPdf}>
            <span>{exporting ? '正在生成…' : '导出 A4 PDF'}</span>
            <b>↗</b>
          </button>
          {!allComplete && <p className="export-hint">添加全部照片后即可导出</p>}
        </aside>
      </section>

      <footer className="site-footer">
        <span>评价手册照片模板 · Privacy by 行知爱心家长</span>
        <span>照片不上传 · 无账号 · 无追踪</span>
      </footer>

      {cropTarget && (
        <CropDialog sourceUrl={cropTarget.sourceUrl} slot={cropTarget.slot} onCancel={closeCrop} onConfirm={savePhoto} />
      )}
    </main>
  )
}
