import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBehance } from '@fortawesome/free-brands-svg-icons';
import { SiteAnalysisCircle, ScaleBar } from "./ArchDiagrams";
import '../assets/styles/Main.scss';

const tocEntries = [
  { num: "01", title: "Skills", subtitle: "Languages, Tools & Stack", id: "expertise" },
  { num: "02", title: "Proof Chain", subtitle: "Problem to Outcome Board", id: "proof-chain" },
  { num: "03", title: "Career History", subtitle: "Chronology & Community Roles", id: "history" },
  { num: "04", title: "Personal Projects", subtitle: "Open Monograph Case Spreads", id: "projects" },
  { num: "05", title: "Certifications", subtitle: "Credentials & Honors", id: "certificates" },
  { num: "06", title: "Achievements", subtitle: "Awards, Tech Talks & Highlights", id: "gallery" },
  { num: "07", title: "Contact", subtitle: "Inquiry & Colophon", id: "contact" },
];

function Main() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="sheet-wrapper hero-wrapper" id="top">
      <div className="arch-sheet arch-spread hero-spread">
        <div className="spread-spine" aria-hidden="true" />

        {/* LEFT PAGE — Cover Plate inspired by Reference Image 1 */}
        <div className="spread-page spread-page-left hero-left-page">
          <div className="sheet-running-header">
            <span>FOLIO 00 · <span className="running-accent">COVER SHEET</span></span>
            <span>BENGALURU · 2026</span>
          </div>

          <div className="plate-header hero-plate-header">
            <div className="plate-title-lockup">
              <span className="plate-numeral" aria-hidden="true">00</span>
              <h1 className="plate-title hero-name">Chethan R</h1>
            </div>
            <p className="plate-subtitle">Data Engineer &nbsp;|&nbsp; B.E. Computer Science &amp; Design</p>
            <div className="plate-meta-row">
              <span>KS Institute of Technology (2024–2027)</span>
              <span className="meta-sep">|</span>
              <span>NASA OSDR</span>
              <span className="meta-sep">|</span>
              <span>Null Point</span>
              <span className="meta-sep">|</span>
              <span>Bengaluru, IN</span>
            </div>
            <p className="plate-lead">
              Computer Science &amp; Design undergraduate at KS Institute of Technology focused on
              data engineering, scalable cloud lakehouses, dimensional warehousing, and parallel AI
              compute—winner of 1st Place for V-GPU Engineering Project.
            </p>
          </div>

          {/* Architectural Portrait Cutout Plate */}
          <div className="hero-portrait-stage">
            <div className="hero-wireframe-bg" aria-hidden="true" />
            <div className="hero-portrait-frame">
              <span className="corner-tick tl" />
              <span className="corner-tick tr" />
              <span className="corner-tick bl" />
              <span className="corner-tick br" />
              <img src="https://github.com/chethancr13.png" alt="Chethan R" />
            </div>
            <div className="hero-portrait-caption">
              <span className="fig-code">FIG. 00</span>
              <span className="fig-label">Author Portrait &amp; Profile Plate</span>
            </div>
          </div>

          <div className="hero-social-bar">
            <a href="https://github.com/chethancr13" target="_blank" rel="noreferrer" className="hero-social-link">
              <GitHubIcon fontSize="small" />
              <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/chethancr13/" target="_blank" rel="noreferrer" className="hero-social-link">
              <LinkedInIcon fontSize="small" />
              <span>LinkedIn</span>
            </a>
            <a href="https://www.behance.net/chethanr4" target="_blank" rel="noreferrer" className="hero-social-link">
              <FontAwesomeIcon icon={faBehance} />
              <span>Behance</span>
            </a>
            <a href="mailto:chethancr55621@gmail.com" className="hero-social-link">
              <span>chethancr55621@gmail.com</span>
            </a>
            <a href="tel:+916363649180" className="hero-social-link">
              <span>+91 6363649180</span>
            </a>
          </div>

          <div className="sheet-running-footer">
            <ScaleBar label="NTS" showNorth />
            <span>DWG NO. DE-00</span>
          </div>
        </div>

        {/* RIGHT PAGE — 2x3 Circular Diagrams + Sheet Index (Reference Image 1) */}
        <div className="spread-page hero-right-page">
          <div className="sheet-running-header">
            <span>SYSTEM &amp; PRACTICE ANALYSIS</span>
            <span>SHEET 00 / 07</span>
          </div>

          <div className="analysis-circles-grid">
            <SiteAnalysisCircle variant="modeling" label="Data Modeling" />
            <SiteAnalysisCircle variant="elt" label="ELT / dbt Flow" />
            <SiteAnalysisCircle variant="lakehouse" label="Lakehouse" />
            <SiteAnalysisCircle variant="orchestration" label="Orchestration" />
            <SiteAnalysisCircle variant="quality" label="Data Quality" />
            <SiteAnalysisCircle variant="science" label="Open Science" />
          </div>

          <div className="hero-index-section">
            <h2 className="hero-index-heading">Portfolio Index &amp; Site Map</h2>
            <p className="hero-index-desc">
              A curated monograph of data engineering systems, dimensional schemas,
              cloud lakehouse pipelines, open science research, and community work.
            </p>

            <ul className="monograph-toc">
              {tocEntries.map((item) => (
                <li key={item.id}>
                  <button type="button" className="toc-row" onClick={() => scrollTo(item.id)}>
                    <span className="toc-num">{item.num}</span>
                    <span className="toc-title">{item.title}</span>
                    <span className="toc-leader" aria-hidden="true" />
                    <span className="toc-sub">{item.subtitle}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sheet-running-footer">
            <span>CHETHAN R — MONOGRAPH</span>
            <span>REV. 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Main;
