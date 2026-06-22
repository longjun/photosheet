import { PDFDocument } from 'pdf-lib'
import type { LayoutTemplate, PhotosBySlot } from '../types/layout'
import { mmToPt, topToPdfY } from './mm'

const LABEL_GAP_MM = 2
const LABEL_HEIGHT_MM = 5

function createLabelImage(text: string, widthMm: number): Promise<Blob> {
  const pixelsPerMm = 12
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(widthMm * pixelsPerMm)
  canvas.height = LABEL_HEIGHT_MM * pixelsPerMm
  const context = canvas.getContext('2d')
  if (!context) throw new Error('当前浏览器不支持文字处理。')

  context.fillStyle = '#172019'
  context.font = `500 ${3 * pixelsPerMm}px sans-serif`
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(text, canvas.width / 2, canvas.height / 2, canvas.width)

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('标题生成失败。'))),
      'image/png',
    )
  })
}

export async function createPdf(
  template: LayoutTemplate,
  photos: PhotosBySlot,
  labels: Record<string, Blob> = {},
): Promise<Uint8Array> {
  const document = await PDFDocument.create()
  const page = document.addPage([mmToPt(template.paper.width), mmToPt(template.paper.height)])

  for (const slot of template.slots) {
    const photo = photos[slot.id]
    if (!photo) continue

    const bytes = await photo.blob.arrayBuffer()
    const image = photo.blob.type === 'image/png'
      ? await document.embedPng(bytes)
      : await document.embedJpg(bytes)

    page.drawImage(image, {
      x: mmToPt(slot.x),
      y: topToPdfY(template.paper.height, slot.y, slot.height),
      width: mmToPt(slot.width),
      height: mmToPt(slot.height),
    })

    const labelBlob = labels[slot.id]
    if (labelBlob) {
      const label = await document.embedPng(await labelBlob.arrayBuffer())
      const labelTop = slot.y + slot.height + LABEL_GAP_MM
      page.drawImage(label, {
        x: mmToPt(slot.x),
        y: topToPdfY(template.paper.height, labelTop, LABEL_HEIGHT_MM),
        width: mmToPt(slot.width),
        height: mmToPt(LABEL_HEIGHT_MM),
      })
    }
  }

  document.setTitle(template.name)
  document.setCreator('评价手册照片模板')
  return document.save()
}

export async function downloadPdf(template: LayoutTemplate, photos: PhotosBySlot): Promise<void> {
  const labels = Object.fromEntries(
    await Promise.all(
      template.slots.map(async (slot) => [slot.id, await createLabelImage(slot.name, slot.width)]),
    ),
  )
  const bytes = await createPdf(template, photos, labels)
  const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'school-portfolio-a4.pdf'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
