import { useEffect } from "react";

// =============================================================================
// Architectural Scroll Reveal Controller
// Observes sheets, cards, timeline nodes, and photo plates so every section
// enters smoothly with staggered drafting motion as the visitor scrolls.
// =============================================================================

const REVEAL_SELECTOR = [
  '.arch-sheet',
  '.skill-model-card',
  '.datum-entry',
  '.certificate-card',
  '.featured-achievement-plate',
  '.vgpu-out-card',
  '.gallery-plate',
  '.proof-col',
  '.cad-detail-box',
  '.vgpu-metric-cell',
  '.title-block-table',
].join(',');

export function ScrollReveal() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (!elements.length) return;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    // Assign crisp stagger delay among siblings within the same container
    const groupCounts = new WeakMap<Element, number>();
    elements.forEach((el) => {
      el.classList.add('reveal-item');
      const parent = el.parentElement;
      if (parent) {
        const idx = groupCounts.get(parent) || 0;
        groupCounts.set(parent, idx + 1);
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 70, 420)}ms`);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -36px 0px' }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });

    // Re-observe dynamically filtered cards (e.g. Certificates/Achievements tabs)
    const mutationObserver = new MutationObserver(() => {
      const fresh = document.querySelectorAll<HTMLElement>(
        `${REVEAL_SELECTOR}`
      );
      fresh.forEach((el) => {
        if (!el.classList.contains('reveal-item') && !el.classList.contains('is-revealed')) {
          el.classList.add('reveal-item', 'is-revealed');
        }
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
}

export default ScrollReveal;
