
import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { projects } from "../data/portfolio";
import { colors } from "../styles/tokens";
import SectionLabel from "./SectionLabel";

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="project-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#080808" : colors.black,
        display: "flex",
        flexDirection: "column",
        textAlign: "left",
        border: hovered
          ? `1px solid ${colors.primary}`
          : `1px solid ${colors.border}`,
        borderRadius: 10,
        transition: "all 0.18s",
        overflow: "hidden",
        overflow: "hidden",
        height: "100%",
        width: "100%",
      }}
    >
      {/* Project Thumbnail */}
      {project.image && (
        <div
          style={{
            width: "100%",
            aspectRatio: "16 / 9",
            overflow: "hidden",
            background: "#111",
          }}
        >
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transition: "transform 0.3s ease",
              transform: hovered ? "scale(1.03)" : "scale(1)",
            }}
          />
        </div>
      )}

      {/* Card Content */}
      <div
        style={{
          padding: "24px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 9,
          flex: 1,
        }}
      >
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 10,
            color: colors.tertiary,
            letterSpacing: "0.08em",
          }}
        >
          {project.num}
        </span>

        <p
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: 15,
            color: colors.primary,
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {project.name}
        </p>

        <p
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            color: colors.secondary,
            lineHeight: 1.7,
            flex: 1,
            margin: 0,
          }}
        >
          {project.desc}
        </p>

        {/* Tags */}
        <div
          className="project-tags"
          style={{ display: "flex", flexWrap: "wrap", gap: 5 }}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 9,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: colors.tertiary,
                border: `1px solid ${colors.border}`,
                padding: "2px 7px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Project Link */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 10,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: hovered ? colors.secondary : colors.tertiary,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            marginTop: 2,
            transition: "color 0.15s",
          }}
        >
          View Project →
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useReveal();
  const [activeCategory, setActiveCategory] = useState("cloud");

  const filteredProjects = projects.filter(
    (project) => project.category === activeCategory,
  );

  const categories = [
    { id: "cloud", label: "Cloud" },
    { id: "qa", label: "QA" },
    { id: "automation", label: "Automation" },
  ];

  return (
    <section id="projects" style={{ padding: "80px 24px" }}>
      <SectionLabel>Projects</SectionLabel>

      {/* Category Filters */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 0,
          marginBottom: 24,
        }}
      >
        {categories.map((category) => {
          const isActive = activeCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              aria-pressed={isActive}
              style={{
                minWidth: 118,
                padding: "10px 20px",
                border: `1px solid ${
                  isActive ? colors.primary : colors.border
                }`,
                background: isActive ? colors.primary : colors.black,
                color: isActive ? colors.black : colors.secondary,
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      {/* Horizontal Scrollable Project Section */}
      <div
        ref={ref}
        className="reveal projects-scroll"
        style={{
          display: "flex",
          gap: 16,
          overflowX: "auto",
          overflowY: "hidden",
          paddingBottom: 16,
          scrollBehavior: "smooth",
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "thin",
          scrollbarColor: `${colors.primary} ${colors.black}`,
        }}
      >
        {filteredProjects.map((project) => (
          <div
            key={project.num}
            style={{
              flex: "0 0 320px",
              minWidth: 0,
              display: "flex",
              scrollSnapAlign: "start",
            }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
