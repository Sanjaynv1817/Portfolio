import React from 'react';
import { X, CheckCircle } from 'lucide-react';
import StarBorder from './StarBorder';

export default function ComparisonModal({ isOpen, onClose }) {

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="compare-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="compare-modal-header">
          <div>
            <h2 className="compare-title">Reference Design Comparison</h2>
            <p className="compare-subtitle">Comparing the Pinterest inspiration reference with the Sanjay N V live replica</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close comparison">
            <X size={18} />
          </button>
        </div>

        <div className="compare-features-checklist">
          <div className="check-item"><CheckCircle size={14} className="check-icon" /> Top navigation: `ausi` logo + Search pill + 4-dot menu</div>
          <div className="check-item"><CheckCircle size={14} className="check-icon" /> Large editorial serif typography: `Sanjay N V` (replacing Steve Jobs)</div>
          <div className="check-item"><CheckCircle size={14} className="check-icon" /> Number badge: `01` + exact subtitle `genious or liar`</div>
          <div className="check-item"><CheckCircle size={14} className="check-icon" /> Navigation controls: `&lt; previous    next &gt;`</div>
          <div className="check-item"><CheckCircle size={14} className="check-icon" /> Transparent cutout portrait with glasses & gaze</div>
          <div className="check-item"><CheckCircle size={14} className="check-icon" /> Editorial caption with horizontal rule: `— There are many variations...`</div>
          <div className="check-item"><CheckCircle size={14} className="check-icon" /> Immense serif background watermark typography</div>
          <div className="check-item"><CheckCircle size={14} className="check-icon" /> Bottom black box: `more &gt;` + 4 thumbnail carousel cards with exact labels</div>
        </div>

        <div className="compare-image-preview">
          <div className="compare-col">
            <div className="compare-col-header">Original Inspiration Image</div>
            <div className="compare-img-frame">
              <img src="/reference-design.png" alt="Original Inspiration" />
            </div>
          </div>
        </div>

        <div className="compare-modal-footer">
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
            Close Inspection
          </StarBorder>
        </div>
      </div>
    </div>
  );
}
