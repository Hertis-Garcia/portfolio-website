import { useState, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useReveal } from '../hooks/useReveal'
import { certifications, technologies } from '../data/portfolio'
import { colors } from '../styles/tokens'
import SectionLabel from './SectionLabel'

const deviconBase =
  'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'

const iconMap = {
  javascript: `${deviconBase}/javascript/javascript-original.svg`,
  typescript: `${deviconBase}/typescript/typescript-original.svg`,
  react: `${deviconBase}/react/react-original.svg`,
  python: `${deviconBase}/python/python-original.svg`,
  java: `${deviconBase}/java/java-original.svg`,
  csharp: `${deviconBase}/csharp/csharp-original.svg`,
  playwright: `${deviconBase}/playwright/playwright-original.svg`,
  postman: `${deviconBase}/postman/postman-original.svg`,
  jmeter: '/Jmeter.png',
  git: `${deviconBase}/git/git-original.svg`,
  github: `${deviconBase}/github/github-original.svg`,
  githubactions: `${deviconBase}/githubactions/githubactions-original.svg`,
  amazonwebservices: `${deviconBase}/amazonwebservices/amazonwebservices-original.svg`,
  mysql: `${deviconBase}/mysql/mysql-original.svg`,
  microsoftsqlserver: `${deviconBase}/microsoftsqlserver/microsoftsqlserver-original.svg`,
  mongodb: `${deviconBase}/mongodb/mongodb-original.svg`,
}

/* ── Certification List ───────────────────────── */
function CertificationList({ items, onPreview }) {
  return (
    <div className="certifications-scroll">
      {items.map((cert) => (
        <div
          className="certification-item"
          key={cert.title}
          role="button"
          tabIndex={0}
          onClick={() => onPreview(cert)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onPreview(cert)
            }
          }}
          title={`View ${cert.title}`}
        >
          <div className="certification-item-info">
            <p className="certification-item-title">
              {cert.title}
            </p>

            <p className="certification-item-issuer">
              {cert.issuer}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ── Certificate Preview Modal ───────────────── */
function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null

  const isPDF = certificate.image.toLowerCase().endsWith('.pdf')

  return (
    <div
      className="certificate-modal-overlay"
      onClick={onClose}
    >
      <div
        className="certificate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="certificate-modal-header">
          <div className="certificate-modal-heading">
            <p className="certificate-modal-title">
              {certificate.title}
            </p>

            <p className="certificate-modal-issuer">
              {certificate.issuer}
            </p>
          </div>

          {/* Close Button */}
          <button
            type="button"
            className="certificate-modal-close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            ×
          </button>
        </div>

        {/* Certificate Viewer */}
        <div className="certificate-modal-image-container">
          {isPDF ? (
            <iframe
              src={`${certificate.image}#view=FitH`}
              title={certificate.title}
              className="certificate-modal-pdf"
            />
          ) : (
            <img
              src={certificate.image}
              alt={certificate.title}
              className="certificate-modal-image"
            />
          )}
        </div>

        {/* External Credential Link */}
        {certificate.link && (
          <a
            href={certificate.link}
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-modal-link"
          >
            View credential online ↗
          </a>
        )}

        {/* PDF Open Link */}
        {isPDF && (
          <a
            href={certificate.image}
            target="_blank"
            rel="noopener noreferrer"
            className="certificate-modal-link"
          >
            Open PDF in new tab ↗
          </a>
        )}
      </div>
    </div>
  )
}

/* ── Technology Groups ───────────────────────── */
function TechnologyGroups({ groups }) {
  return (
    <div>
      {groups.map((group, index) => (
        <div
          key={group.category}
          style={{
            paddingBottom: index < groups.length - 1 ? 20 : 0,
            marginBottom: index < groups.length - 1 ? 20 : 0,
            borderBottom:
              index < groups.length - 1
                ? `1px solid ${colors.border}`
                : 'none',
          }}
        >
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 9,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: colors.secondary,
              marginBottom: 14,
            }}
          >
            {group.category}
          </p>

          <div className="skills-tool-grid">
            {group.tools.map((tool) => (
              <div
                key={tool.name}
                className="skills-tool"
                title={tool.name}
              >
                <img
                  src={iconMap[tool.icon]}
                  alt=""
                  loading="lazy"
                />

                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ── Skills Section ─────────────────────────── */
export default function Skills() {
  const ref = useReveal()
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  const scrollPositionRef = useRef(0)

  /* ── Capture Scroll Position Before Opening ── */
  const openCertificate = (certificate) => {
    scrollPositionRef.current = window.scrollY
    setSelectedCertificate(certificate)
  }

  /* ── Lock Scroll & Restore Original Position ── */
  useLayoutEffect(() => {
    if (!selectedCertificate) return

    const body = document.body
    const html = document.documentElement
    const scrollPosition = scrollPositionRef.current

    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    }

    const previousHtmlOverflow = html.style.overflow
    const previousScrollBehavior = html.style.scrollBehavior

    body.style.position = 'fixed'
    body.style.top = `-${scrollPosition}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    body.style.overflow = 'hidden'

    html.style.overflow = 'hidden'

    return () => {
      body.style.position = previousBodyStyles.position
      body.style.top = previousBodyStyles.top
      body.style.left = previousBodyStyles.left
      body.style.right = previousBodyStyles.right
      body.style.width = previousBodyStyles.width
      body.style.overflow = previousBodyStyles.overflow

      html.style.overflow = previousHtmlOverflow

      html.style.scrollBehavior = 'auto'

      window.scrollTo({
        top: scrollPosition,
        left: 0,
        behavior: 'instant',
      })

      html.style.scrollBehavior = previousScrollBehavior
    }
  }, [selectedCertificate])

  return (
    <section style={{ padding: '80px 24px' }}>
      <SectionLabel>Skills & Toolset</SectionLabel>

      <div
        ref={ref}
        className="reveal skills-layout"
      >
        {/* Certifications */}
        <div>
          <p className="skills-column-label">
            Certifications
          </p>

          <CertificationList
            items={certifications}
            onPreview={openCertificate}
          />
        </div>

        {/* Divider */}
        <div
          className="skills-divider"
          aria-hidden="true"
        />

        {/* Tools & Technologies */}
        <div>
          <p className="skills-column-label">
            Tools & Technologies
          </p>

          <TechnologyGroups groups={technologies} />
        </div>
      </div>

      {/* Render Modal Outside Site Stacking Context */}
      {selectedCertificate &&
        createPortal(
          <CertificateModal
            certificate={selectedCertificate}
            onClose={() => setSelectedCertificate(null)}
          />,
          document.body,
        )}
    </section>
  )
}