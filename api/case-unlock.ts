import type { VercelRequest, VercelResponse } from '@vercel/node'
import { unlock } from './_caseStudy.js'

function getClientIp(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for']
  const ip = Array.isArray(fwd) ? fwd[0] : fwd?.split(',')[0]
  return (ip || req.socket?.remoteAddress || 'unknown').trim()
}

// POST { code } -> 200 { content } | 401 | 429 | 503. The code is checked on the
// server against an environment variable; it is never part of any response.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' })
  const { code } = (req.body ?? {}) as { code?: unknown }
  const result = await unlock(code, getClientIp(req))
  return res.status(result.status).json(result.body)
}
