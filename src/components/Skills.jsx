import { useState, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useReveal } from "../hooks/useReveal";
import { certifications, stack } from "../data/portfolio";
import { colors } from "../styles/tokens";
import SectionLabel from "./SectionLabel";

const deviconBase = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const iconMap = {
  // Development
  TypeScript: `${deviconBase}/typescript/typescript-original.svg`,
  Python: `${deviconBase}/python/python-original.svg`,
  JavaScript: `${deviconBase}/javascript/javascript-original.svg`,
  SQL: "https://cdn.simpleicons.org/mysql/4479A1",
  Dart: `${deviconBase}/dart/dart-original.svg`,
  Java: `${deviconBase}/java/java-original.svg`,
  "C#": `${deviconBase}/csharp/csharp-original.svg`,

  // Backend & Infrastructure
  Git: `${deviconBase}/git/git-original.svg`,
  GitHub: `${deviconBase}/github/github-original.svg`,
  "GitHub Actions": `${deviconBase}/githubactions/githubactions-original.svg`,
  "Android Studio": `${deviconBase}/androidstudio/androidstudio-original.svg`,
  Figma: `${deviconBase}/figma/figma-original.svg`,
  Vercel: "https://cdn.simpleicons.org/vercel/FFFFFF",
  Netlify: `${deviconBase}/netlify/netlify-original.svg`,

  // DevOps & Cloud
  Docker: `${deviconBase}/docker/docker-original.svg`,
  Kubernetes: `${deviconBase}/kubernetes/kubernetes-plain.svg`,
  Kubectl: `${deviconBase}/kubernetes/kubernetes-plain.svg`,
  Minikube: `${deviconBase}/kubernetes/kubernetes-plain.svg`,
  AWS: `${deviconBase}/amazonwebservices/amazonwebservices-original.svg`,
  "AWS Cloud Fundamentals": `${deviconBase}/amazonwebservices/amazonwebservices-original.svg`,
  "CI/CD Concepts": `${deviconBase}/githubactions/githubactions-original.svg`,

  // QA & Testing
  Playwright: `${deviconBase}/playwright/playwright-original.svg`,
  Postman: `${deviconBase}/postman/postman-original.svg`,
  JMeter: "/Jmeter.png",
  Jira: `${deviconBase}/jira/jira-original.svg`,

  // Automation Platforms
  zapier: "https://cdn.simpleicons.org/zapier/FF4A00",
  make: "https://cdn.simpleicons.org/make/6D00CC",
  n8n: "https://cdn.simpleicons.org/n8n/EA4B71",
  powerautomate: "/microsoft-power-automate.webp",
};

/* ── Resolve Tool Details ───────────────────── */
function getToolDetails(item) {
  if (typeof item === "string") {
    return {
      name: item,
      icon: iconMap[item] || null,
    };
  }

  return {
    name: item.name,
    icon: iconMap[item.icon] || iconMap[item.name] || null,
  };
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
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onPreview(cert);
            }
          }}
          title={`View ${cert.title}`}
        >
          <div className="certification-item-info">
            <p className="certification-item-title">{cert.title}</p>

            <p className="certification-item-issuer">{cert.issuer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Certificate Preview Modal ───────────────── */
function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  const isPDF = certificate.image.toLowerCase().endsWith(".pdf");

  return (
    <div className="certificate-modal-overlay" onClick={onClose}>
      <div className="certificate-modal" onClick={(e) => e.stopPropagation()}>
        <div className="certificate-modal-header">
          <div className="certificate-modal-heading">
            <p className="certificate-modal-title">{certificate.title}</p>

            <p className="certificate-modal-issuer">{certificate.issuer}</p>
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
  );
}

/* ── Technology Groups ───────────────────────── */
function TechnologyGroups({ groups }) {
  return (
    <div>
      {groups.map((group, index) => (
        <div
          key={group.label}
          style={{
            paddingBottom: index < groups.length - 1 ? 20 : 0,
            marginBottom: index < groups.length - 1 ? 20 : 0,
            borderBottom:
              index < groups.length - 1 ? `1px solid ${colors.border}` : "none",
          }}
        >
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 9,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: colors.secondary,
              marginBottom: 14,
            }}
          >
            {group.label}
          </p>

          <div className="skills-tool-grid">
            {group.pills.map((item) => {
              const tool = getToolDetails(item);

              return (
                <div key={tool.name} className="skills-tool" title={tool.name}>
                  {tool.icon && (
                    <img
                      src={tool.icon}
                      alt=""
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}

                  <span>{tool.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Skills Section ─────────────────────────── */
export default function Skills() {
  const ref = useReveal();
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const scrollPositionRef = useRef(0);

  /* ── Capture Scroll Position Before Opening ── */
  const openCertificate = (certificate) => {
    scrollPositionRef.current = window.scrollY;
    setSelectedCertificate(certificate);
  };

  /* ── Lock Scroll & Restore Original Position ── */
  useLayoutEffect(() => {
    if (!selectedCertificate) return;

    const body = document.body;
    const html = document.documentElement;
    const scrollPosition = scrollPositionRef.current;

    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    const previousHtmlOverflow = html.style.overflow;
    const previousScrollBehavior = html.style.scrollBehavior;

    body.style.position = "fixed";
    body.style.top = `-${scrollPosition}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    html.style.overflow = "hidden";

    return () => {
      body.style.position = previousBodyStyles.position;
      body.style.top = previousBodyStyles.top;
      body.style.left = previousBodyStyles.left;
      body.style.right = previousBodyStyles.right;
      body.style.width = previousBodyStyles.width;
      body.style.overflow = previousBodyStyles.overflow;

      html.style.overflow = previousHtmlOverflow;
      html.style.scrollBehavior = "auto";

      window.scrollTo({
        top: scrollPosition,
        left: 0,
        behavior: "instant",
      });

      html.style.scrollBehavior = previousScrollBehavior;
    };
  }, [selectedCertificate]);

  return (
    <section style={{ padding: "80px 24px" }}>
      <SectionLabel>Skills & Toolset</SectionLabel>

      <div ref={ref} className="reveal skills-layout">
        {/* Certifications */}
        <div>
          <p className="skills-column-label">Certifications</p>

          <CertificationList
            items={certifications}
            onPreview={openCertificate}
          />
        </div>

        {/* Divider */}
        <div className="skills-divider" aria-hidden="true" />

        {/* Tools & Technologies */}
        <div>
          <p className="skills-column-label">Tools & Technologies</p>

          <div className="certifications-scroll">
            <TechnologyGroups groups={stack} />
          </div>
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
  );
}
