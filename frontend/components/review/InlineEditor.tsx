"use client"

import dynamic from 'next/dynamic'

// SSR-safe import — react-md-editor uses browser APIs
const MDEditor = dynamic(() => import('@uiw/react-md-editor'), { ssr: false })

interface InlineEditorProps {
  value: string
  onChange: (value: string) => void
}

export default function InlineEditor({ value, onChange }: InlineEditorProps) {
  return (
    <div data-color-mode="light">
      <MDEditor
        value={value}
        onChange={v => onChange(v ?? '')}
        height={520}
        preview="live"
        visibleDragbar={false}
      />
    </div>
  )
}
