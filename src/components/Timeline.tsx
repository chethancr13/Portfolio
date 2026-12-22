import React from "react";
import { ScaleBar } from "./ArchDiagrams";
import '../assets/styles/Timeline.scss';

const historyItems = [
  {
    code: "ED-01",
    date: "09/2024 – 04/2027",
    title: "B.E. in Computer Science & Design",
    org: "KS Institute of Technology · Bangalore, India",
    description:
      "Pursuing Bachelor of Engineering in Computer Science and Design, building strong foundations in DSA, OOP, DBMS, data engineering, cloud platforms, and parallel AI computing.",
    accent: "slate",
  },
  {
    code: "EX-01",
    date: "Experience",
    title: "Tech Core & Event Lead — Null Point",
    org: "Null Point Club · KS Institute of Technology",
    description:
      "Coordinated and executed tech events and hackathons end-to-end, managing logistics, schedules, and participant communication for 100+ attendees. Led sponsorship outreach and acquisition, and managed a cross-functional team of volunteers and coordinators.",
    accent: "rose",
  },
  {
    code: "EX-02",
    date: "Ongoing",
    title: "NASA Open Science Data Repository (OSDR)",
    org: "Community Member · Space Biology Research",
    description:
      "Contributing to NASA's OSDR as a community member, analyzing open scientific datasets to support space biology research. Collaborated with a global community of members to process and validate research data using analytical thinking.",
    accent: "slate",
  },
  {
    code: "EX-03",
    date: "Ongoing",
    title: "Open Source Contributor",
    org: "GitHub · Hacktoberfest & Holopin Badges",
    description:
      "Actively contributing to open source projects, including Hacktoberfest, earning verified Holopin digital badges for developer community contributions. Experienced with Git, GitHub, pull requests, code reviews, and issue tracking.",
    accent: "sage",
  },
  {
    code: "AW-01",
    date: "1st Place",
    title: "1st Place, Engineering Project — V-GPU",
    org: "KS Institute of Technology",
    description:
      "Awarded 1st Place for building V-GPU, a containerized virtual graphics card engine running parallel AI compute workloads via Docker with lower energy consumption.",
    accent: "ochre",
  },
  {
    code: "AW-02",
    date: "Achievement",
    title: "Google Cloud Arcade Winner",
    org: "Novice Category - Cloud Development",
    description:
      "Winner in the Google Cloud Arcade competition (Novice category) for cloud development using Looker Studio and Google Cloud Platform.",
    accent: "ochre",
  },
];

function Timeline() {
  return (
    <section className="sheet-wrapper" id="history">
      <div className="arch-sheet">
        <div className="sheet-running-header">
          <span>SECTION 03 · <span className="running-accent">EDUCATION, EXPERIENCE &amp; HONORS</span></span>
          <span>SHEET 03 / 07</span>
        </div>

        <div className="plate-header centered">
          <div className="plate-title-lockup">
            <span className="plate-numeral" aria-hidden="true">03</span>
            <h1 className="plate-title">Career History</h1>
          </div>
          <p className="plate-subtitle">Education, Leadership, NASA OSDR &amp; Open Source</p>
        </div>

        <div className="datum-timeline">
          <div className="datum-axis" aria-hidden="true" />
          {historyItems.map((item, idx) => (
            <div
              className={`datum-entry ${idx % 2 === 0 ? 'left' : 'right'}`}
              key={item.code}
            >
              <div className="datum-card">
                <div className="datum-card-top">
                  <span className={`datum-code accent-${item.accent}`}>{item.code}</span>
                  <span className="datum-date">{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <h4>{item.org}</h4>
                <p>{item.description}</p>
              </div>
              <div className="datum-marker" aria-hidden="true">
                <span className="datum-dot" />
                <span className="datum-connector" />
              </div>
            </div>
          ))}
        </div>

        <div className="sheet-running-footer">
          <ScaleBar label="CHRONOLOGY · VERTICAL DATUM" />
          <span>DWG NO. DE-03</span>
        </div>
      </div>
    </section>
  );
}

export default Timeline;
