import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Cpu,
  Database,
  Layers,
  Trophy,
  Compass,
  AlertTriangle,
  FileText,
  CheckCircle2,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Map,
  Monitor
} from 'lucide-react';
import StarBorder from './StarBorder';
import TechLogo from './TechLogos';
import ProjectPreview from './ProjectPreviews';
import { getProjectCaseStudy, projectOrder } from '../data/projectCaseStudiesData';
import './ProjectDetailPage.css';

/**
 * Authentic GitHub SVG Icon
 */
function GithubIcon({ size = 15, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

/**
 * Dynamic Icon Switcher for Project Roadmap Nodes
 */
function PhaseIcon({ name, size = 20, className = '' }) {
  switch (name) {
    case 'Search': return <Search size={size} className={className} />;
    case 'Cpu': return <Cpu size={size} className={className} />;
    case 'Database': return <Database size={size} className={className} />;
    case 'Layers': return <Layers size={size} className={className} />;
    case 'Trophy': return <Trophy size={size} className={className} />;
    case 'Compass': return <Compass size={size} className={className} />;
    case 'AlertTriangle': return <AlertTriangle size={size} className={className} />;
    case 'FileText': return <FileText size={size} className={className} />;
    case 'CheckCircle2': return <CheckCircle2 size={size} className={className} />;
    default: return <Sparkles size={size} className={className} />;
  }
}

export default function ProjectDetailPage({
  projectId,
  onBackToProjects,
  onNavigateProject
}) {
  const [viewMode, setViewMode] = useState('roadmap'); // 'roadmap' | 'preview'
  const study = useMemo(() => getProjectCaseStudy(projectId), [projectId]);

  // Compute Previous and Next Projects
  const { prevProject, nextProject, currentIndex } = useMemo(() => {
    const idx = projectOrder.findIndex((id) => id === study.id);
    const safeIdx = idx >= 0 ? idx : 0;
    const prev = (safeIdx - 1 + projectOrder.length) % projectOrder.length;
    const next = (safeIdx + 1) % projectOrder.length;
    return {
      prevProject: getProjectCaseStudy(projectOrder[prev]),
      nextProject: getProjectCaseStudy(projectOrder[next]),
      currentIndex: safeIdx
    };
  }, [study.id]);

  // Keyboard navigation for Prev/Next
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        onNavigateProject(prevProject.id);
      } else if (e.key === 'ArrowRight') {
        onNavigateProject(nextProject.id);
      } else if (e.key === 'Escape') {
        onBackToProjects();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNavigateProject, prevProject.id, nextProject.id, onBackToProjects]);

  const isPrize = study.badge?.includes('1ST PRIZE');

  return (
    <main className="pslide-viewport" aria-label={`${study.title} Project Presentation Slide`}>
      {/* ----------------------------------------------------
          TOP BAR: Return, Project Jumpers, View Mode, GitHub
          ---------------------------------------------------- */}
      <header className="pslide-header">
        <div className="pslide-header-left">
          <StarBorder
            as="button"
            className="pslide-btn-back"
            onClick={onBackToProjects}
            aria-label="Back to all projects"
            color="#ffffff"
            trailColor="#ffffff"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={1}
            radius={14}
            glow={0.5}
            hover="lap"
            sparkle={false}
            clickPulse
            theme="dark"
          >
            <ArrowLeft size={13} className="back-arrow-icon" />
            <span>Return to Projects</span>
          </StarBorder>

          {/* Project Switcher Pills */}
          <nav className="pslide-project-tabs" aria-label="Projects">
            {projectOrder.map((id, idx) => {
              const p = getProjectCaseStudy(id);
              const isActive = p.id === study.id;
              return (
                <button
                  key={id}
                  className={`pslide-proj-pill ${isActive ? 'active' : ''}`}
                  onClick={() => onNavigateProject(id)}
                >
                  <span className="pill-num">0{idx + 1}</span>
                  <span className="pill-title">{p.title}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pslide-header-right">
          {/* View Mode Toggle: Roadmap vs UI Preview */}
          <div className="pslide-mode-toggle-group">
            <button
              className={`pslide-mode-btn ${viewMode === 'roadmap' ? 'active' : ''}`}
              onClick={() => setViewMode('roadmap')}
              title="View Development Roadmap"
            >
              <Map size={13} />
              <span>Roadmap</span>
            </button>
            <button
              className={`pslide-mode-btn ${viewMode === 'preview' ? 'active' : ''}`}
              onClick={() => setViewMode('preview')}
              title="View Live App Preview"
            >
              <Monitor size={13} />
              <span>Live Preview</span>
            </button>
          </div>

          {/* GitHub Link */}
          {study.githubUrl && (
            <a
              href={study.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="pslide-link-btn"
              title="GitHub Repository"
              aria-label="GitHub Repository"
            >
              <GithubIcon size={14} />
              <span>Source</span>
            </a>
          )}
        </div>
      </header>

      {/* ----------------------------------------------------
          MAIN STAGE: PINTEREST ROADMAP SLIDE OR PREVIEW
          ---------------------------------------------------- */}
      <section className="pslide-stage-container">
        {/* VIEW MODE 1: PINTEREST-INSPIRED ROADMAP SLIDE */}
        {viewMode === 'roadmap' && (
          <div className="pslide-roadmap-stage">
            {/* Slide Title Group (Matching Pinterest Reference Header) */}
            <div className="pslide-title-group">
              <div className="pslide-badge-row">
                <span className={`pslide-status-badge ${isPrize ? 'prize-badge' : ''}`}>
                  {isPrize ? <Trophy size={11} className="trophy-gold" /> : <Sparkles size={11} />}
                  <span>{study.badge || `PROJECT ${study.num}`}</span>
                </span>
                <span className="pslide-category-text">{study.category}</span>
                <span className="pslide-verified-status">
                  <span className="status-dot" />
                  {study.status}
                </span>
              </div>

              <h1 className="pslide-main-title">{study.fullName || study.title}</h1>
              <p className="pslide-subtitle">{study.tagline}</p>
            </div>

            {/* S-CURVE WINDING ROADMAP CANVAS (Direct Pinterest Replica) */}
            <div className="pslide-canvas-wrapper">
              {/* Background Flowing S-Curve Gradient SVG Path */}
              <svg
                className="pslide-roadmap-svg"
                viewBox="0 0 1000 320"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="roadmapGrad" x1="0%" y1="70%" x2="100%" y2="20%">
                    <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.45" />
                    <stop offset="20%" stopColor="#60A5FA" stopOpacity="0.95" />
                    <stop offset="50%" stopColor="#3B82F6" stopOpacity="1" />
                    <stop offset="80%" stopColor="#34D399" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#86EFAC" stopOpacity="0.5" />
                  </linearGradient>
                  {/* Subtle Glow Filter */}
                  <filter id="roadGlow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#3B82F6" floodOpacity="0.25" />
                  </filter>
                </defs>

                {/* S-Curved Flowing Road Line matching reference image */}
                <path
                  d="M 20 220 C 130 220, 200 230, 290 225 C 380 220, 430 180, 520 120 C 610 60, 680 50, 780 55 C 870 60, 930 65, 980 65"
                  stroke="url(#roadmapGrad)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  filter="url(#roadGlow)"
                />
              </svg>

              {/* 3 Milestone Stations along the curve */}
              <div className="pslide-stations-track">
                {study.phases.map((phase, idx) => {
                  const nodePositions = [
                    { left: '20%', top: '69%', cardPos: 'above' }, // Node 1 (Discovery)
                    { left: '52%', top: '38%', cardPos: 'below' }, // Node 2 (Planning)
                    { left: '80%', top: '17%', cardPos: 'below' }  // Node 3 (Execution)
                  ];
                  const pos = nodePositions[idx] || nodePositions[0];

                  return (
                    <div
                      key={idx}
                      className={`pslide-station-node station-0${idx + 1}`}
                      style={{ left: pos.left, top: pos.top }}
                    >
                      {/* White Rounded Milestone Icon Pin on the curve */}
                      <div className="pslide-pin-badge" style={{ borderColor: phase.accent }}>
                        <PhaseIcon name={phase.icon} size={20} className="pslide-pin-icon" />
                      </div>

                      {/* Content Card (Positioned Above or Below Node) */}
                      <div className={`pslide-phase-card card-${pos.cardPos}`}>
                        <div className="phase-card-header">
                          <span className="phase-num-chip" style={{ background: `${phase.accent}18`, color: phase.accent }}>
                            {phase.phaseName}
                          </span>
                          <span className="phase-tech-chip">{phase.tech}</span>
                        </div>
                        <h3 className="phase-card-title">{phase.title}</h3>
                        <p className="phase-card-desc">{phase.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* VIEW MODE 2: INTERACTIVE LIVE PREVIEW */}
        {viewMode === 'preview' && (
          <div className="pslide-preview-stage">
            <div className="pslide-preview-window">
              <ProjectPreview projectId={study.previewId || study.id} variant="modal" />
            </div>
          </div>
        )}
      </section>

      {/* ----------------------------------------------------
          BOTTOM FOOTER: Tech Stack, Page Indicator, Prev/Next
          ---------------------------------------------------- */}
      <footer className="pslide-footer">
        {/* Left: Tech Badges */}
        <div className="pslide-footer-left">
          <span className="footer-tech-label">TECH STACK:</span>
          <div className="footer-tech-badges">
            {study.technologies.map((t, idx) => (
              <span key={idx} className="footer-tech-badge">
                <TechLogo techKey={t.key} size={14} />
                <span>{t.name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Center / Right: Pinterest Reference Slide Counter ("Page 2" style) & Prev/Next */}
        <div className="pslide-footer-right">
          <div className="pslide-nav-controls">
            <button
              className="pslide-nav-arrow"
              onClick={() => onNavigateProject(prevProject.id)}
              title={`Previous: ${prevProject.title}`}
              aria-label="Previous project slide"
            >
              <ChevronLeft size={16} />
              <span>{prevProject.title}</span>
            </button>

            <span className="pslide-page-indicator">
              Page {currentIndex + 1} of {projectOrder.length}
            </span>

            <button
              className="pslide-nav-arrow arrow-next"
              onClick={() => onNavigateProject(nextProject.id)}
              title={`Next: ${nextProject.title}`}
              aria-label="Next project slide"
            >
              <span>{nextProject.title}</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}
