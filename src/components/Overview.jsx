import { useReveal } from '../hooks/useReveal'
import { education, experience } from '../data/portfolio'
import { colors } from '../styles/tokens'
import SectionLabel from './SectionLabel'

function LogoPlaceholder({ logo, fallback, size = 72 }) {
  const boxStyle = {
    width: size,
    height: size,
    flexShrink: 0,
  }

  if (logo?.src) {
    return (
      <div style={boxStyle}>
        <img
          src={logo.src}
          alt={logo.alt || fallback}
          style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
        />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={logo?.alt || fallback}
      style={{
        ...boxStyle,
        border: `1px dashed ${colors.border}`,
        background: 'rgba(255, 255, 255, 0.02)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 4,
        textAlign: 'center',
      }}
    >
      <span
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 10,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: colors.tertiary,
          lineHeight: 1.2,
        }}
      >
        {logo?.placeholder || 'LOGO'}
      </span>
    </div>
  )
}

function EntryList({ items }) {
  return (
    <div>
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 20,
            paddingBottom: i < items.length - 1 ? 24 : 0,
            marginBottom: i < items.length - 1 ? 24 : 0,
            borderBottom: i < items.length - 1 ? `1px solid ${colors.border}` : 'none',
          }}
        >
          <LogoPlaceholder logo={item.logo} fallback={item.sub || item.title} size={72} />

          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: colors.tertiary, letterSpacing: '0.08em', marginBottom: 3 }}>
              {item.year}
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 17, color: colors.primary, marginBottom: 2 }}>
              {item.title}
            </p>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: colors.secondary, marginBottom: item.details ? 12 : 0 }}>
              {item.sub}
            </p>

            {item.details && (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {item.details.map((d, j) => (
                  <li key={j} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <span style={{ color: colors.tertiary, fontSize: 10, marginTop: 2, flexShrink: 0 }}>–</span>
                    <span style={{ flex: 1, fontFamily: "'Space Mono', monospace", fontSize: 10, color: colors.secondary, lineHeight: 1.65, textAlign: 'justify' }}>
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Overview() {
  const ref = useReveal()

  return (
    <section style={{ padding: '80px 24px' }}>
      <SectionLabel>Background</SectionLabel>

      <div
        ref={ref}
        className="reveal overview-grid"
      >
        <div>
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 9,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: colors.secondary,
              marginBottom: 20,
            }}
          >
            Education
          </p>
          <EntryList items={education} />
        </div>

        <div className="overview-divider" aria-hidden="true" />

        <div>
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 9,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: colors.secondary,
              marginBottom: 20,
            }}
          >
            Experience
          </p>
          <EntryList items={experience} />
        </div>
      </div>
    </section>
  )
}
