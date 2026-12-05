import React, { useState } from 'react';
import './AnimatedTagline.css';

const GLYPHS = 'ABCDEF0123456789_#*/<>~';

function ScrambleSegment({ text, accentColor }) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '-') return char;
            if (index < iteration) return text[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }
      iteration += 1.5;
    }, 28);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setDisplayText(text);
  };

  return (
    <span
      className={`tagline-segment ${isHovered ? 'is-hovered' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ '--segment-accent': accentColor }}
      title={text}
    >
      <span className="segment-text">{displayText}</span>
    </span>
  );
}

export default function AnimatedTagline() {
  const items = [
    { text: 'FULL-STACK DEVELOPER', accent: '#0284C7' },
    { text: 'CSE STUDENT', accent: '#059669' },
    { text: 'AI ENTHUSIAST', accent: '#7C3AED' }
  ];

  return (
    <div
      className="hero-tagline hero-tagline-container"
      aria-label="Full-Stack Developer • CSE Student • AI Enthusiast"
    >
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <ScrambleSegment text={item.text} accentColor={item.accent} />
          {idx < items.length - 1 && (
            <span className="tagline-beacon" aria-hidden="true">
              <span className="beacon-ping" />
              <span className="beacon-dot" />
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
