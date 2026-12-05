import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, CheckCircle2, Award, Calendar, MapPin, Sparkles, BookOpen } from 'lucide-react';
import StarBorder from './StarBorder';
import { educationData } from '../data/educationData';
import './EducationDetailPage.css';

export default function EducationDetailPage({ stage = 'school', onBackToJourney, onNavigatePage }) {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const highlightsRef = useRef(null);
  const focusRef = useRef(null);
  const scoreRef = useRef(null);
  const data = educationData[stage] || educationData.school;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Page entrance fade & upward slide
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );

      // 2. Hero top container entrance
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current,
          { opacity: 0, y: 24, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.65, delay: 0.1, ease: 'power3.out' }
        );
      }

      // 3. Staggered reveal of hero content
      const heroElements = heroRef.current?.querySelectorAll('.edu-hero-anim');
      if (heroElements && heroElements.length > 0) {
        gsap.fromTo(
          heroElements,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, delay: 0.2, ease: 'power2.out' }
        );
      }

      // 4. About Section reveal
      if (aboutRef.current) {
        gsap.fromTo(
          aboutRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power2.out' }
        );
      }

      // 5. Highlights items staggered animation with checkmark scale-in
      if (highlightsRef.current) {
        const items = highlightsRef.current.querySelectorAll('.edu-highlight-row');
        gsap.fromTo(
          items,
          { opacity: 0, x: -16 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.08, delay: 0.4, ease: 'power2.out' }
        );

        const checkIcons = highlightsRef.current.querySelectorAll('.edu-check-icon');
        gsap.fromTo(
          checkIcons,
          { scale: 0, rotation: -45 },
          { scale: 1, rotation: 0, duration: 0.45, stagger: 0.08, delay: 0.45, ease: 'back.out(2)' }
        );
      }

      // 6. Academic Focus chips (if applicable)
      if (focusRef.current) {
        const chips = focusRef.current.querySelectorAll('.edu-focus-chip');
        gsap.fromTo(
          chips,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, delay: 0.5, ease: 'back.out(1.5)' }
        );
      }

      // 7. Score section reveal
      if (scoreRef.current) {
        gsap.fromTo(
          scoreRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, delay: 0.55, ease: 'power2.out' }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [stage]);

  return (
    <div className={`edu-detail-viewport ${data.accentClass}`} ref={containerRef}>
      {/* Top Action Header */}
      <div className="edu-top-action-bar">
        <StarBorder
          as="button"
          onClick={onBackToJourney}
          className="btn-return-journey"
          aria-label="Return to Journey Timeline"
          color="#ffffff"
          trailColor="#ffffff"
          duration={4}
          direction="clockwise"
          stars={1}
          trailLength={0.3}
          thickness={1}
          radius={20}
          glow={0.6}
          hover="lap"
          sparkle={false}
          clickPulse
          theme="dark"
        >
          <ArrowLeft size={14} className="return-arrow-icon" />
          <span>Return to Journey</span>
        </StarBorder>

        {/* Milestone Quick Switcher — Only for the 3 Educational Stages */}
        {['school', 'pu-college', 'degree'].includes(stage) && (
          <div className="edu-stage-switcher" aria-label="Educational Stages">
            <button
              type="button"
              className={`edu-stage-btn ${stage === 'school' ? 'is-active' : ''}`}
              onClick={() => onNavigatePage && onNavigatePage('education', 'school')}
            >
              01 School
            </button>
            <button
              type="button"
              className={`edu-stage-btn ${stage === 'pu-college' ? 'is-active' : ''}`}
              onClick={() => onNavigatePage && onNavigatePage('education', 'pu-college')}
            >
              02 PU College
            </button>
            <button
              type="button"
              className={`edu-stage-btn ${stage === 'degree' ? 'is-active' : ''}`}
              onClick={() => onNavigatePage && onNavigatePage('education', 'degree')}
            >
              03 College (B.E.)
            </button>
          </div>
        )}
      </div>

      {/* Main Centered Content Wrapper (Exact Reference Design Layout) */}
      <main className="edu-detail-content-wrap">
        {/* TOP INFORMATION CONTAINER (Cream Rounded Box) */}
        <div className="edu-hero-container" ref={heroRef}>
          <div className="edu-hero-label edu-hero-anim">
            <span>{data.num}</span>
            <span className="dot-sep">•</span>
            <span>{data.stage}</span>
            <span className="dot-sep">•</span>
            <span>{data.yearLabel}</span>
          </div>

          <h1 className="edu-hero-title edu-hero-anim">{data.title}</h1>

          <div className="edu-hero-institution edu-hero-anim">
            <span>{data.institution}</span>
            {data.location && <span className="edu-location-tag"> • {data.location}</span>}
          </div>

          <div className="edu-hero-badge-wrap edu-hero-anim">
            <span className="edu-hero-badge">
              <Award size={12} className="badge-icon" />
              <span>{data.badgeLabel}</span>
            </span>
          </div>
        </div>

        {/* SECTION 1: ABOUT THIS STEP */}
        <section className="edu-content-section" ref={aboutRef}>
          <div className="edu-section-header">
            <h2 className="edu-section-title">ABOUT THIS STEP</h2>
            <div className="edu-section-line" />
          </div>
          <p className="edu-about-text">{data.about}</p>
        </section>

        {/* SECTION 2: HIGHLIGHTS */}
        <section className="edu-content-section" ref={highlightsRef}>
          <div className="edu-section-header">
            <h2 className="edu-section-title">HIGHLIGHTS</h2>
            <div className="edu-section-line" />
          </div>
          <div className="edu-highlights-list">
            {data.highlights.map((highlight, idx) => (
              <div key={idx} className="edu-highlight-row">
                <CheckCircle2 size={17} className="edu-check-icon" />
                <span className="edu-highlight-text">{highlight}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: ACADEMIC FOCUS (For Degree and Vision milestones) */}
        {data.academicFocus && (
          <section className="edu-content-section" ref={focusRef}>
            <div className="edu-section-header">
              <h2 className="edu-section-title">{data.focusTitle || 'ACADEMIC FOCUS'}</h2>
              <div className="edu-section-line" />
            </div>
            <div className="edu-focus-grid">
              {data.academicFocus.map((subject, idx) => (
                <div key={idx} className="edu-focus-chip">
                  <BookOpen size={13} className="focus-chip-icon" />
                  <span>{subject}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 4: SCORE / ACADEMIC DETAILS */}
        <section className="edu-content-section" ref={scoreRef}>
          <div className="edu-section-header">
            <h2 className="edu-section-title">{data.scoreTitle || 'SCORE'}</h2>
            <div className="edu-section-line" />
          </div>

          <div className="edu-score-headline">
            <span>{data.score}</span>
          </div>

          <div className="edu-details-grid">
            {data.scoreDetails.map((detail, idx) => (
              <div key={idx} className="edu-detail-item">
                <span className="edu-detail-label">{detail.label}</span>
                <span className="edu-detail-val">{detail.value}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
