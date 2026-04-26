import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ResearchFinding, Confidence } from '@/lib/types'

const CONFIDENCE_STYLES: Record<Confidence, string> = {
  high:   'bg-green-50 text-green-700 border-green-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  low:    'bg-gray-50 text-gray-500 border-gray-200',
}

const AGENT_LABEL: Record<string, string> = {
  'industry-trends':  'Industry Trends',
  'competitor-scan':  'Competitor Scan',
  'youtube-research': 'YouTube Research',
  'white-papers':     'White Papers',
  'case-studies':     'Case Studies',
}

interface FindingCardProps {
  finding: ResearchFinding
  onToggle: () => void
}

export default function FindingCard({ finding, onToggle }: FindingCardProps) {
  return (
    <div className={cn(
      'flex gap-4 bg-white rounded-xl border px-4 py-4 transition-all',
      finding.included ? 'border-gray-200' : 'border-gray-100 opacity-50',
    )}>
      {/* Toggle checkbox */}
      <div className="pt-0.5">
        <input
          type="checkbox"
          checked={finding.included}
          onChange={onToggle}
          className="w-4 h-4 rounded accent-brand-600 cursor-pointer"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-800 leading-snug">{finding.claim}</p>
        <p className="text-xs text-gray-400 mt-1.5">{finding.relevance}</p>

        <div className="flex items-center gap-2 mt-2.5 flex-wrap">
          {/* Agent tag */}
          <span className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full">
            {AGENT_LABEL[finding.agentId] ?? finding.agentId}
          </span>

          {/* Confidence badge */}
          <span className={cn('text-xs border px-2 py-0.5 rounded-full capitalize', CONFIDENCE_STYLES[finding.confidence])}>
            {finding.confidence} confidence
          </span>

          {/* Source link */}
          {finding.sourceUrl ? (
            <a
              href={finding.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-brand-600 transition-colors"
            >
              {finding.source}
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <span className="text-xs text-gray-400">{finding.source}</span>
          )}
        </div>
      </div>
    </div>
  )
}
