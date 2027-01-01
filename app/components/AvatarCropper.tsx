'use client'

import { useState, useRef, useEffect } from 'react'

type Props = {
  image: string
  onCrop: (blob: Blob) => void
  onCancel: () => void
}

export function AvatarCropper({ image, onCrop, onCancel }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [scale, setScale] = useState(1)
  const [dragging, setDragging] = useState(false)
  const [start, setStart] = useState({ x: 0, y: 0 })

  const SIZE = 200

  useEffect(() => {
    const img = imgRef.current
    if (!img) return
    img.onload = () => {
      const min = Math.min(img.naturalWidth, img.naturalHeight)
      setScale(SIZE / min)
      setOffset({
        x: (SIZE - img.naturalWidth * (SIZE / min)) / 2,
        y: (SIZE - img.naturalHeight * (SIZE / min)) / 2,
      })
    }
  }, [image])

  const draw = () => {
    const canvas = canvasRef.current
    const img = imgRef.current
    if (!canvas || !img) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, SIZE, SIZE)
    ctx.save()
    ctx.beginPath()
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2)
    ctx.clip()
    ctx.drawImage(img, offset.x, offset.y, img.naturalWidth * scale, img.naturalHeight * scale)
    ctx.restore()
  }

  useEffect(() => {
    draw()
  }, [offset, scale, image])

  const onMouseDown = (e: React.MouseEvent) => {
    setDragging(true)
    setStart({ x: e.clientX - offset.x, y: e.clientY - offset.y })
  }

  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return
    setOffset({ x: e.clientX - start.x, y: e.clientY - start.y })
  }

  const onMouseUp = () => setDragging(false)

  const crop = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.toBlob((blob) => {
      if (blob) onCrop(blob)
    }, 'image/jpeg', 0.9)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full mx-4">
        <h3 className="font-semibold mb-4">Crop photo</h3>
        <div className="flex justify-center mb-4">
          <canvas
            ref={canvasRef}
            width={SIZE}
            height={SIZE}
            className="rounded-full cursor-move border"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
          />
        </div>
        <img ref={imgRef} src={image} alt="" className="hidden" />
        <div className="mb-4">
          <label className="text-sm text-gray-600">Zoom</label>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={scale}
            onChange={(e) => setScale(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
        <div className="flex gap-2">
          <button onClick={crop} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium">
            Apply
          </button>
          <button onClick={onCancel} className="flex-1 border py-2 rounded-lg text-sm">
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
