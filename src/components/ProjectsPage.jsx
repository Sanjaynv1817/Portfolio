import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import {
  Sparkles,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Cpu,
  Layers,
  X,
  ShieldCheck,
  ExternalLink,
  Flame,
  Trophy,
  Maximize2
} from 'lucide-react';
import StarBorder from './StarBorder';
import TechLogo from './TechLogos';
import ProjectPreview from './ProjectPreviews';
import MaskedHeading from './MaskedHeading';
import { projectsData } from '../data/projectsData';
import './ProjectsPage.css';

/**
 * Authentic GitHub SVG Icon
 */
function GithubIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

/**
 * Full Case Study Project Modal (Phase 6)
 */
function ProjectDetailModal({ project, isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div
      className="projects-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="projects-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Top Header */}
        <div className="pmodal-header">
          <div className="pmodal-header-meta">
            <span className="pmodal-badge">
              <Sparkles size={13} className="accent-gold-icon" />
              <span>{project.badge || 'PROJECT CASE STUDY'}</span>
            </span>
            <span className="pmodal-category">{project.category}</span>
          </div>

          <button
            className="pmodal-close-btn"
            onClick={onClose}
            aria-label="Close project modal"
            title="Close (Esc)"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="pmodal-scrollable-body">
          {/* Main Title & Status Strip */}
          <div className="pmodal-title-row">
            <div className="pmodal-num-circle">{project.num}</div>
            <div className="pmodal-title-wrap">
              <h2 id="modal-project-title" className="pmodal-title">
                {project.fullName || project.title}
              </h2>
              <div className="pmodal-status-badge">
                <span className="pmodal-status-dot" />
                <span>{project.status}</span>
              </div>
            </div>
          </div>

          {/* Interactive UI Preview in Modal */}
          <div className="pmodal-preview-wrapper">
            <ProjectPreview projectId={project.id} variant="modal" />
          </div>

          {/* Case Study Details Grid */}
          <div className="pmodal-sections-grid">
            {/* Overview */}
            <div className="pmodal-section-box full-width">
              <h4 className="pmodal-section-title">
                <Layers size={16} className="section-title-icon" />
                <span>Project Overview</span>
              </h4>
              <p className="pmodal-body-text">{project.details.overview}</p>
            </div>

            {/* Problem Statement */}
            <div className="pmodal-section-box problem-box">
              <h4 className="pmodal-section-title">
                <AlertTriangle size={16} className="section-title-icon icon-amber" />
                <span>The Problem Statement</span>
              </h4>
              <p className="pmodal-body-text">{project.details.problemStatement}</p>
            </div>

            {/* Proposed Solution */}
            <div className="pmodal-section-box solution-box">
              <h4 className="pmodal-section-title">
                <Lightbulb size={16} className="section-title-icon icon-gold" />
                <span>Engineered Solution</span>
              </h4>
              <p className="pmodal-body-text">{project.details.proposedSolution}</p>
            </div>

            {/* Key Implemented Features */}
            <div className="pmodal-section-box full-width">
              <h4 className="pmodal-section-title">
                <ShieldCheck size={16} className="section-title-icon" />
                <span>Key Technical Features</span>
              </h4>
              <ul className="pmodal-features-list">
                {project.details.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="pmodal-feature-item">
                    <CheckCircle2 size={16} className="feat-check-icon" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Breakdown */}
            <div className="pmodal-section-box full-width">
              <h4 className="pmodal-section-title">
                <Cpu size={16} className="section-title-icon" />
                <span>Technology Stack & Architecture</span>
              </h4>
              <div className="pmodal-tech-grid">
                {project.technologies.map((tech) => (
                  <div key={tech.name} className="pmodal-tech-badge">
                    <TechLogo techKey={tech.key} size={20} />
                    <span className="pmodal-tech-name">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="pmodal-footer">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="pmodal-github-btn"
            >
              <GithubIcon size={16} />
              <span>Inspect on GitHub</span>
              <ExternalLink size={13} className="ext-icon" />
            </a>
          )}
          <StarBorder
            as="button"
            className="pmodal-close-action-btn"
            onClick={onClose}
            color="#ffffff"
            trailColor="#ffffff"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={1}
            radius={8}
            glow={0.5}
            hover="lap"
            sparkle={false}
            clickPulse
            theme="dark"
          >
            <span>Close Case Study</span>
          </StarBorder>
        </div>
      </div>
    </div>
  );
}

/**
 * Main Projects Showcase Page
 * Features Pinterest-inspired Curved Fanned Arc Carousel with combined 3-page continuous BhoomiSetu scroll
 */
export default function ProjectsPage({ onBackToHome, onOpenProjectDetail }) {
  const containerRef = useRef(null);
  const arcTrackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedModalProject, setSelectedModalProject] = useState(null);

  const categories = ['All Projects', 'AI & OCR', 'Web Application', 'Spatial Navigation', 'Database Systems'];

  // Total projects (4)
  const totalProjects = projectsData.length;
  const activeProject = projectsData[activeIndex] || projectsData[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : totalProjects - 1));
  }, [totalProjects]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev < totalProjects - 1 ? prev + 1 : 0));
  }, [totalProjects]);

  const handleCategoryClick = (cat, idx) => {
    if (cat === 'All Projects') {
      setActiveIndex(0);
    } else {
      const matchIdx = projectsData.findIndex((p) => p.filterCategory === cat);
      if (matchIdx !== -1) setActiveIndex(matchIdx);
    }
  };

  // Keyboard Navigation: ArrowLeft and ArrowRight
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedModalProject) return; // Don't cycle when modal is open
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, selectedModalProject]);

  // Strict scroll control & GSAP Entrance: Lock scrolling (100vh) matching other portfolio sections
  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.body.style.overflow = 'hidden';
    const landingViewport = document.querySelector('.landing-viewport');
    if (landingViewport) {
      landingViewport.classList.add('projects-page-active');
      landingViewport.scrollTo({ top: 0 });
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return () => {
        document.body.style.overflow = '';
        if (landingViewport) {
          landingViewport.classList.remove('projects-page-active');
        }
      };
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-intro-anim',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.fanned-arc-viewport',
        { opacity: 0, scale: 0.94, y: 24 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, delay: 0.2, ease: 'power3.out' }
      );
    }, containerRef);

    return () => {
      document.body.style.overflow = '';
      if (landingViewport) {
        landingViewport.classList.remove('projects-page-active');
      }
      ctx.revert();
    };
  }, []);

  return (
    <section className="projects-page-viewport" ref={containerRef} aria-label="Projects Showcase">
      {/* ----------------------------------------------------
          Section Introduction & Top Bar
          ---------------------------------------------------- */}
      <header className="projects-top-bar">
        <div className="projects-header-centered">
          <div className="projects-eyebrow-pill projects-intro-anim">
            <span className="eyebrow-pulse-dot" />
            <span>SELECTED WORK — 2026</span>
          </div>

          <div className="projects-heading-group projects-intro-anim">
            <MaskedHeading
              text="Things I've Built."
              tag="h1"
              className="projects-main-heading"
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
              lineHeight={1.15}
              textScale={0.115}
              fontSize="clamp(22px, 2.2vw, 30px)"
            />
            <div className="projects-heading-accent-line" aria-hidden="true" />
          </div>

          <p className="projects-subtitle projects-intro-anim">
            Explore interactive software architectures, computer vision pipelines, and intelligent web applications.
          </p>
        </div>

        {/* Back to Home Button (Compact size matching previous pages) */}
        <div className="projects-header-action projects-intro-anim">
          <StarBorder
            as="button"
            className="btn-back-home"
            onClick={onBackToHome}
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

      {/* ----------------------------------------------------
          Pinterest-Style Filter Category Tabs
          ---------------------------------------------------- */}
      <div className="pinterest-tabs-strip projects-intro-anim">
        <div className="pinterest-tabs-track">
          {categories.map((cat, idx) => {
            const isSelected =
              (cat === 'All Projects' && activeIndex === 0) ||
              activeProject.filterCategory === cat;

            return (
              <button
                key={cat}
                className={`pinterest-filter-tab ${isSelected ? 'active' : ''}`}
                onClick={() => handleCategoryClick(cat, idx)}
              >
                <span>{cat}</span>
                {isSelected && <span className="tab-active-indicator" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* ----------------------------------------------------
          PINTEREST-INSPIRED FANNED ARC CAROUSEL STAGE
          ---------------------------------------------------- */}
      <div className="fanned-arc-viewport">
        {/* Left Arrow Navigation */}
        <button
          className="arc-nav-arrow arrow-left"
          onClick={handlePrev}
          aria-label="Previous project"
          title="Previous (Arrow Left)"
        >
          <ChevronLeft size={22} strokeWidth={2.4} />
        </button>

        {/* Right Arrow Navigation */}
        <button
          className="arc-nav-arrow arrow-right"
          onClick={handleNext}
          aria-label="Next project"
          title="Next (Arrow Right)"
        >
          <ChevronRight size={22} strokeWidth={2.4} />
        </button>

        {/* Curved Radial Arc Deck */}
        <div className="fanned-arc-track" ref={arcTrackRef}>
          {projectsData.map((project, idx) => {
            // Circular relative offset so cards always fan out symmetrically
            const N = projectsData.length;
            let offset = idx - activeIndex;
            while (offset < -1) offset += N;
            while (offset > 2) offset -= N;

            const isCenter = offset === 0;

            // Responsive horizontal spread
            const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 768;
            const stepX = isSmallScreen ? 130 : 210;

            // Compute arc transforms based on distance from center
            let translateX = offset * stepX;
            let translateY = Math.abs(offset) * (isSmallScreen ? 18 : 22);
            let rotateZ = offset * (isSmallScreen ? 8 : 11);
            let scale = 1 - Math.abs(offset) * 0.08;
            let opacity = 1 - Math.abs(offset) * 0.15;
            let zIndex = 20 - Math.abs(offset) * 5;
            let filter = 'none';

            // Adjust outer cards for aesthetic curve
            if (Math.abs(offset) >= 2) {
              translateX = Math.sign(offset) * (isSmallScreen ? 210 : 340);
              translateY = isSmallScreen ? 34 : 44;
              rotateZ = Math.sign(offset) * (isSmallScreen ? 14 : 19);
              scale = 0.8;
              opacity = 0.55;
              filter = 'none';
            }

            const cardStyle = {
              transform: `translate3d(${translateX}px, ${translateY}px, 0px) rotate(${rotateZ}deg) scale(${scale})`,
              zIndex,
              opacity: Math.max(0.2, opacity),
              filter
            };

            const isPrize = project.badge?.includes('1ST PRIZE');

            return (
              <div
                key={project.id}
                className={`fanned-card-wrapper ${isCenter ? 'active-center' : 'flanking-card'}`}
                style={cardStyle}
                onClick={() => {
                  if (isCenter && onOpenProjectDetail) {
                    onOpenProjectDetail(project.id);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Select Project ${project.title}`}
              >
                {/* Individual Card */}
                <article className="fanned-project-card">
                  {/* Top Card Badge / Tag */}
                  <div className="fanned-card-header">
                    <span className={`card-top-tag ${isPrize ? 'prize-winner' : ''}`}>
                      {isPrize ? (
                        <Trophy size={11} className="tag-sparkle tag-trophy" />
                      ) : (
                        <Sparkles size={11} className="tag-sparkle" />
                      )}
                      <span>{project.badge || `PROJECT ${project.num}`}</span>
                    </span>

                    <span className="card-number-tag">{project.num}</span>
                  </div>

                  {/* Card Visual Body Preview */}
                  <div className="fanned-card-preview-window">
                    <ProjectPreview projectId={project.id} variant="card" />
                  </div>

                  {/* Bottom Metadata Ribbon */}
                  <div className="fanned-card-footer">
                    <div className="fanned-footer-meta">
                      <span className="fanned-footer-category">{project.category}</span>
                      <h3 className="fanned-footer-title">{project.title}</h3>
                    </div>

                    <div className="fanned-footer-actions">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="fanned-action-btn"
                          onClick={(e) => e.stopPropagation()}
                          title="View GitHub Repository"
                          aria-label="GitHub Repository"
                        >
                          <GithubIcon size={14} />
                        </a>
                      )}
                      <button
                        className="fanned-expand-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onOpenProjectDetail) {
                            onOpenProjectDetail(project.id);
                          } else {
                            setSelectedModalProject(project);
                          }
                        }}
                        title="Inspect Case Study"
                        aria-label="Inspect Case Study"
                      >
                        <Maximize2 size={13} />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Dot Pagination Track */}
        <div className="arc-pagination-strip">
          {projectsData.map((p, idx) => (
            <button
              key={p.id}
              className={`arc-dot-pill ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Jump to project ${p.num}`}
            >
              <span className="dot-label">{p.num}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <ProjectDetailModal
        project={selectedModalProject}
        isOpen={!!selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </section>
  );
}
