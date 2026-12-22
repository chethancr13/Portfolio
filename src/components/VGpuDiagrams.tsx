import React, { useState } from "react";

// =============================================================================
// V-GPU Interactive Architectural Exploded & ASME CAD Diagram Plates
// Converted directly from the user's V-GPU PDF report & 8 CAD/CFD screenshots
// =============================================================================

// -----------------------------------------------------------------------------
// 1. 12-Part Data Center Structure — Interactive Exploded Isometric Diagram
//    (Converts user's 3D CAD Structure 0% & 100% exploded screenshots)
// -----------------------------------------------------------------------------
export const VGpuDCExplodedDiagram: React.FC = () => {
  const [explode, setExplode] = useState<number>(62);
  const t = explode / 100; // 0 = assembled, 1 = fully exploded

  // Offsets in SVG units for each assembly layer
  const dyRoof = -58 * t;
  const dyChiller = -38 * t;
  const dyManifold = -20 * t;
  const dyColdPlate = -10 * t;
  const dxRack = 26 * t;
  const dyRack = 2 * t;
  const dxCdu = -26 * t;
  const dyCdu = 14 * t;
  const dyFloor = 38 * t;

  return (
    <div className="exploded-interactive-card">
      <div className="exploded-toolbar">
        <span className="exploded-badge">DWG 20901 · 12-PART DC ASSEMBLY</span>
        <div className="exploded-controls">
          <div className="explode-presets">
            {[0, 50, 100].map((val) => (
              <button
                key={val}
                type="button"
                className={`preset-btn ${explode === val ? "active" : ""}`}
                onClick={() => setExplode(val)}
              >
                {val}%
              </button>
            ))}
          </div>
          <label className="explode-slider-wrap">
            <span>EXPLODE: {explode}%</span>
            <input
              type="range"
              min={0}
              max={100}
              value={explode}
              onChange={(e) => setExplode(Number(e.target.value))}
              aria-label="Explode data center assembly"
            />
          </label>
        </div>
      </div>

      <svg
        viewBox="0 0 520 390"
        className="monograph-svg"
        role="img"
        aria-label="Interactive exploded isometric diagram of V-GPU 12-part data center structure"
      >
        {/* Faint drafting axis background */}
        <g stroke="var(--rule-light)" strokeWidth="0.6" strokeDasharray="3 3">
          <line x1="260" y1="16" x2="260" y2="376" />
          <line x1="40" y1="210" x2="480" y2="210" />
        </g>

        {/* Vertical explosion guide lines connecting layers */}
        {t > 0.08 && (
          <g stroke="var(--ink-faint)" strokeWidth="0.6" strokeDasharray="2 3" opacity={0.45 + 0.45 * t}>
            <line x1="120" y1={130 + dyRoof} x2="120" y2={265 + dyFloor} />
            <line x1="400" y1={130 + dyRoof} x2="400" y2={265 + dyFloor} />
            <line x1="260" y1={85 + dyRoof} x2="260" y2={315 + dyFloor} />
          </g>
        )}

        {/* LAYER 1: 20802 Raised Floor Pedestal + 20608 Pump Volute */}
        <g transform={`translate(0, ${dyFloor})`}>
          {/* Base plenum grid slab */}
          <polygon
            points="260,198 430,262 260,322 90,258"
            fill="var(--accent-slate)"
            fillOpacity="0.16"
            stroke="var(--ink)"
            strokeWidth="0.95"
          />
          <polygon
            points="90,258 260,322 260,334 90,270"
            fill="var(--accent-slate)"
            fillOpacity="0.28"
            stroke="var(--ink)"
            strokeWidth="0.9"
          />
          <polygon
            points="260,322 430,262 430,274 260,334"
            fill="var(--ink-faint)"
            fillOpacity="0.25"
            stroke="var(--ink)"
            strokeWidth="0.9"
          />
          {/* Raised floor grid lines */}
          <g stroke="var(--accent-slate)" strokeWidth="0.45" opacity="0.65">
            <line x1="132" y1="242" x2="302" y2="306" />
            <line x1="175" y1="226" x2="345" y2="290" />
            <line x1="217" y1="211" x2="387" y2="275" />
            <line x1="145" y1="278" x2="315" y2="218" />
            <line x1="192" y1="296" x2="362" y2="236" />
          </g>
          {/* 20608 Dual Pump Volute Units */}
          {[
            [176, 256],
            [208, 268],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle
                cx={cx}
                cy={cy}
                r="10"
                fill="var(--paper-pure)"
                stroke="var(--accent-slate)"
                strokeWidth="1.2"
              />
              <circle cx={cx} cy={cy} r="4.5" fill="var(--accent-slate)" fillOpacity="0.35" />
            </g>
          ))}
          {/* Callout 08 */}
          <line x1="140" y1="286" x2="140" y2="338" stroke="var(--ink)" strokeWidth="0.7" />
          <text x="145" y="336" fontFamily="var(--font-mono)" fontSize="6.5" fill="var(--ink)">
            08 · 20802 PEDESTAL &amp; 20608 PUMPS
          </text>
        </g>

        {/* LAYER 2: 20309 CDU / Heat Exchanger (Left) */}
        <g transform={`translate(${dxCdu}, ${dyCdu})`}>
          <polygon
            points="126,184 166,198 166,260 126,246"
            fill="var(--paper-pure)"
            stroke="var(--ink)"
            strokeWidth="0.95"
          />
          <polygon
            points="166,198 192,188 192,250 166,260"
            fill="var(--accent-sage)"
            fillOpacity="0.22"
            stroke="var(--ink)"
            strokeWidth="0.9"
          />
          <polygon
            points="126,184 152,174 192,188 166,198"
            fill="var(--accent-sage)"
            fillOpacity="0.16"
            stroke="var(--ink)"
            strokeWidth="0.9"
          />
          {/* Heat exchanger plate louvers */}
          <rect x="136" y="200" width="20" height="34" fill="var(--paper-tint)" stroke="var(--ink-muted)" strokeWidth="0.7" />
          {[206, 212, 218, 224, 230].map((y) => (
            <line key={y} x1="138" y1={y} x2="154" y2={y} stroke="var(--ink-muted)" strokeWidth="0.5" />
          ))}
          <text x="80" y="198" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink)">
            06 · 20309
          </text>
          <text x="80" y="207" fontFamily="var(--font-mono)" fontSize="5.5" fill="var(--ink-muted)">
            CDU / HEX
          </text>
        </g>

        {/* LAYER 3: 20503 42U Rack Frame + 20715 SXM Server Trays + 20051 QDC */}
        <g transform={`translate(${dxRack}, ${dyRack})`}>
          {[0, 1, 2].map((i) => {
            const ox = 278 + i * 32;
            const oy = 186 - i * 11;
            return (
              <g key={i} stroke="var(--ink)" strokeWidth="0.85" strokeLinejoin="round">
                <polygon points={`${ox},${oy} ${ox + 26},${oy + 10} ${ox + 26},${oy + 68} ${ox},${oy + 58}`} fill="var(--paper-pure)" />
                <polygon points={`${ox + 26},${oy + 10} ${ox + 44},${oy + 3} ${ox + 44},${oy + 61} ${ox + 26},${oy + 68}`} fill="var(--paper-tint)" />
                <polygon points={`${ox},${oy} ${ox + 18},${oy - 7} ${ox + 44},${oy + 3} ${ox + 26},${oy + 10}`} fill="var(--accent-slate)" fillOpacity="0.2" />
                {/* 4U GPU sled horizontal lines */}
                {[12, 22, 32, 42].map((dy) => (
                  <line key={dy} x1={ox + 3} y1={oy + dy} x2={ox + 23} y2={oy + dy + 7} stroke="var(--accent-slate)" strokeWidth="0.7" />
                ))}
                {/* QDC micro-dots */}
                <circle cx={ox + 35} cy={oy + 22} r="1.8" fill="var(--accent-ochre)" stroke="none" />
                <circle cx={ox + 35} cy={oy + 34} r="1.8" fill="var(--accent-slate)" stroke="none" />
              </g>
            );
          })}
          {/* Callout 05 */}
          <line x1="364" y1="184" x2="404" y2="184" stroke="var(--ink)" strokeWidth="0.7" />
          <text x="408" y="182" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink)">
            05 · 20503 RACK
          </text>
          <text x="408" y="191" fontFamily="var(--font-mono)" fontSize="5.4" fill="var(--ink-muted)">
            20715 SXM · 20051 QDC
          </text>
        </g>

        {/* LAYER 4: 20218 GPU Cold Plate Array */}
        <g transform={`translate(${dxRack * 0.65}, ${dyColdPlate})`}>
          {[0, 1, 2, 3].map((i) => {
            const x = 282 + i * 22;
            const y = 166 - i * 7;
            return (
              <g key={i}>
                <polygon
                  points={`${x},${y} ${x + 14},${y + 5} ${x + 8},${y + 10} ${x - 6},${y + 5}`}
                  fill="var(--accent-rose)"
                  fillOpacity="0.45"
                  stroke="var(--ink)"
                  strokeWidth="0.7"
                />
              </g>
            );
          })}
          <line x1="316" y1="158" x2="316" y2="122" stroke="var(--ink)" strokeWidth="0.7" />
          <text x="321" y="126" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink)">
            04 · 20218 COLD PLATE
          </text>
        </g>

        {/* LAYER 5: 20104 Riser Manifold (Supply / Return Pipes) */}
        <g transform={`translate(0, ${dyManifold})`}>
          {/* Warm Return Pipe (Ochre) */}
          <path
            d="M150 184 V142 L352 142"
            fill="none"
            stroke="var(--accent-ochre)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Chilled Supply Pipe (Slate Blue) */}
          <path
            d="M162 184 V150 L358 150"
            fill="none"
            stroke="var(--accent-slate)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <line x1="210" y1="142" x2="210" y2="108" stroke="var(--ink)" strokeWidth="0.7" />
          <text x="150" y="104" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink)">
            03 · 20104 RISER MANIFOLD
          </text>
        </g>

        {/* LAYER 6: 20412 Chiller Header Plant */}
        <g transform={`translate(0, ${dyChiller})`}>
          <polygon
            points="178,118 248,96 292,114 222,136"
            fill="var(--accent-sage)"
            fillOpacity="0.28"
            stroke="var(--ink)"
            strokeWidth="0.9"
          />
          <polygon
            points="178,118 222,136 222,152 178,134"
            fill="var(--paper-pure)"
            stroke="var(--ink)"
            strokeWidth="0.9"
          />
          <polygon
            points="222,136 292,114 292,130 222,152"
            fill="var(--accent-sage)"
            fillOpacity="0.2"
            stroke="var(--ink)"
            strokeWidth="0.9"
          />
          {/* 3 Roof chiller fan rings */}
          {[
            [206, 120],
            [234, 111],
            [262, 102],
          ].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="8" ry="4" fill="var(--paper-tint)" stroke="var(--ink)" strokeWidth="0.7" />
          ))}
          <line x1="234" y1="100" x2="234" y2="62" stroke="var(--ink)" strokeWidth="0.7" />
          <text x="180" y="58" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink)">
            02 · 20412 CHILLER HEADER
          </text>
        </g>

        {/* LAYER 7: 20901 Structural Portal Frame */}
        <g transform={`translate(0, ${dyRoof})`} stroke="var(--ink)" strokeWidth="1" fill="none">
          <polygon points="260,86 424,142 260,192 96,136" strokeWidth="1.2" />
          <line x1="96" y1="136" x2="96" y2="162" strokeDasharray="3 2" opacity="0.65" />
          <line x1="424" y1="142" x2="424" y2="168" strokeDasharray="3 2" opacity="0.65" />
          <line x1="260" y1="86" x2="260" y2="112" strokeDasharray="3 2" opacity="0.65" />
          {/* Internal steel purlins */}
          <line x1="178" y1="114" x2="342" y2="168" stroke="var(--rule-strong)" strokeWidth="0.7" />
          <line x1="178" y1="164" x2="342" y2="114" stroke="var(--rule-strong)" strokeWidth="0.7" />
          <text x="310" y="88" fontFamily="var(--font-mono)" fontSize="6.5" fill="var(--ink)" stroke="none">
            01 · 20901 DC STRUCTURE
          </text>
        </g>
      </svg>
    </div>
  );
};

// -----------------------------------------------------------------------------
// 2. BOLT-1420 Accelerator Card — Interactive Exploded Axonometric (DWG 20001)
// -----------------------------------------------------------------------------
export const VGpuBoltExplodedDiagram: React.FC = () => {
  const [explode, setExplode] = useState<number>(68);
  const t = explode / 100;

  return (
    <div className="exploded-interactive-card">
      <div className="exploded-toolbar">
        <span className="exploded-badge">DWG 20001 REV D · BOLT-1420 EXPLODED</span>
        <div className="exploded-controls">
          <div className="explode-presets">
            {[0, 50, 100].map((val) => (
              <button
                key={val}
                type="button"
                className={`preset-btn ${explode === val ? "active" : ""}`}
                onClick={() => setExplode(val)}
              >
                {val}%
              </button>
            ))}
          </div>
          <label className="explode-slider-wrap">
            <span>EXPLODE: {explode}%</span>
            <input
              type="range"
              min={0}
              max={100}
              value={explode}
              onChange={(e) => setExplode(Number(e.target.value))}
              aria-label="Explode BOLT-1420 GPU accelerator"
            />
          </label>
        </div>
      </div>

      <svg
        viewBox="0 0 500 360"
        className="monograph-svg"
        role="img"
        aria-label="Exploded axonometric diagram of BOLT-1420 AI accelerator card"
      >
        {/* Explosion Axis */}
        {t > 0.08 && (
          <g stroke="var(--ink-faint)" strokeWidth="0.6" strokeDasharray="3 3">
            <line x1="250" y1="30" x2="250" y2="335" />
            <line x1="115" y1="100" x2="115" y2="275" />
            <line x1="385" y1="100" x2="385" y2="275" />
          </g>
        )}

        {/* BASE: 16-Layer FR4 PCB + PCIe 5.0 x16 Gold Fingers */}
        <g transform={`translate(0, ${62 * t})`}>
          <polygon
            points="250,152 415,212 250,270 85,210"
            fill="var(--paper-tint)"
            stroke="var(--ink)"
            strokeWidth="1"
          />
          <polygon
            points="85,210 250,270 250,278 85,218"
            fill="var(--ink-faint)"
            fillOpacity="0.28"
            stroke="var(--ink)"
            strokeWidth="0.85"
          />
          <polygon
            points="250,270 415,212 415,220 250,278"
            fill="var(--ink-faint)"
            fillOpacity="0.38"
            stroke="var(--ink)"
            strokeWidth="0.85"
          />
          {/* PCIe 5.0 Gold Edge Fingers */}
          <polygon
            points="160,248 232,274 226,282 154,256"
            fill="var(--accent-ochre)"
            fillOpacity="0.72"
            stroke="var(--ink)"
            strokeWidth="0.7"
          />
          <text x="278" y="274" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink)">
            06 · 16-LAYER FR4 PCB · PCIe 5.0 x16
          </text>
        </g>

        {/* LAYER 2: 16+4 Phase VRM & 800G QSFP-DD Cages */}
        <g transform={`translate(0, ${22 * t})`}>
          {/* QSFP-DD Left cages */}
          <polygon points="108,196 138,186 164,196 134,206" fill="var(--accent-slate)" fillOpacity="0.35" stroke="var(--ink)" strokeWidth="0.85" />
          <polygon points="108,196 134,206 134,218 108,208" fill="var(--paper-pure)" stroke="var(--ink)" strokeWidth="0.8" />
          {/* 48V DC VRM Right blocks */}
          <polygon points="338,202 368,192 390,200 360,210" fill="var(--accent-ochre)" fillOpacity="0.4" stroke="var(--ink)" strokeWidth="0.85" />
          <polygon points="338,202 360,210 360,220 338,212" fill="var(--paper-pure)" stroke="var(--ink)" strokeWidth="0.8" />
          <text x="28" y="200" fontFamily="var(--font-mono)" fontSize="5.8" fill="var(--ink)">
            05 · 800G QSFP-DD
          </text>
          <text x="394" y="198" fontFamily="var(--font-mono)" fontSize="5.8" fill="var(--ink)">
            04 · 16+4 VRM
          </text>
        </g>

        {/* LAYER 3: BOLT-1420 Tensor ASIC Die + Dual 48GB HBM3e Mezzanines */}
        <g transform={`translate(0, ${-16 * t})`}>
          {/* Central BOLT-1420 ASIC */}
          <polygon
            points="250,174 300,192 250,210 200,192"
            fill="var(--accent-rose)"
            fillOpacity="0.35"
            stroke="var(--ink)"
            strokeWidth="1"
          />
          <polygon points="200,192 250,210 250,218 200,200" fill="var(--paper-pure)" stroke="var(--ink)" strokeWidth="0.8" />
          <polygon points="250,210 300,192 300,200 250,218" fill="var(--accent-rose)" fillOpacity="0.22" stroke="var(--ink)" strokeWidth="0.8" />
          <text x="231" y="195" fontFamily="var(--font-mono)" fontSize="6" fontWeight="500" fill="var(--ink)">
            BOLT-1420
          </text>

          {/* Left HBM3e 48GB Mezzanine */}
          <polygon points="168,178 198,168 214,174 184,184" fill="var(--accent-sage)" fillOpacity="0.35" stroke="var(--ink)" strokeWidth="0.8" />
          {/* Right HBM3e 48GB Mezzanine */}
          <polygon points="286,204 316,194 332,200 302,210" fill="var(--accent-sage)" fillOpacity="0.35" stroke="var(--ink)" strokeWidth="0.8" />
          <text x="342" y="170" fontFamily="var(--font-mono)" fontSize="5.8" fill="var(--ink)">
            03 · 96 GB HBM3e
          </text>
          <line x1="316" y1="194" x2="338" y2="170" stroke="var(--ink)" strokeWidth="0.65" />
        </g>

        {/* LAYER 4: PG25 Skived Cu Microchannel Cold Plate */}
        <g transform={`translate(0, ${-60 * t})`}>
          <polygon
            points="250,148 318,172 250,196 182,172"
            fill="var(--accent-slate)"
            fillOpacity="0.2"
            stroke="var(--ink)"
            strokeWidth="1"
          />
          <polygon points="182,172 250,196 250,204 182,180" fill="var(--paper-pure)" stroke="var(--ink)" strokeWidth="0.85" />
          <polygon points="250,196 318,172 318,180 250,204" fill="var(--accent-slate)" fillOpacity="0.28" stroke="var(--ink)" strokeWidth="0.85" />
          {/* Microchannel fin pitch lines */}
          <g stroke="var(--accent-slate)" strokeWidth="0.6">
            {[-28, -18, -8, 2, 12, 22].map((dx) => (
              <line key={dx} x1={250 + dx} y1={154 + Math.abs(dx) * 0.25} x2={250 + dx} y2={188 - Math.abs(dx) * 0.25} />
            ))}
          </g>
          <line x1="250" y1="150" x2="250" y2="108" stroke="var(--ink)" strokeWidth="0.7" />
          <text x="150" y="102" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink)">
            01 · 0.35mm FIN CU COLD PLATE (PG25)
          </text>
        </g>

        {/* LAYER 5: Shroud & Dual QDC Coolant Ports */}
        <g transform={`translate(0, ${-92 * t})`}>
          <line x1="226" y1="162" x2="226" y2="132" stroke="var(--accent-slate)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="274" y1="162" x2="274" y2="132" stroke="var(--accent-ochre)" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="226" cy="132" r="4" fill="var(--paper-pure)" stroke="var(--accent-slate)" strokeWidth="1.2" />
          <circle cx="274" cy="132" r="4" fill="var(--paper-pure)" stroke="var(--accent-ochre)" strokeWidth="1.2" />
          <text x="284" y="135" fontFamily="var(--font-mono)" fontSize="5.8" fill="var(--ink)">
            02 · QDC PORTS (IN 12°C / OUT 28°C)
          </text>
        </g>
      </svg>
    </div>
  );
};

// -----------------------------------------------------------------------------
// 3. V-GPU Multi-Tier Architecture + ASME Y14.5 CAD Detail Plates (Right Page)
//    Converts Fig. 3.1, DWG 20002 (42U Rack) & DWG 20051 (QDC Coupling)
// -----------------------------------------------------------------------------
export const VGpuSystemArchElevation: React.FC = () => (
  <div className="elevation-stack">
    {/* 4-Tier Control Plane Architectural Cross-Section */}
    <svg viewBox="0 0 480 215" className="monograph-svg" role="img" aria-label="V-GPU 4-Tier System Architecture Elevation">
      {[
        { y: 34, label: "TIER 1", name: "React 18 · Vite · Rust/Tauri (<40MB) · 1Hz WS", fill: "var(--paper-pure)" },
        { y: 78, label: "TIER 2", name: "FastAPI · Uvicorn ASGI · Pydantic v2 · /api/*", fill: "var(--accent-slate)" },
        { y: 122, label: "TIER 3", name: "vGPU Driver · 5-Policy Scheduler · Green 6ND · AST RAG", fill: "var(--accent-sage)" },
        { y: 166, label: "TIER 4", name: "Docker vgpu-worker · cgroups v2 · NVML / Sim Fallback", fill: "var(--accent-ochre)" },
      ].map((tier, idx) => (
        <g key={tier.label}>
          <line x1="54" y1={tier.y + 15} x2="460" y2={tier.y + 15} stroke="var(--rule-light)" strokeWidth="0.6" strokeDasharray="3 2" />
          <text x="6" y={tier.y + 18} fontFamily="var(--font-mono)" fontSize="6.8" fill="var(--ink-muted)">
            {tier.label}
          </text>
          <rect
            x="64"
            y={tier.y}
            width="386"
            height="30"
            fill={tier.fill}
            fillOpacity={idx === 0 ? 1 : 0.16}
            stroke="var(--ink)"
            strokeWidth="0.9"
          />
          <text x="76" y={tier.y + 18} fontFamily="var(--font-mono)" fontSize="7" fill="var(--ink)">
            {tier.name}
          </text>
          {idx < 3 && (
            <line x1="257" y1={tier.y + 30} x2="257" y2={tier.y + 44} stroke="var(--ink)" strokeWidth="0.9" />
          )}
        </g>
      ))}
      <text x="64" y="20" fontFamily="var(--font-mono)" fontSize="6.5" fill="var(--accent-rose)">
        CONTROL PLANE ARCHITECTURE · 256MB–32GB SLICES · 10%–100% COMPUTE
      </text>
      <text x="64" y="208" fontFamily="var(--font-mono)" fontSize="5.8" fill="var(--ink-muted)">
        POLICIES: FIFO · FAIR-SHARE · PRIORITY · SJF · TIME-SLICING  |  28/28 TESTS PASS
      </text>
    </svg>

    {/* ASME Y14.5 CAD Detail Plates (DWG 20002 & DWG 20051) */}
    <div className="cad-details-row">
      <div className="cad-detail-box">
        <svg viewBox="0 0 210 100" className="monograph-svg" aria-label="DWG 20002 42U Rack Elevation">
          {/* Front elevation + Section A-A */}
          <rect x="28" y="14" width="46" height="72" fill="var(--paper-tint)" stroke="var(--ink)" strokeWidth="0.9" />
          {[22, 33, 44, 55, 66, 77].map((y) => (
            <rect key={y} x="32" y={y - 6} width="38" height="8" fill="var(--paper-pure)" stroke="var(--ink-muted)" strokeWidth="0.6" />
          ))}
          {/* Section A-A cut with coolant pipes */}
          <rect x="108" y="14" width="60" height="72" fill="none" stroke="var(--ink)" strokeWidth="0.9" />
          <line x1="154" y1="14" x2="154" y2="86" stroke="var(--accent-slate)" strokeWidth="2.8" />
          <line x1="160" y1="14" x2="160" y2="86" stroke="var(--accent-ochre)" strokeWidth="2.8" />
          {[22, 36, 50, 64].map((y) => (
            <rect key={y} x="114" y={y} width="32" height="10" fill="var(--paper-pure)" stroke="var(--ink)" strokeWidth="0.6" />
          ))}
          <g fontFamily="var(--font-mono)" fontSize="5.4" fill="var(--ink-muted)">
            <text x="26" y="95">2150×800</text>
            <text x="110" y="95">SEC A-A · 1200</text>
          </g>
        </svg>
        <div className="cad-caption">
          <strong>DWG 20002 · REV C</strong>
          <span>ESC 1:10 · 42U Liquid-Cooled Rack</span>
        </div>
      </div>

      <div className="cad-detail-box">
        <svg viewBox="0 0 210 100" className="monograph-svg" aria-label="DWG 20051 QDC Coupling Detail">
          <g stroke="var(--ink)" strokeWidth="0.85" fill="none">
            <rect x="44" y="34" width="38" height="32" fill="var(--paper-tint)" />
            <rect x="34" y="42" width="10" height="16" fill="var(--paper-pure)" />
            <rect x="82" y="42" width="10" height="16" fill="var(--paper-pure)" />
            {/* Seal detail zoom circle */}
            <circle cx="148" cy="48" r="24" strokeDasharray="3 2" stroke="var(--accent-slate)" />
            <path d="M132 36 V60 M148 34 V62 M162 42 H148 V54 H162" stroke="var(--ink)" strokeWidth="0.9" />
            <line x1="138" y1="42" x2="148" y2="52" stroke="var(--accent-rose)" strokeWidth="0.8" />
          </g>
          <g fontFamily="var(--font-mono)" fontSize="5.4" fill="var(--ink-muted)">
            <text x="28" y="84">SS316L · Ø17mm</text>
            <text x="122" y="84">DETAIL C · 2:1</text>
          </g>
        </svg>
        <div className="cad-caption">
          <strong>DWG 20051 · REV C</strong>
          <span>ESC 1:1 · Dripless QDC Coupling</span>
        </div>
      </div>
    </div>
  </div>
);

// -----------------------------------------------------------------------------
// 4. Air-Gapped AST-BM25 RAG + CFD Thermal/Stress Elevation (Spread 02 Right)
// -----------------------------------------------------------------------------
export const VGpuRagCfdElevation: React.FC = () => (
  <div className="elevation-stack">
    {/* Hybrid AST-BM25 Air-Gapped RAG Schematic */}
    <svg viewBox="0 0 480 155" className="monograph-svg" role="img" aria-label="Air-Gapped Hybrid AST-BM25 RAG Pipeline">
      {/* Dashed zero-egress boundary */}
      <rect
        x="8"
        y="12"
        width="464"
        height="130"
        fill="var(--paper-pure)"
        stroke="var(--accent-rose)"
        strokeWidth="0.85"
        strokeDasharray="4 3"
      />
      <text x="18" y="25" fontFamily="var(--font-mono)" fontSize="6" fill="var(--accent-rose)">
        AIR-GAPPED ZERO-EGRESS BOUNDARY · 0 EXTERNAL CLOUD CALLS
      </text>

      {[
        { x: 20, w: 78, title: "INPUT", sub: ".py / .md / logs", fill: "var(--paper-tint)" },
        { x: 114, w: 84, title: "AST CHUNKER", sub: "4,380 chunks", fill: "var(--accent-slate)" },
        { x: 214, w: 84, title: "HYBRID INDEX", sub: "BM25 + SQLite", fill: "var(--accent-sage)" },
        { x: 314, w: 74, title: "RANKER", sub: "α·Cos+(1-α)BM25", fill: "var(--accent-ochre)" },
        { x: 404, w: 58, title: "OLLAMA", sub: "Qwen 2.5", fill: "var(--accent-rose)" },
      ].map((box, i, arr) => (
        <g key={box.title}>
          <rect
            x={box.x}
            y="48"
            width={box.w}
            height="54"
            fill={box.fill}
            fillOpacity={i === 0 ? 1 : 0.16}
            stroke="var(--ink)"
            strokeWidth="0.85"
          />
          <text
            x={box.x + box.w / 2}
            y="72"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="6.5"
            fontWeight="500"
            fill="var(--ink)"
          >
            {box.title}
          </text>
          <text
            x={box.x + box.w / 2}
            y="86"
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="5.4"
            fill="var(--ink-muted)"
          >
            {box.sub}
          </text>
          {i < arr.length - 1 && (
            <line
              x1={box.x + box.w}
              y1="75"
              x2={arr[i + 1].x}
              y2="75"
              stroke="var(--ink)"
              strokeWidth="0.9"
            />
          )}
        </g>
      ))}

      <text x="20" y="128" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink-muted)">
        LATENCY: &lt;1.0 s · GENERATION: 18.47 TOK/S · GRACEFUL BM25 FALLBACK IF OLLAMA OFFLINE
      </text>
    </svg>

    {/* CFD & FEA Thermal/Stress Architectural Summary Grid (from screenshots) */}
    <div className="vgpu-metrics-grid">
      {[
        { label: "Peak Stress Ratio", value: "0.782", note: "ASME B31.3 (<1.0)" },
        { label: "Von Mises Stress", value: "141.6 MPa", note: "Yield: 250 MPa" },
        { label: "Safety Factor", value: "1.77×", note: "BOLT-1420 die lid" },
        { label: "Coolant Flow", value: "2.8 L/min", note: "Direct-to-Chip PG25" },
        { label: "Pressure Drop", value: "0.28 bar", note: "Re = 4,650" },
        { label: "FEA Mesh Density", value: "96.4k elem", note: "142.8k nodes" },
      ].map((m) => (
        <div className="vgpu-metric-cell" key={m.label}>
          <span className="m-label">{m.label}</span>
          <strong className="m-val">{m.value}</strong>
          <span className="m-note">{m.note}</span>
        </div>
      ))}
    </div>

    {/* Cross-Platform Benchmark Strip (from PDF Table 7.1) */}
    <div className="cad-detail-box" style={{ padding: "12px 14px" }}>
      <div className="cad-bench-head">
        <strong>TABLE 7.1 · TRI-OS BENCHMARK (8-GPU RESNET-50, b=256)</strong>
        <span>C = 6ND · GREEN ≥ 0.80</span>
      </div>
      <div className="cad-bench-rows">
        <div>
          <span>Ubuntu 22.04 (CUDA 12.2)</span>
          <span className="bench-bar"><i style={{ width: "92%" }} /></span>
          <strong>0.10s · 36.5 TF · 0.88</strong>
        </div>
        <div>
          <span>Windows 10 (CUDA 12.2)</span>
          <span className="bench-bar"><i style={{ width: "89%" }} /></span>
          <strong>0.11s · 36.0 TF · 0.87</strong>
        </div>
        <div>
          <span>CentOS 9 (ROCm 6.1)</span>
          <span className="bench-bar"><i style={{ width: "85%" }} /></span>
          <strong>0.12s · 35.3 TF · 0.86</strong>
        </div>
      </div>
    </div>
  </div>
);
