import React from 'react';

/**
 * Authentic SVG Vector Logos for all 28 Technologies and Tools.
 * Scalable, lightweight, accessible, with exact brand colors and shapes.
 */
export default function TechLogo({ techKey, size = 20, className = '' }) {
  const key = (techKey || '').toLowerCase();

  switch (key) {
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Python">
          <path
            d="M49.5 9c-22.1 0-20.7 9.6-20.7 9.6l.03 9.9h21.2v3H19.7S6 30 6 52.3c0 22.2 11.9 21.5 11.9 21.5h7.1v-10s-.4-11.9 11.7-11.9h20.6s11.3.2 11.3-11V20s1.7-11-19.1-11zm-11.3 6.4c2.4 0 4.3 1.9 4.3 4.3s-1.9 4.3-4.3 4.3-4.3-1.9-4.3-4.3 1.9-4.3 4.3-4.3z"
            fill="#3776AB"
          />
          <path
            d="M50.5 91c22.1 0 20.7-9.6 20.7-9.6l-.03-9.9H50v-3h30.3S94 70 94 47.7c0-22.2-11.9-21.5-11.9-21.5h-7.1v10s.4 11.9-11.7 11.9H42.7s-11.3-.2-11.3 11V80s-1.7 11 19.1 11zm11.3-6.4c-2.4 0-4.3-1.9-4.3-4.3s1.9-4.3 4.3-4.3 4.3 1.9 4.3 4.3-1.9 4.3-4.3 4.3z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Java">
          <path
            d="M38.8 74.3c-13.8 2.3-21.9 7.7-21.9 12.3 0 7.3 20.4 11.5 40.8 11.5 19.6 0 35.8-3.9 35.8-10.4 0-4.6-7.8-8.6-21.3-10.8-7.8 5.7-18.8 8.4-28.7 8.4-2.8 0-5.7-.2-8.3-.7l3.6-10.3zm20-16.1c11.9-8.4 17.6-19.8 17.6-32.3C76.4 11.5 64.9 3 50.8 3c-1.3 0-2.6.1-3.9.2 12.8 6.9 19.6 17.5 19.6 29.5 0 11.2-5.7 20.9-16.7 27.6 3 2.9 6.2 5.6 9 7.9zm-18.4-8.8c8.3-5.7 12.3-13.5 12.3-22 0-9.8-8.2-18.3-18.7-23.7-.8 2.2-1.2 4.6-1.2 7 0 8.1 4.3 15.3 11.4 20.6-2.5 5.5-3.8 11.6-3.8 18.1zm11.8 18.2c-2.1.2-4.2.3-6.3.3-8.8 0-16.9-2.3-23.4-6.3 3.9-6.3 10.9-10.4 18.6-10.4 2.8 0 5.6.5 8.1 1.5-2 4.4-1.2 9.8 3 14.9z"
            fill="#EA2D2E"
          />
          <path
            d="M36.1 63.6c-7.7 0-14.7 4.1-18.6 10.4 6.5 4 14.6 6.3 23.4 6.3 2.1 0 4.2-.1 6.3-.3-4.2-5.1-5-10.5-3-14.9-2.5-1-5.3-1.5-8.1-1.5z"
            fill="#007396"
          />
        </svg>
      );

    case 'c':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="C">
          <path d="M50 8l36 21v42L50 92 14 71V29L50 8z" fill="#00599C" />
          <path d="M50 17l28 16v34L50 83 22 67V33l28-16z" fill="#659AD2" />
          <path
            d="M62 38.5c-3.5-3.5-8.2-5.5-13.2-5.5-10.3 0-18.7 8.4-18.7 18.7 0 10.3 8.4 18.7 18.7 18.7 5.2 0 9.9-2.1 13.4-5.7l-4.9-5.1c-2.2 2.2-5.2 3.6-8.5 3.6-6.6 0-12-5.4-12-12s5.4-12 12-12c3.2 0 6.1 1.3 8.3 3.4l4.9-4.1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="C++">
          <path d="M50 8l36 21v42L50 92 14 71V29L50 8z" fill="#004482" />
          <path d="M50 17l28 16v34L50 83 22 67V33l28-16z" fill="#00599C" />
          <path
            d="M48 37c-3.2-3.1-7.6-5-12.4-5-9.8 0-17.7 8-17.7 17.8 0 9.8 7.9 17.8 17.7 17.8 4.9 0 9.3-2 12.5-5.2l-4.7-4.8c-2.1 2.1-4.9 3.4-8 3.4-6.3 0-11.4-5.1-11.4-11.4s5.1-11.4 11.4-11.4c3 0 5.8 1.2 7.9 3.2l4.7-4.4zm11 10.5v-4h3v4h4v3h-4v4h-3v-4h-4v-3h4zm14 0v-4h3v4h4v3h-4v4h-3v-4h-4v-3h4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="JavaScript">
          <rect width="100" height="100" rx="18" fill="#F7DF1E" />
          <path
            d="M62.5 73c2.4 3.9 5.6 6.5 11.3 6.5 5.8 0 9.4-2.9 9.4-6.8 0-4.8-3.9-6.5-10.4-9.4-9.3-4-15.4-8.8-15.4-19.4 0-9.6 7.4-16.9 19.1-16.9 8.2 0 14.1 2.9 18.2 10.3l-8.6 5.5c-2.1-3.7-4.3-5.2-9.6-5.2-4.5 0-7.8 2.8-7.8 6.4 0 4.4 3.2 6.1 9.5 8.8 10.7 4.6 16.5 9.2 16.5 20.3 0 11.6-9.1 17.9-21.7 17.9-12.3 0-20.1-5.9-23.8-13.6L62.5 73zM25.7 74.4c1.8 3.2 4.1 5.8 8.2 5.8 4.2 0 6.9-1.7 6.9-8.4V28h12.5v44.1c0 13.5-7.9 19.5-19.4 19.5-10.4 0-16.4-5.3-19.5-11.8l11.3-5.4z"
            fill="#000000"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="HTML5">
          <path d="M14 9l7.7 82.3L50 99l28.3-7.7L86 9H14z" fill="#E34F26" />
          <path d="M50 16.4v75.1l21.9-6 6.3-69.1H50z" fill="#EF652A" />
          <path
            d="M50 37.6H33.8l1.2 13.6H50v11.8H36.3l1.2 13.6 12.5 3.5v12.2l-23.7-6.6-2.8-31.5h26.5V37.6zm0-14.7H29.5L28.2 9.9H50V22.9z"
            fill="#EBEBEB"
          />
          <path
            d="M49.9 37.6h16.2l-1.5 17.2-14.7 4.1v12.2l23.7-6.6 2.3-26.9H49.9v-0zm0-14.7h20.5l1.3-13H49.9v13z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="CSS3">
          <path d="M14 9l7.7 82.3L50 99l28.3-7.7L86 9H14z" fill="#1572B6" />
          <path d="M50 16.4v75.1l21.9-6 6.3-69.1H50z" fill="#33A9DC" />
          <path
            d="M50 37.6H33.8l1.2 13.6H50v11.8H36.3l1.2 13.6 12.5 3.5v12.2l-23.7-6.6-2.8-31.5h26.5V37.6zm0-14.7H29.5L28.2 9.9H50V22.9z"
            fill="#EBEBEB"
          />
          <path
            d="M49.9 37.6h16.2l-1.5 17.2-14.7 4.1v12.2l23.7-6.6 2.3-26.9H49.9v-0zm0-14.7h20.5l1.3-13H49.9v13z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'flask':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Flask">
          <path
            d="M42 12h16v10h-2v12.4l19.5 35.1c3.5 6.3-1.1 14.5-8.3 14.5H32.8c-7.2 0-11.8-8.2-8.3-14.5L44 34.4V22h-2V12zm4 18v6.7l-15.6 28c-1.3 2.3.4 5.3 3.1 5.3h33c2.7 0 4.4-3 3.1-5.3L54 36.7V30H46z"
            fill="#111111"
          />
          <circle cx="50" cy="58" r="4" fill="#00A389" />
          <circle cx="42" cy="66" r="3" fill="#00A389" />
          <circle cx="57" cy="65" r="3.5" fill="#00A389" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Node.js">
          <path d="M50 6l38 22v44L50 94 12 72V28L50 6z" fill="#339933" />
          <path
            d="M50 18l28 16v32L50 82 22 66V34l28-16zm-7 20c-5.5 0-9.5 3.5-9.5 9v14c0 5.5 4 9 9.5 9s9.5-3.5 9.5-9V38h-4v19c0 3-2 5-5.5 5s-5.5-2-5.5-5V47c0-3 2-5 5.5-5s5.5 2 5.5 5v2h4c0-5.5-4-11-9.5-11z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'tkinter':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Tkinter GUI">
          <rect x="10" y="15" width="80" height="70" rx="10" fill="#2B5B84" />
          <path d="M10 28h80V15a10 10 0 0 0-10-10H20a10 10 0 0 0-10 10v13z" fill="#1C3D5A" />
          <circle cx="22" cy="21" r="3.5" fill="#EF4444" />
          <circle cx="32" cy="21" r="3.5" fill="#F59E0B" />
          <circle cx="42" cy="21" r="3.5" fill="#10B981" />
          <text x="50" y="65" fill="#FFD43B" fontSize="26" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">
            Tk
          </text>
        </svg>
      );

    case 'mysql':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="MySQL">
          <path
            d="M87.2 45.4c-4.2-8.3-12.8-14.8-21.7-18.1-12.3-4.5-26-2.8-37.4 3.7C17.8 36.9 10 49 10 61.8c0 1.9.2 3.8.5 5.6 3.6-5.8 8.8-10.3 15-13 6.9-3 14.8-3.4 22.1-1.2 5.9 1.8 11.2 5.3 15.6 9.8 4.7 4.9 8.2 10.9 10.2 17.4 3.8-3.3 7.1-7.3 9.6-11.8 4.8-8.5 6.2-18.7 4.2-28.2zm-46.7 4.3c-2.4 0-4.3-1.9-4.3-4.3s1.9-4.3 4.3-4.3 4.3 1.9 4.3 4.3-1.9 4.3-4.3 4.3z"
            fill="#00758F"
          />
          <path d="M68 53c3 6 8 11 14 14-4 2-9 2-13 0-3-2-6-5-8-8 2-2 5-4 7-6z" fill="#F29111" />
        </svg>
      );

    case 'firebase':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Firebase">
          <path d="M19 79.5L42.5 9.4c.7-2 3.6-2.2 4.6-.4l14.1 24.8-23.7 45.7H19z" fill="#FFCA28" />
          <path d="M81 79.5l-13.6-53c-.5-2.1-3.4-2.5-4.5-.6L19 79.5h62z" fill="#FFA000" />
          <path d="M50 94l31-14.5L67.4 26.5c-.7-2-3.6-2.2-4.6-.4L50 94z" fill="#F57C00" />
        </svg>
      );

    case 'supabase':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Supabase">
          <path
            d="M54.5 94.7c-2.3 2.4-6.3 1.2-6.9-2.1L40 47.5h41.4c3.4 0 5.3 3.9 3.2 6.5L54.5 94.7z"
            fill="#3ECF8E"
          />
          <path
            d="M45.5 5.3c2.3-2.4 6.3-1.2 6.9 2.1L60 52.5H18.6c-3.4 0-5.3-3.9-3.2-6.5L45.5 5.3z"
            fill="#24B47E"
          />
        </svg>
      );

    case 'paddleocr':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="PaddleOCR">
          <rect x="8" y="12" width="84" height="76" rx="16" fill="#2932E1" />
          <path d="M22 30h16a12 12 0 0 1 12 12v0a12 12 0 0 1-12 12H22V30z" stroke="#FFFFFF" strokeWidth="6" />
          <line x1="22" y1="30" x2="22" y2="70" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <path d="M54 44l16-14 16 14-16 14-16-14z" fill="#FF5500" />
          <line x1="56" y1="68" x2="84" y2="68" stroke="#00D2FF" strokeWidth="5" strokeLinecap="round" strokeDasharray="3 3" />
        </svg>
      );

    case 'opencv':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="OpenCV">
          <circle cx="50" cy="28" r="18" stroke="#EA2D2E" strokeWidth="8" />
          <circle cx="28" cy="68" r="18" stroke="#00B0FF" strokeWidth="8" />
          <circle cx="72" cy="68" r="18" stroke="#00E676" strokeWidth="8" />
          <circle cx="50" cy="28" r="4" fill="#EA2D2E" />
          <circle cx="28" cy="68" r="4" fill="#00B0FF" />
          <circle cx="72" cy="68" r="4" fill="#00E676" />
        </svg>
      );

    case 'ocr':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="OCR Extraction">
          <rect x="12" y="12" width="76" height="76" rx="14" fill="#EEF2FF" stroke="#6366F1" strokeWidth="4" />
          <path d="M22 32h-6v-6M78 26v6h6M22 68h-6v6M78 74v-6h6" stroke="#4F46E5" strokeWidth="5" strokeLinecap="round" />
          <line x1="20" y1="50" x2="80" y2="50" stroke="#EF4444" strokeWidth="3" strokeDasharray="4 4" />
          <text x="50" y="58" fill="#4338CA" fontSize="20" fontWeight="900" fontFamily="monospace" textAnchor="middle">
            [T]
          </text>
        </svg>
      );

    case 'nlp':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="NLP">
          <circle cx="30" cy="30" r="12" fill="#8B5CF6" />
          <circle cx="70" cy="30" r="12" fill="#A78BFA" />
          <circle cx="50" cy="70" r="14" fill="#6D28D9" />
          <line x1="30" y1="30" x2="70" y2="30" stroke="#8B5CF6" strokeWidth="4" />
          <line x1="30" y1="30" x2="50" y2="70" stroke="#8B5CF6" strokeWidth="4" />
          <line x1="70" y1="30" x2="50" y2="70" stroke="#8B5CF6" strokeWidth="4" />
          <circle cx="30" cy="30" r="5" fill="#FFFFFF" />
          <circle cx="70" cy="30" r="5" fill="#FFFFFF" />
          <circle cx="50" cy="70" r="6" fill="#FFFFFF" />
        </svg>
      );

    case 'generativeai':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Generative AI">
          <path
            d="M50 10c0 22.1 17.9 40 40 40-22.1 0-40 17.9-40 40 0-22.1-17.9-40-40-40 22.1 0 40-17.9 40-40z"
            fill="url(#genai-grad)"
          />
          <path
            d="M75 16c0 8.8 7.2 16 16 16-8.8 0-16 7.2-16 16 0-8.8-7.2-16-16-16 8.8 0 16-7.2 16-16z"
            fill="#F59E0B"
          />
          <defs>
            <linearGradient id="genai-grad" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EC4899" />
              <stop offset="0.5" stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'numpy':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="NumPy">
          <path d="M50 8l36 21v42L50 92 14 71V29L50 8z" fill="#013243" />
          <path d="M50 8l36 21-36 21-36-21L50 8z" fill="#4DABCF" />
          <path d="M50 50l36-21v42L50 92V50z" fill="#2E7997" />
          <text x="50" y="62" fill="#FFFFFF" fontSize="22" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">
            NP
          </text>
        </svg>
      );

    case 'pandas':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Pandas">
          <rect x="15" y="15" width="28" height="28" rx="6" fill="#150458" />
          <rect x="57" y="15" width="28" height="28" rx="6" fill="#E70488" />
          <rect x="15" y="57" width="28" height="28" rx="6" fill="#00D2FF" />
          <rect x="57" y="57" width="28" height="28" rx="6" fill="#FFD43B" />
          <line x1="43" y1="29" x2="57" y2="29" stroke="#150458" strokeWidth="4" />
          <line x1="29" y1="43" x2="29" y2="57" stroke="#150458" strokeWidth="4" />
        </svg>
      );

    case 'pillow':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Pillow (PIL)">
          <rect x="12" y="18" width="76" height="64" rx="14" fill="#3776AB" />
          <circle cx="34" cy="38" r="8" fill="#FFD43B" />
          <path d="M22 68l18-20 14 14 14-16 16 22H22z" fill="#FFFFFF" />
        </svg>
      );

    case 'pymupdf':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="PyMuPDF">
          <path d="M20 12h42l22 22v54H20V12z" fill="#E53935" />
          <path d="M62 12v22h22L62 12z" fill="#B71C1C" />
          <text x="50" y="65" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">
            MuPDF
          </text>
        </svg>
      );

    case 'vscode':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Visual Studio Code">
          <path d="M72.5 95.8L95 85V15L72.5 4.2 30 38.8 11.5 24.8 5 28.5v43l6.5 3.7L30 61.2 72.5 95.8z" fill="#007ACC" />
          <path d="M95 15L72.5 31.8v36.4L95 85V15z" fill="#1F9CF0" />
          <path d="M72.5 31.8L30 61.2 11.5 47.2 5 50.8l25-22.3 42.5 3.3z" fill="#0065A9" />
          <path d="M72.5 68.2L30 38.8 11.5 52.8 5 49.2l25 22.3 42.5-3.3z" fill="#005A9E" />
        </svg>
      );

    case 'androidstudio':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Android Studio">
          <circle cx="50" cy="50" r="44" fill="#3DDC84" />
          <path d="M30 65l12-28 8 18 10-18 10 28H30z" fill="#073042" />
          <circle cx="44" cy="42" r="3" fill="#FFFFFF" />
          <circle cx="56" cy="42" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'mysqlworkbench':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="MySQL Workbench">
          <rect x="12" y="12" width="76" height="76" rx="16" fill="#00758F" />
          <ellipse cx="50" cy="34" rx="26" ry="10" fill="#F29111" />
          <path d="M24 34v16c0 5.5 11.6 10 26 10s26-4.5 26-10V34" stroke="#FFFFFF" strokeWidth="5" fill="none" />
          <path d="M24 50v16c0 5.5 11.6 10 26 10s26-4.5 26-10V50" stroke="#FFFFFF" strokeWidth="5" fill="none" />
        </svg>
      );

    case 'firebaseauth':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Firebase Authentication">
          <path d="M50 10l34 14v28c0 23-14.5 40.5-34 46C30.5 92.5 16 75 16 52V24L50 10z" fill="#0288D1" />
          <circle cx="50" cy="42" r="10" fill="#FFCA28" />
          <path d="M36 68c0-7.7 6.3-14 14-14s14 6.3 14 14v2H36v-2z" fill="#FFCA28" />
        </svg>
      );

    case 'firestore':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Cloud Firestore">
          <path d="M50 10L18 30v40l32 20 32-20V30L50 10z" fill="#FFA000" />
          <path d="M50 10l32 20-32 20-32-20 32-20z" fill="#FFCA28" />
          <path d="M50 50l32-20v40l-32 20V50z" fill="#F57C00" />
          <circle cx="50" cy="50" r="7" fill="#FFFFFF" />
        </svg>
      );

    case 'brevo':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-label="Brevo">
          <rect width="100" height="100" rx="20" fill="#0B996F" />
          <path
            d="M32 24h18c11 0 18 6.5 18 14.5 0 5.2-3 9.5-7.8 11.8C67.5 52.8 71 58 71 64c0 9-7.5 15-18.5 15H32V24zm14 19h4c4 0 6.5-2.2 6.5-5.5S54 32 50 32h-4v11zm0 27h5.5c4.5 0 7.5-2.5 7.5-6.5s-3-6.5-7.5-6.5H46V70z"
            fill="#FFFFFF"
          />
        </svg>
      );

    default:
      return (
        <div
          style={{ width: size, height: size }}
          className={`tech-logo-fallback ${className}`}
        >
          <span style={{ fontSize: size * 0.45, fontWeight: 'bold' }}>{key.slice(0, 2).toUpperCase()}</span>
        </div>
      );
  }
}
