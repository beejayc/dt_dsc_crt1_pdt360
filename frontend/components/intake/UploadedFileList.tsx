import { File, FileText, Image, Presentation, X } from 'lucide-react'
import { formatBytes } from '@/lib/utils'
import type { UploadedFile, FileType } from '@/lib/types'

const ICONS: Record<FileType, React.ReactNode> = {
  pptx:       <Presentation className="w-4 h-4 text-orange-400" />,
  pdf:        <FileText className="w-4 h-4 text-red-400" />,
  markdown:   <FileText className="w-4 h-4 text-blue-400" />,
  image:      <Image className="w-4 h-4 text-purple-400" />,
  video:      <FileText className="w-4 h-4 text-gray-400" />,
  transcript: <FileText className="w-4 h-4 text-gray-400" />,
  docx:       <FileText className="w-4 h-4 text-sky-400" />,
  other:      <File className="w-4 h-4 text-gray-400" />,
}

interface UploadedFileListProps {
  files: UploadedFile[]
  onRemove: (id: string) => void
}

export default function UploadedFileList({ files, onRemove }: UploadedFileListProps) {
  return (
    <ul className="flex flex-col gap-2">
      {files.map(file => (
        <li
          key={file.id}
          className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-lg px-3 py-2"
        >
          {ICONS[file.fileType]}
          <span className="flex-1 text-sm text-gray-700 truncate">{file.name}</span>
          <span className="text-xs text-gray-400 shrink-0">{formatBytes(file.sizeBytes)}</span>
          <button
            onClick={() => onRemove(file.id)}
            className="text-gray-300 hover:text-red-400 transition-colors ml-1"
            aria-label="Remove file"
          >
            <X className="w-4 h-4" />
          </button>
        </li>
      ))}
    </ul>
  )
}
