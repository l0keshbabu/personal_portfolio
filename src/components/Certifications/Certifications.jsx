import Reveal from "../Reveal.jsx";
import "./Certifications.css";
import { useState } from "react";

const CERTS = [
  {
    title: "Microsoft Certified: Azure AI Fundamentals (AI-901)",
    issuer: "Microsoft",
    year: "2026",
    description:
      "A Microsoft certification validating foundational knowledge of artificial intelligence, machine learning, generative AI, and AI solutions using Microsoft Azure. Achieved an exam score of 916/1000.",
    points: [
      "Understanding AI and machine learning concepts and workloads",
      "Generative AI, large language models, and prompt engineering",
      "Microsoft Foundry, AI agents, and model deployment",
      "Azure AI services for language, speech, vision, and content understanding",
      "Responsible AI principles and ethical AI development",
    ],
    link: "YOUR_MICROSOFT_CREDENTIAL_URL",
  },
  {
    title: "Python Full Stack Development Training",
    issuer: "Quality Thoughts Institute",
    year: "2025",
    description:
      "A comprehensive program focused on building end-to-end web applications, covering backend, frontend, and practical full-stack workflows.",
    points: [
      "Backend development using Python and Django",
      "Frontend development with HTML, CSS, and JavaScript",
      "Database design and CRUD operations using MySQL",
      "Understanding full-stack architecture and application flow",
    ],
    link: "https://drive.google.com/file/d/1Ek62H3ENMFyKy788n9NFFY1Hdc3L3EQE/view?usp=sharing",
  },
  {
    title: "Wipro TalentNext — Java Full Stack Development",
    issuer: "Wipro TalentNext",
    year: "2024",
    description:
      "Foundational certification in full-stack development, focused on core Java, basic backend development, and frontend fundamentals.",
    points: [
      "Core Java concepts including OOP and exception handling",
      "Introduction to backend development using Java and JDBC",
      "Basics of HTML, CSS, and JavaScript for frontend development",
      "Application flow and database connectivity using MySQL",
    ],
    link: "https://drive.google.com/file/d/1qy_LbLAPemi85nzFq307HQX9eXpG46IN/view?usp=drive_link",
  },
  {
    title:
      "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle University",
    year: "2025",
    description:
      "Foundational certification covering AI concepts, Generative AI, Large Language Models (LLMs), and Oracle Cloud AI services.",
    points: [
      "Fundamentals of Artificial Intelligence and Machine Learning",
      "Generative AI concepts, Large Language Models (LLMs), and Prompt Engineering",
      "Oracle Cloud Infrastructure (OCI) AI services and use cases",
      "Responsible AI principles and practical AI applications",
    ],
    link: "https://drive.google.com/file/d/1thz6BOjQTZhenypA3CRQmtmYPGyMZYlY/view",
  },
];

function Certifications() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="certs" className="section certs">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">04 · Certifications</p>
          <h2 className="section-title">Credentials &amp; training</h2>
        </Reveal>

        <div
          id="certifications-grid"
          className={`certs__grid ${showAll ? "certs__grid--expanded" : ""}`}
        >
          {CERTS.map((cert, i) => (
            <Reveal
              delay={0.07 * (i % 3)}
              key={cert.title}
              className={i >= 3 ? "cert-card--extra" : ""}
            >
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="cert-card"
                aria-label={`View certificate: ${cert.title}`}
              >
                <div className="cert-card__head">
                  <div>
                    <h3>{cert.title}</h3>
                    <span className="cert-card__issuer">{cert.issuer}</span>
                  </div>
                  <span className="cert-card__year">{cert.year}</span>
                </div>

                <p className="cert-card__desc">{cert.description}</p>

                <ul className="cert-card__points">
                  {cert.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <span className="cert-card__cta">
                  View certificate{" "}
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {CERTS.length > 3 && (
          <div className="certs__actions">
            <button
              type="button"
              className="certs__toggle"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              aria-controls="certifications-grid"
            >
              {showAll ? "Show less" : "View more"}
              <i
                className={`fa-solid ${
                  showAll ? "fa-chevron-up" : "fa-chevron-down"
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Certifications;
