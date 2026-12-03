import { useState } from "react";
import { colors } from "../styles/tokens";

export default function Hero() {
  return (
    <section className="hero-layout">
      {/* LEFT: Introduction */}
      <div className="hero-content">
        <p className="fade-item hero-status" style={{ animationDelay: "0.1s" }}>
          Available for opportunities · Manila, PH
        </p>

        <h1 className="fade-item hero-name" style={{ animationDelay: "0.25s" }}>
          Darius Garcia
        </h1>

        <p className="fade-item hero-role" style={{ animationDelay: "0.4s" }}>
          DevOps&nbsp; / &nbsp;Quality Assurance&nbsp; / &nbsp;AI Automation
        </p>

        <p
          className="fade-item hero-description"
          style={{ animationDelay: "0.5s" }}
        >
          I am passionate about understanding software from end to end,
          optimizing processes through automation and continuous improvement,
          and ensuring the delivery of functional, reliable software that meets
          both technical and user expectations.
        </p>
      </div>

      {/* RIGHT: Profile + Buttons */}
      <div
        className="fade-item hero-image-container"
        style={{ animationDelay: "0.45s" }}
      >
        <div className="hero-image-frame">
          <img
            src="/hero-anime.webp"
            alt="Anime portrait"
            className="hero-image hero-image-anime"
          />

          <img src="/profile.jpg" alt="Darius Garcia" className="hero-image" />
        </div>

        <div className="hero-actions">
          <HeroButton href="https://canva.link/a2kmw1wm2mswxbb">
            Resume
          </HeroButton>

          <HeroButton href="mailto:darius.forworkgarcia@gmail.com">
            Contact Me
          </HeroButton>

          <HeroButton href="#projects">Projects</HeroButton>
        </div>
      </div>
    </section>
  );
}

function HeroButton({ href, children }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 10,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        textDecoration: "none",
        padding: "12px 18px",
        border: `1px solid ${hovered ? colors.primary : colors.border}`,
        color: hovered ? colors.black : colors.primary,
        background: hovered ? colors.primary : "transparent",
        transition: "all 0.2s ease",
      }}
    >
      {children}
    </a>
  );
}
