import { useState } from 'react'
import { SkillTest } from './components/SkillTest'
import { ProseChecker } from './components/ProseChecker'
import { DesignAudit } from './components/DesignAudit'

type Tab = 'prose' | 'design' | 'code'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('prose')

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight" style={{ letterSpacing: '-0.02em' }}>
          Anti-Slop Test Bench
        </h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Paste text or code. See which anti-patterns the skills catch.
        </p>
      </header>

      <nav className="flex gap-1 border-b border-[var(--color-border)] mb-8" role="tablist">
        {(['prose', 'design', 'code'] as Tab[]).map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium capitalize transition-colors duration-150 border-b-2 -mb-px ${
              activeTab === tab
                ? 'border-[var(--color-accent)] text-[var(--color-accent)]'
                : 'border-transparent text-[var(--color-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>

      <section aria-label={`${activeTab} checker`}>
        {activeTab === 'prose' && <ProseChecker />}
        {activeTab === 'design' && <DesignAudit />}
        {activeTab === 'code' && <SkillTest />}
      </section>
    </main>
  )
}
