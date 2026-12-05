import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  Mail,
  Phone,
  Globe,
  ExternalLink,
  Check,
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import StarBorder from './StarBorder';
import { portfolioData } from '../data/portfolioData';
import './ContactPage.css';

function GithubIcon({ size = 19, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
      <path d="M9 18c-4.51 2-5-2-7-2"></path>
    </svg>
  );
}

function LinkedinCustomIcon({ size = 19, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  );
}

export default function ContactPage({ onBackToHome }) {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Page container entrance
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );

      // 2. Header reveal
      if (headerRef.current) {
        const headerElements = headerRef.current.querySelectorAll('.contact-header-anim');
        gsap.fromTo(
          headerElements,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 0.1, ease: 'power3.out' }
        );
      }

      // 3. Staggered reveal of contact cards
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.contact-card-anim');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.08,
            delay: 0.25,
            ease: 'power3.out'
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = (e) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(portfolioData.email);
    setCopied(true);
    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = setTimeout(() => {
      setCopied(false);
    }, 2400);
  };

  const contactItems = [
    {
      id: 'email',
      icon: Mail,
      label: 'EMAIL',
      value: portfolioData.email,
      isCopy: true,
      onClick: handleCopyEmail,
      ariaLabel: 'Copy email address'
    },
    {
      id: 'phone',
      icon: Phone,
      label: 'PHONE',
      value: portfolioData.phone || '+91 93531 20845',
      href: `tel:${(portfolioData.phone || '+91 93531 20845').replace(/\s+/g, '')}`,
      isExternal: true,
      ariaLabel: 'Call Sanjay N V'
    },
    {
      id: 'linkedin',
      customIcon: LinkedinCustomIcon,
      label: 'LINKEDIN',
      value: 'Connect on LinkedIn',
      href: portfolioData.socials.linkedin,
      isExternal: true,
      ariaLabel: 'Visit Sanjay N V on LinkedIn'
    },
    {
      id: 'github',
      customIcon: GithubIcon,
      label: 'GITHUB',
      value: 'Explore Open-Source Code',
      href: portfolioData.socials.github,
      isExternal: true,
      ariaLabel: 'Visit Sanjay N V on GitHub'
    },
    {
      id: 'website',
      icon: Globe,
      label: 'WEBSITE',
      value: portfolioData.website || 'https://sanjaynv.dev',
      href: portfolioData.website || 'https://sanjaynv.dev',
      isExternal: true,
      ariaLabel: 'Visit portfolio website'
    }
  ];

  return (
    <div className="contact-page-viewport" ref={containerRef}>
      <div className="contact-content-container">
        {/* Top Action Bar with Return Home Button */}
        <div className="contact-top-action-bar">
          <StarBorder
            as="button"
            onClick={onBackToHome}
            className="btn-return-home"
            aria-label="Return to Home"
            color="#ffffff"
            trailColor="#ffffff"
            duration={4}
            direction="clockwise"
            stars={1}
            trailLength={0.3}
            thickness={1}
            radius={20}
            glow={0.6}
            hover="lap"
            sparkle={false}
            clickPulse
            theme="dark"
          >
            <ArrowLeft size={14} className="return-arrow-icon" />
            <span>Return Home</span>
          </StarBorder>
        </div>

        {/* Main Content Container matching reference design */}
        <main className="contact-main-content">
          {/* Left/Top Header Section */}
          <div className="contact-header-section" ref={headerRef}>
            <div className="contact-eyebrow contact-header-anim">
              <span>COMMUNICATION</span>
            </div>

            <h1 className="contact-page-title contact-header-anim">
              Get in Touch
            </h1>

            <p className="contact-page-subtitle contact-header-anim">
              Open for software engineering opportunities, AI research collaborations, and enterprise initiatives.
            </p>
          </div>

          {/* Vertical Stack of Contact Cards */}
          <div className="contact-cards-stack" ref={cardsRef}>
          {contactItems.map((item) => {
            const Icon = item.icon;
            const CustomIcon = item.customIcon;

            if (item.isCopy) {
              return (
                <div
                  key={item.id}
                  className="contact-card-item contact-card-anim is-copy-card"
                  onClick={item.onClick}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      item.onClick(e);
                    }
                  }}
                  aria-label={item.ariaLabel}
                >
                  <div className="contact-card-left">
                    <div className="contact-card-icon-wrap">
                      <Icon size={18} className="contact-card-icon" />
                    </div>
                    <div className="contact-card-text">
                      <span className="contact-card-label">{item.label}</span>
                      <span className="contact-card-value">{item.value}</span>
                    </div>
                  </div>

                  <div className="contact-card-right">
                    <span className={`contact-copy-badge ${copied ? 'is-copied' : ''}`}>
                      {copied ? (
                        <>
                          <Check size={13} className="copy-check-icon" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <span>Click to Copy</span>
                      )}
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                target={item.id === 'phone' ? '_self' : '_blank'}
                rel={item.id === 'phone' ? '' : 'noreferrer noopener'}
                className="contact-card-item contact-card-anim"
                aria-label={item.ariaLabel}
              >
                <div className="contact-card-left">
                  <div className="contact-card-icon-wrap">
                    {CustomIcon ? (
                      <CustomIcon size={18} className="contact-card-icon" />
                    ) : (
                      <Icon size={18} className="contact-card-icon" />
                    )}
                  </div>
                  <div className="contact-card-text">
                    <span className="contact-card-label">{item.label}</span>
                    <span className="contact-card-value">{item.value}</span>
                  </div>
                </div>

                <div className="contact-card-right">
                  <span className="contact-card-external-wrap">
                    <ExternalLink size={14} className="contact-card-external-icon" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </main>
      </div>
    </div>
  );
}
