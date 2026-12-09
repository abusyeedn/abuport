// Server-only. Files starting with "_" in /api are never exposed as routes, and
// nothing here is imported by the client bundle - the write-up below is only
// ever sent to someone who has entered the correct access code.
//
// The access code is NOT in this repo. It is read from the CASE_STUDY_PIN
// environment variable (Vercel project settings in production, .env.local in
// local dev - both are untracked), compared in constant time, and never echoed
// back in any response.
import { createHash, timingSafeEqual } from 'crypto'

// Same shape as the client's CardData / CaseStudySection (KynhoodBentoCards.tsx), so
// the page renders through the shared case-study template. Kept as a local type
// because this file must never be imported by client code.
export type CaseSection = {
  heading: string
  body?: string
  list?: string[]
  boxes?: { title: string; text: string; tag?: string }[]
  boxesCols?: number
  quote?: string
  highlightList?: string[]
  image?: { src: string; caption?: string }
}
export type CaseContent = {
  title: string
  subtitle: string
  description: string
  features: string[]
  accent: string
  icon: string
  image: string
  meta: { label: string; value: string; icon: string }[]
  caseStudy: CaseSection[]
}

// Deliberately generic: no company, product, client, vendor or system names,
// no internal figures, no data fields, no real records. Problem and approach only.
const CONTENT: CaseContent = {
  title: 'Letting billing teams tag claim responses with rules they write themselves',
  subtitle: 'A no-code rules builder for a healthcare billing admin app',
  description:
    'I designed a rules builder where non-engineers describe what they look for in payer responses, and every matching claim line gets a clear tag, shown right where the team already reviews responses. It was prototyped on made-up data and handed to the development team.',
  features: [
    'Rules written as plain "all of these" and "any of these" conditions',
    'Tags shown on the existing responses screen, ready to filter',
    'A plain-language preview of every rule as it is built',
    'Draft, active and disabled states, with history kept',
  ],
  accent: '#16a34a',
  icon: '🏷️',
  image: '/gallery/rules-builder/cover.svg',
  meta: [
    { label: 'Role', value: 'Product Designer', icon: 'solar:user-id-bold' },
    { label: 'Platforms', value: 'Web admin app', icon: 'solar:devices-bold' },
    { label: 'Status', value: 'Prototype handed to development', icon: 'solar:flag-bold' },
    { label: 'Data', value: 'Made-up sample data only', icon: 'solar:shield-check-bold' },
  ],
  caseStudy: [
    {
      heading: 'Context',
      body:
        'After a claim is sent to an insurer, the insurer replies line by line with codes explaining what was paid, adjusted or denied. Billing teams read these replies all day.\n\nThe replies are where money is won or lost, but the signals that matter are buried in volume, and spotting them takes experience.',
    },
    {
      heading: 'Core Problems',
      boxesCols: 2,
      boxes: [
        { tag: 'Codes', title: 'Cryptic and spread across fields', text: 'One reply carries several codes in different places, so the same reply was **read differently by different people**.' },
        { tag: 'Timing', title: 'Problem claims found late', text: 'Teams found them **by hand**, with filters and spreadsheets, often after the window to act had narrowed.' },
        { tag: 'Reports', title: 'The same report, rebuilt again', text: 'Spotting a pattern, like one insurer reducing a certain kind of visit, meant **rebuilding the same report** every time.' },
        { tag: 'Knowledge', title: 'Experience lived in people\'s heads', text: 'What an experienced biller knew to look for **was not in the tool**, so it left with them.' },
      ],
    },
    {
      heading: 'The Goal',
      body:
        'Let non-engineers write down what they look for as a rule, and have every matching claim line carry a clear tag, right where the team already reviews responses.\n\nVersion one is only about tagging. Alerts come after.',
      quote: 'A tag is a trigger, not a diagnosis. It says "look here". The person still decides what to do.',
    },
    {
      heading: 'How I Approached It',
      boxesCols: 2,
      boxes: [
        { title: 'Learn the domain first', text: 'I mapped the path from a claim being sent to money being posted, and how teams read each reply along the way.' },
        { title: 'Rules in plain English first', text: 'Every rule was written in words and **confirmed by billing experts** before I designed anything around it.' },
        { title: 'Design for how people think', text: 'A name, a tag, and conditions grouped as "all of these" or "any of these", with optional "else if" branches.' },
        { title: 'Check it says what you meant', text: 'A plain-language preview updates as the rule is built, so the reader can **verify it** before saving.' },
      ],
    },
    {
      heading: 'The Rule Builder',
      body:
        'The form stays small on purpose. Pick a field, pick how to compare it, pick the values. Rules have simple states: draft, active and disabled. Nothing is deleted, so history is kept, and versioning stays out of sight.\n\nOnce a rule is active, matching lines show the tag in the responses table, where people can filter and act.',
      image: {
        src: '/gallery/rules-builder/cover.svg',
        caption: 'Illustration with made-up sample data: the rule on the left, tagged lines on the right',
      },
    },
    {
      heading: 'Key Decisions',
      body: 'Instead of just "I built a rules builder", here is why each part exists.',
      boxes: [
        { title: 'Billing vocabulary, not technical words', text: 'People see the terms they already use. The engineering detail stays underneath.' },
        { title: 'One clear reading order for AND and OR', text: 'The part non-technical users misread most, so it got the **most iteration**.' },
        { title: 'A small, consistent set of tag names', text: 'Instead of every rule inventing its own name and the table filling with near-duplicates.' },
        { title: 'Neutral tags, no priority levels', text: 'Colour and ranking can be added once real use shows they are needed.' },
        { title: 'Tags in a dense table cell', text: 'All of them, a few plus a count, or only a count. I tested each against dense rows.' },
        { title: 'Friendly labels, written out underneath', text: 'The screen can offer shortcuts, but they are saved as plain conditions.' },
      ],
    },
    {
      heading: 'Safeguards',
      body: 'A rules tool can quietly give wrong answers, so I designed the guardrails in from the start.',
      list: [
        'Combinations of data that could be counted twice or matched wrongly are fixed in advance. Users choose from valid options instead of building them freely.',
        'The builder only offers fields approved for rules, which also keeps sensitive information out of reach.',
        'Empty, invalid and duplicate rules are caught before saving.',
      ],
    },
    {
      heading: 'Testing and What Is Next',
      body:
        'I tested every AND, OR and else-if path against made-up data. That shows the logic works. It does not prove the rules catch real cases, which needs a sample of real responses labelled by billers.',
      list: [
        'Next: alerts that tell the right people when a tag count crosses a threshold, with trends by insurer or practice.',
        'Later: other kinds of data, and events that other systems can act on.',
      ],
    },
    {
      heading: 'What I Took From It',
      highlightList: [
        'In a domain full of codes, the shared language is the product. Designing it with the people who use it mattered more than any single screen.',
        'Writing the rule in words first caught more problems than prototyping did.',
        'Saying plainly what a number measures, before showing it, builds trust.',
      ],
    },
  ],
}

// ---- access check ---------------------------------------------------------

const MAX_FAILS = 5
const WINDOW_MS = 15 * 60 * 1000
// Best-effort per-instance limiter (resets on cold start). With a 4-digit code
// a durable store (e.g. Upstash/Vercel KV) would be needed for a hard lockout.
const fails = new Map<string, { count: number; start: number }>()

function digest(value: string) {
  return createHash('sha256').update(value).digest()
}

function matches(input: string, expected: string) {
  return timingSafeEqual(digest(input), digest(expected))
}

export async function unlock(pin: unknown, ip: string): Promise<{ status: number; body: Record<string, unknown> }> {
  const expected = process.env.CASE_STUDY_PIN
  if (!expected) return { status: 503, body: { error: 'unavailable' } }

  const now = Date.now()
  const entry = fails.get(ip)
  if (entry && now - entry.start > WINDOW_MS) fails.delete(ip)
  const current = fails.get(ip)
  if (current && current.count >= MAX_FAILS) return { status: 429, body: { error: 'too_many_attempts' } }

  if (typeof pin !== 'string' || pin.length === 0 || pin.length > 32 || !matches(pin, expected)) {
    const next = fails.get(ip) ?? { count: 0, start: now }
    next.count += 1
    fails.set(ip, next)
    await new Promise((r) => setTimeout(r, 400))
    return { status: 401, body: { error: 'wrong_code' } }
  }

  fails.delete(ip)
  return { status: 200, body: { content: CONTENT } }
}
