export interface CodeViolation {
  rule: string
  match?: string
}

const patterns: Array<{ regex: RegExp; rule: string }> = [
  {
    regex: /import .+ from ['"]axios['"]/,
    rule: 'Unused/reflexive axios import (use fetch)',
  },
  {
    regex: /import .+ from ['"]lodash['"]/,
    rule: 'Unused/reflexive lodash import (use native methods)',
  },
  {
    regex: /console\.log\(/,
    rule: 'console.log left in code',
  },
  {
    regex: /\.then\(.*\.json\(\)\)\.then\([^)]+\)(?!.*\.catch)/,
    rule: 'Fetch without error handling (no .catch)',
  },
  {
    regex: /useEffect\(\s*\(\)\s*=>\s*\{[^}]*fetch/,
    rule: 'Data fetching in useEffect (consider React Query or loader)',
  },
  {
    regex: /: any\b/,
    rule: 'TypeScript "any" type (defeats type safety)',
  },
  {
    regex: /setTimeout\(.+,\s*\d+\).*(?:setLoaded|setState|setReady)/,
    rule: 'setTimeout as loading state hack',
  },
  {
    regex: /\/\/ (?:start|begin|end|check if|loop|get|set|create|initialize|declare)\b/i,
    rule: 'Obvious comment (explains "what" not "why")',
  },
  {
    regex: /const (?:dataList|itemList|resultObj|tempData|dataArray)\b/,
    rule: 'Generic variable name (use domain-specific naming)',
  },
  {
    regex: /margin-top:\s*\d+px|padding:\s*\d+px\s+\d+px/,
    rule: 'Magic number in CSS (no spacing scale)',
  },
  {
    regex: /git commit -m ["'](?:fix|update|changes|wip|stuff)["']/i,
    rule: 'Meaningless commit message',
  },
]

export function checkCode(input: string): CodeViolation[] {
  const violations: CodeViolation[] = []

  for (const { regex, rule } of patterns) {
    const match = input.match(regex)
    if (match) {
      violations.push({ rule, match: match[0] })
    }
  }

  return violations
}
