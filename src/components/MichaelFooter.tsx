import { Icon } from '@iconify/react'
import { FONTS } from '../theme'
import Topography from './Topography'
import { useBreakpoint } from '../hooks/useBreakpoint'

// Footer modeled on michaeltsirakis.com's structure - a "Say hello" CTA line,
// then Email / Elsewhere / Based-in columns, then a copyright line - rebuilt
// with Abu's real contact details, not copied content.
export default function MichaelFooter({ dark = false }: { dark?: boolean }) {
  const bg = dark ? '#0a0a0a' : '#1a1a1a'
  const textPrimary = '#ffffff'
  const textMuted = dark ? '#8a8a8a' : '#94a3b8'
  const labelGreen = '#00cbb4'
  const { isMobile } = useBreakpoint()

  return (
    <footer style={{ position: 'relative', width: '100%', background: bg, color: textPrimary, fontFamily: FONTS.body, overflow: 'hidden', isolation: 'isolate' }}>
      {/* Topography contour-line landscape behind the footer content. It fades
          in from the top edge (mask) so there is no visible seam where the
          page ends and the footer begins, and it ignores pointer events so
          every link stays clickable - the effect itself listens on the window,
          so the lines still react to the cursor. */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0, #000 220px)',
          maskImage: 'linear-gradient(to bottom, transparent 0, #000 220px)',
        }}
      >
        <Topography
          color={labelGreen}
          lineCount={isMobile ? 16 : 22}
          lineWidth={1.4}
          elevation={1.2}
          tilt={34}
          speed={0.18}
          glow={0.85}
          fog={0.3}
          brightness={1.9}
          opacity={1}
          hoverEffect="lift"
          clickEffect="pulse"
          dpr={isMobile ? 1 : undefined}
        />
      </div>
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', padding: '5rem 2rem 2.5rem' }}>
        <a
          href="mailto:abusyeed10202@gmail.com"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '16px',
            fontFamily: FONTS.display,
            fontSize: 'clamp(2.75rem, 9vw, 6.5rem)',
            fontWeight: 200,
            color: textPrimary,
            textDecoration: 'underline',
            textUnderlineOffset: '10px',
            lineHeight: 1,
          }}
        >
          Say hello
        </a>

        <div style={{ marginTop: '6rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem' }}>
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: labelGreen, marginBottom: '1rem' }}>Socials</div>
            <div style={{ display: 'flex', gap: '22px' }}>
              <a href="https://linkedin.com/in/abusyeed1/" target="_blank" rel="noreferrer" aria-label="LinkedIn" style={{ display: 'inline-flex', color: textPrimary }}>
                <Icon icon="mdi:linkedin" width={36} />
              </a>
              <a href="https://www.behance.net/abusyeed107527" target="_blank" rel="noreferrer" aria-label="Behance" style={{ display: 'inline-flex', color: textPrimary }}>
                <Icon icon="mdi:behance" width={36} />
              </a>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: labelGreen, marginBottom: '1rem' }}>Based in</div>
            <span style={{ fontSize: '1.6rem', fontFamily: FONTS.display, lineHeight: 1.2 }}>Chennai, India</span>
          </div>
        </div>

        <div style={{ marginTop: '5rem', paddingTop: '1.5rem', borderTop: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.12)'}`, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', fontSize: '0.78rem', color: textMuted }}>
          <span>© {new Date().getFullYear()} Abu Syeed</span>
          <span>Designed and built in Chennai</span>
        </div>
      </div>
      {/* Open band below the copyright line - nothing sits on top of it, so the
          same Topography layer above reads clearly here as the page's last view. */}
      <div aria-hidden="true" style={{ position: 'relative', zIndex: 1, height: isMobile ? 160 : 260 }} />
    </footer>
  )
}
