import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react'
import { FONTS, MOTION, MOBILE_TYPE } from '../theme'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { GATED_CASE } from '../data/gatedCase'
import { CaseStudyPanel, type CardData } from '../components/KynhoodBentoCards'
import BackButton from '../components/BackButton'

// The write-up is not part of this bundle. It is fetched from /api/case-unlock
// only after the server accepts the access code, kept in component state (never
// localStorage / sessionStorage), and gone on refresh - the page locks again.
// Once unlocked it renders through the same CaseStudyPanel template as every
// Kynhood case study, so the layout, typography and sections match.
export default function GatedCasePage() {
  const { isMobile } = useBreakpoint()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'wrong' | 'limited' | 'error'>('idle')
  const [card, setCard] = useState<CardData | null>(null)

  const close = () => navigate('/#work')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!code || status === 'loading') return
    setStatus('loading')
    try {
      const res = await fetch('/api/case-unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })
      if (res.ok) {
        const data = (await res.json()) as { content: CardData }
        setCode('')
        setCard(data.content)
        return
      }
      setCode('')
      setStatus(res.status === 401 ? 'wrong' : res.status === 429 ? 'limited' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (card) return <CaseStudyPanel card={card} onClose={close} eyebrow={GATED_CASE.eyebrow} />

  const message =
    status === 'wrong' ? 'That code is not right. Try again.'
    : status === 'limited' ? 'Too many attempts. Please try again later.'
    : status === 'error' ? 'Something went wrong. Please try again.'
    : ''
  const READING_WIDTH = 860

  return (
    <div style={{ minHeight: '100vh', width: '100%', background: '#ffffff' }}>
      {/* Same hero band as the case study template */}
      <div style={{ width: '100%', background: 'linear-gradient(160deg, #043d33 0%, #077a4b 45%, #16a34a 130%)', padding: isMobile ? '5.5rem 1.25rem 3rem' : '9rem 2.5rem 4rem' }}>
        <div style={{ maxWidth: READING_WIDTH, margin: '0 auto' }}>
          <span style={{ fontFamily: FONTS.body, fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)' }}>
            {GATED_CASE.eyebrow} · {GATED_CASE.points[0]}
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: MOTION.easeArray, delay: 0.1 }}
            style={{ margin: '0.75rem 0 0', fontSize: isMobile ? '1.4rem' : 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 700, lineHeight: isMobile ? 1.5 : 1.45, color: '#ffffff', letterSpacing: '-0.01em', fontFamily: FONTS.display }}
          >
            {GATED_CASE.title}
          </motion.h1>
          <p style={{ marginTop: '1.25rem', fontFamily: FONTS.body, fontSize: isMobile ? '0.9375rem' : '1.05rem', lineHeight: 1.5, color: 'rgba(255,255,255,0.8)', maxWidth: 600 }}>
            {GATED_CASE.subtitle}
          </p>
        </div>
      </div>

      <div style={{ maxWidth: READING_WIDTH, margin: '0 auto', padding: isMobile ? '2rem 1.25rem 4rem' : '4rem 2.5rem 6rem' }}>
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: MOTION.easeArray, delay: 0.15 }}
          style={{ background: '#111412', borderRadius: 20, padding: isMobile ? '2rem 1.5rem' : '3rem', textAlign: 'center' }}
        >
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', color: '#ffffff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon icon="solar:lock-outline" width={24} />
          </div>
          <h2 style={{ margin: '1.1rem 0 0', fontFamily: FONTS.display, fontStyle: 'italic', fontSize: '1.15rem', fontWeight: 700, color: '#ffffff' }}>
            This case study is private
          </h2>
          <p style={{ margin: '0.6rem auto 0', maxWidth: 380, fontFamily: FONTS.body, fontSize: isMobile ? MOBILE_TYPE.base : '1rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
            Enter the access code to read it.
          </p>
          <input
            type="password"
            inputMode="numeric"
            autoComplete="off"
            autoFocus
            aria-label="Access code"
            placeholder="Access code"
            value={code}
            onChange={(e) => { setCode(e.target.value.slice(0, 32)); if (status !== 'loading') setStatus('idle') }}
            style={{ marginTop: '1.5rem', width: '100%', maxWidth: 260, padding: '0.85rem 1rem', textAlign: 'center', letterSpacing: '0.35em', fontFamily: FONTS.body, fontSize: '1.1rem', color: '#ffffff', background: 'rgba(255,255,255,0.06)', border: `1px solid ${status === 'wrong' ? '#f87171' : 'rgba(255,255,255,0.2)'}`, borderRadius: 12, outline: 'none' }}
          />
          <div style={{ minHeight: 24, marginTop: 10, fontFamily: FONTS.body, fontSize: '0.85rem', color: '#fca5a5' }} role="alert">{message}</div>
          <button
            type="submit"
            disabled={!code || status === 'loading'}
            style={{ marginTop: 6, padding: '0.8rem 2rem', borderRadius: 999, border: 'none', background: !code || status === 'loading' ? 'rgba(255,255,255,0.25)' : '#ffffff', color: !code || status === 'loading' ? 'rgba(255,255,255,0.7)' : '#0f172a', fontFamily: FONTS.body, fontSize: '0.95rem', fontWeight: 600, cursor: !code || status === 'loading' ? 'default' : 'pointer' }}
          >
            {status === 'loading' ? 'Checking...' : 'Unlock'}
          </button>
        </motion.form>
      </div>

      <BackButton onClick={close} />
    </div>
  )
}
