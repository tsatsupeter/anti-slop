export interface DesignViolation {
  section: string
  rule: string
  match?: string
}

const patterns: Array<{ regex: RegExp; section: string; rule: string }> = [
  {
    regex: /backdrop-filter:\s*blur|backdrop-blur/i,
    section: '1c',
    rule: 'Glassmorphism card (frosted-glass panel)',
  },
  {
    regex: /bg-white\/|rgba\(\s*255.*?0\.[1-4]/i,
    section: '1c',
    rule: 'Translucent white overlay (glassmorphism tell)',
  },
  {
    regex: /border-radius:\s*9999|rounded-full/i,
    section: '1c',
    rule: 'Pill-shaped button (border-radius: 9999px)',
  },
  {
    regex: /rounded-3xl|rounded-2xl|border-radius:\s*(16|20|24)px/i,
    section: '1c',
    rule: 'Excessive border-radius on cards',
  },
  {
    regex: /from-purple|to-blue|from-indigo|to-pink|bg-gradient/i,
    section: '1b',
    rule: 'Purple/blue/pink gradient (AI default palette)',
  },
  {
    regex: /transition:\s*all\s+0\.3s|transition-all\s+duration-300/i,
    section: '5b',
    rule: 'transition: all 0.3s ease (blanket easing)',
  },
  {
    regex: /z-index:\s*(999|9999|99999)/i,
    section: '5b',
    rule: 'z-index: 9999 without stacking strategy',
  },
  {
    regex: /grid-cols-3|grid-cols-6/i,
    section: '1a',
    rule: '3-column or 6-column feature grid',
  },
  {
    regex: /opacity:\s*0\.7|hover:opacity-70/i,
    section: '4b',
    rule: 'Hover = opacity reduction (lazy hover state)',
  },
  {
    regex: /h-screen|min-h-screen|100vh/i,
    section: '1a',
    rule: 'Full-viewport hero section',
  },
  {
    regex: /animate-|animation:|@keyframes\s+float|@keyframes\s+pulse/i,
    section: '4b',
    rule: 'Scroll/entrance animation (check if motion serves content)',
  },
  {
    regex: /!important/i,
    section: '5b',
    rule: '!important used (fix specificity instead)',
  },
]

export function checkDesign(input: string): DesignViolation[] {
  const violations: DesignViolation[] = []

  for (const { regex, section, rule } of patterns) {
    const match = input.match(regex)
    if (match) {
      violations.push({ section, rule, match: match[0] })
    }
  }

  if (!input.includes('<main') && !input.includes('<nav') && !input.includes('<header') && !input.includes('<section') && !input.includes('<article')) {
    if (input.includes('<div') && input.length > 200) {
      violations.push({
        section: '5a',
        rule: 'No semantic HTML (only divs detected)',
      })
    }
  }

  if (input.includes('<img') && !input.includes('alt=')) {
    violations.push({
      section: '4c',
      rule: 'Image without alt text',
    })
  }

  return violations
}
