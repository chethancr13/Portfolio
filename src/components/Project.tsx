import React, { useState } from "react";
import NorthEastIcon from '@mui/icons-material/NorthEast';
import GitHubIcon from '@mui/icons-material/GitHub';
import vgpuOutCfdLoop from '../assets/images/vgpu-out-cfd-loop.jpg';
import vgpuOutCadAssembled from '../assets/images/vgpu-out-cad-assembled.jpg';
import vgpuOutCadExploded from '../assets/images/vgpu-out-cad-exploded.jpg';
import vgpuOutDwg20001 from '../assets/images/vgpu-out-dwg-20001.jpg';
import vgpuOutGpuFea from '../assets/images/vgpu-out-gpu-fea.jpg';
import vgpuOutDwg20051 from '../assets/images/vgpu-out-dwg-20051.jpg';
import vgpuOutDwg20104 from '../assets/images/vgpu-out-dwg-20104.jpg';
import vgpuOutDwg20002 from '../assets/images/vgpu-out-dwg-20002.jpg';
import {
  StarSchemaCutaway,
  WarehouseSectionElevation,
  ScaleBar,
} from "./ArchDiagrams";
import {
  VGpuDCExplodedDiagram,
  VGpuBoltExplodedDiagram,
  VGpuSystemArchElevation,
} from "./VGpuDiagrams";
import '../assets/styles/Project.scss';

const vgpuOutputs = [
  { src: vgpuOutCfdLoop, code: "OUT-01", title: "CFD Velocity · PG25 Glycol Loop", sub: "ASME B31.3 · SF 1.77×" },
  { src: vgpuOutGpuFea, code: "OUT-02", title: "BOLT-1420 Live Stress FEA", sub: "141.6 MPa · 2.8 L/min" },
  { src: vgpuOutCadAssembled, code: "OUT-03", title: "3D CAD Structure · Assembled (0%)", sub: "12-Part DC Assembly" },
  { src: vgpuOutCadExploded, code: "OUT-04", title: "3D CAD Structure · Exploded (100%)", sub: "Full Stack Separation" },
  { src: vgpuOutDwg20001, code: "OUT-05", title: "DWG 20001 · BOLT-1420 Card", sub: "REV D · Scale 1:2" },
  { src: vgpuOutDwg20002, code: "OUT-06", title: "DWG 20002 · 42U Server Rack", sub: "REV C · Scale 1:10" },
  { src: vgpuOutDwg20051, code: "OUT-07", title: "DWG 20051 · QDC Coupling", sub: "REV C · Scale 1:1" },
  { src: vgpuOutDwg20104, code: "OUT-08", title: "DWG 20104 · Riser Manifold", sub: "REV B · Scale 1:5" },
];

function Project() {
  const [vgpuView, setVgpuView] = useState<'dc' | 'bolt'>('dc');
  const [activeOutIdx, setActiveOutIdx] = useState<number | null>(null);

  const openOutput = (idx: number) => {
    setActiveOutIdx(idx);
    document.body.style.overflow = 'hidden';
  };

  const closeOutput = () => {
    setActiveOutIdx(null);
    document.body.style.overflow = 'auto';
  };

  const nextOutput = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeOutIdx === null) return;
    setActiveOutIdx((activeOutIdx + 1) % vgpuOutputs.length);
  };

  const prevOutput = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeOutIdx === null) return;
    setActiveOutIdx((activeOutIdx - 1 + vgpuOutputs.length) % vgpuOutputs.length);
  };

  return (
    <section className="sheet-wrapper" id="projects">
      {/* Section Header Strip */}
      <div className="arch-sheet projects-intro-sheet">
        <div className="sheet-running-header">
          <span>SECTION 04 · <span className="running-accent">SELECTED WORKS &amp; PLATES</span></span>
          <span>SHEET 04 / 07</span>
        </div>

        <div className="plate-header centered" style={{ marginBottom: 4 }}>
          <div className="plate-title-lockup">
            <span className="plate-numeral" aria-hidden="true">04</span>
            <h1 className="plate-title">Personal Projects</h1>
          </div>
          <p className="plate-subtitle">2 Featured Projects · Exploded CAD &amp; Data Architecture Spreads</p>
          <p className="plate-lead">
            Architectural spreads presenting the two core engineering projects from my resume—pairing
            interactive exploded diagrams and isometric cutaways with elevation sections and detail plates.
          </p>
        </div>
      </div>

      {/* PROJECT 01 — V-GPU for AI Computing and Parallel Computing (1st Place, Engineering Project) */}
      <article className="arch-sheet arch-spread project-spread">
        <div className="spread-spine" aria-hidden="true" />

        <div className="spread-page spread-page-left project-left-page">
          <div className="sheet-running-header">
            <span>PLATE 01 · <span className="running-accent">EXPLODED CAD DIAGRAM</span></span>
            <span>DE-04A · L</span>
          </div>

          <div className="plate-header project-plate-header">
            <div className="plate-title-lockup">
              <span className="plate-numeral" aria-hidden="true">01</span>
              <h2 className="plate-title project-spread-title">
                V-GPU for AI Computing and Parallel Computing
              </h2>
            </div>
            <p className="plate-subtitle">1st Place, Engineering Project &nbsp;|&nbsp; Docker Parallel Compute</p>
            <div className="plate-meta-row">
              <span>1st Place · KSIT</span>
              <span className="meta-sep">|</span>
              <span>FastAPI &amp; cgroups v2</span>
              <span className="meta-sep">|</span>
              <span>28/28 Tests Pass</span>
            </div>
          </div>

          {/* Toggle between Data Center 12-Part Assembly & BOLT-1420 Card */}
          <div className="vgpu-view-toggle" role="tablist" aria-label="Switch V-GPU exploded view">
            <button
              type="button"
              className={`vgpu-tab-btn ${vgpuView === 'dc' ? 'active' : ''}`}
              onClick={() => setVgpuView('dc')}
            >
              DC Assembly (DWG 20901)
            </button>
            <button
              type="button"
              className={`vgpu-tab-btn ${vgpuView === 'bolt' ? 'active' : ''}`}
              onClick={() => setVgpuView('bolt')}
            >
              BOLT-1420 GPU (DWG 20001)
            </button>
          </div>

          <div className="cutaway-stage">
            {vgpuView === 'dc' ? <VGpuDCExplodedDiagram /> : <VGpuBoltExplodedDiagram />}
          </div>

          <div className="cutaway-legend-block">
            <div className="legend-meta">
              <h3>{vgpuView === 'dc' ? "12-Part Data Center Assembly" : "BOLT-1420 Accelerator Card"}</h3>
              <span>{vgpuView === 'dc' ? "Interactive Exploded Isometric · DWG 20901" : "Interactive Exploded Axonometric · 267 × 111.2 mm"}</span>
              <p>
                Built a virtual graphics card (V-GPU) for AI and parallel computing workloads,
                running tasks in parallel via Docker containers—completing more tasks in less time
                and with lower energy consumption.
              </p>
            </div>
            <ul className="legend-list">
              {vgpuView === 'dc' ? (
                <>
                  <li>01. 20901 DC Portal Structure</li>
                  <li>02. 20412 Chiller Header Plant</li>
                  <li>03. 20104 Riser Manifold (Ø88.9)</li>
                  <li>04. 20218 Microchannel Cold Plates</li>
                  <li>05. 20503 42U Rack &amp; SXM Trays</li>
                  <li>06. 20309 CDU / Heat Exchanger</li>
                  <li>07. 20051 Dripless QDC Coupling</li>
                  <li>08. 20802 Raised Floor &amp; Pumps</li>
                </>
              ) : (
                <>
                  <li>01. 0.35mm Fin Cu Cold Plate</li>
                  <li>02. Dual QDC Ports (12°C / 28°C)</li>
                  <li>03. Dual 48 GB HBM3e (3.2 TB/s)</li>
                  <li>04. 16+4 Phase Digital VRM</li>
                  <li>05. 2× 800G QSFP-DD Cages</li>
                  <li>06. 16-Layer FR4 · PCIe 5.0 x16</li>
                </>
              )}
            </ul>
          </div>

          <div className="sheet-running-footer">
            <ScaleBar label="AXON · NTS" />
            <span>PAGE 01A</span>
          </div>
        </div>

        <div className="spread-page project-right-page">
          <div className="sheet-running-header">
            <span>ARCHITECTURE &amp; DETAIL DRAWINGS</span>
            <span>DE-04A · R</span>
          </div>

          <div className="right-section-header">
            <h3>Multi-Tier Control Plane &amp; ASME Y14.5 CAD Plates</h3>
            <p>
              Four decoupled architectural tiers linking the React/Tauri dashboard, async
              FastAPI/WebSocket gateway (1 Hz), multi-policy scheduler (FIFO, Fair-Share, Priority,
              SJF, Time-Slicing), green 6ND compute engine, and air-gapped AST-BM25 RAG copilot.
            </p>
          </div>

          <VGpuSystemArchElevation />

          <div className="project-bottom-bar">
            <div className="project-tags">
              {["Docker", "FastAPI", "cgroups v2", "PyTorch", "React 18", "Rust / Tauri"].map((tag) => (
                <span className="arch-tag" key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-action-links">
              <a
                href="https://github.com/chethancr13"
                target="_blank"
                rel="noreferrer"
                className="project-inspect-link github-link"
              >
                <GitHubIcon fontSize="small" />
                <span>GitHub Repo</span>
              </a>
            </div>
          </div>

          <div className="sheet-running-footer">
            <span>ASME Y14.5 / ESC 1:10</span>
            <span>PAGE 01B</span>
          </div>
        </div>
      </article>

      {/* V-GPU LIVE OUTPUT CAPTURES (Part of Project 01) */}
      <div className="arch-sheet vgpu-outputs-sheet">
        <div className="sheet-running-header">
          <span>PLATE 01C · <span className="running-accent">V-GPU OUTPUT CAPTURES</span></span>
          <span>8 LIVE STUDIO SCREENS</span>
        </div>

        <div className="vgpu-outputs-grid">
          {vgpuOutputs.map((out, idx) => (
            <button
              type="button"
              key={out.code}
              className="vgpu-out-card"
              onClick={() => openOutput(idx)}
            >
              <div className="vgpu-out-img-box">
                <img src={out.src} alt={out.title} loading="lazy" />
              </div>
              <div className="vgpu-out-meta">
                <span className="out-code">{out.code}</span>
                <strong>{out.title}</strong>
                <span className="out-sub">{out.sub}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="sheet-running-footer">
          <ScaleBar label="OUTPUT SHEET · CLICK TO ENLARGE" />
          <span>DWG NO. DE-04A · OUT</span>
        </div>
      </div>

      {/* PROJECT 02 — E-Commerce Sales Data Warehouse & Analytics Pipeline */}
      <article className="arch-sheet arch-spread project-spread last-spread">
        <div className="spread-spine" aria-hidden="true" />

        <div className="spread-page spread-page-left project-left-page">
          <div className="sheet-running-header">
            <span>PLATE 02 · <span className="running-accent">AXONOMETRIC CUTAWAY</span></span>
            <span>DE-04B · L</span>
          </div>

          <div className="plate-header project-plate-header">
            <div className="plate-title-lockup">
              <span className="plate-numeral" aria-hidden="true">02</span>
              <h2 className="plate-title project-spread-title">
                E-Commerce Sales Data Warehouse &amp; Analytics Pipeline
              </h2>
            </div>
            <p className="plate-subtitle">KS Institute of Technology &nbsp;|&nbsp; Star Schema &amp; Airflow</p>
            <div className="plate-meta-row">
              <span>5 Dimensions · 2 Facts</span>
              <span className="meta-sep">|</span>
              <span>12+ Airflow DAGs</span>
              <span className="meta-sep">|</span>
              <span>65% Faster Queries</span>
            </div>
          </div>

          <div className="cutaway-stage">
            <StarSchemaCutaway />
          </div>

          <div className="cutaway-legend-block">
            <div className="legend-meta">
              <h3>E-Commerce Warehouse Plan</h3>
              <span>Level 02 · Star Schema Floorplate</span>
              <p>
                Designed a star schema (5 dimension tables, 2 fact tables) with 12+ Airflow DAGs,
                incremental SCD Type 2 loading, 65% faster queries via indexing and partitioning,
                dbt models with testing &amp; documentation, and interactive KPI dashboards.
              </p>
            </div>
            <ul className="legend-list">
              <li>01. Fact Sales Table</li>
              <li>02. Fact Orders Table</li>
              <li>03. Dim Customer (SCD2)</li>
              <li>04. Dim Product Catalog</li>
              <li>05. Dim Date Hierarchy</li>
              <li>06. Dim Store &amp; Channel</li>
            </ul>
          </div>

          <div className="sheet-running-footer">
            <ScaleBar label="AXON · NTS" />
            <span>PAGE 02A</span>
          </div>
        </div>

        <div className="spread-page project-right-page">
          <div className="sheet-running-header">
            <span>SECTION &amp; DETAIL DRAWINGS</span>
            <span>DE-04B · R</span>
          </div>

          <div className="right-section-header">
            <h3>Sección Transversal · Pipeline Elevation</h3>
            <p>
              Cross-section from raw operational ingestion through staging, curated marts,
              dbt transformations, and KPI dashboards tracking revenue trends, customer
              segmentation, and product performance.
            </p>
          </div>

          <WarehouseSectionElevation />

          <div className="project-bottom-bar">
            <div className="project-tags">
              {["SQL", "Airflow", "dbt", "Star Schema", "SCD Type 2"].map((tag) => (
                <span className="arch-tag" key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-action-links">
              <a
                href="https://github.com/chethancr13"
                target="_blank"
                rel="noreferrer"
                className="project-inspect-link github-link"
              >
                <GitHubIcon fontSize="small" />
                <span>GitHub Repo</span>
              </a>
              <a
                href="https://www.linkedin.com/in/chethancr13/details/projects/"
                target="_blank"
                rel="noreferrer"
                className="project-inspect-link"
              >
                <span>LinkedIn</span>
                <NorthEastIcon fontSize="small" />
              </a>
            </div>
          </div>

          <div className="sheet-running-footer">
            <span>ESC 1:50 DETAILS</span>
            <span>PAGE 02B</span>
          </div>
        </div>
      </article>

      {/* V-GPU Output Lightbox */}
      {activeOutIdx !== null && (
        <div className="lightbox-overlay" onClick={closeOutput}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 1080 }}>
            <button type="button" className="lightbox-close" onClick={closeOutput} title="Close">
              ×
            </button>
            <button type="button" className="lightbox-nav-btn prev" onClick={prevOutput} title="Previous">
              ‹
            </button>
            <button type="button" className="lightbox-nav-btn next" onClick={nextOutput} title="Next">
              ›
            </button>
            <div className="lightbox-media-wrapper">
              <img src={vgpuOutputs[activeOutIdx].src} alt={vgpuOutputs[activeOutIdx].title} />
            </div>
            <div className="lightbox-details">
              <div className="lightbox-meta">
                <span className="lightbox-tag">
                  {vgpuOutputs[activeOutIdx].code} · V-GPU OUTPUT
                </span>
                <span>{vgpuOutputs[activeOutIdx].sub}</span>
              </div>
              <h2 className="lightbox-title">{vgpuOutputs[activeOutIdx].title}</h2>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Project;
