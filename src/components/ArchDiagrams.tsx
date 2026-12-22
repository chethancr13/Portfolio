import React from "react";

// =============================================================================
// Architectural Drafting SVG Library
// All strokes use CSS custom properties (--ink, --accent-*, etc.) so every
// diagram adapts cleanly between White Paper Monograph & Night Blueprint modes.
// =============================================================================

export const ScaleBar: React.FC<{ label?: string; showNorth?: boolean }> = ({
  label = "SCALE NTS",
  showNorth = false,
}) => (
  <span className="scale-bar-group">
    <span className="scale-bar-ticks" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
    <span>{label}</span>
    {showNorth && (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        style={{ marginLeft: 4 }}
      >
        <circle cx="12" cy="12" r="9" stroke="var(--ink-muted)" strokeWidth="0.9" />
        <path d="M12 4L15 15L12 12.5L9 15L12 4Z" fill="var(--ink-muted)" />
      </svg>
    )}
  </span>
);

// -----------------------------------------------------------------------------
// Reference Image 1: 2x3 Circular Analysis Diagrams
// -----------------------------------------------------------------------------
export const SiteAnalysisCircle: React.FC<{
  variant: "modeling" | "elt" | "lakehouse" | "orchestration" | "quality" | "science";
  label: string;
}> = ({ variant, label }) => {
  const id = `circle-grad-${variant}`;

  return (
    <div className="analysis-circle-item">
      <svg viewBox="0 0 120 120" className="analysis-circle-svg" role="img" aria-label={label}>
        <defs>
          <radialGradient id={id} cx="50%" cy="55%" r="55%">
            {variant === "orchestration" && (
              <>
                <stop offset="0%" stopColor="var(--accent-slate)" stopOpacity="0.34" />
                <stop offset="100%" stopColor="var(--accent-slate)" stopOpacity="0.02" />
              </>
            )}
            {variant === "quality" && (
              <>
                <stop offset="0%" stopColor="var(--accent-sage)" stopOpacity="0.32" />
                <stop offset="100%" stopColor="var(--accent-sage)" stopOpacity="0.02" />
              </>
            )}
            {variant === "science" && (
              <>
                <stop offset="0%" stopColor="var(--accent-ochre)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--accent-ochre)" stopOpacity="0.02" />
              </>
            )}
            {variant === "lakehouse" && (
              <>
                <stop offset="0%" stopColor="var(--accent-rose)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--accent-rose)" stopOpacity="0.02" />
              </>
            )}
            {(variant === "modeling" || variant === "elt") && (
              <>
                <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.06" />
                <stop offset="100%" stopColor="var(--ink)" stopOpacity="0.01" />
              </>
            )}
          </radialGradient>
        </defs>

        {/* Elliptical site footprint matching Image 1 */}
        <ellipse
          cx="60"
          cy="62"
          rx="52"
          ry="34"
          fill={`url(#${id})`}
          stroke="var(--rule)"
          strokeWidth="0.7"
          strokeDasharray={variant === "modeling" ? "2 2" : undefined}
        />

        {/* Subtle orthographic base grid */}
        <g stroke="var(--rule)" strokeWidth="0.45" opacity="0.7">
          <line x1="20" y1="68" x2="88" y2="38" />
          <line x1="34" y1="84" x2="100" y2="54" />
          <line x1="26" y1="54" x2="92" y2="82" />
        </g>

        {/* Central isometric massing blocks (common site motif) */}
        <g stroke="var(--ink)" strokeWidth="0.8" strokeLinejoin="round">
          <polygon points="44,62 60,54 76,62 60,70" fill="var(--paper-pure)" />
          <polygon points="44,62 60,70 60,78 44,70" fill="var(--paper-tint)" />
          <polygon points="60,70 76,62 76,70 60,78" fill="var(--ink-faint)" fillOpacity="0.28" />
        </g>

        {variant === "modeling" && (
          <g>
            {/* Star schema satellite dimension blocks */}
            {[
              [34, 48],
              [84, 48],
              [34, 72],
              [84, 72],
            ].map(([x, y], i) => (
              <g key={i}>
                <line
                  x1="60"
                  y1="62"
                  x2={x}
                  y2={y}
                  stroke="var(--ink-muted)"
                  strokeWidth="0.7"
                  strokeDasharray="2 2"
                />
                <polygon
                  points={`${x - 7},${y} ${x},${y - 4} ${x + 7},${y} ${x},${y + 4}`}
                  fill="var(--paper-pure)"
                  stroke="var(--ink)"
                  strokeWidth="0.7"
                />
              </g>
            ))}
          </g>
        )}

        {variant === "elt" && (
          <g>
            {/* Directional DAG flow arrows */}
            <path
              d="M18 62 C36 46, 52 44, 62 46 C78 49, 92 42, 102 52"
              fill="none"
              stroke="var(--accent-rose)"
              strokeWidth="1.2"
            />
            <path
              d="M22 76 C44 82, 76 80, 98 66"
              fill="none"
              stroke="var(--accent-slate)"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
            <circle cx="28" cy="54" r="3" fill="var(--accent-rose)" />
            <circle cx="60" cy="46" r="3" fill="var(--ink)" />
            <circle cx="96" cy="50" r="3" fill="var(--accent-slate)" />
          </g>
        )}

        {variant === "lakehouse" && (
          <g stroke="var(--ink)" strokeWidth="0.75" strokeLinejoin="round">
            {/* Stacked Medallion layers */}
            <polygon points="44,53 60,45 76,53 60,61" fill="var(--accent-slate)" fillOpacity="0.3" />
            <polygon points="44,44 60,36 76,44 60,52" fill="var(--accent-ochre)" fillOpacity="0.45" />
            <line x1="82" y1="44" x2="94" y2="44" stroke="var(--ink-muted)" strokeWidth="0.6" />
            <line x1="82" y1="53" x2="94" y2="53" stroke="var(--ink-muted)" strokeWidth="0.6" />
            <line x1="82" y1="62" x2="94" y2="62" stroke="var(--ink-muted)" strokeWidth="0.6" />
          </g>
        )}

        {variant === "orchestration" && (
          <g fill="none" stroke="var(--accent-slate)" strokeWidth="1.1">
            {/* Wind-path style streaming vectors */}
            <path d="M16 58 Q40 42 64 52 T104 44" />
            <path d="M18 68 Q46 56 70 64 T102 58" opacity="0.75" />
            <path d="M24 78 Q50 68 78 76 T100 68" opacity="0.5" />
            <polygon points="104,44 98,42 100,47" fill="var(--accent-slate)" stroke="none" />
            <polygon points="102,58 96,56 98,61" fill="var(--accent-slate)" stroke="none" />
          </g>
        )}

        {variant === "quality" && (
          <g>
            {/* Sage-green canopy / validation checks */}
            <circle cx="38" cy="58" r="5" fill="var(--accent-sage)" fillOpacity="0.55" />
            <circle cx="48" cy="48" r="4" fill="var(--accent-sage)" fillOpacity="0.4" />
            <circle cx="80" cy="56" r="5.5" fill="var(--accent-sage)" fillOpacity="0.55" />
            <circle cx="72" cy="76" r="4.5" fill="var(--accent-sage)" fillOpacity="0.45" />
            <path
              d="M55 62 L58.5 65.5 L66 57.5"
              fill="none"
              stroke="var(--accent-sage)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        )}

        {variant === "science" && (
          <g>
            {/* Solar-path style NASA OSDR orbital arc */}
            <path
              d="M24 46 A42 30 0 0 1 94 42"
              fill="none"
              stroke="var(--accent-ochre)"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            <circle cx="58" cy="30" r="6" fill="var(--accent-ochre)" fillOpacity="0.85" />
            <circle cx="58" cy="30" r="9.5" fill="none" stroke="var(--accent-ochre)" strokeWidth="0.7" opacity="0.6" />
            <circle cx="92" cy="42" r="3" fill="var(--ink)" />
            <line x1="58" y1="30" x2="60" y2="54" stroke="var(--accent-ochre)" strokeWidth="0.6" opacity="0.6" />
          </g>
        )}
      </svg>
      <span className="analysis-circle-label">{label}</span>
    </div>
  );
};

// -----------------------------------------------------------------------------
// Expertise Pillar Minimal Isometric Glyphs
// -----------------------------------------------------------------------------
export const ExpertiseGlyph: React.FC<{ pillar: "modeling" | "elt" | "cloud" }> = ({ pillar }) => {
  if (pillar === "modeling") {
    return (
      <svg viewBox="0 0 160 100" className="expertise-glyph" aria-hidden="true">
        <g stroke="var(--rule)" strokeWidth="0.6" fill="none">
          <line x1="15" y1="82" x2="145" y2="82" strokeDasharray="3 3" />
          <line x1="80" y1="8" x2="80" y2="92" strokeDasharray="3 3" />
        </g>
        {/* Central fact prism */}
        <g stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round">
          <polygon points="80,22 108,36 80,50 52,36" fill="var(--paper-pure)" />
          <polygon points="52,36 80,50 80,76 52,62" fill="var(--paper-tint)" />
          <polygon points="80,50 108,36 108,62 80,76" fill="var(--accent-rose)" fillOpacity="0.22" />
        </g>
        {/* Dimension nodes */}
        {[
          [28, 36],
          [132, 36],
          [28, 66],
          [132, 66],
        ].map(([x, y], i) => (
          <g key={i}>
            <line x1="80" y1="50" x2={x} y2={y} stroke="var(--ink-muted)" strokeWidth="0.8" />
            <circle cx={x} cy={y} r="6" fill="var(--paper-pure)" stroke="var(--ink)" strokeWidth="0.9" />
            <circle cx={x} cy={y} r="1.8" fill="var(--ink)" />
          </g>
        ))}
        <text x="14" y="18" fontFamily="var(--font-mono)" fontSize="7" fill="var(--ink-muted)">
          DM-01
        </text>
      </svg>
    );
  }

  if (pillar === "elt") {
    return (
      <svg viewBox="0 0 160 100" className="expertise-glyph" aria-hidden="true">
        <g stroke="var(--rule)" strokeWidth="0.6" strokeDasharray="2 3">
          <line x1="20" y1="50" x2="140" y2="50" />
        </g>
        {/* Pipeline blocks connected in axonometric flow */}
        {[
          { x: 24, fill: "var(--paper-tint)" },
          { x: 64, fill: "var(--accent-slate)" },
          { x: 104, fill: "var(--accent-sage)" },
        ].map((box, i) => (
          <g key={i} stroke="var(--ink)" strokeWidth="0.95" strokeLinejoin="round">
            <polygon
              points={`${box.x + 16},28 ${box.x + 32},37 ${box.x + 16},46 ${box.x},37`}
              fill={i === 0 ? "var(--paper-pure)" : box.fill}
              fillOpacity={i === 0 ? 1 : 0.28}
            />
            <polygon
              points={`${box.x},37 ${box.x + 16},46 ${box.x + 16},68 ${box.x},59`}
              fill="var(--paper-pure)"
            />
            <polygon
              points={`${box.x + 16},46 ${box.x + 32},37 ${box.x + 32},59 ${box.x + 16},68`}
              fill="var(--paper-tint)"
            />
          </g>
        ))}
        <path d="M56 48 L64 48 M96 48 L104 48" stroke="var(--ink)" strokeWidth="1" />
        <text x="14" y="18" fontFamily="var(--font-mono)" fontSize="7" fill="var(--ink-muted)">
          DAG-02
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 160 100" className="expertise-glyph" aria-hidden="true">
      {/* Stacked Lakehouse Elevation Slabs */}
      <g stroke="var(--ink)" strokeWidth="0.95" strokeLinejoin="round">
        {/* Bottom Bronze */}
        <polygon points="80,58 122,72 80,86 38,72" fill="var(--accent-ochre)" fillOpacity="0.28" />
        {/* Middle Silver */}
        <polygon points="80,40 122,54 80,68 38,54" fill="var(--accent-slate)" fillOpacity="0.28" />
        {/* Top Gold */}
        <polygon points="80,22 122,36 80,50 38,36" fill="var(--paper-pure)" />
      </g>
      {/* Vertical structural datum lines */}
      <g stroke="var(--ink-muted)" strokeWidth="0.6" strokeDasharray="2 2">
        <line x1="38" y1="36" x2="38" y2="72" />
        <line x1="122" y1="36" x2="122" y2="72" />
        <line x1="80" y1="50" x2="80" y2="86" />
      </g>
      {/* Level markers */}
      <g fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink-muted)">
        <text x="128" y="38">L3</text>
        <text x="128" y="56">L2</text>
        <text x="128" y="74">L1</text>
      </g>
      <text x="14" y="18" fontFamily="var(--font-mono)" fontSize="7" fill="var(--ink-muted)">
        LH-03
      </text>
    </svg>
  );
};

// -----------------------------------------------------------------------------
// Reference Image 2: Proof Chain Horizontal Stage Diagrams
// -----------------------------------------------------------------------------
export const ProofStageDiagram: React.FC<{
  stage: "problem" | "site" | "process" | "decision" | "result";
}> = ({ stage }) => {
  if (stage === "problem") {
    return (
      <svg viewBox="0 0 180 180" className="proof-svg" aria-hidden="true">
        {/* Hand-sketched baseline with fragmented silos */}
        <line x1="14" y1="88" x2="166" y2="88" stroke="var(--ink)" strokeWidth="1" />
        <rect x="28" y="50" width="24" height="38" fill="none" stroke="var(--ink)" strokeWidth="0.9" />
        <rect x="64" y="64" width="32" height="24" fill="var(--paper-tint)" stroke="var(--ink)" strokeWidth="0.9" />
        <rect x="114" y="42" width="28" height="46" fill="none" stroke="var(--ink)" strokeWidth="0.9" />
        {/* Hatching lines inside silo */}
        {[58, 66, 74, 82].map((y) => (
          <line key={y} x1="28" y1={y} x2="52" y2={y} stroke="var(--ink-muted)" strokeWidth="0.5" />
        ))}
        {/* Sun/latency arrows */}
        <path d="M98 30 L84 52" stroke="var(--accent-rose)" strokeWidth="0.8" strokeDasharray="3 2" />
        <circle cx="103" cy="24" r="5" fill="none" stroke="var(--accent-rose)" strokeWidth="0.9" />
        {/* Disconnected dashed gap */}
        <path d="M52 72 Q58 58 64 72 M96 72 Q105 56 114 72" fill="none" stroke="var(--ink-muted)" strokeWidth="0.8" strokeDasharray="2 2" />
        {/* Architectural handwritten notes */}
        <g fontFamily="var(--font-serif)" fontStyle="italic" fontSize="10.5" fill="var(--ink-soft)">
          <text x="18" y="118">Fragmented source silos</text>
          <text x="18" y="135">Schema drift &amp; duplicates</text>
          <text x="18" y="152">Slow analytical queries</text>
          <text x="18" y="169">Zero lineage or contracts</text>
        </g>
      </svg>
    );
  }

  if (stage === "site") {
    return (
      <svg viewBox="0 0 180 180" className="proof-svg" aria-hidden="true">
        {/* Muted urban-style data topology site map */}
        <rect x="10" y="12" width="160" height="140" fill="var(--paper-tint)" stroke="var(--rule)" strokeWidth="0.7" />
        {/* River / streaming bus curving along left */}
        <path d="M26 12 Q42 78 30 152" fill="none" stroke="var(--accent-slate)" strokeWidth="14" opacity="0.28" />
        {/* City block grid representing source systems */}
        <g fill="var(--paper-pure)" stroke="var(--rule-strong)" strokeWidth="0.6">
          <rect x="52" y="26" width="32" height="22" />
          <rect x="92" y="26" width="28" height="22" />
          <rect x="128" y="26" width="26" height="40" />
          <rect x="52" y="56" width="68" height="48" fill="var(--accent-sage)" fillOpacity="0.12" strokeDasharray="3 2" stroke="var(--ink)" />
          <rect x="52" y="112" width="44" height="26" />
          <rect x="104" y="112" width="50" height="26" />
        </g>
        {/* Central target boundary */}
        <rect x="64" y="66" width="44" height="28" fill="var(--paper-pure)" stroke="var(--ink)" strokeWidth="1" />
        {/* Source nodes (trees/dots motif) */}
        {[
          [58, 62],
          [112, 62],
          [58, 98],
          [112, 98],
          [86, 62],
          [86, 98],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="var(--accent-sage)" opacity="0.7" />
        ))}
        {/* Scale bar & North arrow */}
        <g stroke="var(--ink-muted)" strokeWidth="0.8">
          <line x1="22" y1="168" x2="78" y2="168" />
          <line x1="22" y1="165" x2="22" y2="171" />
          <line x1="50" y1="165" x2="50" y2="171" />
          <line x1="78" y1="165" x2="78" y2="171" />
          <circle cx="142" cy="167" r="7" fill="none" />
          <path d="M142 160 L144.5 169 L142 167.5 L139.5 169 Z" fill="var(--ink-muted)" stroke="none" />
        </g>
      </svg>
    );
  }

  if (stage === "process") {
    return (
      <svg viewBox="0 0 180 180" className="proof-svg" aria-hidden="true">
        {/* Stacked axonometric transformation sequence (Bronze -> Silver -> Gold) */}
        {[
          { y: 12, label: "INGEST", accent: "var(--accent-ochre)" },
          { y: 68, label: "CLEAN", accent: "var(--accent-slate)" },
          { y: 124, label: "MODEL", accent: "var(--accent-sage)" },
        ].map((step, i) => (
          <g key={step.label}>
            {/* Ghost dashed bounding box */}
            <polygon
              points={`90,${step.y + 4} 134,${step.y + 20} 90,${step.y + 36} 46,${step.y + 20}`}
              fill={step.accent}
              fillOpacity={0.14 + i * 0.08}
              stroke="var(--ink)"
              strokeWidth="0.85"
              strokeLinejoin="round"
            />
            <polygon
              points={`46,${step.y + 20} 90,${step.y + 36} 90,${step.y + 46} 46,${step.y + 30}`}
              fill="var(--paper-pure)"
              stroke="var(--ink)"
              strokeWidth="0.85"
              strokeLinejoin="round"
            />
            <polygon
              points={`90,${step.y + 36} 134,${step.y + 20} 134,${step.y + 30} 90,${step.y + 46}`}
              fill="var(--paper-tint)"
              stroke="var(--ink)"
              strokeWidth="0.85"
              strokeLinejoin="round"
            />
            {i < 2 && (
              <line
                x1="90"
                y1={step.y + 49}
                x2="90"
                y2={step.y + 62}
                stroke="var(--ink-muted)"
                strokeWidth="0.8"
                strokeDasharray="2 2"
              />
            )}
            <text
              x="14"
              y={step.y + 30}
              fontFamily="var(--font-mono)"
              fontSize="6.5"
              fill="var(--ink-muted)"
              letterSpacing="0.08em"
            >
              {step.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (stage === "decision") {
    return (
      <svg viewBox="0 0 180 180" className="proof-svg" aria-hidden="true">
        {/* Plan view on top with drafting axis lines */}
        <g stroke="var(--ink-faint)" strokeWidth="0.5" strokeDasharray="3 2">
          <line x1="20" y1="30" x2="160" y2="30" />
          <line x1="20" y1="68" x2="160" y2="68" />
          <line x1="56" y1="12" x2="56" y2="112" />
          <line x1="124" y1="12" x2="124" y2="112" />
        </g>
        {/* L-shaped architectural star-schema plan */}
        <path
          d="M42 22 H138 V96 H108 V46 H72 V78 H42 Z"
          fill="var(--paper-pure)"
          stroke="var(--ink)"
          strokeWidth="1.1"
        />
        {/* Interior hatch grid */}
        <g stroke="var(--rule)" strokeWidth="0.6">
          <line x1="72" y1="22" x2="72" y2="46" />
          <line x1="108" y1="22" x2="108" y2="46" />
          <line x1="42" y1="50" x2="72" y2="50" />
          <line x1="108" y1="68" x2="138" y2="68" />
        </g>
        {/* Curved site flow arrows */}
        <path d="M26 24 Q24 94 114 106" fill="none" stroke="var(--accent-slate)" strokeWidth="0.8" />
        <polygon points="116,106 110,103 111,108" fill="var(--accent-slate)" />

        {/* Horizontal section elevation on bottom */}
        <line x1="14" y1="162" x2="166" y2="162" stroke="var(--ink)" strokeWidth="1" />
        <rect x="44" y="142" width="44" height="20" fill="none" stroke="var(--ink)" strokeWidth="0.9" />
        <rect x="88" y="132" width="48" height="30" fill="var(--paper-tint)" stroke="var(--ink)" strokeWidth="0.9" />
        <line x1="112" y1="132" x2="112" y2="162" stroke="var(--ink)" strokeWidth="0.6" strokeDasharray="2 2" />
        <text x="16" y="128" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink-muted)">
          PLAN &amp; SEC A-A
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 180" className="proof-svg" aria-hidden="true">
      {/* Two crisp architectural elevation / outcome render cards */}
      <rect x="10" y="10" width="160" height="82" fill="var(--paper-tint)" stroke="var(--rule)" strokeWidth="0.7" />
      <g stroke="var(--ink-muted)" strokeWidth="0.6" fill="none">
        <rect x="20" y="28" width="90" height="52" fill="var(--paper-pure)" />
        <line x1="20" y1="45" x2="110" y2="45" />
        <line x1="20" y1="62" x2="110" y2="62" />
        <line x1="50" y1="28" x2="50" y2="80" />
        <line x1="80" y1="28" x2="80" y2="80" />
      </g>
      <text x="118" y="48" fontFamily="var(--font-serif)" fontSize="20" fontWeight="600" fill="var(--ink)">
        ~65%
      </text>
      <text x="118" y="60" fontFamily="var(--font-mono)" fontSize="6" fill="var(--accent-sage)" letterSpacing="0.06em">
        FASTER
      </text>
      <text x="118" y="69" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink-muted)" letterSpacing="0.06em">
        QUERIES
      </text>

      <rect x="10" y="102" width="160" height="68" fill="var(--paper-tint)" stroke="var(--rule)" strokeWidth="0.7" />
      {/* Mini axonometric final warehouse render */}
      <g stroke="var(--ink)" strokeWidth="0.75" strokeLinejoin="round">
        <polygon points="36,138 66,122 96,138 66,154" fill="var(--paper-pure)" />
        <polygon points="36,138 66,154 66,162 36,146" fill="var(--accent-slate)" fillOpacity="0.25" />
        <polygon points="66,154 96,138 96,146 66,162" fill="var(--ink-faint)" fillOpacity="0.25" />
      </g>
      <text x="112" y="135" fontFamily="var(--font-serif)" fontSize="20" fontWeight="600" fill="var(--ink)">
        12+
      </text>
      <text x="112" y="147" fontFamily="var(--font-mono)" fontSize="6" fill="var(--accent-rose)" letterSpacing="0.06em">
        AIRFLOW
      </text>
      <text x="112" y="156" fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink-muted)" letterSpacing="0.06em">
        DAGS
      </text>
    </svg>
  );
};

// -----------------------------------------------------------------------------
// Reference Image 3 (Left Page): Isometric Star Schema Cutaway with Leader Pins
// -----------------------------------------------------------------------------
export const StarSchemaCutaway: React.FC = () => (
  <svg
    viewBox="0 0 460 360"
    className="monograph-svg"
    role="img"
    aria-label="Isometric Star Schema Floorplate Cutaway"
  >
    <defs>
      <filter id="soft-shadow-1" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#000000" floodOpacity="0.1" />
      </filter>
    </defs>

    {/* Subtle architectural base floorplate slab */}
    <g filter="url(#soft-shadow-1)">
      <polygon
        points="240,80 410,165 210,275 40,190"
        fill="var(--paper-pure)"
        stroke="var(--ink)"
        strokeWidth="1"
      />
      <polygon
        points="40,190 210,275 210,290 40,205"
        fill="var(--paper-tint)"
        stroke="var(--ink)"
        strokeWidth="0.9"
      />
      <polygon
        points="210,275 410,165 410,180 210,290"
        fill="var(--ink-faint)"
        fillOpacity="0.22"
        stroke="var(--ink)"
        strokeWidth="0.9"
      />
    </g>

    {/* Interior drafting grid lines */}
    <g stroke="var(--rule)" strokeWidth="0.5">
      <line x1="88" y1="166" x2="258" y2="251" />
      <line x1="138" y1="138" x2="308" y2="223" />
      <line x1="188" y1="110" x2="358" y2="195" />
      <line x1="100" y1="220" x2="300" y2="110" />
      <line x1="154" y1="247" x2="354" y2="137" />
    </g>

    {/* Center Fact Table Volume (01 Fact Sales) */}
    <g stroke="var(--ink)" strokeWidth="0.9" strokeLinejoin="round">
      <polygon points="222,150 272,175 222,202 172,177" fill="var(--accent-rose)" fillOpacity="0.2" />
      <polygon points="172,177 222,202 222,226 172,201" fill="var(--paper-pure)" />
      <polygon points="222,202 272,175 272,199 222,226" fill="var(--accent-rose)" fillOpacity="0.16" />
    </g>

    {/* 02 Fact Orders */}
    <g stroke="var(--ink)" strokeWidth="0.85" strokeLinejoin="round">
      <polygon points="290,130 330,150 290,170 250,150" fill="var(--accent-slate)" fillOpacity="0.2" />
      <polygon points="250,150 290,170 290,184 250,164" fill="var(--paper-pure)" />
      <polygon points="290,170 330,150 330,164 290,184" fill="var(--accent-slate)" fillOpacity="0.16" />
    </g>

    {/* 03 Dim Customer (SCD Type 2) */}
    <g stroke="var(--ink)" strokeWidth="0.85" strokeLinejoin="round">
      <polygon points="122,172 158,190 122,208 86,190" fill="var(--paper-pure)" />
      <polygon points="86,190 122,208 122,220 86,202" fill="var(--paper-tint)" />
      <polygon points="122,208 158,190 158,202 122,220" fill="var(--accent-sage)" fillOpacity="0.22" />
    </g>

    {/* 04 Dim Product */}
    <g stroke="var(--ink)" strokeWidth="0.85" strokeLinejoin="round">
      <polygon points="172,118 206,135 172,152 138,135" fill="var(--paper-pure)" />
      <polygon points="138,135 172,152 172,163 138,146" fill="var(--paper-tint)" />
      <polygon points="172,152 206,135 206,146 172,163" fill="var(--accent-ochre)" fillOpacity="0.22" />
    </g>

    {/* 05 Dim Date */}
    <g stroke="var(--ink)" strokeWidth="0.85" strokeLinejoin="round">
      <polygon points="236,96 266,111 236,126 206,111" fill="var(--paper-pure)" />
      <polygon points="206,111 236,126 236,136 206,121" fill="var(--paper-tint)" />
      <polygon points="236,126 266,111 266,121 236,136" fill="var(--ink-faint)" fillOpacity="0.24" />
    </g>

    {/* 06 Dim Store */}
    <g stroke="var(--ink)" strokeWidth="0.85" strokeLinejoin="round">
      <polygon points="216,226 250,243 216,260 182,243" fill="var(--paper-pure)" />
      <polygon points="182,243 216,260 216,270 182,253" fill="var(--paper-tint)" />
      <polygon points="216,260 250,243 250,253 216,270" fill="var(--accent-sage)" fillOpacity="0.2" />
    </g>

    {/* Connecting star schema join paths */}
    <g stroke="var(--ink-muted)" strokeWidth="0.7" strokeDasharray="3 2">
      <line x1="158" y1="190" x2="178" y2="180" />
      <line x1="196" y1="142" x2="210" y2="152" />
      <line x1="236" y1="126" x2="230" y2="150" />
      <line x1="222" y1="202" x2="216" y2="226" />
      <line x1="258" y1="164" x2="246" y2="170" />
    </g>

    {/* Vertical black leader callouts matching Reference Image 3 */}
    {[
      { id: "01", x: 222, y1: 162, y2: 34 },
      { id: "02", x: 290, y1: 142, y2: 46 },
      { id: "03", x: 122, y1: 184, y2: 72 },
      { id: "04", x: 172, y1: 130, y2: 48 },
      { id: "05", x: 236, y1: 106, y2: 20 },
      { id: "06", x: 356, y1: 168, y2: 86 },
    ].map((pin) => (
      <g key={pin.id}>
        <line x1={pin.x} y1={pin.y1} x2={pin.x} y2={pin.y2} stroke="var(--ink)" strokeWidth="0.8" />
        <circle cx={pin.x} cy={pin.y1} r="2" fill="var(--ink)" />
        <text
          x={pin.x + 4}
          y={pin.y2 + 6}
          fontFamily="var(--font-mono)"
          fontSize="8.5"
          fontWeight="500"
          fill="var(--ink)"
        >
          {pin.id}
        </text>
      </g>
    ))}

    {/* Micro people/data record dots echoing Image 3 */}
    {[
      [330, 184],
      [340, 178],
      [346, 188],
      [318, 196],
      [360, 168],
      [148, 224],
      [158, 218],
    ].map(([cx, cy], idx) => (
      <circle key={idx} cx={cx} cy={cy} r="2.2" fill="var(--accent-rose)" opacity="0.7" />
    ))}
  </svg>
);

// -----------------------------------------------------------------------------
// Reference Image 3 (Right Page): Warehouse Section Elevation + CAD Details
// -----------------------------------------------------------------------------
export const WarehouseSectionElevation: React.FC = () => (
  <div className="elevation-stack">
    <svg viewBox="0 0 460 195" className="monograph-svg" role="img" aria-label="Warehouse Section Elevation">
      {/* Horizontal datum elevation lines */}
      {[
        { y: 34, label: "+3.00 BI" },
        { y: 74, label: "+1.80 MART" },
        { y: 114, label: "+0.60 STG" },
        { y: 154, label: "±0.00 RAW" },
      ].map((d) => (
        <g key={d.label}>
          <line x1="56" y1={d.y} x2="424" y2={d.y} stroke="var(--rule)" strokeWidth="0.6" strokeDasharray="4 3" />
          <text x="6" y={d.y + 3} fontFamily="var(--font-mono)" fontSize="7" fill="var(--ink-muted)">
            {d.label}
          </text>
        </g>
      ))}

      {/* Vertical structural grid axes */}
      {[120, 210, 300, 390].map((x, idx) => (
        <g key={x}>
          <line x1={x} y1="18" x2={x} y2="170" stroke="var(--rule-light)" strokeWidth="0.7" />
          <circle cx={x} cy="12" r="7" fill="none" stroke="var(--ink-muted)" strokeWidth="0.7" />
          <text x={x - 2.5} y="14.5" fontFamily="var(--font-mono)" fontSize="6.5" fill="var(--ink-muted)">
            {["A", "B", "C", "D"][idx]}
          </text>
        </g>
      ))}

      {/* Architectural Cross-Section Cut of 4 Data Layers */}
      <g stroke="var(--ink)" strokeWidth="0.95">
        {/* Raw foundation slab */}
        <rect x="92" y="138" width="320" height="16" fill="var(--paper-tint)" />
        {/* Stepped ramp (ETL Airflow Ingestion) */}
        <polygon points="62,154 92,138 92,154" fill="var(--accent-ochre)" fillOpacity="0.28" />
        {/* Staging level */}
        <rect x="120" y="96" width="270" height="18" fill="var(--accent-slate)" fillOpacity="0.16" />
        {/* Marts level */}
        <rect x="148" y="56" width="242" height="18" fill="var(--accent-sage)" fillOpacity="0.18" />
        {/* BI Roof / Presentation deck */}
        <rect x="120" y="24" width="210" height="10" fill="var(--paper-pure)" />
        {/* Structural columns (Airflow DAG runners) */}
        {[120, 210, 300, 386].map((x) => (
          <line key={x} x1={x} y1="34" x2={x} y2="154" stroke="var(--ink)" strokeWidth="1.2" />
        ))}
        {/* Diagonal stair / lineage truss */}
        <line x1="150" y1="138" x2="210" y2="96" stroke="var(--accent-rose)" strokeWidth="1" />
        <line x1="210" y1="96" x2="270" y2="56" stroke="var(--accent-rose)" strokeWidth="1" />
      </g>

      {/* Orange highlight callout box mirroring Image 3's "DF-09" */}
      <rect
        x="112"
        y="19"
        width="68"
        height="42"
        fill="none"
        stroke="var(--accent-ochre)"
        strokeWidth="0.9"
        strokeDasharray="3 2"
      />
      <text x="80" y="28" fontFamily="var(--font-mono)" fontSize="6.5" fill="var(--accent-ochre)">
        DW-01
      </text>

      {/* Minimal architectural trees flanking elevation */}
      <g fill="var(--accent-sage)" opacity="0.45">
        <circle cx="72" cy="126" r="10" />
        <circle cx="422" cy="122" r="11" />
      </g>
      <g stroke="var(--ink-muted)" strokeWidth="0.8">
        <line x1="72" y1="136" x2="72" y2="154" />
        <line x1="422" y1="133" x2="422" y2="154" />
      </g>
      <line x1="56" y1="154" x2="438" y2="154" stroke="var(--ink)" strokeWidth="1.2" />
    </svg>

    {/* Two CAD Detail Plates echoing CF-02 & CF-01 from Image 3 */}
    <div className="cad-details-row">
      <div className="cad-detail-box">
        <svg viewBox="0 0 210 88" className="monograph-svg" aria-label="CAD Detail DW-01 SCD Type 2">
          <g stroke="var(--rule)" strokeWidth="0.5" strokeDasharray="3 2">
            <line x1="12" y1="22" x2="198" y2="22" />
            <line x1="12" y1="56" x2="198" y2="56" />
          </g>
          <rect x="28" y="26" width="54" height="26" fill="var(--paper-tint)" stroke="var(--ink)" strokeWidth="0.9" />
          <rect x="88" y="26" width="54" height="26" fill="var(--accent-sage)" fillOpacity="0.18" stroke="var(--ink)" strokeWidth="0.9" />
          <rect x="148" y="26" width="38" height="26" fill="var(--paper-pure)" stroke="var(--ink)" strokeWidth="0.9" />
          <line x1="82" y1="39" x2="88" y2="39" stroke="var(--ink)" strokeWidth="1" />
          <line x1="142" y1="39" x2="148" y2="39" stroke="var(--ink)" strokeWidth="1" />
          <g fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink-muted)">
            <text x="36" y="42">v1 · EXP</text>
            <text x="95" y="42">v2 · CUR</text>
            <text x="155" y="42">SCD2</text>
            <text x="14" y="76">VALID_FROM — VALID_TO</text>
          </g>
        </svg>
        <div className="cad-caption">
          <strong>DW-01</strong>
          <span>ESC 1:50 · SCD Type 2 History</span>
        </div>
      </div>

      <div className="cad-detail-box">
        <svg viewBox="0 0 210 88" className="monograph-svg" aria-label="CAD Detail DW-02 Partition Indexing">
          <g stroke="var(--ink)" strokeWidth="0.85">
            <rect x="24" y="20" width="162" height="14" fill="var(--paper-pure)" />
            <rect x="24" y="38" width="162" height="18" fill="var(--accent-rose)" fillOpacity="0.14" />
            {[56, 88, 120, 152].map((x) => (
              <line key={x} x1={x} y1="38" x2={x} y2="56" stroke="var(--ink-muted)" strokeWidth="0.7" />
            ))}
          </g>
          <g fontFamily="var(--font-mono)" fontSize="6" fill="var(--ink-muted)">
            <text x="30" y="30">PARTITION KEY: ORDER_DATE</text>
            <text x="32" y="49">Q1</text>
            <text x="68" y="49">Q2</text>
            <text x="100" y="49">Q3</text>
            <text x="132" y="49">Q4</text>
            <text x="162" y="49">IDX</text>
            <text x="14" y="76">~65% QUERY LATENCY REDUCTION</text>
          </g>
        </svg>
        <div className="cad-caption">
          <strong>DW-02</strong>
          <span>ESC 1:50 · Partitioning &amp; Index</span>
        </div>
      </div>
    </div>
  </div>
);

// -----------------------------------------------------------------------------
// Reference Image 3 (Left Page): Medallion Lakehouse Exploded Axonometric
// -----------------------------------------------------------------------------
export const MedallionCutaway: React.FC = () => (
  <svg
    viewBox="0 0 460 360"
    className="monograph-svg"
    role="img"
    aria-label="Exploded Axonometric Medallion Lakehouse Architecture"
  >
    <defs>
      <filter id="soft-shadow-2" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.09" />
      </filter>
    </defs>

    {/* Vertical corner guide rails linking Bronze -> Silver -> Gold */}
    <g stroke="var(--ink-faint)" strokeWidth="0.65" strokeDasharray="3 3">
      <line x1="90" y1="110" x2="90" y2="275" />
      <line x1="370" y1="110" x2="370" y2="275" />
      <line x1="230" y1="175" x2="230" y2="338" />
    </g>

    {/* Layer 1: BRONZE (Raw Delta Landing) */}
    <g filter="url(#soft-shadow-2)" stroke="var(--ink)" strokeWidth="0.95" strokeLinejoin="round">
      <polygon points="230,205 370,270 230,335 90,270" fill="var(--accent-ochre)" fillOpacity="0.22" />
      <polygon points="90,270 230,335 230,344 90,279" fill="var(--paper-tint)" />
      <polygon points="230,335 370,270 370,279 230,344" fill="var(--accent-ochre)" fillOpacity="0.3" />
    </g>
    <text x="26" y="274" fontFamily="var(--font-mono)" fontSize="7.5" fill="var(--accent-ochre)">
      BRONZE
    </text>

    {/* Layer 2: SILVER (PySpark Deduplication & SCD2) */}
    <g filter="url(#soft-shadow-2)" stroke="var(--ink)" strokeWidth="0.95" strokeLinejoin="round">
      <polygon points="230,130 370,195 230,260 90,195" fill="var(--accent-slate)" fillOpacity="0.22" />
      <polygon points="90,195 230,260 230,269 90,204" fill="var(--paper-pure)" />
      <polygon points="230,260 370,195 370,204 230,269" fill="var(--accent-slate)" fillOpacity="0.3" />
      {/* Interior transformation grid */}
      <line x1="160" y1="163" x2="300" y2="228" stroke="var(--ink-muted)" strokeWidth="0.55" />
      <line x1="160" y1="228" x2="300" y2="163" stroke="var(--ink-muted)" strokeWidth="0.55" />
    </g>
    <text x="26" y="198" fontFamily="var(--font-mono)" fontSize="7.5" fill="var(--accent-slate)">
      SILVER
    </text>

    {/* Layer 3: GOLD (dbt Marts & Lineage) */}
    <g filter="url(#soft-shadow-2)" stroke="var(--ink)" strokeWidth="0.95" strokeLinejoin="round">
      <polygon points="230,55 370,120 230,185 90,120" fill="var(--paper-pure)" />
      <polygon points="90,120 230,185 230,194 90,129" fill="var(--paper-tint)" />
      <polygon points="230,185 370,120 370,129 230,194" fill="var(--accent-sage)" fillOpacity="0.28" />
      {/* Highlighted analytics pavilions */}
      <polygon points="230,90 278,112 230,134 182,112" fill="var(--accent-sage)" fillOpacity="0.28" />
      <polygon points="154,116 184,130 154,144 124,130" fill="var(--accent-rose)" fillOpacity="0.2" />
    </g>
    <text x="34" y="124" fontFamily="var(--font-mono)" fontSize="7.5" fill="var(--accent-sage)">
      GOLD
    </text>

    {/* Vertical Callout Pins 01 - 06 */}
    {[
      { id: "01", x: 146, y1: 274, y2: 32 },
      { id: "02", x: 196, y1: 222, y2: 20 },
      { id: "03", x: 230, y1: 112, y2: 14 },
      { id: "04", x: 286, y1: 138, y2: 34 },
      { id: "05", x: 328, y1: 198, y2: 52 },
      { id: "06", x: 310, y1: 266, y2: 68 },
    ].map((pin) => (
      <g key={pin.id}>
        <line x1={pin.x} y1={pin.y1} x2={pin.x} y2={pin.y2} stroke="var(--ink)" strokeWidth="0.75" />
        <circle cx={pin.x} cy={pin.y1} r="2" fill="var(--ink)" />
        <text x={pin.x + 4} y={pin.y2 + 6} fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="500" fill="var(--ink)">
          {pin.id}
        </text>
      </g>
    ))}
  </svg>
);

// -----------------------------------------------------------------------------
// Reference Image 3 (Right Page): Lakehouse Section + Delta/Contract CAD Plates
// -----------------------------------------------------------------------------
export const LakehouseSectionElevation: React.FC = () => (
  <div className="elevation-stack">
    <svg viewBox="0 0 460 195" className="monograph-svg" role="img" aria-label="Lakehouse Orchestration Section">
      {[
        { y: 36, label: "GOLD" },
        { y: 80, label: "SILVER" },
        { y: 124, label: "BRONZE" },
        { y: 162, label: "DELTA" },
      ].map((d) => (
        <g key={d.label}>
          <line x1="56" y1={d.y} x2="430" y2={d.y} stroke="var(--rule)" strokeWidth="0.6" strokeDasharray="4 3" />
          <text x="8" y={d.y + 3} fontFamily="var(--font-mono)" fontSize="7" fill="var(--ink-muted)">
            {d.label}
          </text>
        </g>
      ))}

      {/* Pipeline chambers representing PySpark -> dbt -> Airflow gates */}
      <g stroke="var(--ink)" strokeWidth="0.95">
        <rect x="74" y="106" width="84" height="36" fill="var(--accent-ochre)" fillOpacity="0.2" />
        <rect x="186" y="62" width="96" height="44" fill="var(--accent-slate)" fillOpacity="0.2" />
        <rect x="310" y="24" width="96" height="38" fill="var(--accent-sage)" fillOpacity="0.22" />
        {/* Foundation Delta Transaction Log Bar */}
        <rect x="66" y="146" width="356" height="16" fill="var(--paper-tint)" />
      </g>

      {/* Directional flow lines with arrows */}
      <g stroke="var(--ink)" strokeWidth="1" fill="none">
        <path d="M158 124 H172 V84 H186" />
        <path d="M282 84 H296 V44 H310" />
      </g>

      {/* Overhead Airflow Retry/Alert dashed envelope */}
      <rect
        x="176"
        y="16"
        width="240"
        height="120"
        fill="none"
        stroke="var(--accent-rose)"
        strokeWidth="0.85"
        strokeDasharray="4 3"
      />
      <text x="182" y="26" fontFamily="var(--font-mono)" fontSize="6" fill="var(--accent-rose)">
        AIRFLOW ORCHESTRATION · RETRIES + ALERTS
      </text>

      <g fontFamily="var(--font-mono)" fontSize="6.5" fill="var(--ink)">
        <text x="88" y="128">RAW INGEST</text>
        <text x="200" y="88">PYSPARK · SCD2</text>
        <text x="322" y="46">DBT MARTS</text>
        <text x="196" y="157">DELTA LAKE TRANSACTION LOG</text>
      </g>
    </svg>

    <div className="cad-details-row">
      <div className="cad-detail-box">
        <svg viewBox="0 0 210 88" className="monograph-svg" aria-label="CAD Detail LH-01 Delta Log">
          <g stroke="var(--ink)" strokeWidth="0.85">
            {[20, 62, 104, 146].map((x, idx) => (
              <rect
                key={x}
                x={x}
                y="26"
                width="34"
                height="24"
                fill={idx === 3 ? "var(--accent-slate)" : "var(--paper-pure)"}
                fillOpacity={idx === 3 ? 0.25 : 1}
              />
            ))}
            <line x1="54" y1="38" x2="62" y2="38" />
            <line x1="96" y1="38" x2="104" y2="38" />
            <line x1="138" y1="38" x2="146" y2="38" />
          </g>
          <g fontFamily="var(--font-mono)" fontSize="5.8" fill="var(--ink-muted)">
            <text x="26" y="40">000</text>
            <text x="68" y="40">001</text>
            <text x="110" y="40">002</text>
            <text x="152" y="40">003</text>
            <text x="14" y="74">ACID COMMIT · SCHEMA ENFORCE</text>
          </g>
        </svg>
        <div className="cad-caption">
          <strong>LH-01</strong>
          <span>ESC 1:50 · Delta Log Versioning</span>
        </div>
      </div>

      <div className="cad-detail-box">
        <svg viewBox="0 0 210 88" className="monograph-svg" aria-label="CAD Detail LH-02 Quality Gate">
          <g stroke="var(--ink)" strokeWidth="0.85" fill="none">
            <rect x="20" y="24" width="60" height="28" fill="var(--paper-tint)" />
            <polygon points="105,22 128,38 105,54 82,38" fill="var(--accent-sage)" fillOpacity="0.22" />
            <rect x="136" y="24" width="54" height="28" fill="var(--paper-pure)" />
          </g>
          <path d="M99 38 L103 42 L111 33" fill="none" stroke="var(--accent-sage)" strokeWidth="1.4" />
          <g fontFamily="var(--font-mono)" fontSize="5.8" fill="var(--ink-muted)">
            <text x="28" y="40">CONTRACT</text>
            <text x="144" y="40">PUBLISH</text>
            <text x="14" y="74">DBT TESTS · LINEAGE VERIFIED</text>
          </g>
        </svg>
        <div className="cad-caption">
          <strong>LH-02</strong>
          <span>ESC 1:50 · Data Quality Contract</span>
        </div>
      </div>
    </div>
  </div>
);

// Compact technical plate previews for Gallery tech cards (replacing old mockups)
export const GalleryTechPlate: React.FC<{ variant: "lakehouse" | "warehouse" }> = ({ variant }) => (
  <div className="gallery-tech-plate">
    {variant === "lakehouse" ? <MedallionCutaway /> : <StarSchemaCutaway />}
  </div>
);
