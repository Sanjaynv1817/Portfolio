import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Sparkles,
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Building2,
  GraduationCap,
  Briefcase,
  Code2,
  Cpu,
  Layers,
  ExternalLink,
  CheckCircle2,
  Compass,
  Trophy
} from 'lucide-react';

function GithubIcon({ size = 13, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

function LinkedinIcon({ size = 13, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  );
}
import StarBorder from './StarBorder';
import './AboutPage.css';

export default function AboutPage({ onBackToHome }) {
  const containerRef = useRef(null);
  const photoCardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  // 3D subtle tilt on profile photo card
  const handleMouseMove = (e) => {
    if (!photoCardRef.current) return;
    const rect = photoCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;
    setTilt({
      rotateY: normX * 4,
      rotateX: -normY * 4
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  // GSAP Entrance Animations
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal-section',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const technicalInterests = [
    'Software Development',
    'Artificial Intelligence & Machine Learning',
    'Generative AI',
    'Full-Stack Web Development',
    'Problem Solving',
    'Intelligent Applications'
  ];

  return (
    <div className="about-editorial-page" ref={containerRef}>
      {/* ----------------------------------------------------
          Top Header Bar with Editorial Pill & Return Home
          ---------------------------------------------------- */}
      <header className="about-top-bar">
        <div className="about-eyebrow-pill">
          <Sparkles size={11} className="about-sparkle-icon" />
          <span>PORTFOLIO PROFILE</span>
        </div>

        {/* Top-Right Return Home Button */}
        <div className="about-header-right">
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
            <ArrowLeft size={13} className="back-arrow-icon" />
            <span>Return Home</span>
          </StarBorder>
        </div>
      </header>

      {/* Main Editorial Content Container */}
      <main className="about-content-wrapper">
        {/* ========================================================
            SECTION ONE: ABOUT & PHILOSOPHY + PROFILE PHOTOGRAPH
            (Kept First As Explicitly Requested)
            ======================================================== */}
        <section className="about-reveal-section philosophy-profile-section" aria-label="About and Philosophy">
          <div className="philosophy-profile-grid">
            {/* Left Side: About Content, Interests & Personal Philosophy */}
            <div className="philosophy-content-col">
              <span className="section-label-gold">ABOUT & PHILOSOPHY</span>

              <h1 className="person-display-name">Sanjay N.V.</h1>

              <div className="person-subtitle-tag">
                B.E. CSE STUDENT • ASPIRING SOFTWARE DEVELOPER • AI ENTHUSIAST
              </div>

              {/* Introduction Paragraphs */}
              <div className="person-intro-paragraphs">
                <p>
                  I am a Computer Science and Engineering student at Nagarjuna College of
                  Engineering and Technology (2024 — 2028), passionate about software development,
                  Artificial Intelligence and building practical technology solutions.
                </p>
                <p>
                  I enjoy exploring new technologies, solving programming challenges and transforming
                  innovative ideas into functional applications.
                </p>
                <p>
                  Through academic projects, hackathons and continuous learning, I aim to strengthen
                  my technical expertise and create solutions that address real-world problems.
                </p>
              </div>

              {/* Technical Interests Badges */}
              <div className="technical-interests-block">
                <h4 className="interests-heading">TECHNICAL INTERESTS</h4>
                <div className="interests-pills-wrap">
                  {technicalInterests.map((interest) => (
                    <span key={interest} className="interest-pill">
                      <Code2 size={12} className="interest-icon" />
                      <span>{interest}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Personal Philosophy Blockquote with Thin Golden Vertical Border */}
              <blockquote className="philosophy-blockquote">
                <p>
                  “Learn continuously, build fearlessly, and turn ideas into meaningful solutions
                  through technology.”
                </p>
              </blockquote>
            </div>

            {/* Right Side: Profile Photograph Card Matching Screenshot */}
            <div className="profile-card-col">
              <div
                className="profile-photo-card"
                ref={photoCardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`
                }}
              >
                {/* Photo Frame Container */}
                <div className="photo-frame">
                  <img
                    src="/sanjay-hands-in-pocket-original.jpg"
                    alt="Sanjay N.V. — B.E. Computer Science Student at NCET"
                    className="profile-real-img"
                    loading="eager"
                  />
                </div>

                {/* Card Caption Below Photo */}
                <div className="photo-card-caption">
                  <h3 className="caption-name">Sanjay N.V.</h3>
                  <p className="caption-role">B.E. Computer Science & Engineering</p>
                  <p className="caption-college">NCET, Bengaluru</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Thin Horizontal Divider */}
        <div className="editorial-divider" aria-hidden="true" />

        {/* ========================================================
            SECTION TWO: PERSONAL INFORMATION (Two-Column Layout)
            Matching Reference Screenshot 1 Top
            ======================================================== */}
        <section className="about-reveal-section personal-info-section" aria-label="Personal Information">
          <div className="personal-info-grid">
            {/* Left Column: Academic & Location Details */}
            <div className="info-col info-col-left">
              <div className="info-item">
                <span className="info-label">Institution</span>
                <span className="info-value primary">
                  Nagarjuna College of Engineering and Technology (NCET)
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">
                  <MapPin size={13} className="info-icon" />
                  Narsapura, Kolar, Karnataka, India
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Education</span>
                <span className="info-value">
                  <GraduationCap size={13} className="info-icon" />
                  B.E. Computer Science and Engineering (2024 — 2028)
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Academic Background</span>
                <span className="info-value">
                  Second PUC — 95% (Science & Mathematics)
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Email</span>
                <a
                  href="mailto:nvsanjay8@gmail.com"
                  className="info-link"
                  title="Send email to Sanjay N V"
                >
                  <Mail size={13} className="info-icon" />
                  <span>nvsanjay8@gmail.com</span>
                </a>
              </div>
            </div>

            {/* Right Column: Status & Technical Focus Details */}
            <div className="info-col info-col-right">
              <div className="info-item">
                <span className="info-label">Current Status</span>
                <span className="info-value status-badge-pill">
                  <span className="status-live-dot" />
                  Undergraduate Student (2024 — 2028)
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Technical Focus</span>
                <span className="info-value">
                  Software Development, AI & Machine Learning
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Core Technologies</span>
                <span className="info-value code-font">
                  Python, Java, JavaScript, SQL
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Career Interest</span>
                <span className="info-value">
                  Software Engineering and Intelligent Applications
                </span>
              </div>

              <div className="info-item">
                <span className="info-label">Phone</span>
                <a
                  href="tel:+919353120845"
                  className="info-link"
                  title="Call Sanjay N V"
                >
                  <Phone size={13} className="info-icon" />
                  <span>+91 9353120845</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Page Footer Note */}
      <footer className="about-page-footer">
        <div className="about-footer-inner">
          <p className="footer-copyright">
            Sanjay N.V. • Personal Portfolio • Nagarjuna College of Engineering and Technology
          </p>
          <div className="footer-links">
            <a href="mailto:nvsanjay8@gmail.com" className="footer-link-item">
              <Mail size={12} />
              <span>nvsanjay8@gmail.com</span>
            </a>
            <span className="footer-sep">•</span>
            <a href="tel:+919353120845" className="footer-link-item">
              <Phone size={12} />
              <span>+91 9353120845</span>
            </a>
            <span className="footer-sep">•</span>
            <a
              href="https://github.com/Sanjaynv1817"
              target="_blank"
              rel="noreferrer"
              className="footer-link-item"
            >
              <GithubIcon size={12} />
              <span>GitHub</span>
            </a>
            <span className="footer-sep">•</span>
            <a
              href="https://www.linkedin.com/in/sanjay-n-v-2b204a384/"
              target="_blank"
              rel="noreferrer"
              className="footer-link-item"
            >
              <LinkedinIcon size={12} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
