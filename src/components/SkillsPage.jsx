import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Sparkles, ArrowLeft, Layers, Terminal } from 'lucide-react';
import StarBorder from './StarBorder';
import TechLogo from './TechLogos';
import MaskedHeading from './MaskedHeading';
import { skillsCategories } from '../data/skillsData';
import './SkillsPage.css';

/**
 * Pushpin Component: Realistic 3D pushpin with glossy highlight, metallic tip, and drop shadow.
 */
function Pushpin({ color = '#10B981', id = 'pin' }) {
  const gradientId = `pin-head-${id}`;
  const collarId = `pin-collar-${id}`;

  return (
    <div className="pushpin-anchor" aria-hidden="true">
      <svg
        width="28"
        height="34"
        viewBox="0 0 28 34"
        fill="none"
        className="pushpin-svg"
      >
        <defs>
          {/* Radial gradient for glossy, spherical pushpin head */}
          <radialGradient
            id={gradientId}
            cx="35%"
            cy="30%"
            r="65%"
            fx="30%"
            fy="25%"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="25%" stopColor={color} />
            <stop offset="85%" stopColor={color} />
            <stop offset="100%" stopColor="#0B090A" stopOpacity="0.85" />
          </radialGradient>

          {/* Collar / Grip Gradient */}
          <linearGradient id={collarId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#222222" />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor="#111111" />
          </linearGradient>

          {/* Metallic Pin Stem */}
          <linearGradient id={`pin-stem-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8E9AA0" />
            <stop offset="50%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#4A5568" />
          </linearGradient>
        </defs>

        {/* Shadow cast onto sticky paper */}
        <ellipse cx="14" cy="30" rx="9" ry="3.5" fill="rgba(0, 0, 0, 0.22)" filter="blur(1.2px)" />

        {/* Steel pin needle/stem entering paper */}
        <polygon points="13,16 15,16 14.3,28 13.7,28" fill={`url(#pin-stem-${id})`} />

        {/* Lower tapered neck */}
        <path d="M10 12h8l-1.5 5h-5z" fill={`url(#${collarId})`} />

        {/* Plastic pushpin rim collar */}
        <ellipse cx="14" cy="12" rx="6.5" ry="2" fill={`url(#${collarId})`} />

        {/* Main spherical head with glossy radial depth */}
        <circle cx="14" cy="8" r="7.5" fill={`url(#${gradientId})`} />

        {/* Specular highlight glint */}
        <ellipse
          cx="11.5"
          cy="5.8"
          rx="3"
          ry="1.8"
          fill="#FFFFFF"
          fillOpacity="0.75"
          transform="rotate(-28 11.5 5.8)"
        />
      </svg>
    </div>
  );
}

export default function SkillsPage({ onBackToHome, onBackToJourney, returnTarget = 'home' }) {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const pinsRef = useRef([]);
  const trailRef = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  // Check user preference for reduced motion
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Dynamic auto-fit scale on desktop to guarantee zero scroll with full original card proportions
  useEffect(() => {
    const handleResize = () => {
      if (typeof window === 'undefined') return;
      if (window.innerWidth <= 1024) {
        if (containerRef.current) {
          containerRef.current.style.removeProperty('--board-scale');
        }
        return;
      }
      const headerEl = document.querySelector('.skills-top-bar');
      const siteHeaderEl = document.querySelector('.site-header-ref');
      const headerH = headerEl ? headerEl.offsetHeight : 110;
      const siteHeaderH = siteHeaderEl ? siteHeaderEl.offsetHeight : 55;
      const availableH = window.innerHeight - headerH - siteHeaderH - 30;
      const naturalBoardH = 550; // Full height of 2 rows of original sticky cards + margins

      if (availableH < naturalBoardH) {
        const scaleRatio = Math.max(0.72, Math.min(1, availableH / naturalBoardH));
        if (containerRef.current) {
          containerRef.current.style.setProperty('--board-scale', scaleRatio.toFixed(3));
        }
      } else {
        if (containerRef.current) {
          containerRef.current.style.setProperty('--board-scale', '1');
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // GSAP Entrance and Floating Animations
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const landingViewport = document.querySelector('.landing-viewport');
    if (landingViewport) {
      landingViewport.classList.add('skills-page-active');
      landingViewport.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Header entrance
      gsap.fromTo(
        '.skills-top-bar',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      );

      // 2. Dotted trail path entrance
      if (trailRef.current) {
        gsap.fromTo(
          trailRef.current,
          { opacity: 0 },
          { opacity: 0.65, duration: 1.2, delay: 0.2, ease: 'power2.out' }
        );
      }

      // 3. Staggered card entrance: "pinned onto the board" effect
      const validCards = cardsRef.current.filter(Boolean);
      gsap.fromTo(
        validCards,
        {
          opacity: 0,
          y: 45,
          scale: 0.88,
          rotation: (idx) => (skillsCategories[idx]?.rotation || 0) * 1.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: (idx) => skillsCategories[idx]?.rotation || 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'back.out(1.35)'
        }
      );

      // 4. Pushpins drop-in with playful bounce
      const validPins = pinsRef.current.filter(Boolean);
      gsap.fromTo(
        validPins,
        { opacity: 0, y: -24, scale: 0.7 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.35,
          ease: 'bounce.out'
        }
      );
    }, containerRef);

    return () => {
      ctx.revert();
      if (landingViewport) {
        landingViewport.classList.remove('skills-page-active');
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div className="skills-page-viewport" ref={containerRef}>
      {/* Top Editorial Header */}
      <header className="skills-top-bar">
        <div className="skills-header-centered">
          <div className="skills-eyebrow-pill">
            <Sparkles size={11} />
            <span>MY TECHNICAL EXPERTISE — 2026</span>
          </div>
          <MaskedHeading
            text="Technical Arsenal"
            tag="h1"
            className="skills-main-heading"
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
            lineHeight={1.06}
            textScale={0.115}
            fontSize="clamp(30px, 3.4vw, 44px)"
          />
          <p className="skills-sub-heading">
            Technologies I use to transform ideas into intelligent digital solutions.
          </p>
        </div>

        <div className="skills-header-right">
          <StarBorder
            as="button"
            onClick={returnTarget === 'journey' ? onBackToJourney : onBackToHome}
            className="btn-back-home"
            aria-label={returnTarget === 'journey' ? "Return to Journey" : "Return to portfolio home"}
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
            <span>{returnTarget === 'journey' ? "Back to Journey" : "Return Home"}</span>
          </StarBorder>
        </div>
      </header>

      {/* Main Pinboard Stage */}
      <main className="skills-pinboard-container">
        {/* Subtle decorative architectural grid and cork/paper texture behind cards */}
        <div className="pinboard-mesh-texture" aria-hidden="true" />

        {/* Organic Dotted Connecting Paths (Background Animation) */}
        <svg
          className="pinboard-trail-svg"
          viewBox="0 0 1440 850"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          ref={trailRef}
        >
          {/* Curved connecting line looping gracefully behind cards */}
          <path
            className="pinboard-trail-path"
            d="M 180 160 C 340 120, 520 180, 720 150 C 920 120, 1100 160, 1260 210 C 1320 230, 1340 400, 1240 480 C 1080 540, 880 470, 720 510 C 540 550, 360 480, 200 520 C 140 540, 160 690, 260 720 C 440 760, 680 720, 880 740 C 1040 755, 1200 730, 1300 720"
            stroke="#D1CEC7"
            strokeWidth="2.2"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />

          {/* Decorative faint circular orbital rings */}
          <circle cx="720" cy="150" r="14" stroke="#D1CEC7" strokeWidth="1" strokeDasharray="3 4" opacity="0.4" />
          <circle cx="200" cy="520" r="18" stroke="#D1CEC7" strokeWidth="1" strokeDasharray="3 4" opacity="0.4" />
          <circle cx="1240" cy="480" r="16" stroke="#D1CEC7" strokeWidth="1" strokeDasharray="3 4" opacity="0.4" />
        </svg>

        {/* 8 Pinned Sticky-Note Cards Grid */}
        <div className="skills-sticky-grid">
          {skillsCategories.map((cat, idx) => {
            const isHovered = hoveredCard === cat.id;

            return (
              <article
                key={cat.id}
                ref={(el) => (cardsRef.current[idx] = el)}
                className={`sticky-note-card card-${cat.num} ${isHovered ? 'is-card-hovered' : ''}`}
                onMouseEnter={() => setHoveredCard(cat.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  '--card-bg': cat.bgColor,
                  '--card-border': cat.borderColor,
                  '--card-accent': cat.accentColor,
                  '--card-num-color': cat.numColor,
                  '--card-rotation': `${cat.rotation}deg`,
                  '--float-duration': `${cat.floatDuration}s`
                }}
              >
                {/* 3D Pushpin at Top Center */}
                <div
                  ref={(el) => (pinsRef.current[idx] = el)}
                  className="card-pin-wrapper"
                >
                  <Pushpin color={cat.pinColor} id={`cat-${cat.num}`} />
                </div>

                {/* Card Top Strip: 2-Digit Number & Category Accent Notch */}
                <div className="card-top-header">
                  <span className="card-large-number">{cat.num}</span>
                  <div className="card-category-indicator" aria-hidden="true" />
                </div>

                {/* Category Title */}
                <h3 className="card-category-title">{cat.title}</h3>

                {/* Technology Badges with Authentic SVG Logos */}
                <div className="card-tech-grid" aria-label={`Technologies in ${cat.title}`}>
                  {cat.technologies.map((tech) => (
                    <div
                      key={tech.key}
                      className="tech-logo-pill"
                      title={tech.name}
                      style={{ '--pill-hover-accent': cat.accentColor }}
                    >
                      <TechLogo techKey={tech.key} size={18} className="tech-logo-svg" />
                      <span className="tech-logo-name">{tech.name}</span>
                    </div>
                  ))}
                </div>

                {/* Clear, Readable Description */}
                <p className="card-description-text">{cat.description}</p>

                {/* Subtle tactile paper corner curl reflection */}
                <div className="card-paper-curl-shadow" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
