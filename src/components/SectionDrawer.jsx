import React, { useEffect } from 'react';
import { X, Award, Briefcase, GraduationCap, FolderGit2, Trophy, UserCheck, ArrowUpRight, FileText, CheckCircle2 } from 'lucide-react';
import StarBorder from './StarBorder';

export default function SectionDrawer({ isOpen, sectionId, sectionData, onClose, onSelectProject }) {
  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen || !sectionData) return null;

  const renderIcon = () => {
    switch (sectionId) {
      case 'education': return <GraduationCap size={20} />;
      case 'certifications': return <Award size={20} />;
      case 'internships': return <Briefcase size={20} />;
      case 'projects': return <FolderGit2 size={20} />;
      case 'achievements': return <Trophy size={20} />;
      default: return <UserCheck size={20} />;
    }
  };

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="section-drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="section-drawer-header">
          <div className="section-header-title-block">
            <div className="section-drawer-icon">{renderIcon()}</div>
            <div>
              <h2 className="section-drawer-title">{sectionData.title}</h2>
              <p className="section-drawer-subtitle">{sectionData.subtitle}</p>
            </div>
          </div>
          <button className="drawer-close-btn" onClick={onClose} aria-label="Close section">
            <X size={20} />
          </button>
        </div>

        <div className="section-drawer-body">
          {sectionId === 'about' && (
            <div className="about-section-content">
              <p className="about-main-text">{sectionData.content}</p>
              <div className="about-highlight-box">
                <span className="highlight-tag">CORE FOCUS</span>
                <p>Cloud Microservices • Reactive Frontend Systems • LLM Tool Augmentation • Ultra-High Performance UI/UX</p>
              </div>
            </div>
          )}

          {sectionId === 'education' && (
            <div className="timeline-list">
              {sectionData.items?.map((edu, idx) => (
                <div key={idx} className="timeline-card">
                  <div className="timeline-header">
                    <h3 className="timeline-title">{edu.degree}</h3>
                    <span className="timeline-duration">{edu.duration}</span>
                  </div>
                  <div className="timeline-meta-row">
                    <div className="timeline-institution">{edu.institution}</div>
                    {edu.grade && <span className="timeline-grade-badge">{edu.grade}</span>}
                  </div>
                  <p className="timeline-details">{edu.details}</p>
                </div>
              ))}
            </div>
          )}

          {sectionId === 'certifications' && (
            <div className="certifications-grid">
              {sectionData.items?.map((cert, idx) => (
                <div key={idx} className="cert-card">
                  <div className="cert-card-header">
                    <span className="cert-badge">{cert.badge}</span>
                    <span className="cert-date">{cert.date}</span>
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <div className="cert-issuer">{cert.issuer}</div>
                  {cert.description && (
                    <p className="cert-desc">{cert.description}</p>
                  )}
                  <div className="cert-actions">
                    {cert.pdfUrl && (
                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cert-btn-primary"
                        title="View Certificate PDF"
                      >
                        <FileText size={13} />
                        <span>View Certificate</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cert-btn-secondary"
                        title="Verify Certificate"
                      >
                        <CheckCircle2 size={13} />
                        <span>Verify</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {sectionId === 'internships' && (
            <div className="timeline-list">
              {sectionData.items?.map((job, idx) => (
                <div key={idx} className="timeline-card">
                  <div className="timeline-header">
                    <h3 className="timeline-title">{job.role}</h3>
                    <span className="timeline-duration">{job.duration}</span>
                  </div>
                  <div className="timeline-institution">{job.company}</div>
                  <p className="timeline-details">{job.description}</p>
                </div>
              ))}
            </div>
          )}

          {sectionId === 'projects' && (
            <div className="projects-grid-list">
              {sectionData.items?.map((proj, idx) => (
                <div key={idx} className="project-grid-card">
                  <div className="project-grid-cat">{proj.category}</div>
                  <h3 className="project-grid-title">{proj.title}</h3>
                  <p className="project-grid-desc">{proj.description}</p>
                  <div className="project-grid-tags">
                    {proj.tech.map((t, i) => (
                      <span key={i} className="mini-tag">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {sectionId === 'achievements' && (
            <div className="achievements-list">
              {sectionData.items?.map((ach, idx) => (
                <div key={idx} className="achievement-card">
                  <div className="achievement-bullet">✦</div>
                  <div>
                    <h3 className="achievement-title">{ach.title}</h3>
                    <p className="achievement-desc">{ach.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {sectionId === 'skills' && (
            <div className="skills-categories-grid">
              {sectionData.categories?.map((cat, idx) => (
                <div key={idx} className="skill-cat-card">
                  <h3 className="skill-cat-name">{cat.name}</h3>
                  <div className="skill-pills-wrap">
                    {cat.skills.map((s, i) => (
                      <span key={i} className="skill-pill-item">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {sectionId === 'contact' && (
            <div className="contact-section-content">
              <p className="contact-lead-text">
                I am actively seeking software engineering internships, full-time developer opportunities, and high-impact AI/distributed systems projects.
              </p>
              <div className="contact-detail-box">
                <div className="contact-row">
                  <span className="contact-label">Email:</span>
                  <a href={`mailto:${sectionData.email}`} className="contact-link">{sectionData.email}</a>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Location:</span>
                  <span className="contact-val">{sectionData.location}</span>
                </div>
              </div>
              <div className="contact-btn-row">
                <a href={`mailto:${sectionData.email}`} className="btn-primary">
                  Send Email Message
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="section-drawer-footer">
          <span className="footer-copyright">Sanjay N V — Verified Portfolio</span>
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
            Back to Overview
          </StarBorder>
        </div>
      </div>
    </div>
  );
}
