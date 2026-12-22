import React from "react";
import { ProofStageDiagram, ScaleBar } from "./ArchDiagrams";
import '../assets/styles/ProofChain.scss';

const stages = [
  { key: "problem", label: "problem" },
  { key: "site", label: "site" },
  { key: "process", label: "process" },
  { key: "decision", label: "decision" },
  { key: "result", label: "final result" },
  { key: "role", label: "my role" },
] as const;

const roleResponsibilities = [
  "Data Modeling",
  "Pipeline Development",
  "dbt & Lineage",
  "Airflow Orchestration",
  "Data Quality Tests",
  "Monitoring & Docs",
];

function ProofChain() {
  return (
    <section className="sheet-wrapper" id="proof-chain">
      <div className="arch-sheet proof-board-sheet">
        <div className="sheet-running-header">
          <span>SECTION 02 · <span className="running-accent">ENGINEERING METHODOLOGY</span></span>
          <span>SHEET 02 / 07</span>
        </div>

        {/* Classic Image 2 Top-Left Serif Heading with Short Underline */}
        <div className="proof-board-heading">
          <span className="proof-numeral">02</span>
          <div>
            <h1>Proof Chain</h1>
            <div className="proof-title-rule" />
          </div>
          <p className="proof-board-sub">
            From fragmented source systems to verified, analytics-ready architecture.
          </p>
        </div>

        {/* Horizontal Node Timeline & 6-Column Exhibition Grid */}
        <div className="proof-scroll-wrap">
          <div className="proof-grid">
            {/* Stage Labels + Continuous Hairline Axis with Hollow Nodes */}
            {stages.map((stage, idx) => (
              <div className="proof-stage-header" key={stage.key}>
                <span className="proof-stage-label">{stage.label}</span>
                <div className={`proof-axis-row ${idx === 0 ? 'first' : ''} ${idx === stages.length - 1 ? 'last' : ''}`}>
                  <span className="proof-axis-line left" />
                  <span className="proof-axis-node" />
                  <span className="proof-axis-line right" />
                </div>
              </div>
            ))}

            {/* Stage Content Columns */}
            <div className="proof-col">
              <ProofStageDiagram stage="problem" />
              <p className="proof-col-note">Siloed sources, inconsistent keys &amp; slow BI queries.</p>
            </div>

            <div className="proof-col">
              <ProofStageDiagram stage="site" />
              <p className="proof-col-note">Source audit, schema mapping &amp; throughput topology.</p>
            </div>

            <div className="proof-col">
              <ProofStageDiagram stage="process" />
              <p className="proof-col-note">Layered Bronze → Silver → Gold iterative transformations.</p>
            </div>

            <div className="proof-col">
              <ProofStageDiagram stage="decision" />
              <p className="proof-col-note">Star schema, SCD Type 2 &amp; partitioned fact design.</p>
            </div>

            <div className="proof-col">
              <ProofStageDiagram stage="result" />
              <p className="proof-col-note">Verified warehouse metrics &amp; resilient scheduled runs.</p>
            </div>

            {/* Reference Image 2 Bordered Right-Side Role Column */}
            <div className="proof-col proof-role-col">
              <div className="proof-role-card">
                <div className="proof-role-title">Data Engineer</div>
                <div className="proof-role-divider" />
                <ul className="proof-role-list">
                  {roleResponsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="proof-role-footer">End-to-End Ownership</div>
              </div>
            </div>
          </div>
        </div>

        <div className="sheet-running-footer">
          <ScaleBar label="PROCESS FLOW · NTS" showNorth />
          <span>DWG NO. DE-02</span>
        </div>
      </div>
    </section>
  );
}

export default ProofChain;
