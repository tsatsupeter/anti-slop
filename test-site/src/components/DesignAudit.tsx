import { useState } from 'react'
import { checkDesign, type DesignViolation } from '../checks/design-checks'

export function DesignAudit() {
  const [input, setInput] = useState('')
  const [violations, setViolations] = useState<DesignViolation[]>([])
  const [hasChecked, setHasChecked] = useState(false)

  function handleCheck() {
    const results = checkDesign(input)
    setViolations(results)
    setHasChecked(true)
  }

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="text-sm font-medium">Paste HTML/JSX to check against web-ai-slop visual and UX rules</span>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={8}
          className="mt-2 block w-full rounded border border-[var(--color-border)] bg-white px-3 py-2 text-sm font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent resize-y"
          placeholder='<div class="backdrop-blur-md bg-white/10 rounded-3xl border border-white/20">...'
        />
      </label>

      <button
        onClick={handleCheck}
        disabled={input.trim().length === 0}
        className="px-4 py-2 text-sm font-medium bg-[var(--color-ink)] text-white rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--color-accent)] transition-colors duration-150"
      >
        Run design audit
      </button>

      {hasChecked && (
        <output className="block">
          {violations.length === 0 ? (
            <p className="text-sm text-green-700 font-medium">No visual/UX defaults detected.</p>
          ) : (
            <ul className="space-y-3">
              {violations.map((v, i) => (
                <li key={i} className="text-sm border-l-2 border-[var(--color-accent)] pl-3">
                  <span className="font-medium">{v.section}</span>
                  <span className="text-[var(--color-muted)]"> — {v.rule}</span>
                  {v.match && (
                    <code className="ml-2 bg-red-50 text-red-800 px-1 rounded text-xs">{v.match}</code>
                  )}
                </li>
              ))}
            </ul>
          )}
        </output>
      )}
    </div>
  )
}
