export const COLORS = {
  bg: '#0a0a0f',
  bgCard: '#111118',
  bgCardBorder: '#1e1e2e',
  accent: '#fefce8',        // yellow-200
  accentDim: 'rgba(254,252,232,0.15)',
  accentBorder: 'rgba(254,252,232,0.2)',
  white: '#ffffff',
  slate300: '#cbd5e1',
  slate400: '#94a3b8',
  slate500: '#64748b',
  slate600: '#475569',
  slate800: '#1e293b',
  slate900: '#0f172a',
  slate950: '#020617',
};

export const PROFILE = {
  name: 'Sumit Dhole',
  firstName: 'Sumit',
  lastName: 'Dhole',
  tagline: 'MERN & PERN Stack Developer',
  bio: 'I specialize in building full-stack applications with a focus on performance and clean architecture. Expert in scaling databases with PostgreSQL and Prisma, while delivering pixel-perfect UIs.',
  isAvailableForHire: true,
  availabilityText: 'Available for Hire',
  githubUrl: 'https://github.com/sumitdhole8474-a11y',
  linkedinUrl: 'https://linkedin.com/in/sumitdhole84',
  instagramUrl: 'https://instagram.com/sumitdhole8474',
  email: 'sumitdhole8474@gmail.com',
  phone: '+91 8459073887',
  location: 'Amravati, Maharashtra, India',
};

export const ABOUT = {
  bio1: 'I am Sumit Dhole, a Computer Science & Engineering student at G.H. Raisoni University. I specialize in crafting high-performance digital solutions using the MERN and PERN stack.',
  bio2: 'My journey includes professional training at Technook (Bangalore) where I honed my skills in UI/UX and Frontend development. I bridge the gap between complex backend logic and pixel-perfect user interfaces.',
  experience: [
    {
      company: 'Technook (Bangalore)',
      role: 'Frontend Developer Intern',
      period: 'June 2024',
      description: [
        'Led UI/UX development for web applications',
        'Mastered HTML, CSS, and Modern JavaScript',
      ],
    },
  ],
  education: [
    {
      degree: 'B.Tech in CSE',
      institution: 'G.H. Raisoni University, Amravati',
      period: '2022 – 2026',
      grade: '8.8 CGPA',
    },
    {
      degree: 'XII (HSC)',
      institution: 'Bhikamchand Khandelwal Junior College',
      period: '2020 – 2022',
      grade: '81%',
    },
  ],
  certifications: [
    { title: 'Backend Certification', issuer: 'CCIT Institute | Java & SQL' },
    { title: 'Full Stack React/Node', issuer: 'RINEX (Nagpur)' },
  ],
};

export const PROJECTS = [
  {
    id: '1',
    title: 'AI Based Mock Interview Application',
    description:
      'Research-based application providing AI-generated performance feedback. Features AI-generated questions based on job descriptions and experience levels using Gemini AI.',
    tech: ['Next.js', 'Gemini AI', 'PostgreSQL', 'Clerk', 'Tailwind CSS'],
    githubUrl: 'https://github.com/sumitdhole8474-a11y',
    liveUrl: null,
    featured: true,
    emoji: '🤖',
  },
  {
    id: '2',
    title: 'College Database Management System',
    description:
      'Full-stack system for managing student data, academic performances, and records using Java and MySQL with a clean web interface.',
    tech: ['Java', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/sumitdhole8474-a11y',
    liveUrl: null,
    featured: false,
    emoji: '🎓',
  },
];

export const SKILLS = [
  {
    category: 'Full-Stack Development',
    description: 'End-to-end development with modern frameworks and performance-optimized architectures.',
    color: '#60a5fa',
    bgColor: 'rgba(96,165,250,0.1)',
    emoji: '⚡',
    skills: [
      { name: 'Next.js 14+', description: 'App Router, Server Actions, Optimized Rendering' },
      { name: 'React 18+', description: 'Concurrent Features, Hooks, State Management' },
      { name: 'TypeScript', description: 'Type Safety, Advanced Patterns' },
      { name: 'Node.js', description: 'Runtime, Performance Optimization' },
    ],
  },
  {
    category: 'Backend & Databases',
    description: 'Scalable server architecture with modern ORMs and database solutions.',
    color: '#c084fc',
    bgColor: 'rgba(192,132,252,0.1)',
    emoji: '🗄️',
    skills: [
      { name: 'Express.js', description: 'REST/GraphQL APIs, Middleware' },
      { name: 'Prisma ORM', description: 'Type-safe Database Access' },
      { name: 'PostgreSQL', description: 'Relational Database Management' },
      { name: 'MongoDB', description: 'NoSQL Document Database' },
    ],
  },
  {
    category: 'DevOps & Cloud Native',
    description: 'Containerization, orchestration, and cloud infrastructure management.',
    color: '#4ade80',
    bgColor: 'rgba(74,222,128,0.1)',
    emoji: '☁️',
    skills: [
      { name: 'Docker', description: 'Containerization & Microservices' },
      { name: 'AWS', description: 'Cloud Infrastructure & Services' },
      { name: 'Vercel', description: 'Edge Deployment & Hosting' },
      { name: 'Git & GitHub', description: 'Version Control & CI/CD' },
    ],
  },
  {
    category: 'UI/UX & Design Tools',
    description: 'Pixel-perfect interfaces with modern design systems and tooling.',
    color: '#f97316',
    bgColor: 'rgba(249,115,22,0.1)',
    emoji: '🎨',
    skills: [
      { name: 'Tailwind CSS', description: 'Utility-first CSS Framework' },
      { name: 'Figma', description: 'UI/UX Design & Prototyping' },
      { name: 'Framer Motion', description: 'Animations & Interactions' },
      { name: 'Shadcn/UI', description: 'Component Library' },
    ],
  },
];

export const TECH_STACK = [
  'Next.js', 'React', 'Node.js', 'PostgreSQL', 'MongoDB', 'Prisma', 'Tailwind CSS',
];

export const API_URL = 'http://localhost:5000/api';
