
import { useState } from 'react'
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
  jmeter: `${deviconBase}/jmeter/jmeter-original.svg`,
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

  return (
    <div
      className="certificate-modal-overlay"
      onClick={onClose}
    >
      <div
        className="certificate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="certificate-modal-header">
          <div>
            <p className="certificate-modal-title">
              {certificate.title}
            </p>

            <p className="certificate-modal-issuer">
              {certificate.issuer}
            </p>
          </div>

          <button
            type="button"
            className="certificate-modal-close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            ×
          </button>
        </div>

        <div className="certificate-modal-image-container">
          <img
            src={certificate.image}
            alt={certificate.title}
            className="certificate-modal-image"
          />
        </div>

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
      </div>
    </div>
  )
}

/* ── Technology Groups ────────────────────────── */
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

/* ── Skills Section ───────────────────────────── */
export default function Skills() {
  const ref = useReveal()
  const [selectedCertificate, setSelectedCertificate] = useState(null)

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
            onPreview={setSelectedCertificate}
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

      {/* Certificate Preview Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  )
}
