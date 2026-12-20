/* =========================================================
   DHRUV ALATI — CENTRALIZED PORTFOLIO DATA
   Edit values here to permanently update your entire site.
   ========================================================= */

export const PERSONAL_INFO = {
  name: 'Dhruv Alati',
  heroHeadingPrefix: "HELLO, I'M",
  heroHeadingName: 'DHRUV ALATI.',
  subtitle: 'Aspiring AI/ML Developer | Software Developer | Technology Enthusiast',
  heroDescription:
    "I'm a Computer Science student specializing in Artificial Intelligence and Machine Learning. I enjoy building intelligent applications, exploring emerging technologies and transforming ideas into practical solutions.",
  email: 'dhruv.alati@gmail.com',
  phone: '+91 9014460382',
  phoneHref: 'tel:+919014460382',
  linkedin: 'https://www.linkedin.com/in/dhruv-alati-344b11403/',
  github: 'https://github.com/dhruvalati-creator',
  location: 'Hyderabad, India',
  institution: 'Anurag University',
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Computer Science and Engineering – Artificial Intelligence and Machine Learning',
  themeName: 'NEON AURORA — DIGITAL DIMENSION',
  // To add your photo: put your image inside public/ (e.g. public/profile.jpg) and set '/profile.jpg'
  profileImage: '',
  // To enable direct PDF download: place your PDF at public/resume.pdf and set '/resume.pdf'
  resumeUrl: '',
  resumeFileName: 'Dhruv_Alati_Resume.pdf',
};

export const HOME_HIGHLIGHTS = [
  {
    code: '01',
    title: 'AI & Machine Learning',
    description:
      'Exploring core AI, machine learning, and NLP fundamentals to build intelligent, data-driven solutions.',
    accent: '#00F5FF',
    icon: 'brain',
  },
  {
    code: '02',
    title: 'Software Development',
    description:
      'Developing structured Python, Flask, and web applications with clean architecture and responsive design.',
    accent: '#B380FF',
    icon: 'code',
  },
  {
    code: '03',
    title: 'Problem Solving',
    description:
      'Applying data structures, algorithmic thinking, and logical analysis to break down complex challenges.',
    accent: '#7CFFB2',
    icon: 'compass',
  },
  {
    code: '04',
    title: 'Building Practical Projects',
    description:
      'Turning creative ideas into working tools for academic auditing, sentiment insights, and task automation.',
    accent: '#FF70C2',
    icon: 'layers',
  },
];

export const ABOUT_DATA = {
  introParagraphs: [
    "I'm Dhruv Alati, a Bachelor of Technology (B.Tech) student in Computer Science and Engineering specializing in Artificial Intelligence and Machine Learning at Anurag University.",
    "I have a strong interest in Artificial Intelligence, Machine Learning, Python, software development, and modern web development. I enjoy exploring emerging technologies, experimenting with new tools, and learning how intelligent systems can solve everyday challenges.",
    'Driven by problem solving and technology innovation, I focus on turning concepts into practical, well-structured software projects while continuously strengthening my computer science fundamentals.',
  ],
  interests: [
    'Artificial Intelligence & Applied NLP',
    'Machine Learning Fundamentals',
    'Python & Backend Web Development (Flask)',
    'Frontend Interfaces & Interactive Web Experiences',
    'Data Structures & Problem Solving',
    'Intelligent Automation & AI Developer Tools',
  ],
  learningJourney:
    'Through my B.Tech program in CSE (AI & ML) at Anurag University, I am building foundations in C, Python, JavaScript, SQL, web technologies, data structures, and core AI/ML/NLP concepts — pairing coursework with hands-on software projects.',
  developmentGoals:
    'To grow as an AI/ML and software developer by contributing to impactful real-world projects, collaborating with experienced engineers through internships and hackathons, and continuously deepening my understanding of intelligent systems.',
  projectApproach:
    'I approach every project by first understanding the real problem clearly, breaking it into structured components, choosing straightforward tools that fit the task, iterating through working prototypes, and refining usability and accuracy step by step.',
};

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All', accent: '#00F5FF' },
  { id: 'programming', label: 'Programming', accent: '#B380FF' },
  { id: 'frontend', label: 'Frontend', accent: '#00F5FF' },
  { id: 'backend', label: 'Backend', accent: '#7CFFB2' },
  { id: 'database', label: 'Database', accent: '#FF70C2' },
  { id: 'tools', label: 'Tools', accent: '#DDE5F0' },
  { id: 'concepts', label: 'Concepts', accent: '#7CFFB2' },
];

// No invented proficiency percentages or exaggerated expertise labels.
export const SKILLS = [
  // Programming
  {
    name: 'Python',
    category: 'programming',
    tag: 'AI, NLP & Application Development',
    accent: '#B380FF',
    icon: 'terminal',
    summary: 'Core language used for AI/ML projects, NLP workflows, Flask backends, and automation scripts.',
  },
  {
    name: 'C',
    category: 'programming',
    tag: 'Programming Fundamentals',
    accent: '#B380FF',
    icon: 'cpu',
    summary: 'Used for learning core programming concepts, memory basics, and structured problem solving.',
  },
  {
    name: 'JavaScript',
    category: 'programming',
    tag: 'Interactive Web Logic',
    accent: '#B380FF',
    icon: 'braces',
    summary: 'Powers interactive client-side behaviors, dynamic interfaces, and modern web applications.',
  },
  // Frontend
  {
    name: 'HTML',
    category: 'frontend',
    tag: 'Semantic Web Markup',
    accent: '#00F5FF',
    icon: 'code',
    summary: 'Structuring accessible, clean, and well-organized web pages.',
  },
  {
    name: 'CSS',
    category: 'frontend',
    tag: 'Layout & Visual Styling',
    accent: '#00F5FF',
    icon: 'palette',
    summary: 'Responsive layouts, custom visual systems, glassmorphism, and smooth interface styling.',
  },
  {
    name: 'Bootstrap',
    category: 'frontend',
    tag: 'Responsive Grid Framework',
    accent: '#00F5FF',
    icon: 'layout',
    summary: 'Building clean, responsive page layouts and UI components efficiently.',
  },
  // Backend
  {
    name: 'Flask',
    category: 'backend',
    tag: 'Python Web Microframework',
    accent: '#7CFFB2',
    icon: 'server',
    summary: 'Connecting Python logic and AI/NLP modules with lightweight web interfaces and routes.',
  },
  // Database
  {
    name: 'SQL',
    category: 'database',
    tag: 'Relational Database Querying',
    accent: '#FF70C2',
    icon: 'database',
    summary: 'Working with structured relational tables, queries, and organized application data.',
  },
  // Tools
  {
    name: 'Git',
    category: 'tools',
    tag: 'Version Control',
    accent: '#DDE5F0',
    icon: 'gitBranch',
    summary: 'Tracking source changes, organizing commits, and managing project revisions.',
  },
  {
    name: 'GitHub',
    category: 'tools',
    tag: 'Repository Hosting',
    accent: '#DDE5F0',
    icon: 'github',
    summary: 'Hosting repositories, documenting projects, and deploying applications through Vercel.',
  },
  {
    name: 'VS Code',
    category: 'tools',
    tag: 'Development Environment',
    accent: '#DDE5F0',
    icon: 'appWindow',
    summary: 'Primary editor for Python, web development, debugging, and project management.',
  },
  {
    name: 'AI Development Tools',
    category: 'tools',
    tag: 'Modern Workflow Support',
    accent: '#7CFFB2',
    icon: 'sparkles',
    summary: 'Using modern AI coding and exploration tools to learn faster and streamline prototyping.',
  },
  // Concepts
  {
    name: 'Data Structures',
    category: 'concepts',
    tag: 'Core CS Concept',
    accent: '#7CFFB2',
    icon: 'network',
    summary: 'Understanding foundational structures for organizing data and solving problems logically.',
  },
  {
    name: 'Artificial Intelligence Fundamentals',
    category: 'concepts',
    tag: 'Core AI Concept',
    accent: '#00F5FF',
    icon: 'brain',
    summary: 'Foundational concepts of intelligent agents, reasoning, and practical AI applications.',
  },
  {
    name: 'Machine Learning Fundamentals',
    category: 'concepts',
    tag: 'Core ML Concept',
    accent: '#B380FF',
    icon: 'activity',
    summary: 'Core concepts of data preparation, pattern discovery, prediction workflows, and evaluation.',
  },
  {
    name: 'Natural Language Processing Fundamentals',
    category: 'concepts',
    tag: 'Core NLP Concept',
    accent: '#FF70C2',
    icon: 'fileText',
    summary: 'Working with text analysis concepts such as sentiment analysis and document auditing.',
  },
];

export const PROJECTS = [
  {
    id: 'employee-burnout-predictor',
    number: '01',
    title: 'EMPLOYEE BURNOUT PREDICTOR',
    category: 'AI / SENTIMENT INTELLIGENCE',
    status: 'Featured Project',
    tagline: 'AI-based sentiment and workload analysis for proactive burnout risk monitoring.',
    description:
      'An AI-based employee burnout prediction system designed to analyze employee sentiment and work-related information to identify potential burnout risks.',
    overview:
      'Built to explore how natural language processing and predictive analytics can assist workplace well-being review. The application brings together sentiment inspection, work-related inputs, risk scoring, and an HR-focused monitoring dashboard.',
    features: [
      'Employee burnout risk prediction',
      'Sentiment analysis',
      'Employee risk scoring',
      'Workload insights',
      'HR monitoring dashboard',
    ],
    tech: ['Python', 'NLP', 'AI', 'Flask', 'Streamlit'],
    primaryAccent: '#8B35FF',
    secondaryAccent: '#00F5FF',
    visualType: 'dashboard',
    githubUrl: '', // Add your GitHub repo URL here
    demoUrl: '', // Add your Live Demo URL here
    previewImage: '', // Optional: e.g. '/projects/burnout.png'
    isEditablePlaceholder: false,
  },
  {
    id: 'question-paper-quality-auditor',
    number: '02',
    title: 'QUESTION PAPER QUALITY AUDITOR',
    category: 'NLP / DOCUMENT VERIFICATION',
    status: 'Featured Project',
    tagline: 'Intelligent exam paper inspection system catching quality issues before submission.',
    description:
      'An intelligent system designed to analyze examination question papers and identify errors before final submission.',
    overview:
      'Designed around real academic quality-assurance requirements. The system inspects structured question papers to verify total marks, spot duplicate questions, check numbering continuity, evaluate syllabus coverage, map Course Outcomes, analyze Bloom’s Taxonomy levels, and generate automated audit reports.',
    features: [
      'Total marks verification',
      'Duplicate question detection',
      'Question numbering validation',
      'Syllabus coverage analysis',
      'Course Outcome mapping',
      "Bloom's Taxonomy analysis",
      'Automated audit reports',
    ],
    tech: ['Python', 'AI', 'NLP', 'Web Development'],
    primaryAccent: '#00F5FF',
    secondaryAccent: '#FF3CAC',
    visualType: 'auditor',
    githubUrl: '', // Add your GitHub repo URL here
    demoUrl: '', // Add your Live Demo URL here
    previewImage: '', // Optional: e.g. '/projects/auditor.png'
    isEditablePlaceholder: false,
  },
  {
    id: 'personal-ai-laptop-assistant',
    number: '03',
    title: 'PERSONAL AI LAPTOP ASSISTANT',
    category: 'AI / AUTOMATION ASSISTANT',
    status: 'In Development',
    tagline: 'Voice and text AI assistant designed to help automate computer-related tasks.',
    description:
      'A personal AI assistant project designed to provide intelligent assistance and help automate computer-related tasks through voice and text commands.',
    overview:
      'An ongoing exploration in connecting Python scripts with the OpenAI API and local automation workflows. Capabilities are being built incrementally as features are implemented and tested.',
    features: [
      'AI-powered interaction',
      'Voice and text command support as implemented',
      'Computer task automation as implemented',
      'Personal assistant functionality',
    ],
    tech: ['Python', 'OpenAI API', 'Automation'],
    primaryAccent: '#7CFFB2',
    secondaryAccent: '#00F5FF',
    visualType: 'assistant',
    githubUrl: '', // Add your GitHub repo URL here
    demoUrl: '', // Add your Live Demo URL here
    previewImage: '', // Optional: e.g. '/projects/assistant.png'
    isEditablePlaceholder: false,
  },
  {
    id: 'additional-project',
    number: '04',
    title: 'ADDITIONAL PROJECT',
    category: 'EDITABLE PROJECT SLOT',
    status: 'Placeholder — Editable',
    tagline: 'Reserved slot ready for your next software or AI/ML project details.',
    description:
      'This editable project card is intentionally left blank so you can fill in your real project name, description, features, technologies, links, and preview image anytime.',
    overview:
      'Use the "Customize Slot" editor on this card (saved locally in your browser for preview) or edit the 4th entry inside src/data/portfolioData.js to permanently publish your next project.',
    features: [
      'Editable project name & description',
      'Editable feature list',
      'Editable technology badges',
      'Editable GitHub & Live Demo links',
      'Editable preview image path',
    ],
    tech: ['Editable'],
    primaryAccent: '#FF3CAC',
    secondaryAccent: '#8B35FF',
    visualType: 'editable',
    githubUrl: '',
    demoUrl: '',
    previewImage: '',
    isEditablePlaceholder: true,
  },
];

// No invented CGPA, grades, dates, or academic awards.
export const EDUCATION = [
  {
    id: 'anurag-btech',
    phase: 'UNDERGRADUATE DEGREE',
    degree: 'Bachelor of Technology (B.Tech)',
    branch: 'Computer Science and Engineering – Artificial Intelligence and Machine Learning',
    institution: 'Anurag University',
    status: 'In Progress',
    highlights: [
      'Specializing in Artificial Intelligence and Machine Learning within Computer Science and Engineering.',
      'Building practical foundations across Python, C, JavaScript, web development, SQL, and core CS concepts.',
      'Applying classroom learning to real-world project prototypes in AI, NLP, and automation.',
    ],
    accent: '#00F5FF',
  },
];

// Editable Experience & Activities entries — strictly neutral; fill in your exact verified details.
export const EXPERIENCE_CATEGORIES = [
  'All',
  'Internship',
  'Hackathon',
  'Technical Event',
  'Team Project',
  'Volunteering',
  'Workshop',
];

export const INITIAL_EXPERIENCES = [
  {
    id: 'inamigos-foundation',
    type: 'Internship',
    title: 'InAmigos Foundation — Internship / Program Participation',
    organization: 'InAmigos Foundation',
    period: 'Add Dates Here',
    status: 'Details Pending',
    summary:
      'Placeholder entry for your InAmigos Foundation internship or program participation. Replace this text with your exact role, dates, activities, and learnings.',
    tags: ['Editable Entry', 'Verify Details'],
    accent: '#7CFFB2',
    isPlaceholder: true,
  },
];

// No fake certificates. Empty by default — user can add via UI (localStorage) or src/data/portfolioData.js.
export const INITIAL_CERTIFICATIONS = [];

// No fake achievements or awards. Empty by default — user can add via UI or src/data/portfolioData.js.
export const ACHIEVEMENT_CATEGORIES = [
  'All',
  'Hackathon',
  'Project',
  'Competition',
  'Academic',
  'Award',
];

export const INITIAL_ACHIEVEMENTS = [];

export const NAV_ITEMS = [
  { path: '/', label: 'Home', shortLabel: 'Home', description: 'Cinematic overview & highlights' },
  { path: '/about', label: 'About Me', shortLabel: 'About', description: 'Background, interests & goals' },
  { path: '/skills', label: 'Skills', shortLabel: 'Skills', description: 'Technologies & CS concepts' },
  { path: '/projects', label: 'Projects', shortLabel: 'Projects', description: 'AI, NLP & software builds' },
  { path: '/experience', label: 'Experience', shortLabel: 'Experience', description: 'Internships & activities' },
  { path: '/education', label: 'Education', shortLabel: 'Education', description: 'Anurag University B.Tech' },
  { path: '/certifications', label: 'Certifications', shortLabel: 'Certs', description: 'Verified credentials & courses' },
  { path: '/achievements', label: 'Achievements', shortLabel: 'Awards', description: 'Hackathons & accomplishments' },
  { path: '/resume', label: 'Resume', shortLabel: 'Resume', description: 'Preview, print & download' },
  { path: '/contact', label: 'Contact', shortLabel: 'Contact', description: 'Get in touch & social links' },
];
