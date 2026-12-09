// Public, non-sensitive card info for the locked case study. The write-up itself
// lives server-side (api/_caseStudy.ts) and is only returned after the access
// code is verified - nothing about its content or the code belongs in this file.
export const GATED_CASE = {
  path: '/case/rules-builder',
  image: '/gallery/rules-builder/cover.svg',
  title: 'Letting billing teams tag claim responses with rules they write themselves',
  subtitle: 'A no-code rules builder for a healthcare billing admin app',
  eyebrow: 'Healthcare SaaS',
  points: ['Product Designer', 'Web admin app', 'Prototype'],
} as const
