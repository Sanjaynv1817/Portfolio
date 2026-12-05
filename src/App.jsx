import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BottomBar from './components/BottomBar';
import JourneyPage from './components/JourneyPage';
import AboutPage from './components/AboutPage';
import CertificationsPage from './components/CertificationsPage';
import SkillsPage from './components/SkillsPage';
import ProjectsPage from './components/ProjectsPage';
import ProjectDetailPage from './components/ProjectDetailPage';
import EducationDetailPage from './components/EducationDetailPage';
import ContactPage from './components/ContactPage';
import SectionDrawer from './components/SectionDrawer';
import ProjectModal from './components/ProjectModal';
import BioModal from './components/BioModal';
import MenuDrawer from './components/MenuDrawer';
import { portfolioData } from './data/portfolioData';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'journey' | 'about' | 'certifications' | 'skills' | 'projects' | 'education' | 'contact' | 'project-detail'
  const [educationStage, setEducationStage] = useState('school'); // 'school' | 'pu-college' | 'degree'
  const [detailProjectId, setDetailProjectId] = useState('bhoomisetu');
  const [previousPage, setPreviousPage] = useState('home');
  const [activeSection, setActiveSection] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isBioOpen, setIsBioOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Sync with browser hash and direct project routes
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      const path = window.location.pathname.toLowerCase();

      // Check pathname direct routes (e.g. /projects/bhoomisetu)
      if (path.startsWith('/projects/') || path.startsWith('/project/')) {
        const slug = path.replace(/^\/(projects|project)\//, '').trim();
        if (slug) {
          setCurrentPage('project-detail');
          setDetailProjectId(slug);
          setActiveSection(null);
          return;
        }
      }

      // Check hash routes
      if (hash.startsWith('#projects/') || hash.startsWith('#project/')) {
        const slug = hash.replace(/^#(projects|project)\//, '').trim();
        setCurrentPage('project-detail');
        setDetailProjectId(slug || 'bhoomisetu');
        setActiveSection(null);
      } else if (hash === '#journey/school' || hash === '#education/school' || hash === '#school') {
        setCurrentPage('education');
        setEducationStage('school');
        setActiveSection(null);
      } else if (hash === '#journey/pu-college' || hash === '#journey/puc' || hash === '#education/pu-college' || hash === '#pu-college') {
        setCurrentPage('education');
        setEducationStage('pu-college');
        setActiveSection(null);
      } else if (hash === '#journey/degree' || hash === '#journey/college' || hash === '#education/degree' || hash === '#degree') {
        setCurrentPage('education');
        setEducationStage('degree');
        setActiveSection(null);
      } else if (hash === '#journey/projects' || hash === '#journey/project' || hash === '#education/projects') {
        setCurrentPage('education');
        setEducationStage('projects');
        setActiveSection(null);
      } else if (hash === '#journey/vision' || hash === '#journey/goals' || hash === '#education/vision' || hash === '#vision') {
        setCurrentPage('education');
        setEducationStage('vision');
        setActiveSection(null);
      } else if (hash === '#journey') {
        setCurrentPage('journey');
        setActiveSection(null);
      } else if (hash === '#about' || hash === '#bio' || hash === '#philosophy') {
        setCurrentPage('about');
        setActiveSection(null);
      } else if (hash === '#skills') {
        setCurrentPage('skills');
        setActiveSection(null);
      } else if (hash === '#projects' || hash === '#works') {
        setCurrentPage('projects');
        setActiveSection(null);
      } else if (hash === '#certifications' || hash === '#credentials' || hash === '#achievements') {
        setCurrentPage('certifications');
        setActiveSection(null);
      } else if (hash === '#contact' || hash === '#get-in-touch' || hash === '#communication') {
        setCurrentPage('contact');
        setActiveSection(null);
      } else if (hash === '#home' || hash === '' || hash === '#') {
        setCurrentPage('home');
        setActiveSection(null);
      }
      const viewport = document.querySelector('.landing-viewport');
      if (viewport) {
        viewport.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigatePage = (page, subParam) => {
    setPreviousPage(currentPage);
    setCurrentPage(page);
    setActiveSection(null);
    if (page === 'home') {
      window.location.hash = '';
    } else if (page === 'education') {
      const stage = subParam || educationStage || 'school';
      setEducationStage(stage);
      window.location.hash = `journey/${stage}`;
    } else if (page === 'project-detail') {
      const proj = subParam || detailProjectId || 'bhoomisetu';
      setDetailProjectId(proj);
      window.location.hash = `projects/${proj}`;
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const viewport = document.querySelector('.landing-viewport');
    if (viewport) {
      viewport.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleSelectSection = (sectionId) => {
    if (sectionId === 'journey') {
      handleNavigatePage('journey');
    } else if (sectionId === 'about') {
      handleNavigatePage('about');
    } else if (sectionId === 'skills') {
      handleNavigatePage('skills');
    } else if (sectionId === 'projects') {
      handleNavigatePage('projects');
    } else if (sectionId === 'certifications' || sectionId === 'achievements') {
      handleNavigatePage('certifications');
    } else if (sectionId === 'contact') {
      handleNavigatePage('contact');
    } else {
      if (currentPage !== 'home') {
        setCurrentPage('home');
        window.location.hash = '';
      }
      setActiveSection(sectionId);
    }
  };

  return (
    <div className={`landing-viewport ${currentPage === 'journey' ? 'journey-page-active' : ''} ${currentPage === 'about' ? 'about-page-active' : ''} ${currentPage === 'certifications' ? 'cert-page-active' : ''} ${currentPage === 'skills' ? 'skills-page-active' : ''} ${currentPage === 'projects' ? 'projects-page-active' : ''} ${currentPage === 'education' ? 'education-page-active' : ''} ${currentPage === 'contact' ? 'contact-page-active' : ''} ${currentPage === 'project-detail' ? 'project-detail-page-active' : ''}`}>
      {/* Top Navigation Bar: Home Pill + Minimalist Icons (Journey, About, Projects, Certifications, Resume, Contact) */}
      <Header
        currentPage={currentPage}
        onNavigatePage={handleNavigatePage}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onOpenMenu={() => setIsMenuOpen(true)}
      />

      {/* Conditional View Rendering: Home | Journey | About | Skills | Projects | Certifications | Education */}
      {currentPage === 'home' && (
        <>
          {/* Main Hero Section (Sanjay N V, Tagline, Socials, Download Profile, Quote, Portrait) */}
          <main className="landing-main">
            <Hero data={portfolioData} />
          </main>

          {/* Bottom Statistics Section (Black Panel + 3 Horizontal Counters Matching Reference) */}
          <BottomBar
            stats={portfolioData.stats}
            onSelectSection={handleSelectSection}
          />
        </>
      )}

      {currentPage === 'journey' && (
        /* Winding-Road Infographic Journey Page */
        <JourneyPage
          onBackToHome={() => handleNavigatePage('home')}
          onOpenSkills={() => handleNavigatePage('skills')}
          onSelectProject={(project) => handleNavigatePage('project-detail', project.id || project)}
          onOpenEducation={(stage) => handleNavigatePage('education', stage)}
        />
      )}

      {currentPage === 'education' && (
        /* Dedicated Education Milestone Detail Page (School | PU College | Degree) */
        <EducationDetailPage
          stage={educationStage}
          onBackToJourney={() => handleNavigatePage('journey')}
          onNavigatePage={handleNavigatePage}
        />
      )}

      {currentPage === 'about' && (
        /* Editorial About & Philosophy Page (Matching Blueprint Reference) */
        <AboutPage
          onBackToHome={() => handleNavigatePage('home')}
        />
      )}

      {currentPage === 'skills' && (
        /* Pinned Technical Toolkit - Sticky Note Skills Section */
        <SkillsPage
          onBackToHome={() => handleNavigatePage('home')}
          onBackToJourney={() => handleNavigatePage('journey')}
          returnTarget={previousPage === 'journey' ? 'journey' : 'home'}
        />
      )}

      {currentPage === 'projects' && (
        /* Premium Animated Projects Showcase Section */
        <ProjectsPage
          onBackToHome={() => handleNavigatePage('home')}
          onOpenProjectDetail={(id) => handleNavigatePage('project-detail', id)}
        />
      )}

      {currentPage === 'project-detail' && (
        /* Dedicated Project Case Study Experience */
        <ProjectDetailPage
          projectId={detailProjectId}
          onBackToProjects={() => handleNavigatePage('projects')}
          onNavigateProject={(id) => handleNavigatePage('project-detail', id)}
          onNavigatePage={handleNavigatePage}
        />
      )}

      {currentPage === 'certifications' && (
        /* Pinterest-Inspired Interactive Fanned Deck & Grid Certifications Page */
        <CertificationsPage
          onBackToHome={() => handleNavigatePage('home')}
        />
      )}

      {currentPage === 'contact' && (
        /* Editorial Minimalist Contact & Direct Communication Page */
        <ContactPage
          onBackToHome={() => handleNavigatePage('home')}
          onNavigatePage={handleNavigatePage}
        />
      )}

      {/* Interactive Section Drawer for Navigation Links */}
      <SectionDrawer
        isOpen={!!activeSection}
        sectionId={activeSection}
        sectionData={activeSection ? portfolioData.sections[activeSection] : null}
        onClose={() => setActiveSection(null)}
        onSelectProject={(project) => {
          setActiveSection(null);
          handleNavigatePage('project-detail', project.id || project);
        }}
      />

      {/* Case Study Modal for project cards */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Philosophy / Bio Modal */}
      <BioModal
        isOpen={isBioOpen}
        onClose={() => setIsBioOpen(false)}
        name={portfolioData.name}
      />

      {/* Menu / Directory Drawer (Triggered by Top Right Grid Button) */}
      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        menuLinks={portfolioData.menuLinks}
        onNavigate={(link) => {
          if (link.href === '#works' || link.label === 'Selected Works') handleNavigatePage('projects');
          else if (link.href === '#philosophy' || link.label === 'Engineering Philosophy' || link.href === '#about' || link.label === 'About Me') {
            handleNavigatePage('about');
          }
          else if (link.href === '#stack' || link.label === 'Technical Stack') {
            handleNavigatePage('skills');
          }
          else if (link.href === '#journey' || link.label === 'Journey' || link.label === 'Biography & Journey' || link.href === '#bio') {
            handleNavigatePage('journey');
          }
          else if (link.href === '#contact' || link.label === 'Get in Touch' || link.label === 'Contact') {
            handleNavigatePage('contact');
          }
        }}
      />
    </div>
  );
}
