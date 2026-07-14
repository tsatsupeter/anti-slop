import { useState } from 'react'
import { checkCode, type CodeViolation } from '../checks/code-checks'

export function SkillTest() {
  const [input, setInput] = useState('')
  const [violations, setViolations] = useState<CodeViolation[]>([])
  const [hasChecked, setHasChecked] = useState(false)

  function handleCheck() {
    const results = checkCode(input)
    setViolations(results)
    setHasChecked(true)
  }

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="text-sm font-medium">Paste code to check against frontend and code-quality rules</span>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={8}
          className="mt-2 block w-full rounded border border-[var(--color-border)] bg-white px-3 py-2 text-sm font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent resize-y"
          placeholder={`import axios from 'axios';\nimport _ from 'lodash';\n\n// fetch user data\nfetch('/api/users').then(r => r.json()).then(setData);`}
        />
      </label>

      <button
        onClick={handleCheck}
        disabled={input.trim().length === 0}
        className="px-4 py-2 text-sm font-medium bg-[var(--color-ink)] text-white rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--color-accent)] transition-colors duration-150"
      >
        Run code check
      </button>

      {hasChecked && (
        <output className="block">
          {violations.length === 0 ? (
            <p className="text-sm text-green-700 font-medium">No code quality issues detected.</p>
          ) : (
            <ul className="space-y-3">
              {violations.map((v, i) => (
                <li key={i} className="text-sm border-l-2 border-[var(--color-accent)] pl-3">
                  <span className="font-medium">{v.rule}</span>
                  {v.match && (
                    <>
                      <span className="text-[var(--color-muted)]"> — </span>
                      <code className="bg-red-50 text-red-800 px-1 rounded text-xs">{v.match}</code>
                    </>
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
