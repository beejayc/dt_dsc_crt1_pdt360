"use client"

import { useState } from 'react'
import { Link2, AlignLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { VideoInput } from '@/lib/types'

type Tab = 'url' | 'transcript'

interface VideoUploadInputProps {
  value: VideoInput | null
  onChange: (input: VideoInput | null) => void
}

export default function VideoUploadInput({ value, onChange }: VideoUploadInputProps) {
  const [tab, setTab] = useState<Tab>('url')

  function handleChange(text: string) {
    onChange(text.trim() ? { type: tab, value: text } : null)
  }

  return (
    <div>
      {/* Tab switcher */}
      <div className="flex gap-1 mb-3">
        {([
          { id: 'url',        label: 'Video URL / Loom',  Icon: Link2 },
          { id: 'transcript', label: 'Paste Transcript',  Icon: AlignLeft },
        ] as { id: Tab; label: string; Icon: React.ElementType }[]).map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => { setTab(id); onChange(null) }}
            className={cn(
              'flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors',
              tab === id ? 'bg-brand-100 text-brand-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100',
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {tab === 'url' ? (
        <input
          type="url"
          placeholder="https://www.loom.com/share/... or any video URL"
          defaultValue={value?.type === 'url' ? value.value : ''}
          onChange={e => handleChange(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      ) : (
        <textarea
          rows={6}
          placeholder="Paste meeting transcript or Loom auto-caption here…"
          defaultValue={value?.type === 'transcript' ? value.value : ''}
          onChange={e => handleChange(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
        />
      )}
    </div>
  )
}
