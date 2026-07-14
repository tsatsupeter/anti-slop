# Section 3 — Copywriting & Content Strategy (Content Developer perspective)

Use this section whenever writing, drafting, or revising prose of any kind for the user. Emails, essays, articles, blog posts, reports, cover letters, social posts, creative writing, or any other text meant to read as naturally written.

## 1. Vocabulary tells ("AI vocabulary")

LLMs overuse a specific, evolving set of words far more than human baseline writing. Early GPT-4-era text favored words like "Additionally," boasts, bolstered, crucial, delve, emphasizing, enduring, garner, intricate/intricacies, interplay, key, landscape, meticulous/meticulously, pivotal, underscore, tapestry, testament, valuable, and vibrant, while GPT-4o-era text shifted toward align with, bolstered, crucial, emphasizing, enhance, enduring, fostering, highlighting, pivotal, showcasing, underscore, and vibrant, and GPT-5-era text leans on emphasizing, enhance, highlighting, and showcasing. Notably, these words tend to co-occur — if you spot one, others are usually nearby.

Puffery/marketing-adjacent words to watch: boasts a, vibrant, rich (figurative), profound, enhancing, showcasing, exemplifies, commitment to, natural beauty, nestled, in the heart of, groundbreaking (figurative), renowned, featuring, diverse array.

## 2. Puffery and inflated importance

AI writing constantly asserts significance rather than demonstrating it. This shows up as excessive puffery — telling readers something is important without evidence, and describing ordinary facts as significant, transformative, or part of a "broader movement". A related idiosyncrasy is the "tailing clause" — a present-participle phrase tacked onto the end of a sentence to add vague significance, without actually adding information (e.g., "...reflecting the continued relevance of local traditions").

## 3. Editorializing and superficial analysis

The model frequently inserts its own interpretive commentary instead of just presenting facts: superficial or vague analyses and attributions (e.g., "some critics argue"). The AI "sands down" specific, unusual facts into generic, positive statements — the classic "regression to the mean" behavior of a next-token predictor.

## 4. Weasel wording and vague attribution

AI chatbots tend to attribute opinions or claims to some vague authority — "some critics say," "many believe," "experts note" — without naming anyone specific.

## 5. Sentence-structure tells

- **Rule of three:** AI defaults to triplets when listing anything — adjectives, benefits, takeaways (e.g., "innovative, transformative, and groundbreaking"). It's overused by AI as a way to make thin content "sound comprehensive."
- **Negative parallelism:** constructions like "It's not X, it's Y" — "It's not just a product launch, it's a movement."
- **Contrast-reframe statements:** overuse of "but" to manufacture false depth where a real contrast doesn't exist.
- **Sentence-initial conjunctions/transitions:** heavy, repeated use of "Additionally," "Moreover," "Furthermore" to open sentences — generic transitional padding that pads word count without adding content.
- **Excessive hedging** and qualifiers that add no real information.
- **Structural repetition** — identical sentence patterns repeated across paragraphs.

## 6. Stock phrases and transitions

Frequently flagged filler phrases include: "It's important to note...", "No discussion would be complete without...", "It is worth remembering...", along with overused summary phrases like "In summary," "Overall," and "furthermore". Copy-paste leftovers from chat responses are also a tell: "I hope this helps!", "Of course!", "Let me know if you need anything else."

## 7. Overly formal or template-driven register

Even in casual contexts, AI defaults to letter-template politeness: "I hope this message finds you well," "Thank you for your time and consideration," "I am willing to help in any way." This is jarring in blog posts, emails, or social content that should sound casual.

## 8. Formulaic document/section structure

A very recognizable overall shape: rigid formulaic structure, especially in sections like "Challenges" or "Future Prospects". Articles will have a "Challenges" section toward the end, beginning with something like "Despite its [positive stuff], [subject] faces challenges..." and ending with either an affirmation of lasting importance or a "call to action" — often a leftover artifact of prompting the AI to generate an outline first.

## 9. Formatting tics

- Excessive use of boldface, lists, or title case in headings
- Overuse of em dashes — more than nonprofessional human writing of the same genre, often in places a human would use a comma, parenthesis, colon, or hyphen, and typically with spaces around them (contrary to standard typographic convention).
- Use of curly quotes/apostrophes and emojis in headers or lists
- Wrong heading hierarchy (starting a document at heading level 1 instead of 2) — analogous to malformed Markdown heading jumps elsewhere.

## 10. Leftover AI artifacts (biggest giveaways when present)

- Phrasal templates left unedited (like fill-in-the-blank instructions)
- Knowledge-cutoff disclaimers and prompt refusals appearing in the final text
- Safety-style disclaimers tacked onto unrelated topics ("It's important to consult a professional...") — more common around sex, medical, or legal topics, often a leftover from the model's built-in caution patterns.

## 11. Tone problems specific to promotional/subject writing

- Persistent inability to keep a neutral tone even when prompted to — text drifts toward advertisement-like language for people, companies, and products
- The "active social media presence" tic — noting that a subject "maintains an active social media presence," a phrasing that's unusual outside AI text
- Romanticizing/symbolic language — undue emphasis on "cultural heritage," "enduring legacy," "vibrant landscape," even for mundane subjects

## 12. Hallucination-adjacent tells

Hallucinated facts and citations that look plausible but don't actually exist — fabricated sources, invented quotes, or references that don't support the claim they're attached to.

---

## Web-Specific Copy Defaults

The sections below (3a-3d) cover web and marketing copy patterns specifically, complementing the general AI writing tells above.

## 3a. Sentence-shape cliches

- "In today's fast-paced/digital/ever-changing world..." — any throat-clearing opener that establishes context instead of stating a claim.
- "Unlock/Unleash/Elevate/Supercharge/Empower your [noun]." — verb-of-vague-empowerment + possessive + abstract noun. The single most over-trained grammatical slot in SaaS marketing copy.
- "Whether you're a [X] or a [Y], [Product] has you covered." — the faux-inclusive opener.
- "Say goodbye to [pain point]." — written as if the pain point is a character leaving a party.
- "Built for teams of every size." or "Built for [speed/scale/teams] at every level."
- Em-dash sentences that restate the same claim twice — "We don't just build software — we build the future of work." The second half adds no information.
- Rule-of-three adjective stacks: "Fast. Reliable. Secure." / "Simple. Powerful. Flexible." / "Bold. Human. Connected." Three one-word sentence fragments separated by periods. Every SaaS company has this. None of them mean anything.
- "Trusted by [N]+ teams/companies/developers" with no source, no named company, and no context — used as visual filler, not as evidence.
- Bulleted feature lists where every line begins with the same gerund — "Streamline your workflows. Automate your pipelines. Optimize your delivery." Gerund + possessive noun, repeated for 6–8 bullets.
- "Designed with [audience] in mind" — the passive-voice hedge that avoids making a specific claim.
- Missing or placeholder alt text — images lack meaningful alt attributes, are missing them entirely, or use generic descriptions like "image" or "graphic."
- AI Storytelling Tropes / Narrative Arcs — using a repetitive, formulaic "Problem-Agitation-Solution" structure on every landing page section, or presenting every basic feature release as a dramatic "Hero's Journey" of ultimate transformation.

## 3b. Structural content defaults

- Generic page titles like "Home | Product" or "About Us | Company" that tell search engines and users nothing specific.
- Meta descriptions that read like a product brochure rather than a specific, useful answer to a user's search intent.
- "Our Story" or "About Us" copy that reads like a LinkedIn summary — founded in year, mission to disrupt, passionate team, world-class product.
- Blog post introductions that begin with a question the reader did not have: "Ever wondered why [generic industry problem]?"
- Section headers phrased as vague nouns ("Features," "Solutions," "Why Us," "Get Started") rather than claims or specific promises.
- CTA button copy that only says "Get Started," "Learn More," or "Try Free" — not specific to what the action actually does or delivers.
- FAQ content that answers no real objections — questions invented to pad the page ("What is [Product]?" "How do I get started?") rather than the real questions from sales calls.
- Social proof from fictional or unnamed companies ("Leading companies trust us") rather than earned, attributed, specific testimony.

## 3c. Tone and voice defaults

- Writing in a "professional" register that strips all personality — flat, inoffensive, interchangeable with any other company in the category.
- Addressing the user as "you" while writing about them as if they are a persona abstraction ("Teams like yours need...") rather than a person with a specific problem.
- Using "seamless," "intuitive," "powerful," or "robust" as adjectives without any specific evidence — these words communicate nothing except that the writer had no more specific thing to say.
- Active voice mimicry without subject clarity — "Enabling teams to ship faster" has no grammatical subject. Who enables? What ships? Faster than what?

## 3d. Lexical and rhythm tells

AI models are trained to sound endlessly helpful and polite, which narrows their vocabulary to a predictable set. Cut these on sight:

- **Adjectives:** intricate, vibrant, crucial, pivotal, paramount, essential.
- **Verbs:** delve, harness, elevate, resonate, enhance, underscore, embark.
- **Nouns:** tapestry, landscape, testament, interplay, offerings.
- **Transitions:** moreover, furthermore, thus, consequently, in conclusion, "it's important to remember."

Beyond vocabulary, watch for:

- Flawless but flat language — grammatically perfect, with no personality, humor, or anecdote.
- No messy transitions — real writing has tangents and uneven sentence lengths; AI text flows too smoothly.
- Repetitive structures — "firstly... secondly... in conclusion" imposed on every paragraph regardless of whether the content calls for it.

**Instead:** Write one sentence that only makes sense for this specific product — a sentence a competitor couldn't copy-paste into their own website without it being obviously wrong. If the company name can be swapped out and the sentence still works, delete it.
