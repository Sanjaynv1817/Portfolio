import React from 'react';

/**
 * Official vector SVG logos for certification issuers.
 * If an issuer isn't matched, renders a clean circular badge with the issuer's initials.
 */
export default function IssuerLogo({ issuerKey, issuerName = '', size = 28, className = '' }) {
  const key = (issuerKey || '').toLowerCase();

  switch (key) {
    case 'redhat':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Red Hat Logo"
        >
          {/* Red Hat Fedora Icon */}
          <path
            d="M93.3 58.7c-3.7-2.4-11.8-4.5-16.7-5.3-2.5-3.8-6.1-8.5-11.2-12.8 1.4-1.9 2.5-3.8 3.3-5.7.8-2 .9-3.8.3-4.9-1.2-2.3-5.2-2.8-10.7-1.3-4.9 1.4-10.5 4.3-15.6 8.3-4.5 3.5-8.2 7.7-10.5 12.1-4.7 1-13.3 3.6-18.4 6.7-6.2 3.8-8.7 7.7-7.1 11.2 1.6 3.4 7.6 5.3 16.5 5.3 2.1 0 4.4-.1 6.8-.4 6.1 7.2 16.3 12 28.2 12 12.8 0 23.6-5.6 29.5-13.8 2.2.3 4.4.4 6.4.4 7.8 0 13-1.6 14.5-4.4 1.4-2.8-.7-5.7-5.8-7.7z"
            fill="#EE0000"
          />
          <path
            d="M48.2 35.3c5.1-4 10.7-6.9 15.6-8.3 5.5-1.5 9.5-1 10.7 1.3.6 1.1.5 2.9-.3 4.9-.8 1.9-1.9 3.8-3.3 5.7 5.1 4.3 8.7 9 11.2 12.8-6.5-1.1-15.1-1.6-24.3-.8-9.4.8-17.5 2.9-23.2 5.8 2.3-4.4 6-8.6 10.5-12.1l3.1-9.3z"
            fill="#CC0000"
          />
          <ellipse cx="51.5" cy="62" rx="30" ry="7" fill="#111111" />
          <path
            d="M36 62c0-7.2 6.9-13 15.5-13s15.5 5.8 15.5 13-6.9 13-15.5 13S36 69.2 36 62z"
            fill="#1E1E1E"
          />
        </svg>
      );

    case 'cisco':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Cisco Logo"
        >
          {/* Cisco 9-bar Bridge Icon */}
          <rect x="8" y="44" width="6" height="24" rx="3" fill="#005073" />
          <rect x="18" y="32" width="6" height="48" rx="3" fill="#1BA0D7" />
          <rect x="28" y="40" width="6" height="32" rx="3" fill="#005073" />
          <rect x="38" y="24" width="6" height="64" rx="3" fill="#1BA0D7" />
          <rect x="47" y="16" width="6" height="80" rx="3" fill="#005073" />
          <rect x="56" y="24" width="6" height="64" rx="3" fill="#1BA0D7" />
          <rect x="66" y="40" width="6" height="32" rx="3" fill="#005073" />
          <rect x="76" y="32" width="6" height="48" rx="3" fill="#1BA0D7" />
          <rect x="86" y="44" width="6" height="24" rx="3" fill="#005073" />
        </svg>
      );

    case 'oracle':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Oracle Logo"
        >
          {/* Oracle Red Pill / Oval */}
          <rect x="6" y="26" width="88" height="48" rx="24" fill="#C74634" />
          <rect x="16" y="34" width="68" height="32" rx="16" fill="#F80000" />
          <text
            x="50"
            y="56"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="900"
            fontSize="15"
            letterSpacing="2"
          >
            ORACLE
          </text>
        </svg>
      );

    case 'infosys':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Infosys Logo"
        >
          <rect width="100" height="100" rx="20" fill="#007CC3" />
          <text
            x="50"
            y="52"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="-0.5"
          >
            Infosys
          </text>
          <text
            x="50"
            y="70"
            textAnchor="middle"
            fill="#E0F2FE"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="600"
            fontSize="9"
            letterSpacing="1.2"
          >
            SPRINGBOARD
          </text>
        </svg>
      );

    case 'nptel':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="NPTEL Logo"
        >
          {/* NPTEL Cogwheel & Flame */}
          <circle cx="50" cy="50" r="44" fill="#FEF2F2" stroke="#D43833" strokeWidth="4" />
          <path
            d="M50 20c-4 10-12 18-12 28 0 8 6 14 12 14s12-6 12-14c0-10-8-18-12-28z"
            fill="#D43833"
          />
          <circle cx="50" cy="54" r="6" fill="#FBBF24" />
          <text
            x="50"
            y="80"
            textAnchor="middle"
            fill="#991B1B"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="900"
            fontSize="14"
            letterSpacing="1"
          >
            NPTEL
          </text>
        </svg>
      );

    case 'codechef':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="CodeChef Logo"
        >
          {/* CodeChef Hat */}
          <rect width="100" height="100" rx="20" fill="#5B4638" />
          <path
            d="M32 50c-5-8-1-18 8-18 2 0 4 .5 6 1.5C48 26 56 26 60 33.5c2-1 4-1.5 6-1.5 9 0 13 10 8 18-2 3-5 5-9 6H39c-4-1-6-3-7-6z"
            fill="#FFFFFF"
          />
          <rect x="36" y="58" width="28" height="6" rx="2" fill="#EFEBE9" />
          <text
            x="50"
            y="82"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="10"
            letterSpacing="0.8"
          >
            CODECHEF
          </text>
        </svg>
      );

    case 'sih':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          className={className}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Smart India Hackathon Logo"
        >
          {/* Dual-Color Brain Lightbulb */}
          <circle cx="50" cy="50" r="44" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
          {/* Left Brain (Orange) */}
          <path
            d="M48 26c-8 1-14 8-14 16 0 5 2 9 5 12l2 6h7V26z"
            fill="#E9712B"
          />
          {/* Right Brain (Green) */}
          <path
            d="M52 26v34h7l2-6c3-3 5-7 5-12 0-8-6-15-14-16z"
            fill="#00A651"
          />
          {/* Lightbulb base */}
          <rect x="42" y="63" width="16" height="4" rx="2" fill="#334155" />
          <rect x="44" y="69" width="12" height="3" rx="1.5" fill="#64748B" />
          <text
            x="50"
            y="86"
            textAnchor="middle"
            fill="#0F172A"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="900"
            fontSize="13"
            letterSpacing="1.5"
          >
            SIH
          </text>
        </svg>
      );

    default: {
      // Clean fallback: Circular badge with issuer initials
      const initials = (issuerName || 'CT')
        .split(' ')
        .map((w) => w[0])
        .filter(Boolean)
        .slice(0, 2)
        .join('')
        .toUpperCase();

      return (
        <div
          className={`issuer-fallback-badge ${className}`}
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            backgroundColor: '#0F172A',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: Math.max(10, Math.floor(size * 0.42)),
            letterSpacing: '0.5px'
          }}
          aria-label={issuerName}
        >
          {initials}
        </div>
      );
    }
  }
}

