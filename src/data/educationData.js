/**
 * Education Milestone Detail Data
 * Matches the reference design specifications:
 * - 01: School Education (Karnataka Public School, Narasapura - SSLC: 96%)
 * - 02: Pre-University Education (SDC Independent PU College, Kolar - Second PUC PCMC: 95%)
 * - 03: College / Degree Education (NCET Bengaluru - B.E. CSE 2024-2028 - CGPA: 9.18)
 * - 05: Projects & Practical Learning (BhoomiSetu & 1st Prize Winner Innovate 2.0 Hackathon)
 * - 06: Goals & Future Vision (Continuous Growth & Impact - Systems Architect)
 */

export const educationData = {
  school: {
    id: "school",
    num: "01",
    stage: "SCHOOL",
    yearLabel: "2022",
    badgeLabel: "10th: 96% • 2022",
    title: "School Education",
    institution: "Karnataka Public School, Narasapura",
    qualification: "SSLC / 10th Standard",
    about: "My educational journey began at Karnataka Public School, Narsapura, where I developed a strong academic foundation and an interest in learning. This stage helped me build essential knowledge, discipline and curiosity that continue to support my academic journey.",
    highlights: [
      "Completed secondary school education.",
      "Developed foundational knowledge in mathematics and science.",
      "Built disciplined study habits.",
      "Developed an interest in technology and continuous learning."
    ],
    score: "10th — 96% • 2022",
    scoreDetails: [
      { label: "SSLC Score", value: "96%" },
      { label: "Board", value: "KSEEB (Karnataka Secondary Education Examination Board)" },
      { label: "Institution", value: "Karnataka Public School, Narasapura" }
    ],
    accentColor: "#F97316",
    accentClass: "accent-orange"
  },
  "pu-college": {
    id: "pu-college",
    num: "02",
    stage: "PU COLLEGE",
    yearLabel: "2024",
    badgeLabel: "Second PUC: 95% • 2024",
    title: "Pre-University Education",
    institution: "SDC Independent PU College, Kolar",
    qualification: "Second PUC (PCMC — Computer Science)",
    about: "During my Pre-University education at SDC Independent PU College, Kolar, I strengthened my understanding of core academic subjects and developed better analytical and problem-solving abilities. Specializing in Computer Science (PCMC) prepared me for engineering education and my journey into computer science and software development.",
    highlights: [
      "Completed Second PUC with 95% Distinction.",
      "Specialized in PCMC (Physics, Chemistry, Mathematics, Computer Science).",
      "Strengthened mathematics, computing, and analytical fundamentals.",
      "Improved logical thinking and algorithmic problem solving.",
      "Developed a stronger academic foundation for Computer Science & Engineering."
    ],
    score: "Second PUC — 95% • 2024",
    scoreDetails: [
      { label: "PUC Score", value: "95% Distinction" },
      { label: "Stream", value: "Science (PCMC — Physics, Chemistry, Mathematics, Computer Science)" },
      { label: "Institution", value: "SDC Independent PU College, Kolar" }
    ],
    accentColor: "#06B6D4",
    accentClass: "accent-cyan"
  },
  degree: {
    id: "degree",
    num: "03",
    stage: "COLLEGE",
    yearLabel: "2024–2028",
    badgeLabel: "B.E. CSE • Current CGPA: 9.18",
    title: "Bachelor of Engineering",
    institution: "Nagarjuna College of Engineering and Technology (NCET)",
    location: "Bengaluru, Karnataka",
    degree: "B.E. Computer Science and Engineering",
    academicPeriod: "2024–2028",
    currentStatus: "Third-Year Undergraduate Student",
    cgpa: "9.18",
    about: "Currently pursuing my Bachelor of Engineering in Computer Science and Engineering at Nagarjuna College of Engineering and Technology. My engineering journey has helped me explore programming, software development, data structures, artificial intelligence and modern application development. I actively work on practical projects, participate in technical activities and continuously improve my engineering skills.",
    highlights: [
      "Pursuing Computer Science and Engineering.",
      "Learning programming and software engineering concepts.",
      "Exploring Artificial Intelligence and Generative AI.",
      "Building practical academic and personal projects.",
      "Participating in hackathons and technical activities.",
      "Developing problem-solving and full-stack development skills."
    ],
    academicFocus: [
      "Data Structures and Algorithms",
      "Python and Java",
      "Web Development",
      "Artificial Intelligence and Machine Learning",
      "Database Management Systems",
      "Software Engineering"
    ],
    score: "B.E. Computer Science & Engineering — Current CGPA: 9.18",
    scoreDetails: [
      { label: "Degree", value: "B.E. Computer Science and Engineering" },
      { label: "Current CGPA", value: "9.18" },
      { label: "Academic Period", value: "2024–2028" },
      { label: "Current Status", value: "Third-Year Undergraduate Student" },
      { label: "Location", value: "Bengaluru, Karnataka, India" }
    ],
    accentColor: "#2563EB",
    accentClass: "accent-blue"
  },
  projects: {
    id: "projects",
    num: "05",
    stage: "PROJECTS",
    yearLabel: "2024–2025",
    badgeLabel: "🏆 1st Prize Winner — Innovate 2.0 Hackathon",
    title: "Projects & Practical Learning",
    institution: "BhoomiSetu & Innovate 2.0 Hackathon Winner",
    location: "Full-Stack Development & AI Systems",
    about: "My project journey is centered around transforming complex real-world challenges into high-performance software and intelligent digital solutions. From architecting BhoomiSetu — an intelligent land-record digitization platform using OCR and neural vision pipelines — to winning 1st Prize at the Innovate 2.0 Hackathon with the NCET Lost & Found platform, I focus on building resilient full-stack applications, robust backend architectures, and intelligent automation systems.",
    highlights: [
      "🏆 1st Prize Winner at Innovate 2.0 Hackathon for developing the NCET Lost and Found web platform.",
      "Architected BhoomiSetu — Flagship AI platform for land record digitization with 98.4% OCR accuracy.",
      "Engineered production full-stack systems using FastAPI, Python, React, and PostgreSQL.",
      "Built secure campus solutions featuring domain-restricted authentication and real-time alerts.",
      "Designed intelligent multi-lingual text extraction and automated confidence-validation pipelines.",
      "Experienced in rapid prototyping, team hackathons, and production deployment."
    ],
    academicFocus: [
      "FastAPI & Python Backends",
      "PaddleOCR & OpenCV",
      "React & Modern UI",
      "PostgreSQL & MySQL",
      "Firebase Auth & Firestore",
      "Intelligent Validation Pipelines"
    ],
    focusTitle: "FEATURED ARCHITECTURES & STACK",
    scoreTitle: "HACKATHON & PRODUCTION IMPACT",
    score: "1st Prize — Innovate 2.0 Hackathon • Deployed Production AI",
    scoreDetails: [
      { label: "Hackathon Award", value: "🏆 1st Prize Winner — Innovate 2.0 Hackathon" },
      { label: "Winning Project", value: "NCET Lost and Found Web Application" },
      { label: "Flagship Platform", value: "BhoomiSetu (Land Record Digitization)" },
      { label: "Engineering Scope", value: "Full-Stack Web Development, Computer Vision & AI Systems" },
      { label: "Core Technologies", value: "Python, FastAPI, React, PaddleOCR, MySQL, Firebase" }
    ],
    accentColor: "#8B5CF6",
    accentClass: "accent-purple"
  },
  vision: {
    id: "vision",
    num: "06",
    stage: "VISION",
    yearLabel: "FUTURE GOALS",
    badgeLabel: "Lifelong Learner • Systems Architect",
    title: "Goals & Future Vision",
    institution: "Continuous Growth & Impact",
    location: "Software Architecture & AI",
    about: "Committed to expanding engineering expertise, architecting robust enterprise systems, advancing in AI agents, distributed systems, and scalable cloud computing. My vision is to drive meaningful technological impact by solving complex engineering challenges and creating resilient, intelligent software solutions that empower users and businesses.",
    highlights: [
      "Architecting large-scale distributed and enterprise software systems.",
      "Pioneering generative AI and autonomous intelligent agent workflows.",
      "Continuous technical mastery of scalable cloud infrastructure and backend systems.",
      "Building high-reliability, user-centric software addressing real-world challenges.",
      "Lifelong dedication to software craftsmanship, engineering excellence, and collaborative impact."
    ],
    academicFocus: [
      "Distributed Systems & Cloud Architecture",
      "AI Agents & Autonomous Workflows",
      "High-Performance Backend Engineering",
      "System Design & Microservices",
      "Enterprise Software Architecture",
      "Applied Machine Learning & GenAI"
    ],
    focusTitle: "CORE STRATEGIC FOCUS",
    scoreTitle: "ASPIRATION & IMPACT",
    score: "Vision — High-Impact Software Engineering & AI Architect",
    scoreDetails: [
      { label: "Primary Objective", value: "Enterprise Architecture & Intelligent Systems" },
      { label: "Core Principles", value: "Continuous Learning, Scalability, High Availability" },
      { label: "Impact Target", value: "Modern Software Solutions & Autonomous Workflows" },
      { label: "Engineering Standard", value: "Robust Software Craftsmanship & Resilient Systems" }
    ],
    accentColor: "#84CC16",
    accentClass: "accent-lime"
  }
};
