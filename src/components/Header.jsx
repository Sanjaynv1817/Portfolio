import React from 'react';
import {
  Home,
  GitFork,
  Eye,
  Monitor,
  Award,
  Download,
  Send,
  LayoutGrid
} from 'lucide-react';
import StarBorder from './StarBorder';
import ChromaGrid from './ChromaGrid';

export default function Header({
  activeSection,
  onSelectSection,
  onOpenMenu,
  currentPage = 'home',
  onNavigatePage
}) {
  const isHomeActive = currentPage === 'home' && (!activeSection || activeSection === 'home');

  // Exact 6 icon sequence requested: Journey, About, Projects, Certifications, Resume, Contact
  const navItems = [
    { id: 'journey', label: 'Journey', icon: GitFork },
    { id: 'about', label: 'About', icon: Eye },
    { id: 'projects', label: 'Projects', icon: Monitor },
    { id: 'certifications', label: 'Certifications', icon: Award },
    { id: 'resume', label: 'Resume', icon: Download, isDownload: true },
    { id: 'contact', label: 'Contact', icon: Send }
  ];

  const handleNavClick = (item) => {
    if (item.isDownload) {
      const link = document.createElement('a');
      link.href = '/resume.pdf';
      link.download = 'Sanjay_NV_Resume.pdf';
      link.click();
    } else if (item.id === 'journey') {
      if (onNavigatePage) {
        onNavigatePage('journey');
      } else {
        onSelectSection('journey');
      }
    } else if (item.id === 'about') {
      if (onNavigatePage) {
        onNavigatePage('about');
      } else {
        onSelectSection('about');
      }
    } else if (item.id === 'projects') {
      if (onNavigatePage) {
        onNavigatePage('projects');
      } else {
        onSelectSection('projects');
      }
    } else if (item.id === 'certifications') {
      if (onNavigatePage) {
        onNavigatePage('certifications');
      } else {
        onSelectSection('certifications');
      }
    } else if (item.id === 'contact') {
      if (onNavigatePage) {
        onNavigatePage('contact');
      } else {
        onSelectSection('contact');
      }
    } else {
      onSelectSection(item.id);
    }
  };

  const handleHomeClick = () => {
    if (onNavigatePage) {
      onNavigatePage('home');
    } else {
      onSelectSection(null);
    }
  };

  return (
    <header className="site-header-ref">
      <nav className="top-nav-bar" aria-label="Main Navigation">
        {/* Active Home Pill */}
        <StarBorder
          as="button"
          className={`nav-home-pill ${isHomeActive ? 'active' : 'inactive'}`}
          onClick={handleHomeClick}
          aria-label="Home"
          title="Home"
          color="#ffffff"
          trailColor="#ffffff"
          duration={4}
          direction="clockwise"
          stars={1}
          trailLength={0.3}
          thickness={1}
          radius={22}
          glow={0.6}
          hover="lap"
          sparkle={false}
          clickPulse
          theme="dark"
        >
          <Home size={15} className="home-icon" />
          <span className="home-text">Home</span>
        </StarBorder>

        {/* Minimalist Icon Navigation Items with ChromaGrid spotlight animation */}
        <div className="nav-icons-track">
          <ChromaGrid
            variant="icons"
            items={navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                (item.id === 'journey' && currentPage === 'journey' && !activeSection) ||
                (item.id === 'about' && currentPage === 'about' && !activeSection) ||
                (item.id === 'projects' && currentPage === 'projects' && !activeSection) ||
                (item.id === 'certifications' && currentPage === 'certifications' && !activeSection) ||
                (item.id === 'contact' && currentPage === 'contact' && !activeSection) ||
                activeSection === item.id;
              const accent =
                item.id === 'journey' ? '#7df9ff' :
                item.id === 'about' ? '#E6A900' :
                item.id === 'projects' ? '#3fb8ff' :
                item.id === 'certifications' ? '#F5B900' :
                item.id === 'contact' ? '#D97706' :
                item.id === 'resume' ? '#10b981' : '#a855f7';

              return {
                id: item.id,
                title: item.label,
                ariaLabel: item.label,
                accent,
                isActive,
                tooltip: item.label,
                onClick: () => handleNavClick(item),
                icon: <Icon size={16} strokeWidth={2} />
              };
            })}
            columns={6}
            radius={180}
            gap={10}
            cardRadius={50}
            softness={0.6}
            damping={0.45}
            fadeOut={0.6}
            grayscale={1}
            dim={0.12}
            glow={0.5}
            borderGlow={1}
            reveal="spotlight"
            frame={false}
          />
        </div>
      </nav>

      {/* Directory Menu Trigger Button */}
      <StarBorder
        as="button"
        className="menu-trigger-btn"
        onClick={onOpenMenu}
        aria-label="Open Directory Menu"
        title="Directory Menu"
        color="#ffffff"
        trailColor="#ffffff"
        duration={4}
        direction="clockwise"
        stars={1}
        trailLength={0.3}
        thickness={1}
        radius={12}
        glow={0.6}
        hover="lap"
        sparkle={false}
        clickPulse
        theme="dark"
      >
        <LayoutGrid size={15} />
      </StarBorder>
    </header>
  );
}
