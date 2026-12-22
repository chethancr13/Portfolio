import React, { useState } from "react";
import { ScaleBar } from "./ArchDiagrams";
import '../assets/styles/Certificates.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCertificate,
  faTrophy,
  faAward,
  faMedal,
  faStar,
  faUsers,
  faLaptopCode,
  faBullhorn,
} from '@fortawesome/free-solid-svg-icons';

export interface AchievementItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  date: string;
  category: 'hackathon' | 'certificate' | 'event';
  categoryLabel: string;
  icon: any;
  accent: 'rose' | 'slate' | 'sage' | 'ochre';
  description: string;
}

const achievementsData: AchievementItem[] = [
  {
    id: "gcp-arcade",
    code: "CR-01",
    title: "Google Cloud Arcade Winner",
    issuer: "Google Cloud Skills Boost",
    date: "2024",
    category: "hackathon",
    categoryLabel: "Prize & Competition",
    icon: faTrophy,
    accent: "ochre",
    description:
      "Winner in the Novice category for cloud solution development and data analytics using Looker Studio and Google Cloud Platform.",
  },
  {
    id: "protocol-24",
    code: "CR-02",
    title: "Protocol '24 National Hackathon",
    issuer: "KSIT & NullPoint",
    date: "2024",
    category: "hackathon",
    categoryLabel: "Hackathon",
    icon: faLaptopCode,
    accent: "rose",
    description:
      "Participated and contributed to Protocol '24, KSIT's premier national hackathon focused on engineering technology for social impact.",
  },
  {
    id: "nasa-osdr",
    code: "CR-03",
    title: "NASA Citizen Scientist – AWG",
    issuer: "NASA Open Science Data Repository",
    date: "Ongoing",
    category: "event",
    categoryLabel: "Research & Community",
    icon: faAward,
    accent: "slate",
    description:
      "Active contributor in the Analysis Working Group (AWG), processing atmospheric and biological data sets with Python and data modeling pipelines.",
  },
  {
    id: "nullpoint-lead",
    code: "CR-04",
    title: "Tech Core Member & Event Coordinator",
    issuer: "NullPoint Club - KSIT",
    date: "2023 – Present",
    category: "event",
    categoryLabel: "Leadership & Events",
    icon: faUsers,
    accent: "sage",
    description:
      "Organized collegiate hackathons, coding contests, and cloud workshops. Spearheaded technical operations and participant mentoring.",
  },
  {
    id: "aws-hackathon",
    code: "CR-05",
    title: "AWS Hackathon For Good Coordinator",
    issuer: "NullPoint in collaboration with AWS",
    date: "2024",
    category: "event",
    categoryLabel: "Leadership & Events",
    icon: faBullhorn,
    accent: "ochre",
    description:
      "Coordinated logistics, judging flow, and technical workshops for the AWS Hackathon For Good collegiate initiative.",
  },
  {
    id: "azure-dp900",
    code: "CR-06",
    title: "Azure Data Fundamentals (DP-900)",
    issuer: "Microsoft",
    date: "2024",
    category: "certificate",
    categoryLabel: "Certification",
    icon: faCertificate,
    accent: "slate",
    description:
      "Validation of core cloud data engineering skills, covering relational & non-relational storage, Azure Synapse, and data warehousing.",
  },
  {
    id: "databricks-lakehouse",
    code: "CR-07",
    title: "Databricks Lakehouse Fundamentals",
    issuer: "Databricks",
    date: "2024",
    category: "certificate",
    categoryLabel: "Certification",
    icon: faMedal,
    accent: "rose",
    description:
      "Comprehensive grounding in unified lakehouse architecture, Delta Lake transaction log semantics, and scalable streaming/batch pipelines.",
  },
  {
    id: "apache-spark",
    code: "CR-08",
    title: "Apache Spark Developer",
    issuer: "Databricks",
    date: "2024",
    category: "certificate",
    categoryLabel: "Certification",
    icon: faStar,
    accent: "ochre",
    description:
      "Certified proficiency in distributed big data processing, DataFrame transformations, and optimization patterns with Apache Spark & PySpark.",
  },
  {
    id: "dbt-fundamentals",
    code: "CR-09",
    title: "dbt Fundamentals",
    issuer: "dbt Labs",
    date: "2024",
    category: "certificate",
    categoryLabel: "Certification",
    icon: faCertificate,
    accent: "sage",
    description:
      "Certified in building modular SQL transformations, data lineage modeling, automated testing, and documentation with dbt Core.",
  },
];

type FilterCategory = 'all' | 'hackathon' | 'certificate' | 'event';

function Certificates() {
  const [filter, setFilter] = useState<FilterCategory>('all');

  const filteredItems =
    filter === 'all'
      ? achievementsData
      : achievementsData.filter((item) => item.category === filter);

  return (
    <section className="sheet-wrapper" id="certificates">
      <div className="arch-sheet">
        <div className="sheet-running-header">
          <span>SECTION 05 · <span className="running-accent">CREDENTIALS &amp; HONORS</span></span>
          <span>SHEET 05 / 07</span>
        </div>

        <div className="plate-header centered">
          <div className="plate-title-lockup">
            <span className="plate-numeral" aria-hidden="true">05</span>
            <h1 className="plate-title">Prizes, Hackathons &amp; Certifications</h1>
          </div>
          <p className="plate-subtitle">Specification Index &amp; Verified Credentials</p>
          <p className="plate-lead">
            Competitions won, hackathons attended, events organized, and verified technical credentials.
          </p>

          <div className="filter-tabs" role="tablist" aria-label="Filter achievements">
            <button
              type="button"
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({achievementsData.length})
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'hackathon' ? 'active' : ''}`}
              onClick={() => setFilter('hackathon')}
            >
              Prizes &amp; Hackathons ({achievementsData.filter((i) => i.category === 'hackathon').length})
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'event' ? 'active' : ''}`}
              onClick={() => setFilter('event')}
            >
              Events &amp; Leadership ({achievementsData.filter((i) => i.category === 'event').length})
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'certificate' ? 'active' : ''}`}
              onClick={() => setFilter('certificate')}
            >
              Certifications ({achievementsData.filter((i) => i.category === 'certificate').length})
            </button>
          </div>
        </div>

        <div className="certificates-grid">
          {filteredItems.map((cert) => (
            <article className={`certificate-card accent-${cert.accent}`} key={cert.id}>
              <div className="certificate-top-row">
                <span className="certificate-code">{cert.code}</span>
                <span className="certificate-icon">
                  <FontAwesomeIcon icon={cert.icon} />
                </span>
              </div>

              <div className="certificate-content">
                <h3>{cert.title}</h3>
                <span className="certificate-issuer">{cert.issuer}</span>
                <div className="certificate-tags-row">
                  <span className="certificate-date">{cert.date}</span>
                  <span className="certificate-category-tag">{cert.categoryLabel}</span>
                </div>
                <p>{cert.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="sheet-running-footer">
          <ScaleBar label={`INDEX · ${filteredItems.length} RECORDS`} />
          <span>DWG NO. DE-05</span>
        </div>
      </div>
    </section>
  );
}

export default Certificates;
