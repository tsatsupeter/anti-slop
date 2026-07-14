export interface ProseViolation {
  rule: string
  match: string
}

const throatClearing = [
  "here's the thing",
  "here's what",
  "here's why",
  "here's this",
  "here's that",
  "the uncomfortable truth is",
  "it turns out",
  "the real",
  "let me be clear",
  "the truth is",
  "i'll say it again",
  "can we talk about",
  "here's what i find interesting",
  "here's the problem",
]

const emphasisCrutches = [
  "full stop.",
  "period.",
  "let that sink in",
  "this matters because",
  "make no mistake",
  "here's why that matters",
]

const adverbs = [
  "really",
  "just",
  "literally",
  "genuinely",
  "honestly",
  "simply",
  "actually",
  "deeply",
  "truly",
  "fundamentally",
  "inherently",
  "inevitably",
  "interestingly",
  "importantly",
  "crucially",
]

const fillerPhrases = [
  "at its core",
  "in today's",
  "it's worth noting",
  "at the end of the day",
  "when it comes to",
  "in a world where",
  "the reality is",
]

const binaryContrasts = [
  /not because .+?\. because/i,
  /isn't the problem\. .+ is/i,
  /the answer isn't .+?\. it's/i,
  /it feels like .+?\. it's actually/i,
  /the question isn't .+?\. it's/i,
  /stops being .+ and starts being/i,
]

const falseAgency = [
  /the (?:conversation|culture|decision|market|data) (?:shifts|evolves|emerges|rewards|tells|moves)/i,
  /(?:trust|change|alignment) (?:emerges|develops|happens)/i,
]

const vagueDeclatives = [
  "the reasons are structural",
  "the implications are significant",
  "this is the deepest problem",
  "the stakes are high",
  "the consequences are real",
]

export function checkProse(text: string): ProseViolation[] {
  const violations: ProseViolation[] = []
  const lower = text.toLowerCase()

  for (const phrase of throatClearing) {
    if (lower.includes(phrase)) {
      violations.push({ rule: 'Throat-clearing opener', match: phrase })
    }
  }

  for (const phrase of emphasisCrutches) {
    if (lower.includes(phrase)) {
      violations.push({ rule: 'Emphasis crutch', match: phrase })
    }
  }

  for (const word of adverbs) {
    const regex = new RegExp(`\\b${word}\\b`, 'i')
    if (regex.test(text)) {
      violations.push({ rule: 'Adverb', match: word })
    }
  }

  for (const phrase of fillerPhrases) {
    if (lower.includes(phrase)) {
      violations.push({ rule: 'Filler phrase', match: phrase })
    }
  }

  for (const pattern of binaryContrasts) {
    const match = text.match(pattern)
    if (match) {
      violations.push({ rule: 'Binary contrast', match: match[0] })
    }
  }

  for (const pattern of falseAgency) {
    const match = text.match(pattern)
    if (match) {
      violations.push({ rule: 'False agency', match: match[0] })
    }
  }

  for (const phrase of vagueDeclatives) {
    if (lower.includes(phrase)) {
      violations.push({ rule: 'Vague declarative', match: phrase })
    }
  }

  if (text.includes('—')) {
    violations.push({ rule: 'Em dash', match: '—' })
  }

  return violations
}
