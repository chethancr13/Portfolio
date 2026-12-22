import React, { useEffect, useState } from "react";
import '../assets/styles/Parallax.scss';

// =============================================================================
// Architectural Parallax Background & Scroll Progress System
// Multi-depth orthographic CAD / drafting layers reacting to scroll & pointer
// Automatically disables motion when user prefers-reduced-motion is enabled.
// =============================================================================

function ParallaxBg() {
  const [scrollY, setScrollY] = useState(0);
  const [progress, setProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    let rafId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const pct = Math.min(100, Math.max(0, (y / maxScroll) * 100));
        setScrollY(y);
        setProgress(pct);

        // Expose smooth CSS custom property for sheet-level parallax accents
        document.documentElement.style.setProperty('--scroll-y', `${y}px`);
      });
    };

    const handlePointerMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      setPointer({ x: nx, y: ny });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  const slowY = -(scrollY * 0.08);
  const midY = -(scrollY * 0.16);
  const fastY = -(scrollY * 0.24);

  const pxSlow = pointer.x * -10;
  const pySlow = pointer.y * -8;
  const pxMid = pointer.x * 16;
  const pyMid = pointer.y * 12;

  return (
    <>
      {/* Fixed Hairline Scroll Progress Bar under Navbar */}
      <div className="parallax-progress-track" aria-hidden="true">
        <div
          className="parallax-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Multi-Layer Slightly Opaque Architectural Parallax Drafting Backdrop */}
      <div className="parallax-backdrop" aria-hidden="true">
        {/* Layer 1 — Slow Orthographic Grid & Drafting Compass Rings */}
        <div
          className="parallax-layer layer-grid"
          style={{
            transform: `translate3d(${pxSlow}px, ${slowY + pySlow}px, 0)`,
          }}
        >
          <svg viewBox="0 0 1440 1200" preserveAspectRatio="xMidYMid slice" className="parallax-svg">
            <g stroke="currentColor" strokeWidth="0.6" fill="none" opacity="0.22">
              <circle cx="260" cy="300" r="210" strokeDasharray="6 6" />
              <circle cx="260" cy="300" r="140" />
              <line x1="20" y1="300" x2="520" y2="300" strokeDasharray="4 4" />
              <line x1="260" y1="50" x2="260" y2="550" strokeDasharray="4 4" />

              <circle cx="1180" cy="760" r="260" strokeDasharray="8 6" />
              <circle cx="1180" cy="760" r="185" />
              <line x1="880" y1="760" x2="1430" y2="760" strokeDasharray="4 4" />
              <line x1="1180" y1="470" x2="1180" y2="1060" strokeDasharray="4 4" />
            </g>
            {/* Axis datum labels */}
            <g fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="currentColor" opacity="0.28">
              <text x="48" y="294">AXIS A-A</text>
              <text x="268" y="84">DATUM +0.00</text>
              <text x="900" y="754">SEC B-B · SCALE 1:50</text>
              <text x="1188" y="502">N ↑</text>
            </g>
          </svg>
        </div>

        {/* Layer 2 — Mid-Speed Floating Isometric Wireframe Floorplates */}
        <div
          className="parallax-layer layer-iso"
          style={{
            transform: `translate3d(${pxMid}px, ${midY + pyMid}px, 0)`,
          }}
        >
          <svg viewBox="0 0 1440 1200" preserveAspectRatio="xMidYMid slice" className="parallax-svg">
            {/* Upper-Right Isometric Cutaway Silhouette */}
            <g transform="translate(1060, 120)" stroke="currentColor" strokeWidth="0.9" fill="none" opacity="0.16">
              <polygon points="160,0 320,76 160,152 0,76" />
              <polygon points="160,48 320,124 160,200 0,124" strokeDasharray="4 4" />
              <polygon points="160,96 320,172 160,248 0,172" />
              <line x1="0" y1="76" x2="0" y2="172" strokeDasharray="3 3" />
              <line x1="320" y1="76" x2="320" y2="172" strokeDasharray="3 3" />
              <line x1="160" y1="152" x2="160" y2="248" strokeDasharray="3 3" />
            </g>

            {/* Lower-Left Architectural Massing Block */}
            <g transform="translate(60, 740)" stroke="currentColor" strokeWidth="0.9" fill="none" opacity="0.15">
              <polygon points="140,0 280,68 140,136 0,68" />
              <polygon points="0,68 140,136 140,210 0,142" />
              <polygon points="140,136 280,68 280,142 140,210" />
              <line x1="70" y1="34" x2="210" y2="102" strokeDasharray="3 3" />
              <line x1="210" y1="34" x2="70" y2="102" strokeDasharray="3 3" />
            </g>
          </svg>
        </div>

        {/* Layer 3 — Faster Subtle Registration Crosshairs & Elevation Ticks */}
        <div
          className="parallax-layer layer-ticks"
          style={{
            transform: `translate3d(${pxMid * 0.45}px, ${fastY}px, 0)`,
          }}
        >
          <svg viewBox="0 0 1440 1200" preserveAspectRatio="xMidYMid slice" className="parallax-svg">
            <g stroke="currentColor" strokeWidth="1" opacity="0.18">
              {[
                [120, 180],
                [720, 120],
                [1320, 260],
                [380, 620],
                [1020, 540],
                [160, 980],
                [840, 1020],
                [1280, 940],
              ].map(([x, y], i) => (
                <g key={i}>
                  <line x1={x - 10} y1={y} x2={x + 10} y2={y} />
                  <line x1={x} y1={y - 10} x2={x} y2={y + 10} />
                  <circle cx={x} cy={y} r="3" fill="none" />
                </g>
              ))}
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default ParallaxBg;
