"use client"

import { useRef, useState } from 'react'
import { Upload } from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'
import { cn } from '@/lib/utils'
import type { UploadedFile, FileType } from '@/lib/types'

const ACCEPTED = '.pptx,.pdf,.md,.png,.jpg,.jpeg'

function detectFileType(file: File): FileType {
  if (file.name.endsWith('.pptx')) return 'pptx'
  if (file.name.endsWith('.pdf'))  return 'pdf'
  if (file.name.endsWith('.md'))   return 'markdown'
  if (/\.(png|jpe?g)$/i.test(file.name)) return 'image'
  return 'pdf'
}

interface FileUploadZoneProps {
  onFilesAdded: (files: UploadedFile[]) => void
}

export default function FileUploadZone({ onFilesAdded }: FileUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  function processFiles(rawFiles: FileList | null) {
    if (!rawFiles) return
    const uploaded: UploadedFile[] = Array.from(rawFiles).map(file => ({
      id: uuidv4(),
      name: file.name,
      fileType: detectFileType(file),
      sizeBytes: file.size,
      uploadedAt: new Date().toISOString(),
      status: 'ready',
    }))
    onFilesAdded(uploaded)
  }

  return (
    <div
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => { e.preventDefault(); setDragging(false); processFiles(e.dataTransfer.files) }}
      onClick={() => inputRef.current?.click()}
      className={cn(
        'border-2 border-dashed rounded-lg px-6 py-10 text-center cursor-pointer transition-colors',
        dragging ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:border-gray-300 bg-gray-50',
      )}
    >
      <Upload className="w-8 h-8 text-gray-300 mx-auto mb-3" />
      <p className="text-sm text-gray-600">
        <span className="font-medium text-brand-600">Click to upload</span> or drag and drop
      </p>
      <p className="text-xs text-gray-400 mt-1">PPTX · PDF · MD · PNG · JPEG</p>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPTED}
        className="hidden"
        onChange={e => processFiles(e.target.files)}
      />
    </div>
  )
}
