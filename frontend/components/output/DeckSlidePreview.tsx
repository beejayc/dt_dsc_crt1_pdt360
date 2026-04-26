"use client"

import { useState } from 'react'
import { Pencil, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DeckSlide } from '@/lib/types'

interface DeckSlidePreviewProps {
  slide: DeckSlide
  slideNumber: number
  totalSlides: number
  onChange: (body: string) => void
}

export default function DeckSlidePreview({
  slide,
  slideNumber,
  totalSlides,
  onChange,
}: DeckSlidePreviewProps) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(slide.body)

  function saveEdit() {
    onChange(draft)
    setEditing(false)
  }

  return (
    <div className={cn(
      'bg-white rounded-xl border transition-all',
      editing ? 'border-brand-400 shadow-md' : 'border-gray-200',
    )}>
      {/* Slide header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-gray-400">{slideNumber} / {totalSlides}</span>
          <span className="text-xs text-gray-300">·</span>
          <span className="text-xs text-gray-400 capitalize">{slide.type}</span>
        </div>
        <button
          onClick={() => editing ? saveEdit() : setEditing(true)}
          className={cn(
            'flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-lg transition-colors',
            editing
              ? 'bg-green-50 text-green-700 hover:bg-green-100'
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50',
          )}
        >
          {editing ? <><Check className="w-3.5 h-3.5" /> Save</> : <><Pencil className="w-3.5 h-3.5" /> Edit</>}
        </button>
      </div>

      {/* Slide body */}
      <div className="px-6 py-5">
        <h3 className={cn(
          'font-semibold mb-3',
          slide.type === 'title' ? 'text-xl text-gray-900' : 'text-base text-gray-800',
        )}>
          {slide.title}
        </h3>

        {editing ? (
          <textarea
            rows={6}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            className="w-full text-sm text-gray-700 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-400 resize-none font-mono leading-relaxed"
          />
        ) : (
          <div className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
            {slide.body}
          </div>
        )}
      </div>
    </div>
  )
}
