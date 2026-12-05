import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  Award,
  Layers,
  Sparkles,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  X,
  Maximize2,
  BookOpen,
  Calendar,
  FileText
} from 'lucide-react';
import StarBorder from './StarBorder';
import IssuerLogo from './IssuerLogo';
import MaskedHeading from './MaskedHeading';
import certificationsData from '../data/certifications.json';
import './CertificationsPage.css';

export default function CertificationsPage({ onBackToHome }) {
  // 'deck' (stacked in center) | 'grid' (spread out in responsive grid)
  const [viewState, setViewState] = useState('deck');
  const [selectedCert, setSelectedCert] = useState(null); // For lightbox
  const [hoveredCard, setHoveredCard] = useState(null);

  const containerRef = useRef(null);
  const deckRef = useRef(null);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);
  const logoRefs = useRef({}); // Refs for logos on the front card
  const badgeRefs = useRef({}); // Refs for landing badges on each card
  const animTimeline = useRef(null);

  // Check user preference for reduced motion
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Strict scroll control: Lock scrolling in deck view (100vh), enable scrolling in grid view
  useEffect(() => {
    const landingViewport = document.querySelector('.landing-viewport');
    if (viewState === 'deck') {
      window.scrollTo({ top: 0 });
      document.body.style.overflow = 'hidden';
      if (landingViewport) {
        landingViewport.classList.remove('cert-grid-active');
        landingViewport.classList.add('cert-deck-active');
      }
    } else {
      document.body.style.overflow = '';
      if (landingViewport) {
        landingViewport.classList.remove('cert-deck-active');
        landingViewport.classList.add('cert-grid-active');
      }
    }

    return () => {
      document.body.style.overflow = '';
      if (landingViewport) {
        landingViewport.classList.remove('cert-deck-active');
        landingViewport.classList.remove('cert-grid-active');
      }
    };
  }, [viewState]);

  // Deck offset angles & translations to look like a realistic fanned deck
  const DECK_OFFSETS = [
    { rot: 0, x: 0, y: 0, z: 10 },
    { rot: -4.5, x: -8, y: -6, z: 9 },
    { rot: 4, x: 9, y: -8, z: 8 },
    { rot: -7, x: -14, y: -12, z: 7 },
    { rot: 6.5, x: 16, y: -15, z: 6 },
    { rot: -9, x: -18, y: -18, z: 5 },
    { rot: 8.5, x: 20, y: -21, z: 4 },
    { rot: -11, x: -22, y: -24, z: 3 }
  ];

  // Handle Unstacking: Cards spread into grid, and logos fly from front card to their cards
  const handleUnstack = () => {
    if (viewState === 'grid') return;

    if (prefersReducedMotion) {
      setViewState('grid');
      return;
    }

    // 1. Capture initial positions of all logos in the front card cluster
    const logoOrigins = {};
    certificationsData.forEach((cert) => {
      const el = logoRefs.current[cert.id];
      if (el) {
        logoOrigins[cert.id] = el.getBoundingClientRect();
      }
    });

    // 2. Measure deck center
    const deckRect = deckRef.current ? deckRef.current.getBoundingClientRect() : null;

    // Switch to grid layout in DOM
    setViewState('grid');

    // Use requestAnimationFrame to run FLIP animation once grid is rendered
    requestAnimationFrame(() => {
      const grid = gridRef.current;
      if (!grid) return;

      const cards = cardRefs.current.filter(Boolean);
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      animTimeline.current = tl;

      // Animate each card flying from the deck position into its grid spot
      cards.forEach((card, idx) => {
        const offset = DECK_OFFSETS[idx % DECK_OFFSETS.length];
        const cardRect = card.getBoundingClientRect();

        let deltaX = 0;
        let deltaY = 0;
        if (deckRect) {
          const deckCenterX = deckRect.left + deckRect.width / 2;
          const deckCenterY = deckRect.top + deckRect.height / 2;
          const cardCenterX = cardRect.left + cardRect.width / 2;
          const cardCenterY = cardRect.top + cardRect.height / 2;
          deltaX = deckCenterX - cardCenterX + offset.x;
          deltaY = deckCenterY - cardCenterY + offset.y;
        }

        // Card flight animation
        tl.fromTo(
          card,
          {
            x: deltaX,
            y: deltaY,
            rotation: offset.rot,
            scale: 0.88,
            opacity: 0.4
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out'
          },
          idx * 0.05
        );

        // Animate the flying logo for this card
        const cert = certificationsData[idx];
        const badgeSlot = badgeRefs.current[cert.id];
        const originRect = logoOrigins[cert.id];

        if (badgeSlot && originRect) {
          const badgeRect = badgeSlot.getBoundingClientRect();
          const logoDeltaX = originRect.left + originRect.width / 2 - (badgeRect.left + badgeRect.width / 2);
          const logoDeltaY = originRect.top + originRect.height / 2 - (badgeRect.top + badgeRect.height / 2);
          const scaleDelta = originRect.width / Math.max(1, badgeRect.width);

          // Flight animation: Curved path from front cluster to top-right corner with spring bounce
          tl.fromTo(
            badgeSlot,
            {
              x: logoDeltaX,
              y: logoDeltaY,
              scale: scaleDelta,
              rotation: -15,
              opacity: 0.95
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'back.out(1.7)'
            },
            idx * 0.05 + 0.05
          );
        }

        // Staggered fade & slide in for "What I learned" points after card settles
        const learningPoints = card.querySelectorAll('.card-learning-item');
        if (learningPoints.length) {
          tl.fromTo(
            learningPoints,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.04,
              ease: 'power2.out'
            },
            `-=${0.3}`
          );
        }
      });
    });
  };

  // Handle Stacking Back: Reverse animation smoothly back to the deck
  const handleStackBack = () => {
    if (viewState === 'deck') return;

    window.scrollTo({ top: 0, behavior: 'smooth' });
    const landingViewport = document.querySelector('.landing-viewport');
    if (landingViewport) landingViewport.scrollTo({ top: 0, behavior: 'smooth' });

    if (prefersReducedMotion) {
      setViewState('deck');
      return;
    }

    const cards = cardRefs.current.filter(Boolean);
    const deckRect = deckRef.current ? deckRef.current.getBoundingClientRect() : null;

    const tl = gsap.timeline({
      onComplete: () => {
        setViewState('deck');
      }
    });

    cards.forEach((card, idx) => {
      const offset = DECK_OFFSETS[idx % DECK_OFFSETS.length];
      const cardRect = card.getBoundingClientRect();

      let deltaX = 0;
      let deltaY = 0;
      if (deckRect) {
        const deckCenterX = deckRect.left + deckRect.width / 2;
        const deckCenterY = deckRect.top + deckRect.height / 2;
        deltaX = deckCenterX - (cardRect.left + cardRect.width / 2) + offset.x;
        deltaY = deckCenterY - (cardRect.top + cardRect.height / 2) + offset.y;
      }

      tl.to(
        card,
        {
          x: deltaX,
          y: deltaY,
          rotation: offset.rot,
          scale: 0.88,
          opacity: 0.5,
          duration: 0.6,
          ease: 'power2.inOut'
        },
        idx * 0.03
      );
    });
  };

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`certifications-page-viewport ${viewState === 'deck' ? 'is-deck-view' : 'is-grid-view'}`} ref={containerRef}>
      {/* Top Editorial Header */}
      <header className="cert-top-bar">
        <div className="cert-header-centered">
          <div className="cert-pill-label">
            <Sparkles size={11} />
            <span>VERIFIED CREDENTIALS</span>
          </div>
          <MaskedHeading
            text="MY CERTIFICATIONS"
            tag="h1"
            className="cert-main-heading"
            mediaType="video"
            src="/reel.mp4"
            poster="/reel-poster.jpg"
            fillScale={1.25}
            parallax={26}
            reveal="scale"
            trigger="view"
            spotlight={false}
            spotlightRadius={180}
            outline={false}
            duration={1.1}
            stagger={0.09}
            drift={18}
            hoverZoom={0}
            align="left"
            brightness={1}
            saturation={1}
            grayscale={false}
            outlineWidth={1}
            weight={800}
            tracking={-0.03}
            lineHeight={1.1}
            textScale={0.115}
            fontSize="clamp(24px, 2.4vw, 36px)"
          />
          <p className="cert-sub-heading">
            Official credentials & competitive rankings in Enterprise Java, C++, Python, AI, and Graph Algorithms.
          </p>
        </div>

        <div className="cert-header-right">
          {viewState === 'grid' && (
            <button
              type="button"
              className="btn-stack-toggle"
              onClick={handleStackBack}
              aria-label="Stack certifications back into deck"
              title="Return to stacked deck"
            >
              <Layers size={14} />
              <span>Stack Deck</span>
            </button>
          )}

          <StarBorder
            as="button"
            onClick={onBackToHome}
            className="btn-back-home"
            aria-label="Return to portfolio home"
            color="#ffffff"
            trailColor="#ffffff"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={1}
            radius={18}
            glow={0.6}
            hover="lap"
            sparkle={false}
            clickPulse
            theme="dark"
          >
            <ArrowLeft size={13} />
            <span>Return Home</span>
          </StarBorder>
        </div>
      </header>

      {/* Main Interactive Stage */}
      <main className="cert-stage-container">
        {/* ========================================================
            VIEW 1: Interactive Floating Deck of Cards
            ======================================================== */}
        {viewState === 'deck' && (
          <div
            className="deck-stage-wrapper"
            onClick={handleUnstack}
            role="button"
            tabIndex={0}
            aria-label="Click to unstack certification deck"
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleUnstack()}
          >
            <div className="deck-card-stack" ref={deckRef}>
              {/* Stacked background cards behind the front cover */}
              {certificationsData.slice(1).map((cert, idx) => {
                const offset = DECK_OFFSETS[(idx + 1) % DECK_OFFSETS.length];
                return (
                  <div
                    key={`back-card-${cert.id}`}
                    className="deck-background-card"
                    style={{
                      transform: `translate(${offset.x}px, ${offset.y}px) rotate(${offset.rot}deg)`,
                      zIndex: offset.z
                    }}
                    aria-hidden="true"
                  >
                    <div className="deck-card-preview-strip">
                      <IssuerLogo issuerKey={cert.issuerKey} issuerName={cert.issuer} size={22} />
                      <span className="deck-card-preview-title">{cert.issuerShort}</span>
                    </div>
                  </div>
                );
              })}

              {/* Front Cover Card of the Deck */}
              <div className="deck-front-card" style={{ zIndex: 12 }}>
                {/* Decorative subtle electric gradient overlay */}
                <div className="deck-front-glow" />

                <div className="deck-front-top">
                  <div className="deck-badge-pill">
                    <Award size={12} />
                    <span>{certificationsData.length} VERIFIED BADGES</span>
                  </div>
                  <span className="deck-front-hint">
                    Tap to explore <Sparkles size={11} />
                  </span>
                </div>

                <div className="deck-front-hero">
                  <h2 className="deck-front-title">My Certifications</h2>
                  <p className="deck-front-desc">
                    Click to unstack and explore verified credentials from Red Hat, Cisco, Oracle, Infosys, and NPTEL.
                  </p>
                </div>

                {/* Badge Cluster: All 8 Issuer Logos arranged in a balanced grid */}
                <div className="deck-logo-cluster" aria-label="Certification issuer badges">
                  {certificationsData.map((cert) => (
                    <div
                      key={`cluster-${cert.id}`}
                      ref={(el) => (logoRefs.current[cert.id] = el)}
                      className="cluster-logo-bubble"
                      title={`${cert.issuer}: ${cert.title}`}
                      style={{
                        '--cluster-badge-color': cert.badgeColor,
                        '--cluster-badge-bg': cert.badgeBg
                      }}
                    >
                      <IssuerLogo issuerKey={cert.issuerKey} issuerName={cert.issuer} size={30} />
                      <span className="cluster-logo-label">{cert.issuerShort}</span>
                    </div>
                  ))}
                </div>

                {/* Floating Action Indicator */}
                <div className="deck-front-footer">
                  <div className="deck-click-pill">
                    <Layers size={13} />
                    <span>Click anywhere to open cards</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            VIEW 2: Responsive Grid of Detailed Certification Cards
            ======================================================== */}
        {viewState === 'grid' && (
          <div className="cert-grid-layout" ref={gridRef}>
            {certificationsData.map((cert, idx) => (
              <article
                key={cert.id}
                ref={(el) => (cardRefs.current[idx] = el)}
                className={`cert-item-card ${hoveredCard === cert.id ? 'is-hovered' : ''}`}
                onMouseEnter={() => setHoveredCard(cert.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  '--card-accent': cert.badgeColor,
                  '--card-accent-bg': cert.badgeBg
                }}
              >
                {/* Certificate Preview Image Box with Lightbox Trigger */}
                <div
                  className="card-media-wrapper"
                  onClick={() => setSelectedCert(cert)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View full certificate for ${cert.title}`}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelectedCert(cert)}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    className="card-certificate-image"
                    loading="lazy"
                  />
                  <div className="card-media-overlay">
                    <span className="card-zoom-pill">
                      <Maximize2 size={12} />
                      <span>View Certificate</span>
                    </span>
                  </div>

                  {/* Target Flight Badge: Flying logo lands in this top-right circular badge */}
                  <div
                    ref={(el) => (badgeRefs.current[cert.id] = el)}
                    className="card-flying-badge"
                    aria-label={`Issuer: ${cert.issuer}`}
                    title={cert.issuer}
                  >
                    <IssuerLogo issuerKey={cert.issuerKey} issuerName={cert.issuer} size={22} />
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="card-body-section">
                  <div className="card-category-strip">
                    <span className="card-category-pill">{cert.category}</span>
                    <span className="card-date-badge">
                      <Calendar size={10} />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="card-cert-title">{cert.title}</h3>
                  <div className="card-issuer-name">{cert.issuer}</div>

                  {/* "What I Learned" Section */}
                  <div className="card-learning-box">
                    <div className="card-learning-header">
                      <BookOpen size={11} />
                      <span>WHAT I LEARNED</span>
                    </div>
                    <ul className="card-learning-list">
                      {cert.skills.map((skill, sIdx) => (
                        <li key={sIdx} className="card-learning-item">
                          <CheckCircle2 size={11} className="learning-check-icon" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skill Tag Pills */}
                  {cert.tags && (
                    <div className="card-tag-row">
                      {cert.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="card-skill-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Verification & Action Links */}
                  <div className="card-actions-row">
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-verify-cred"
                        title="Verify credential on official authority"
                      >
                        <ExternalLink size={11} />
                        <span>Verify Credential</span>
                      </a>
                    )}
                    {cert.rawFile && (
                      <a
                        href={cert.rawFile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-view-doc"
                        title="Download or view raw document"
                      >
                        <FileText size={11} />
                        <span>Document</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* ========================================================
          Lightbox Modal: High-Resolution Certificate Zoom
          ======================================================== */}
      {selectedCert && (
        <div
          className="cert-lightbox-backdrop"
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate: ${selectedCert.title}`}
        >
          <div
            className="cert-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-header">
              <div className="lightbox-issuer-info">
                <IssuerLogo
                  issuerKey={selectedCert.issuerKey}
                  issuerName={selectedCert.issuer}
                  size={32}
                />
                <div>
                  <h3 className="lightbox-title">{selectedCert.title}</h3>
                  <p className="lightbox-meta">
                    {selectedCert.issuer} • Issued {selectedCert.date}
                  </p>
                </div>
              </div>

              <div className="lightbox-actions">
                {selectedCert.credentialUrl && (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lightbox-verify-btn"
                  >
                    <ExternalLink size={13} />
                    <span>Verify</span>
                  </a>
                )}
                {selectedCert.rawFile && (
                  <a
                    href={selectedCert.rawFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lightbox-raw-btn"
                  >
                    <FileText size={13} />
                    <span>Open PDF</span>
                  </a>
                )}
                <button
                  type="button"
                  className="lightbox-close-btn"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate lightbox"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="lightbox-image-viewport">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="lightbox-full-image"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

