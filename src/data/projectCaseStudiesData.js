/**
 * Concise Project Roadmap & Presentation Data
 * Matches the Pinterest Reference Concept (Roadmap Development Phases)
 * Designed for clean, elegant, unscrollable single-page display.
 */

import bhoomiFullImg from '../assets/bhoomisetu_full.jpg';
import ncetImg from '../assets/ncet_lostfound.jpg';

export const projectCaseStudies = {
  'bhoomisetu': {
    id: 'bhoomisetu',
    slugs: ['bhoomisetu', 'bhoomi-setu', 'bhoomi'],
    num: '01',
    title: 'BhoomiSetu',
    fullName: 'BhoomiSetu — Land Record Digitization',
    roadmapTitle: 'Roadmap Development Phases',
    tagline: 'Three critical stages that transform ideas into actionable project plans',
    category: 'AI • Computer Vision • Document Digitization',
    filterCategory: 'AI & OCR',
    badge: 'FEATURED ARCHITECTURE',
    status: 'Core OCR & Validation Engine Developed',
    year: '2025 – 2026',
    role: 'Full Stack & AI Engineer',
    githubUrl: 'https://github.com/Sanjaynv1817',
    demoUrl: null,
    heroImage: bhoomiFullImg,
    previewId: 'bhoomisetu',
    technologies: [
      { name: 'Python', key: 'python' },
      { name: 'PaddleOCR', key: 'paddleocr' },
      { name: 'OpenCV', key: 'opencv' },
      { name: 'PyMuPDF', key: 'pymupdf' },
      { name: 'MySQL', key: 'mysql' },
      { name: 'Python Flask', key: 'flask' }
    ],
    // 3 Roadmap Phases directly matching the Pinterest Slide layout
    phases: [
      {
        phaseNum: '01',
        phaseName: 'Discovery & Vision Phase',
        title: 'Document Ingestion & Preprocessing',
        desc: 'High-resolution 300 DPI rasterization with PyMuPDF, followed by OpenCV automated rotational deskewing, Otsu adaptive thresholding, and border noise cleanup.',
        icon: 'Search',
        isAbove: false,
        accent: '#D97706',
        tech: 'PyMuPDF • OpenCV'
      },
      {
        phaseNum: '02',
        phaseName: 'Planning & Neural Phase',
        title: 'Deep Learning Text Extraction',
        desc: 'PaddleOCR DBNet text detection and CRNN sequence recognition across complex multi-lingual document structures with localized bounding boxes.',
        icon: 'Cpu',
        isAbove: true,
        accent: '#2563EB',
        tech: 'PaddleOCR • DBNet'
      },
      {
        phaseNum: '03',
        phaseName: 'Execution & Impact Phase',
        title: 'Rule Engine & Relational Schema',
        desc: 'Automated regex parsing of survey numbers, deed dates, and parcel extents with cross-validation against structured MySQL land registries.',
        icon: 'Database',
        isAbove: false,
        accent: '#10B981',
        tech: 'MySQL • Flask API'
      }
    ]
  },

  'ncet-lost-and-found': {
    id: 'ncet-lost-and-found',
    slugs: ['ncet-lost-and-found', 'ncet-lost-found', 'lost-and-found'],
    num: '02',
    title: 'NCET Lost & Found',
    fullName: 'NCET Lost & Found Web Application',
    roadmapTitle: 'Roadmap Development Phases',
    tagline: 'Three critical stages that transform ideas into actionable project plans',
    category: 'Web Application • Campus Utility',
    filterCategory: 'Web Application',
    badge: '🏆 1ST PRIZE • INNOVATE 2.0 HACKATHON',
    status: '🏆 1st Prize Winner — Innovate 2.0 Hackathon',
    year: '2025',
    role: 'Lead Full Stack Developer',
    githubUrl: 'https://github.com/Sanjaynv1817',
    demoUrl: null,
    heroImage: ncetImg,
    previewId: 'ncet-lost-found',
    technologies: [
      { name: 'JavaScript', key: 'javascript' },
      { name: 'Firebase Auth', key: 'firebaseauth' },
      { name: 'Firestore', key: 'firestore' },
      { name: 'Supabase', key: 'supabase' },
      { name: 'Brevo', key: 'brevo' },
      { name: 'HTML5 / CSS3', key: 'html5' }
    ],
    phases: [
      {
        phaseNum: '01',
        phaseName: 'Discovery & Scoping Phase',
        title: 'Campus Need & Student Authentication',
        desc: 'Scoped campus belonging recovery at Innovate 2.0 Hackathon; engineered institutional student authentication with Firebase Auth to secure community access.',
        icon: 'Search',
        isAbove: false,
        accent: '#D97706',
        tech: 'Firebase Auth • Security'
      },
      {
        phaseNum: '02',
        phaseName: 'Architecture & Real-Time Phase',
        title: 'Firestore Sync & Media Storage',
        desc: 'Constructed real-time WebSocket item feeds using Cloud Firestore snapshot listeners, paired with Supabase cloud object buckets for student photo uploads.',
        icon: 'Layers',
        isAbove: true,
        accent: '#2563EB',
        tech: 'Cloud Firestore • Supabase'
      },
      {
        phaseNum: '03',
        phaseName: 'Execution & Hackathon Win Phase',
        title: 'Brevo Alerts & 1st Prize Recognition',
        desc: 'Automated transactional email notifications via Brevo API and ownership verification workflow; awarded 1st Prize overall at Innovate 2.0 Hackathon.',
        icon: 'Trophy',
        isAbove: false,
        accent: '#10B981',
        tech: 'Brevo API • 🏆 1st Prize'
      }
    ]
  },

  'wifi-shopping-guide': {
    id: 'wifi-shopping-guide',
    slugs: ['wifi-shopping-guide', 'wifi-shopping', 'indoor-navigation'],
    num: '03',
    title: 'Wi-Fi Shopping Guide',
    fullName: 'Wi-Fi Shopping Guide (Indoor Navigation)',
    roadmapTitle: 'Roadmap Development Phases',
    tagline: 'Three critical stages that transform ideas into actionable project plans',
    category: 'Spatial Computing • Indoor Positioning',
    filterCategory: 'Spatial Navigation',
    badge: 'RESEARCH PROTOTYPE',
    status: 'Research Prototype / Simulation',
    year: '2024 – 2025',
    role: 'Algorithm & Systems Developer',
    githubUrl: 'https://github.com/Sanjaynv1817',
    demoUrl: null,
    heroImage: null,
    previewId: 'wifi-shopping-guide',
    technologies: [
      { name: 'Python', key: 'python' },
      { name: 'Python Flask', key: 'flask' },
      { name: 'MySQL', key: 'mysql' },
      { name: 'Tkinter', key: 'tkinter' }
    ],
    phases: [
      {
        phaseNum: '01',
        phaseName: 'RF Propagation Phase',
        title: 'Log-Distance Path Loss Modeling',
        desc: 'Formulated mathematical radio signal propagation models to convert access point RSSI measurements into estimated radial distances in meters.',
        icon: 'Compass',
        isAbove: false,
        accent: '#D97706',
        tech: 'Python • RF Physics'
      },
      {
        phaseNum: '02',
        phaseName: 'Geometric Solver Phase',
        title: 'Least-Squares Trilateration',
        desc: 'Engineered non-linear circle intersection algorithms to resolve user 2D coordinates from 3+ access points with moving average noise filters.',
        icon: 'Cpu',
        isAbove: true,
        accent: '#2563EB',
        tech: 'NumPy • Circle Solvers'
      },
      {
        phaseNum: '03',
        phaseName: 'Graph Navigation Phase',
        title: 'Dijkstra Aisle Routing & Inventory',
        desc: 'Represented retail walkways as a weighted graph, running Dijkstra shortest-path calculations to navigate shoppers around shelves to product SKUs.',
        icon: 'Layers',
        isAbove: false,
        accent: '#10B981',
        tech: 'Dijkstra Graph • Tkinter'
      }
    ]
  },

  'restaurant-inventory': {
    id: 'restaurant-inventory',
    slugs: ['restaurant-inventory', 'restaurant-costing', 'inventory-management'],
    num: '04',
    title: 'Restaurant Costing & Inventory',
    fullName: 'Restaurant Costing & Inventory Management',
    roadmapTitle: 'Roadmap Development Phases',
    tagline: 'Three critical stages that transform ideas into actionable project plans',
    category: 'Enterprise Software • Relational Databases',
    filterCategory: 'Database Systems',
    badge: 'ENTERPRISE DESKTOP SYSTEM',
    status: 'Desktop Management Application',
    year: '2024',
    role: 'Backend & Database Engineer',
    githubUrl: 'https://github.com/Sanjaynv1817',
    demoUrl: null,
    heroImage: null,
    previewId: 'restaurant-inventory',
    technologies: [
      { name: 'Python', key: 'python' },
      { name: 'MySQL', key: 'mysql' }
    ],
    phases: [
      {
        phaseNum: '01',
        phaseName: 'Recipe Engineering Phase',
        title: 'Bill-of-Materials & Plate Costing',
        desc: 'Deconstructs menu dishes into gram-level ingredient lines, computing weighted-average dish food cost and recommended menu profit margins.',
        icon: 'Layers',
        isAbove: false,
        accent: '#D97706',
        tech: 'Python • Recipe BOM'
      },
      {
        phaseNum: '02',
        phaseName: 'Transaction Integrity Phase',
        title: 'Atomic Real-Time Stock Depletion',
        desc: 'Executes ACID-compliant MySQL transaction scripts that deduct proportional raw ingredient quantities instantly whenever customer orders log.',
        icon: 'Database',
        isAbove: true,
        accent: '#2563EB',
        tech: 'MySQL 3NF • Transactions'
      },
      {
        phaseNum: '03',
        phaseName: 'Thresholds & Auditing Phase',
        title: 'Automated Re-order & Spoilage Audits',
        desc: 'Monitors minimum stock safety thresholds to trigger re-order warnings and reconciles theoretical usage against physical counts.',
        icon: 'AlertTriangle',
        isAbove: false,
        accent: '#10B981',
        tech: 'MySQL Triggers • Audits'
      }
    ]
  }
};

/**
 * Helper to retrieve a case study by ID or slug.
 */
export function getProjectCaseStudy(identifier) {
  if (!identifier) return projectCaseStudies['bhoomisetu'];
  const cleanId = String(identifier).toLowerCase().trim().replace(/^#\/?/, '').replace(/^projects\//, '');

  if (projectCaseStudies[cleanId]) {
    return projectCaseStudies[cleanId];
  }

  for (const key of Object.keys(projectCaseStudies)) {
    const study = projectCaseStudies[key];
    if (study.slugs && study.slugs.includes(cleanId)) {
      return study;
    }
  }

  if (cleanId.includes('bhoomi')) return projectCaseStudies['bhoomisetu'];
  if (cleanId.includes('lost') || cleanId.includes('ncet')) return projectCaseStudies['ncet-lost-and-found'];
  if (cleanId.includes('wifi') || cleanId.includes('shopping')) return projectCaseStudies['wifi-shopping-guide'];
  if (cleanId.includes('restaurant') || cleanId.includes('inventory')) return projectCaseStudies['restaurant-inventory'];

  return projectCaseStudies['bhoomisetu'];
}

export const projectOrder = [
  'bhoomisetu',
  'ncet-lost-and-found',
  'wifi-shopping-guide',
  'restaurant-inventory'
];
