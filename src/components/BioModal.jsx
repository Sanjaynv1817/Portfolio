import React, { useEffect } from 'react';
import { X, Terminal, Compass, Layers } from 'lucide-react';
import StarBorder from './StarBorder';

export default function BioModal({ isOpen, onClose, name = "Sanjay N V" }) {
  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="bio-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="bio-modal-header">
          <span className="editorial-eyebrow">EDITORIAL MANIFESTO</span>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close bio">
            <X size={18} />
          </button>
        </div>

        <div className="bio-modal-body">
          <div className="bio-hero-block">
            <h2 className="bio-headline">{name}</h2>
            <p className="bio-role">Full-Stack Architect & Creative Technologist</p>
          </div>

          <div className="bio-manifesto-text">
            <p className="manifesto-quote">
              "Great software design is the intersection of high engineering discipline and pure aesthetic intent. Every transition, latency budget, and component must serve a profound purpose."
            </p>
            <p className="manifesto-p">
              With a background spanning scalable cloud distributed systems, high-frequency web rendering, and agentic intelligence workflows, Sanjay approaches software not merely as code, but as enduring digital architecture.
            </p>
          </div>

          <div className="bio-pillars-grid">
            <div className="pillar-card">
              <div className="pillar-icon"><Terminal size={16} /></div>
              <h3>Systems Purity</h3>
              <p>Deterministic state machines, minimal memory footprint, and low-latency infrastructure.</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-icon"><Layers size={16} /></div>
              <h3>Tactile Frontend</h3>
              <p>Micro-interactions, 60fps animations, sub-pixel typography, and bespoke design systems.</p>
            </div>
            <div className="pillar-card">
              <div className="pillar-icon"><Compass size={16} /></div>
              <h3>Visionary AI</h3>
              <p>Autonomous agents, reasoning chains, and human-in-the-loop interfaces.</p>
            </div>
          </div>
        </div>

        <div className="bio-modal-footer">
          <span>Sanjay N V &copy; {new Date().getFullYear()}</span>
          <StarBorder
            as="button"
            className="btn-primary"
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
            Close Manifesto
          </StarBorder>
        </div>
      </div>
    </div>
  );
}
