import type { Area } from 'react-easy-crop'
import type { SlotShape } from '../types/layout'

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('图片读取失败，请换一张图片重试。'))
    image.src = url
  })
}

function rotatedBounds(width: number, height: number, rotation: number) {
  const radians = (rotation * Math.PI) / 180
  return {
    width: Math.abs(Math.cos(radians) * width) + Math.abs(Math.sin(radians) * height),
    height: Math.abs(Math.sin(radians) * width) + Math.abs(Math.cos(radians) * height),
  }
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('图片处理失败，请重试。'))),
      type,
      quality,
    )
  })
}

export async function cropImage(
  sourceUrl: string,
  crop: Area,
  rotation: number,
  shape: SlotShape,
): Promise<{ blob: Blob; width: number; height: number }> {
  const image = await loadImage(sourceUrl)
  const bounds = rotatedBounds(image.naturalWidth, image.naturalHeight, rotation)
  const rotatedCanvas = document.createElement('canvas')
  rotatedCanvas.width = Math.ceil(bounds.width)
  rotatedCanvas.height = Math.ceil(bounds.height)

  const rotatedContext = rotatedCanvas.getContext('2d')
  if (!rotatedContext) throw new Error('当前浏览器不支持图片处理。')

  rotatedContext.translate(rotatedCanvas.width / 2, rotatedCanvas.height / 2)
  rotatedContext.rotate((rotation * Math.PI) / 180)
  rotatedContext.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2)

  const output = document.createElement('canvas')
  output.width = Math.max(1, Math.round(crop.width))
  output.height = Math.max(1, Math.round(crop.height))
  const outputContext = output.getContext('2d')
  if (!outputContext) throw new Error('当前浏览器不支持图片处理。')

  outputContext.drawImage(
    rotatedCanvas,
    crop.x,
    crop.y,
    crop.width,
    crop.height,
    0,
    0,
    output.width,
    output.height,
  )

  if (shape === 'circle') {
    outputContext.globalCompositeOperation = 'destination-in'
    outputContext.beginPath()
    outputContext.arc(output.width / 2, output.height / 2, Math.min(output.width, output.height) / 2, 0, Math.PI * 2)
    outputContext.fill()
  }

  const type = shape === 'circle' ? 'image/png' : 'image/jpeg'
  const blob = await canvasToBlob(output, type, shape === 'circle' ? undefined : 0.94)
  return { blob, width: output.width, height: output.height }
}
