import React, { useRef, useState, useCallback } from 'react';
import { ArrowDownToLine } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import CrystalizedBall from './CrystalizedBall';
import ChromaGrid from './ChromaGrid';
import AnimatedTagline from './AnimatedTagline';

export default function Hero({ data }) {
  const wrapperRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
    spotX: '60%',
    spotY: '45%'
  });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!wrapperRef.current) return;
    if (typeof window !== 'undefined') {
      if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;
      if (window.innerWidth < 1024) return;
    }

    const rect = wrapperRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalized coordinates (-1 to +1)
    const normX = ((x / rect.width) - 0.5) * 2;
    const normY = ((y / rect.height) - 0.5) * 2;

    // Subtle 3D tilt: max ±3.5 degrees, max ±4px translation
    const rotateY = normX * 3.5;
    const rotateX = -normY * 3.5;
    const transX = normX * 4;
    const transY = normY * 4;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(${transX.toFixed(1)}px, ${transY.toFixed(1)}px, 0)`,
      spotX: `${Math.round((x / rect.width) * 100)}%`,
      spotY: `${Math.round((y / rect.height) * 100)}%`
    });
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (typeof window !== 'undefined') {
      if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;
      if (window.innerWidth < 1024) return;
    }
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
      spotX: '60%',
      spotY: '45%'
    });
  }, []);
  return (
    <section className="hero-section" aria-label="Portfolio Hero Showcase">
      {/* Giant Faint Background Typography (Matching Reference "Babji Neelam") */}
      <div className="watermark-layer" aria-hidden="true">
        <span className="watermark-text">Sanjay N V</span>
      </div>

      <div className="hero-content-container">
        {/* Left Column: Name, Tagline, Socials, Yellow Download Button */}
        <div className="hero-left-column">
          {/* Main Bold Headline with Animated Crystalized Plasma Fill */}
          <h1 className="hero-headline" aria-label={data.name}>
            <span className="sr-only">
              {data.name}
            </span>
            <svg
              className="headline-crystal-svg"
              viewBox="0 0 420 105"
              preserveAspectRatio="xMinYMid meet"
              aria-hidden="true"
            >
              <defs>
                <mask id="crystal-text-mask">
                  <rect width="420" height="105" fill="black" />
                  <text
                    x="0"
                    y="80"
                    fill="white"
                    fontFamily="'Playfair Display', Georgia, serif"
                    fontWeight="900"
                    fontSize="82"
                    letterSpacing="-1.2px"
                  >
                    {data.name}
                  </text>
                </mask>
              </defs>
              {/* Elegant dark base text underlay */}
              <text
                x="0"
                y="80"
                fill="#111111"
                fontFamily="'Playfair Display', Georgia, serif"
                fontWeight="900"
                fontSize="82"
                letterSpacing="-1.2px"
              >
                {data.name}
              </text>
              {/* Animated CrystalizedBall Plasma Filling */}
              <foreignObject mask="url(#crystal-text-mask)" width="420" height="105">
                <div style={{ position: 'relative', width: '420px', height: '105px', overflow: 'hidden' }}>
                  <div
                    style={{
                      position: 'absolute',
                      left: '48%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '780px',
                      height: '780px',
                      pointerEvents: 'auto'
                    }}
                  >
                    <CrystalizedBall
                      preset="plasma"
                      color="#F25BD0"
                      size={0.7}
                      crackle={0.85}
                      fill={0.5}
                      interactive
                      hoverStrength={0.7}
                      strands={6}
                      flares={0.65}
                      glow={0.9}
                      sparks={0.6}
                      particleCount={15000}
                      motion="rise"
                      particleShape="square"
                      depth={0.6}
                      sway={0.5}
                      twinkle={0.5}
                      haze={0.7}
                      dustSpeed={1}
                      speed={1}
                      intro
                      paused={false}
                    />
                  </div>
                </div>
              </foreignObject>
            </svg>
          </h1>

          {/* Designation Tagline underneath with attractive well-crafted animations */}
          <AnimatedTagline />

          {/* Minimalist Social Media Icons Row with ChromaGrid spotlight animation */}
          <div className="hero-social-row" aria-label="Social Profiles">
            <ChromaGrid
              variant="icons"
              items={[
                {
                  id: 'linkedin',
                  title: 'LinkedIn',
                  url: data.socials.linkedin,
                  accent: '#0a66c2',
                  ariaLabel: 'LinkedIn Profile',
                  icon: (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  )
                },
                {
                  id: 'github',
                  title: 'GitHub',
                  url: data.socials.github,
                  accent: '#8b5cf6',
                  ariaLabel: 'GitHub Profile',
                  icon: (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  )
                },
                {
                  id: 'leetcode',
                  title: 'LeetCode',
                  url: data.socials.leetcode,
                  accent: '#ffa116',
                  ariaLabel: 'LeetCode Profile',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
                    </svg>
                  )
                },
                {
                  id: 'gmail',
                  title: 'Gmail',
                  url: data.socials.gmail || `mailto:${data.email}`,
                  accent: '#ea4335',
                  ariaLabel: 'Gmail',
                  icon: (
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
                    </svg>
                  )
                }
              ]}
              columns={4}
              radius={180}
              gap={16}
              cardRadius={50}
              softness={0.6}
              damping={0.45}
              fadeOut={0.6}
              grayscale={1}
              dim={0.12}
              glow={0.5}
              borderGlow={1}
              reveal="spotlight"
              frame={false}
            />
          </div>

          {/* Prominent Golden Yellow DOWNLOAD PROFILE Button (Exact Match) */}
          <div className="hero-cta-wrapper">
            <a
              href="/resume.pdf"
              download="Sanjay_NV_Resume.pdf"
              className="btn-download-profile"
              aria-label="Download Profile PDF"
              title="Download Profile (PDF)"
            >
              <span className="btn-download-circle">
                <ArrowDownToLine size={14} strokeWidth={2.6} />
              </span>
              <span className="btn-download-label">DOWNLOAD PROFILE</span>
              <span className="btn-pdf-pill">PDF</span>
            </a>
          </div>
        </div>

        {/* Middle-Right Area: Quotation Section (Matching Reference) */}
        <div className="hero-quote-container">
          <div className="quote-mark" aria-hidden="true">“</div>
          <ScrollReveal
            as="p"
            containerClassName="quote-statement"
            highlightColor=""
            mode="scrub"
            splitBy="words"
            effect="fade"
            stagger={0.05}
            duration={0.8}
            smoothing={0}
            baseOpacity={0.1}
            baseRotation={3}
            baseOffset={0}
            enableBlur
            blurStrength={4}
          >
            {data.quote}
          </ScrollReveal>
        </div>

        {/* Right Column: High-Res Portrait (Waist-Up, Integrated Smoothly) */}
        <div className="hero-right-column">
          <div
            className={`portrait-wrapper ${isHovered ? 'is-hovered' : ''}`}
            ref={wrapperRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              '--spot-x': tiltStyle.spotX,
              '--spot-y': tiltStyle.spotY
            }}
          >
            {/* Soft Ambient Spotlight Glow on Hover */}
            <div className="portrait-spotlight" aria-hidden="true" />

            {/* Subtle 3D Tilt Container */}
            <div
              className="portrait-tilt-container"
              style={{
                transform: tiltStyle.transform
              }}
            >
              {/* Gentle Floating Layer (~5-8px vertical movement) */}
              <div className="portrait-float-layer">
                <img
                  src="/sanjay-cutout.png?v=2"
                  alt="Sanjay N V — Full Stack Developer & AI Enthusiast"
                  className="portrait-image"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
