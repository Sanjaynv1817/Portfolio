import React from 'react';

export default function BottomBar({ stats, onSelectSection }) {
  const statItems = stats?.items || [
    { value: '95%', label: 'PUC Academic Score', sub: 'Science & Mathematics Stream', sectionId: 'journey' },
    { value: '7+', label: 'Certifications', sub: 'AWS, Red Hat, Oracle & Infosys', sectionId: 'certifications' },
    { value: '2+', label: 'Projects Developed', sub: 'Production & AI systems built', sectionId: 'projects' }
  ];

  return (
    <footer className="bottom-stats-bar" aria-label="Impact & Achievements Overview">
      {/* Black rectangular panel on the left (Exact match to reference) */}
      <div
        className="stats-black-panel"
        onClick={() => onSelectSection && onSelectSection('journey')}
        role="button"
        tabIndex={0}
        aria-label="View My Journey"
        onKeyDown={(e) => e.key === 'Enter' && onSelectSection && onSelectSection('journey')}
      >
        <span className="stats-eyebrow">— {stats?.since || 'MY JOURNEY'}</span>
        <h3 className="stats-main-title">{stats?.label || 'Learning, Exploring & Building'}</h3>
      </div>

      {/* Three Horizontally Aligned Achievement Counters */}
      <div className="stats-counters-track">
        {statItems.map((item, idx) => (
          <div
            key={idx}
            className="stat-counter-cell"
            onClick={() => onSelectSection && item.sectionId && onSelectSection(item.sectionId)}
            role="button"
            tabIndex={0}
            title={`View ${item.label}`}
            onKeyDown={(e) => e.key === 'Enter' && onSelectSection && item.sectionId && onSelectSection(item.sectionId)}
          >
            {/* Thin vertical separator with subtle yellow accent line */}
            <div className="stat-separator-accent" aria-hidden="true">
              <span className="accent-yellow-notch"></span>
            </div>

            <div className="stat-content-wrap">
              <span className="stat-number">{item.value}</span>
              <div className="stat-meta">
                <span className="stat-primary-label">{item.label}</span>
                {item.sub && <span className="stat-sub-label">{item.sub}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}
