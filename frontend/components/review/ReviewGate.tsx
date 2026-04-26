"use client"

import { useState } from 'react'
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react'
import InlineEditor from './InlineEditor'

interface ReviewGateProps {
  content: string
  onChange: (value: string) => void
  onApprove: () => void
  onReject: () => void
  approveLabel?: string
  rejectLabel?: string
  rejectWarning?: string
}

export default function ReviewGate({
  content,
  onChange,
  onApprove,
  onReject,
  approveLabel = 'Approve',
  rejectLabel = 'Reject',
  rejectWarning,
}: ReviewGateProps) {
  const [confirmingReject, setConfirmingReject] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <InlineEditor value={content} onChange={onChange} />

      {/* Action bar */}
      <div className="flex items-center justify-between border-t border-gray-200 pt-4">
        {/* Reject flow */}
        <div className="flex items-center gap-3">
          {!confirmingReject ? (
            <button
              onClick={() => setConfirmingReject(true)}
              className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 transition-colors"
            >
              <XCircle className="w-4 h-4" />
              {rejectLabel}
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {rejectWarning && (
                <span className="flex items-center gap-1.5 text-xs text-red-600">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  {rejectWarning}
                </span>
              )}
              <button
                onClick={onReject}
                className="text-xs font-medium text-red-600 hover:text-red-800 underline"
              >
                Confirm
              </button>
              <button
                onClick={() => setConfirmingReject(false)}
                className="text-xs text-gray-400 hover:text-gray-600"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Approve */}
        <button
          onClick={onApprove}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium text-sm px-5 py-2.5 rounded-lg transition-colors"
        >
          <CheckCircle2 className="w-4 h-4" />
          {approveLabel}
        </button>
      </div>
    </div>
  )
}
