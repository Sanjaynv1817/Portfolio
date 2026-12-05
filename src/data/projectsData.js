/**
 * Curated Project Showcase Data
 * Exact 4 projects as specified in requirements.
 */

import bhoomiFullImg from '../assets/bhoomisetu_full.jpg';
import ncetImg from '../assets/ncet_lostfound.jpg';

export const projectsData = [
  {
    id: 'bhoomisetu',
    num: '01',
    isFeatured: true,
    title: 'BhoomiSetu',
    fullName: 'BhoomiSetu (Intelligent Land Record Digitization and Validation System)',
    category: 'AI • OCR • WEB DEVELOPMENT',
    filterCategory: 'AI & OCR',
    badge: 'FEATURED ARCHITECTURE',
    status: 'Core OCR & Validation Engine Developed',
    statusType: 'active',
    image: bhoomiFullImg,
    description:
      'An intelligent land-record digitization and validation system designed to transform traditional land documents into structured digital records using OCR, information extraction and automated validation.',
    technologies: [
      { name: 'Python', key: 'python' },
      { name: 'Flask', key: 'flask' },
      { name: 'MySQL', key: 'mysql' },
      { name: 'PaddleOCR', key: 'paddleocr' },
      { name: 'OpenCV', key: 'opencv' },
      { name: 'PyMuPDF', key: 'pymupdf' }
    ],
    githubUrl: 'https://github.com/Sanjaynv1817',
    demoUrl: null, // Only show if valid
    details: {
      overview:
        'BhoomiSetu addresses the systemic bottleneck of paper-based land records by delivering an automated computer vision and OCR pipeline. It extracts survey numbers, owner credentials, and property boundaries, converting multi-page scanned PDF deeds into structured relational data with confidence validation.',
      problemStatement:
        'Traditional physical land records suffer from wear-and-tear, regional script variations, inconsistent layouts, and manual verification delays. Government clerks spend hours transcribing deeds, resulting in transcription errors and land disputes.',
      proposedSolution:
        'An end-to-end processing pipeline using PyMuPDF and OpenCV for image pre-processing (deskewing, binarization, noise filtering), PaddleOCR for multi-lingual text extraction, and automated cross-validation algorithms with MySQL storage.',
      keyFeatures: [
        'Multi-page PDF parsing and high-resolution document image rasterization',
        'OpenCV morphological processing: adaptive thresholding, deskewing & border removal',
        'PaddleOCR neural inference for complex regional layout text detection',
        'Automated regex and rule-based validation of survey numbers and registration IDs',
        'Structured MySQL storage schema for instant querying and deed audit trails'
      ]
    }
  },
  {
    id: 'ncet-lost-found',
    num: '02',
    isFeatured: false,
    title: 'NCET Lost & Found',
    fullName: 'NCET Lost and Found Web Application',
    category: 'WEB APPLICATION • 1ST PRIZE HACKATHON',
    filterCategory: 'Web Application',
    badge: '🏆 1ST PRIZE • INNOVATE 2.0 HACKATHON',
    status: '🏆 1st Prize Winner — Innovate 2.0 Hackathon',
    statusType: 'stable',
    image: ncetImg,
    description:
      'Winner of 1st Prize at Innovate 2.0 Hackathon. A secure Lost and Found web application designed for campus students and faculty to quickly report, match, and recover lost belongings.',
    technologies: [
      { name: 'HTML5', key: 'html5' },
      { name: 'CSS3', key: 'css3' },
      { name: 'JavaScript', key: 'javascript' },
      { name: 'Firebase Auth', key: 'firebaseauth' },
      { name: 'Firestore', key: 'firestore' },
      { name: 'Supabase', key: 'supabase' },
      { name: 'Brevo', key: 'brevo' }
    ],
    githubUrl: 'https://github.com/Sanjaynv1817',
    demoUrl: null,
    details: {
      overview:
        'Awarded 1st Prize at the Innovate 2.0 college hackathon, NCET Lost and Found streamlines the discovery and claiming process of misplaced items across academic blocks, laboratories, and cafeteria zones.',
      problemStatement:
        'Students and faculty frequently lose essential items on campus. Notice boards and manual inquiry desks are slow, disorganized, and lack privacy verification when items are claimed.',
      proposedSolution:
        'A responsive web application with authenticated college student profiles, category-based item listings with photo uploads, real-time Firestore synchronization, and automated email claiming notifications via Brevo.',
      keyFeatures: [
        '🏆 Awarded 1st Prize at Innovate 2.0 Hackathon for outstanding utility & execution',
        'Secure student authentication with domain-restricted login verification',
        'Categorized listing feeds: Electronics, ID Cards, Keys, Documents & Accessories',
        'Real-time Firestore database synchronization for instant listing discovery',
        'Automated email notification triggers using Brevo API on potential item matches',
        'Owner verification workflow to prevent fraudulent item claiming'
      ]
    }
  },
  {
    id: 'wifi-shopping-guide',
    num: '03',
    isFeatured: false,
    title: 'Wi-Fi Shopping Guide',
    fullName: 'Wi-Fi Shopping Guide (Indoor Navigation System)',
    category: 'PYTHON • INDOOR NAVIGATION',
    filterCategory: 'Spatial Navigation',
    badge: 'RESEARCH PROTOTYPE',
    status: 'Research Prototype / Simulation',
    statusType: 'prototype',
    image: null,
    description:
      'A prototype indoor shopping navigation system designed to help users locate products and navigate shopping environments using a digital interface.',
    technologies: [
      { name: 'Python', key: 'python' },
      { name: 'Flask', key: 'flask' },
      { name: 'MySQL', key: 'mysql' },
      { name: 'Tkinter', key: 'tkinter' }
    ],
    githubUrl: 'https://github.com/Sanjaynv1817',
    demoUrl: null,
    details: {
      overview:
        'A prototype indoor positioning and shopping assistance platform that investigates signal propagation models to guide shoppers directly to shelf locations inside multi-aisle superstores.',
      problemStatement:
        'GPS signals attenuate drastically inside reinforced concrete commercial buildings. Shoppers waste time wandering through large retail stores trying to locate specific item categories.',
      proposedSolution:
        'A hybrid navigation model utilizing mock Wi-Fi access point RSSI (Received Signal Strength Indicator) trilateration and graph-based shortest path routing (Dijkstra algorithm) connected to a store inventory database.',
      keyFeatures: [
        'Indoor retail floor plan grid graph modeling with aisle coordinates',
        'Simulated Wi-Fi beacon signal attenuation and trilateration positioning',
        'Shortest path navigation calculations between shopper location and target shelf',
        'Interactive desktop interface built with Python Tkinter and Flask backend endpoints',
        'MySQL database relational schema mapping product SKUs to aisle numbers'
      ]
    }
  },
  {
    id: 'restaurant-inventory',
    num: '04',
    isFeatured: false,
    title: 'Restaurant Costing & Inventory',
    fullName: 'Restaurant Costing & Inventory Management System',
    category: 'SOFTWARE DEVELOPMENT • DATABASE MANAGEMENT',
    filterCategory: 'Database Systems',
    badge: 'ENTERPRISE DESKTOP SYSTEM',
    status: 'Desktop Management Application',
    statusType: 'stable',
    image: null,
    description:
      'A software project focused on managing restaurant costing and inventory operations using database-driven application functionality.',
    technologies: [
      { name: 'Python', key: 'python' },
      { name: 'MySQL', key: 'mysql' }
    ],
    githubUrl: 'https://github.com/Sanjaynv1817',
    demoUrl: null,
    details: {
      overview:
        'A database-driven application engineered for commercial food service operators to track raw ingredient stock levels, compute recipe food costs, and prevent inventory spoilage.',
      problemStatement:
        'Independent restaurants frequently suffer margin losses due to unmonitored ingredient waste, volatile supplier pricing, and lack of real-time inventory deduction when meals are ordered.',
      proposedSolution:
        'A robust Python and MySQL application that links bills-of-materials (recipes) to raw inventory stocks, automatically deducting grams/units per dish sold and calculating profit margins.',
      keyFeatures: [
        'Automated recipe costing engine computing cost-of-goods-sold (COGS) per portion',
        'Low-stock threshold triggers and automatic re-order warning indicators',
        'Relational MySQL schema tracking batch purchases, suppliers, and unit prices',
        'Waste logging and variance reporting between theoretical vs actual inventory',
        'Clean desktop operator interface for rapid daily inventory stocktakes'
      ]
    }
  }
];
