import React, { useEffect } from 'react';
import { X, ExternalLink, Calendar, Code, Sparkles } from 'lucide-react';
import StarBorder from './StarBorder';

export default function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="project-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="project-modal-header">
          <div className="project-modal-badge">
            <Sparkles size={13} />
            <span>Featured Case Study</span>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close project modal">
            <X size={18} />
          </button>
        </div>

        <div className="project-modal-content">
          <div className="project-visual-strip">
            <div className="project-modal-avatar">
              <img src={project.thumb} alt={project.title} />
            </div>
            <div>
              <h2 className="project-modal-title">{project.title}</h2>
              <p className="project-modal-subtitle">{project.subtitle}</p>
            </div>
          </div>

          <p className="project-modal-desc">{project.description}</p>

          <div className="project-modal-meta-grid">
            <div className="meta-box">
              <span className="meta-label">
                <Calendar size={13} /> Year
              </span>
              <span className="meta-value">{project.year}</span>
            </div>
            <div className="meta-box">
              <span className="meta-label">
                <Code size={13} /> Architecture
              </span>
              <span className="meta-value">{project.tech?.[0] || 'Modern Web'}</span>
            </div>
          </div>

          <div className="project-tech-tags">
            {project.tech?.map((tag, i) => (
              <span key={i} className="tech-badge">{tag}</span>
            ))}
          </div>
        </div>

        <div className="project-modal-footer">
          <StarBorder
            as="button"
            className="btn-secondary"
            onClick={onClose}
            color="#ffffff"
            trailColor="#ffffff"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={1}
            radius={8}
            glow={0.6}
            hover="lap"
            sparkle={false}
            clickPulse
            theme="dark"
          >
            Close
          </StarBorder>
          <StarBorder
            as="a"
            href={project.link || '#'}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
            color="#ffffff"
            trailColor="#ffffff"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={1}
            radius={8}
            glow={0.6}
            hover="lap"
            sparkle={false}
            clickPulse
            theme="dark"
          >
            <span>Explore Architecture</span>
            <ExternalLink size={14} />
          </StarBorder>
        </div>
      </div>
    </div>
  );
}
