import React, { useState } from "react";
import vgpuCertificate from '../assets/images/vgpu-award-certificate.jpg';
import vgpuTrophy from '../assets/images/vgpu-award-trophy.jpg';
import vgpuCeremony from '../assets/images/vgpu-award-ceremony.jpg';
import civoStage from '../assets/images/civo-navigate-stage.jpg';
import civoPublicCloud from '../assets/images/civo-public-cloud.jpg';
import civoSelfie from '../assets/images/civo-navigate-selfie.jpg';
import civoWhitepaper from '../assets/images/civo-ai-whitepaper.jpg';
import bfbCertificate from '../assets/images/bfb-certificate.jpg';
import bfbTeamTable from '../assets/images/bfb-team-table.jpg';
import bfbMentoring from '../assets/images/bfb-mentoring.jpg';
import bfbVenue from '../assets/images/bfb-venue.jpg';
import gitTalkPodium from '../assets/images/git-talk-podium.jpg';
import gitTalkAudience from '../assets/images/git-talk-audience.jpg';
import gitTalkGroup from '../assets/images/git-talk-group.jpg';
import gitTalkHandson from '../assets/images/git-talk-handson.jpg';
import { ScaleBar } from "./ArchDiagrams";
import '../assets/styles/Gallery.scss';

export interface GalleryPhoto {
  src: string;
  alt: string;
  label: string;
}

export interface AchievementPlate {
  id: number;
  src?: string;
  photos?: GalleryPhoto[];
  alt: string;
  title: string;
  category: 'awards' | 'talks' | 'hackathons';
  categoryLabel: string;
  caption: string;
  date?: string;
  location?: string;
  featured?: boolean;
}

const achievementPlates: AchievementPlate[] = [
  {
    id: 1,
    featured: true,
    photos: [
      {
        src: vgpuCeremony,
        alt: "Team receiving 1st Place award at KSIT Project Exhibition & Competition 2026-27",
        label: "FIG. 01A · AWARD CEREMONY",
      },
      {
        src: vgpuCertificate,
        alt: "1st Place Certificate of Appreciation — V-GPU for AI Computing and Parallel Computing",
        label: "FIG. 01B · CERTIFICATE",
      },
      {
        src: vgpuTrophy,
        alt: "1st Place Winners Trophy — KSIT Department of CSD 2026-27",
        label: "FIG. 01C · 1ST PLACE TROPHY",
      },
    ],
    alt: "1st Place, Engineering Project — V-GPU",
    title: "1st Place, Engineering Project — V-GPU",
    category: "awards",
    categoryLabel: "1st Place · Award",
    caption:
      "Awarded 1st place in the Project Exhibition & Competition 2026-27 organized by the Department of Computer Science & Design, K. S. Institute of Technology, Bengaluru (31st October 2026) for V-GPU for AI Computing and Parallel Computing.",
    date: "31 Oct 2026",
    location: "K. S. Institute of Technology",
  },
  {
    id: 2,
    featured: true,
    photos: [
      {
        src: gitTalkPodium,
        alt: "Chethan R delivering live Git & GitHub tech talk at KSIT podium",
        label: "FIG. 02A · LIVE DEMO",
      },
      {
        src: gitTalkAudience,
        alt: "Students attending the Git & GitHub workshop session",
        label: "FIG. 02B · SESSION",
      },
      {
        src: gitTalkHandson,
        alt: "Hands-on Git & GitHub mentoring in the computer lab",
        label: "FIG. 02C · HANDS-ON LAB",
      },
      {
        src: gitTalkGroup,
        alt: "Organizers and faculty group photo at KSIT Innovation Hackathon",
        label: "FIG. 02D · TEAM & FACULTY",
      },
    ],
    alt: "Git & GitHub Tech Talk and Workshop",
    title: "Git & GitHub Tech Talk",
    category: "talks",
    categoryLabel: "Tech Talk & Workshop",
    caption:
      "Delivered a tech talk and conducted a hands-on workshop on Git and GitHub at Innovation Hackathon, KSIT.",
    date: "Tech Talk",
    location: "KS Institute of Technology",
  },
  {
    id: 3,
    featured: true,
    photos: [
      {
        src: bfbCertificate,
        alt: "GDG Bengaluru Build for Bengaluru Certificate of Participation — Chethan R",
        label: "FIG. 03A · CERTIFICATE",
      },
      {
        src: bfbTeamTable,
        alt: "Team Null Point coding at Build for Bengaluru table BFB-TR-6-T-12",
        label: "FIG. 03B · TEAM NULL POINT",
      },
      {
        src: bfbMentoring,
        alt: "Mentoring and review session at Build for Bengaluru Hackathon",
        label: "FIG. 03C · MENTORING",
      },
      {
        src: bfbVenue,
        alt: "Build for Bengaluru 30-hour hackathon main atrium at REVA University",
        label: "FIG. 03D · MAIN ATRIUM",
      },
    ],
    alt: "Build for Bengaluru Hackathon — Relix Rx",
    title: "Build for Bengaluru Hackathon · Relix Rx",
    category: "hackathons",
    categoryLabel: "30-Hour Hackathon · GDG Bengaluru",
    caption:
      "Built Relix Rx, a healthcare solution for medicines and safe medicine combinations, during the 30-hour Build for Bengaluru (#BuildwithAI) hackathon organized by GDG Bengaluru on April 25th & 26th at REVA University.",
    date: "Apr 25–26",
    location: "REVA University, Bengaluru",
  },
  {
    id: 4,
    featured: true,
    photos: [
      {
        src: civoStage,
        alt: "Civo Navigate India main stage keynote",
        label: "FIG. 04A · MAIN STAGE",
      },
      {
        src: civoPublicCloud,
        alt: "Chethan R at Civo Public Cloud showcase",
        label: "FIG. 04B · CIVO PUBLIC",
      },
      {
        src: civoSelfie,
        alt: "Networking at Civo Navigate India",
        label: "FIG. 04C · NETWORKING",
      },
      {
        src: civoWhitepaper,
        alt: "Civo AI for All 2025 white paper on GPU democratization",
        label: "FIG. 04D · AI FOR ALL",
      },
    ],
    alt: "Civo Navigate India — Data Centre & Cloud Infrastructure",
    title: "Civo Cloud · Civo Navigate India",
    category: "talks",
    categoryLabel: "Cloud Conference",
    caption:
      "Attended Civo Navigate India; explored data centre and cloud infrastructure, Kubernetes, and GPU democratization ('AI for all' 2025 white paper).",
    date: "2025",
    location: "Bengaluru",
  },
];

type FilterType = 'all' | 'awards' | 'talks' | 'hackathons';

interface LightboxState {
  item: AchievementPlate;
  photoIndex: number;
}

function Gallery() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const filteredItems =
    filter === 'all'
      ? achievementPlates
      : achievementPlates.filter((item) => item.category === filter);

  const featuredItems = filteredItems.filter((item) => item.featured);
  const regularItems = filteredItems.filter((item) => !item.featured);

  const openLightbox = (item: AchievementPlate, photoIndex = 0) => {
    setLightbox({ item, photoIndex });
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = 'auto';
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!lightbox) return;
    const { item, photoIndex } = lightbox;
    if (item.photos && photoIndex + 1 < item.photos.length) {
      setLightbox({ item, photoIndex: photoIndex + 1 });
      return;
    }
    const currentIndex = filteredItems.findIndex((i) => i.id === item.id);
    const nextItem = filteredItems[(currentIndex + 1) % filteredItems.length];
    setLightbox({ item: nextItem, photoIndex: 0 });
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!lightbox) return;
    const { item, photoIndex } = lightbox;
    if (item.photos && photoIndex - 1 >= 0) {
      setLightbox({ item, photoIndex: photoIndex - 1 });
      return;
    }
    const currentIndex = filteredItems.findIndex((i) => i.id === item.id);
    const prevItem = filteredItems[(currentIndex - 1 + filteredItems.length) % filteredItems.length];
    const lastIdx = prevItem.photos ? prevItem.photos.length - 1 : 0;
    setLightbox({ item: prevItem, photoIndex: lastIdx });
  };

  const activePhotoSrc = lightbox
    ? lightbox.item.photos
      ? lightbox.item.photos[lightbox.photoIndex].src
      : lightbox.item.src
    : undefined;

  const activePhotoAlt = lightbox
    ? lightbox.item.photos
      ? lightbox.item.photos[lightbox.photoIndex].alt
      : lightbox.item.alt
    : '';

  const activePhotoLabel = lightbox?.item.photos
    ? lightbox.item.photos[lightbox.photoIndex].label
    : undefined;

  return (
    <section className="sheet-wrapper" id="gallery">
      <div className="arch-sheet">
        <div className="sheet-running-header">
          <span>SECTION 06 · <span className="running-accent">ACHIEVEMENTS</span></span>
          <span>SHEET 06 / 07</span>
        </div>

        <div className="plate-header centered">
          <div className="plate-title-lockup">
            <span className="plate-numeral" aria-hidden="true">06</span>
            <h1 className="plate-title">Achievements</h1>
          </div>
          <p className="plate-subtitle">Awards, Tech Talks &amp; Featured Highlights</p>
          <p className="plate-lead">
            Key honors including 1st Place in Engineering Project (V-GPU), Git &amp; GitHub Tech
            Talk, Build for Bengaluru (Relix Rx), and Civo Cloud. Full posts on{' '}
            <a
              href="https://www.linkedin.com/in/chethancr13/"
              target="_blank"
              rel="noreferrer"
              style={{ borderBottom: '1px solid var(--rule-strong)' }}
            >
              linkedin.com/in/chethancr13
            </a>.
          </p>

          <div className="filter-tabs" role="tablist" aria-label="Filter achievements">
            <button
              type="button"
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({achievementPlates.length})
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'awards' ? 'active' : ''}`}
              onClick={() => setFilter('awards')}
            >
              Awards ({achievementPlates.filter((i) => i.category === 'awards').length})
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'talks' ? 'active' : ''}`}
              onClick={() => setFilter('talks')}
            >
              Tech Talks &amp; Events ({achievementPlates.filter((i) => i.category === 'talks').length})
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'hackathons' ? 'active' : ''}`}
              onClick={() => setFilter('hackathons')}
            >
              Hackathons ({achievementPlates.filter((i) => i.category === 'hackathons').length})
            </button>
          </div>
        </div>

        {/* Featured Multi-Photo Strips (V-GPU 1st Place & Civo Navigate India) */}
        {featuredItems.map((item) => (
          <figure
            className={`featured-achievement-plate ${item.photos && item.photos.length === 4 ? 'four-up' : ''} accent-${item.id === 4 ? 'civo' : item.category}`}
            key={item.id}
          >
            <div className={`featured-photos-row ${item.photos && item.photos.length === 4 ? 'cols-4' : ''}`}>
              {item.photos?.map((photo, idx) => (
                <button
                  type="button"
                  key={photo.label}
                  className="featured-photo-frame"
                  onClick={() => openLightbox(item, idx)}
                  aria-label={`View ${photo.alt}`}
                >
                  <div className="featured-img-box">
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </div>
                  <span className="featured-fig-label">{photo.label}</span>
                </button>
              ))}
            </div>
            <figcaption className="gallery-caption-strip featured-caption">
              <div className="gallery-meta-row">
                <span className="plate-code">PLATE {String(item.id).padStart(2, '0')} · FEATURED</span>
                <span className="plate-cat">{item.categoryLabel}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
              <div className="gallery-foot-meta">
                <span>{item.location}</span>
                <span>{item.date}</span>
              </div>
            </figcaption>
          </figure>
        ))}

        {/* Remaining Achievements Row */}
        {regularItems.length > 0 && (
          <div
            className={`gallery-grid achievements-regular-grid ${regularItems.length === 1 ? 'single-item' : ''}`}
          >
            {regularItems.map((item) => (
              <figure
                className="gallery-plate"
                key={item.id}
                onClick={() => openLightbox(item, 0)}
              >
                <div className="gallery-media-box">
                  <img src={item.src} alt={item.alt} loading="lazy" />
                </div>
                <figcaption className="gallery-caption-strip">
                  <div className="gallery-meta-row">
                    <span className="plate-code">PLATE {String(item.id).padStart(2, '0')}</span>
                    <span className="plate-cat">{item.categoryLabel}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                  <div className="gallery-foot-meta">
                    <span>{item.location}</span>
                    <span>{item.date}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="sheet-running-footer">
          <ScaleBar label={`ACHIEVEMENTS · ${filteredItems.length} PLATES`} />
          <span>DWG NO. DE-06</span>
        </div>
      </div>

      {/* Monograph Lightbox Modal */}
      {lightbox && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={closeLightbox} title="Close">
              ×
            </button>
            <button type="button" className="lightbox-nav-btn prev" onClick={handlePrev} title="Previous">
              ‹
            </button>
            <button type="button" className="lightbox-nav-btn next" onClick={handleNext} title="Next">
              ›
            </button>

            <div className="lightbox-media-wrapper">
              <img src={activePhotoSrc} alt={activePhotoAlt} />
            </div>

            <div className="lightbox-details">
              <div className="lightbox-meta">
                <span className="lightbox-tag">
                  PLATE {String(lightbox.item.id).padStart(2, '0')} · {lightbox.item.categoryLabel}
                </span>
                {activePhotoLabel && <span>{activePhotoLabel}</span>}
                {lightbox.item.date && <span>• {lightbox.item.date}</span>}
                {lightbox.item.location && <span>• {lightbox.item.location}</span>}
              </div>
              <h2 className="lightbox-title">{lightbox.item.title}</h2>
              <p className="lightbox-caption">{lightbox.item.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
