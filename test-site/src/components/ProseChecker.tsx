import { useState } from 'react'
import { checkProse, type ProseViolation } from '../checks/prose-checks'

export function ProseChecker() {
  const [input, setInput] = useState('')
  const [violations, setViolations] = useState<ProseViolation[]>([])
  const [hasChecked, setHasChecked] = useState(false)

  function handleCheck() {
    const results = checkProse(input)
    setViolations(results)
    setHasChecked(true)
  }

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="text-sm font-medium">Paste prose to check against stop-slop rules</span>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={8}
          className="mt-2 block w-full rounded border border-[var(--color-border)] bg-white px-3 py-2 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent resize-y"
          placeholder="The uncomfortable truth is that most teams struggle with alignment. Here's why that matters..."
        />
      </label>

      <button
        onClick={handleCheck}
        disabled={input.trim().length === 0}
        className="px-4 py-2 text-sm font-medium bg-[var(--color-ink)] text-white rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--color-accent)] transition-colors duration-150"
      >
        Run stop-slop check
      </button>

      {hasChecked && (
        <output className="block">
          {violations.length === 0 ? (
            <p className="text-sm text-green-700 font-medium">No violations found. Clean prose.</p>
          ) : (
            <ul className="space-y-3">
              {violations.map((v, i) => (
                <li key={i} className="text-sm border-l-2 border-[var(--color-accent)] pl-3">
                  <span className="font-medium">{v.rule}</span>
                  <span className="text-[var(--color-muted)]"> — matched: </span>
                  <code className="bg-red-50 text-red-800 px-1 rounded text-xs">{v.match}</code>
                </li>
              ))}
            </ul>
          )}
        </output>
      )}
    </div>
  )
}
