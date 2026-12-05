import React, { useState, useEffect, useRef } from 'react';
import {
  GraduationCap,
  BookOpen,
  School,
  Code2,
  Layers,
  Compass,
  ArrowLeft,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import StarBorder from './StarBorder';
import ElectricBorder from './ElectricBorder';
import MaskedHeading from './MaskedHeading';
import './JourneyPage.css';

// Road animation targets: when milestone N is clicked, the line extends to N+1 with N's color
const MILESTONE_ROAD_TARGETS = {
  1: { progress: '23.1%', color: '#F97316' }, // 01 travels to 02 in Orange
  2: { progress: '41.0%', color: '#06B6D4' }, // 02 travels to 03 in Cyan
  3: { progress: '59.0%', color: '#2563EB' }, // 03 travels to 04 in Blue
  4: { progress: '76.9%', color: '#EC4899' }, // 04 travels to 05 in Pink
  5: { progress: '94.9%', color: '#8B5CF6' }, // 05 travels to 06 in Purple
  6: { progress: '100%',  color: '#84CC16' }, // 06 travels to end in Lime
};

export default function JourneyPage({ onBackToHome, onOpenSkills, onSelectProject, onOpenEducation }) {
  const [activeMilestone, setActiveMilestone] = useState(null);
  const [animatingId, setAnimatingId] = useState(null);
  const [hoveredMilestone, setHoveredMilestone] = useState(null);

  const milestones = [
    {
      id: 1,
      num: "01",
      stepLabel: "School",
      title: "School Education",
      institution: "Karnataka Public School, Narasapura",
      metric: "SSLC Result: 96%",
      desc: "Beginning of my educational journey. Strong foundation in scientific inquiry, mathematics, and disciplined focus.",
      tags: ["Mathematics", "Science", "Disciplined Focus"],
      accentClass: "accent-orange",
      icon: GraduationCap,
      isAbove: true
    },
    {
      id: 2,
      num: "02",
      stepLabel: "PU College",
      title: "Pre-University Education",
      institution: "SDC Independent PU College, Kolar",
      qualification: "Second PUC (Science)",
      metric: "Performance: 95%",
      desc: "Mastered core sciences and mathematics, developing analytical rigor and problem-solving foundations.",
      tags: ["Core Sciences", "Mathematics", "Analytical Rigor"],
      accentClass: "accent-cyan",
      icon: BookOpen,
      isAbove: false
    },
    {
      id: 3,
      num: "03",
      stepLabel: "College",
      title: "Higher Education",
      institution: "Nagarjuna College Of Engg & Tech",
      qualification: "B.E. in Computer Science & Engineering",
      metric: "Current CGPA: 9.18",
      desc: "Deep study of algorithms, software architectures, scalable cloud backends, and artificial intelligence systems.",
      tags: ["Algorithms", "AI Systems", "Cloud Backends"],
      accentClass: "accent-blue",
      icon: School,
      isAbove: true
    },
    {
      id: 4,
      num: "04",
      stepLabel: "Interests",
      title: "Technical Interests",
      institution: "Problem Solving & Systems",
      metric: "600+ Algorithm Problems",
      desc: "Passionate about full-stack architectures, algorithms, and continuous mastery with modern engineering tools.",
      tags: ["Python", "Java", "React", "SQL"],
      accentClass: "accent-pink",
      icon: Code2,
      isAbove: false
    },
    {
      id: 5,
      num: "05",
      stepLabel: "Projects",
      title: "Projects & Practical Learning",
      institution: "BhoomiSetu & Innovate 2.0 Winner",
      metric: "🏆 1st Prize — Innovate 2.0",
      desc: "Engineered BhoomiSetu for AI land record digitization and won 1st Prize at Innovate 2.0 Hackathon for NCET Lost & Found.",
      tags: ["Innovate 2.0 Winner", "BhoomiSetu", "AI OCR", "Full-Stack"],
      accentClass: "accent-purple",
      icon: Layers,
      isAbove: true
    },
    {
      id: 6,
      num: "06",
      stepLabel: "Vision",
      title: "Goals & Future Vision",
      institution: "Continuous Growth & Impact",
      metric: "Lifelong Learner",
      desc: "Committed to expanding engineering expertise, architecting robust enterprise systems, and driving meaningful impact.",
      tags: ["Distributed Systems", "AI Agents", "Cloud Architecture"],
      accentClass: "accent-lime",
      icon: Compass,
      isAbove: false
    }
  ];

  const navTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (navTimeoutRef.current) {
        clearTimeout(navTimeoutRef.current);
      }
    };
  }, []);

  // Central milestone selection handler:
  // 1. Instantly triggers the milestone animation (card movement, connector stretch, node activation, road line progress)
  // 2. Waits until the animation completes (600ms), then smoothly opens the destination page / modal
  const handleMilestoneSelect = (m) => {
    setActiveMilestone(m.id);
    setAnimatingId(null);
    requestAnimationFrame(() => {
      setAnimatingId(m.id);
    });

    if (navTimeoutRef.current) {
      clearTimeout(navTimeoutRef.current);
    }

    navTimeoutRef.current = setTimeout(() => {
      if (m.id === 1 && onOpenEducation) {
        onOpenEducation('school');
      } else if (m.id === 2 && onOpenEducation) {
        onOpenEducation('pu-college');
      } else if (m.id === 3 && onOpenEducation) {
        onOpenEducation('degree');
      } else if (m.id === 4 && onOpenSkills) {
        onOpenSkills();
      } else if (m.id === 5 && onOpenEducation) {
        onOpenEducation('projects');
      } else if (m.id === 6 && onOpenEducation) {
        onOpenEducation('vision');
      }
    }, 600);
  };

  // Helper to render milestone content card
  const renderCard = (m) => {
    const Icon = m.icon;
    const isActive = activeMilestone === m.id;
    const isHovered = hoveredMilestone === m.id;
    const isAnimating = animatingId === m.id;
    const animClass = isAnimating
      ? (m.isAbove ? 'card-anim-up' : 'card-anim-down')
      : '';

    return (
      <ElectricBorder
        color="#7df9ff"
        speed={1}
        chaos={0.5}
        spread={0.6}
        strands={3}
        thickness={1.5}
        borderRadius={14}
        active={isHovered}
        className={`timeline-card-electric-border ${animClass}`}
        onAnimationEnd={() => setAnimatingId(null)}
        onMouseEnter={() => setHoveredMilestone(m.id)}
        onMouseLeave={() => setHoveredMilestone(null)}
      >
        <div
          className={`timeline-content-card ${isActive ? 'is-active' : ''}`}
          onClick={() => handleMilestoneSelect(m)}
        >
          <div className="card-header-line">
            <div className="card-icon-wrap">
              <Icon size={15} />
            </div>
            <span className="card-step-badge">
              {m.num} • {m.stepLabel}
            </span>
          </div>

          <h3 className="card-main-title">{m.title}</h3>
          <div className="card-institution-text">{m.institution}</div>

          {m.metric && (
            <div className="card-metric-badge">
              <span>{m.metric}</span>
            </div>
          )}

          <p className="card-desc-text">{m.desc}</p>

          {m.tags && (
            <div className="card-tag-list">
              {m.tags.map((tag, idx) => (
                <span key={idx} className="card-tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {m.id === 4 && (
            <div className="card-explore-skills-badge">
              <span>Explore Technical Arsenal</span>
              <ArrowUpRight size={11} className="explore-arrow-icon" />
            </div>
          )}
        </div>
      </ElectricBorder>
    );
  };

  return (
    <div className="about-page-viewport">
      {/* Top Centered Header Block */}
      <div className="about-top-bar">
        <div className="about-header-centered">
          <div className="about-pill-label">
            <Sparkles size={10} />
            <span>MY JOURNEY</span>
          </div>
          <MaskedHeading
            text="MY JOURNEY"
            tag="h1"
            className="about-main-heading"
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
            align="center"
            brightness={1}
            saturation={1}
            grayscale={false}
            outlineWidth={1}
            weight={800}
            tracking={-0.03}
            lineHeight={1.1}
            textScale={0.105}
            fontSize="clamp(20px, 2vw, 26px)"
          />
          <p className="about-sub-heading">
            Every step is a part of my growth, learning and achievements.
          </p>
        </div>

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
            <ArrowLeft size={13} />
            <span>Return Home</span>
          </StarBorder>
        </div>
      </div>

      {/* ========================================================
          Center Horizontal Timeline Section (Single Page 1600x900)
          ======================================================== */}
      <div className="timeline-main-container">
        {/* Continuous horizontal timeline bar behind nodes */}
        <div
          className="timeline-horizontal-axis-line"
          style={{
            '--road-progress': activeMilestone ? MILESTONE_ROAD_TARGETS[activeMilestone]?.progress || '0%' : '0%',
            '--road-active-color': activeMilestone ? MILESTONE_ROAD_TARGETS[activeMilestone]?.color || '#F97316' : '#F97316',
            '--road-glow-opacity': activeMilestone ? '1' : '0'
          }}
          aria-hidden="true"
        >
          <div className={`timeline-axis-line-colored ${activeMilestone ? 'is-active' : ''}`} />
          <div className="timeline-road-head-glow" />
        </div>

        {/* 6 Milestone Columns */}
        <div className="timeline-horizontal-grid">
          {milestones.map((m) => {
            const isActive = activeMilestone === m.id;
            const isAnimating = animatingId === m.id;

            return (
              <div
                key={`col-${m.id}`}
                className={`timeline-column ${m.accentClass} ${isActive ? 'is-active' : ''}`}
              >
                {/* 1. Top Zone (Above Timeline: Milestones 1, 3, 5 - Animates UP) */}
                <div className="timeline-zone-top">
                  {m.isAbove && (
                    <>
                      {renderCard(m)}
                      <div
                        className={`timeline-connector-line top-connector ${isAnimating ? 'line-anim-up' : ''}`}
                      />
                    </>
                  )}
                </div>

                {/* 2. Center Timeline Node on Axis */}
                <div className="timeline-zone-center">
                  <button
                    type="button"
                    className={`milestone-axis-node ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleMilestoneSelect(m)}
                    onMouseEnter={() => setHoveredMilestone(m.id)}
                    onMouseLeave={() => setHoveredMilestone(null)}
                    title={`Milestone ${m.num}: ${m.title}`}
                    aria-label={`Milestone ${m.num}: ${m.title}`}
                  >
                    <span>{m.num}</span>
                  </button>
                </div>

                {/* 3. Bottom Zone (Below Timeline: Milestones 2, 4, 6 - Animates DOWN) */}
                <div className="timeline-zone-bottom">
                  {!m.isAbove && (
                    <>
                      <div
                        className={`timeline-connector-line bottom-connector ${isAnimating ? 'line-anim-down' : ''}`}
                      />
                      {renderCard(m)}
                    </>
                  )}
                </div>

                {/* Mobile View: Renders card beside node on mobile */}
                <div className="mobile-card-container">
                  {renderCard(m)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
