import React, { useState } from "react";
import skillLanguages from '../assets/images/skill-3d-languages.jpg';
import skillPipelines from '../assets/images/skill-3d-pipelines.jpg';
import skillLakehouse from '../assets/images/skill-3d-lakehouse.jpg';
import skillCloud from '../assets/images/skill-3d-cloud.jpg';
import { ScaleBar } from "./ArchDiagrams";
import '../assets/styles/Expertise.scss';

interface SkillCardData {
  code: string;
  ref: string;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  accent: 'rose' | 'slate' | 'ochre' | 'sage';
  items: string[];
}

const skillCards: SkillCardData[] = [
  {
    code: "01",
    ref: "LANG · CS",
    image: skillLanguages,
    alt: "3D architectural studio model representing programming languages and computer science",
    title: "Languages & Core CS",
    subtitle: "Programming & Software Foundations",
    accent: "rose",
    items: [
      "Python",
      "SQL",
      "C++",
      "Java",
      "Shell Scripting",
      "DSA",
      "OOP",
      "DBMS",
    ],
  },
  {
    code: "02",
    ref: "DE · ELT",
    image: skillPipelines,
    alt: "3D architectural studio model representing data engineering pipelines and orchestration",
    title: "Data Pipelines & Orchestration",
    subtitle: "Processing & Workflow Automation",
    accent: "sage",
    items: [
      "Apache Spark",
      "PySpark",
      "Pandas",
      "dbt",
      "Apache Airflow",
      "ETL / ELT",
      "SQL Transforms",
    ],
  },
  {
    code: "03",
    ref: "DW · LAKE",
    image: skillLakehouse,
    alt: "3D architectural studio model representing data warehousing and medallion lakehouse layers",
    title: "Warehousing & Lakehouse",
    subtitle: "Modeling & Medallion Architecture",
    accent: "ochre",
    items: [
      "Snowflake",
      "Delta Lake",
      "Medallion Arch",
      "Data Modeling",
      "Query Optimization",
      "CTEs & Windows",
      "ACID Transactions",
    ],
  },
  {
    code: "04",
    ref: "CLOUD · OPS",
    image: skillCloud,
    alt: "3D architectural studio model representing cloud platforms, Docker containers, and DevOps",
    title: "Cloud, DevOps & Tools",
    subtitle: "Infrastructure, Containers & CI/CD",
    accent: "slate",
    items: [
      "AWS (S3)",
      "Microsoft Azure",
      "Databricks",
      "Docker",
      "Git",
      "GitHub Actions",
      "CI/CD Pipelines",
    ],
  },
];

const SkillMaquetteCard: React.FC<{ card: SkillCardData }> = ({ card }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 8 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      className={`skill-model-card accent-${card.accent}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="skill-card-head">
        <span className="skill-col-num">{card.code}</span>
        <span className="skill-col-ref">{card.ref}</span>
      </div>

      <div className="skill-3d-frame">
        <img src={card.image} alt={card.alt} loading="lazy" />
      </div>

      <div className="skill-card-body">
        <h3>{card.title}</h3>
        <span className="skill-card-sub">{card.subtitle}</span>
        <div className="flex-chips">
          {card.items.map((label) => (
            <span key={label} className="arch-tag">
              {label}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

function Expertise() {
  return (
    <section className="sheet-wrapper" id="expertise">
      <div className="arch-sheet">
        <div className="sheet-running-header">
          <span>SECTION 01 · <span className="running-accent">TECHNICAL SKILLS</span></span>
          <span>SHEET 01 / 07</span>
        </div>

        <div className="plate-header centered">
          <div className="plate-title-lockup">
            <span className="plate-numeral" aria-hidden="true">01</span>
            <h1 className="plate-title">Skills</h1>
          </div>
          <p className="plate-subtitle">Languages, Data Engineering &amp; Cloud Tools</p>
          <p className="plate-lead">
            Core languages, frameworks, data platforms, and DevOps tools from my resume—presented
            as interactive 3D architectural models.
          </p>
        </div>

        <div className="skills-3d-grid">
          {skillCards.map((card) => (
            <SkillMaquetteCard key={card.code} card={card} />
          ))}
        </div>

        <div className="sheet-running-footer">
          <ScaleBar label="4 DOMAINS · 3D MAQUETTES" />
          <span>DWG NO. DE-01</span>
        </div>
      </div>
    </section>
  );
}

export default Expertise;
