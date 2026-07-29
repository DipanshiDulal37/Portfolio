// ============================================================
// DipanshiOS — Portfolio Data
// ============================================================

import type { Project, SkillCategory, TimelineItem, InternshipData, NavItem, SocialLink, WorkExperience } from '../types';

// ─── Navigation ─────────────────────────────────────────────
export const navItems: NavItem[] = [
  { label: 'Home', href: 'hero' },
  { label: 'About', href: 'about' },
  { label: 'Skills', href: 'skills' },
  { label: 'Projects', href: 'projects' },
  { label: 'Experience', href: 'experience' },
  { label: 'Internship', href: 'internship' },
  { label: 'GitHub', href: 'github' },
  { label: 'Contact', href: 'contact' },
];

// ─── Social Links ───────────────────────────────────────────
export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/DipanshiDulal37', icon: 'github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dipanshi-dulal-1b56483a7', icon: 'linkedin' },
  { name: 'Email', url: 'mailto:deepanshidulal37@gmail.com', icon: 'mail' },
];

// ─── Hero ───────────────────────────────────────────────────
export const heroData = {
  greeting: "Hi, I'm",
  name: 'Dipanshi Dulal',
  roles: [
    'AI Developer',
    'Full Stack Developer',
    'Web Developer',
    'Prompt Engineer',
    'Tech Enthusiast',
  ],
  tagline: 'Passionate about Artificial Intelligence, Full Stack Development, and Automation. I enjoy building AI-powered applications, modern websites, and user-focused digital experiences.',
  resumeUrl: '/resume.pdf',
};

// ─── About ──────────────────────────────────────────────────
export const aboutData = {
  title: 'About Me',
  bio: [
    "Hello! I'm Dipanshi Dulal, a B.Tech student passionate about Artificial Intelligence, Full Stack Development, and Automation.",
    "During my internship at Scalezix, I independently developed AI-powered applications and modern websites while also collaborating on a team project. I enjoy solving real-world problems through technology and continuously learning new tools and frameworks.",
    "I am currently seeking opportunities to grow as a software developer while contributing to impactful AI and web development projects."
  ],
};

export const aboutTimeline: TimelineItem[] = [
  {
    title: 'B.Tech Student',
    description: 'Pursuing Bachelor of Technology with a focus on Computer Science and Advanced Technologies.',
    icon: '🎓',
  },
  {
    title: 'AI Developer Intern at Scalezix',
    description: 'Developed AI-powered chatbot applications and responsive websites, gaining deep experience in Supabase backend development and AI orchestration.',
    icon: '💼',
  },
  {
    title: 'Solo & Collaborative Projects',
    description: 'Engineered a Local AI Chatbot, built the ROAD TO HYBE experience website, and co-developed the SocialOS project.',
    icon: '🚀',
  },
];

// ─── Skills ─────────────────────────────────────────────────
export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    icon: 'code',
    skills: [
      { name: 'Python', icon: 'python', level: 90 },
      { name: 'JavaScript', icon: 'javascript', level: 85 },
      { name: 'HTML5', icon: 'html', level: 95 },
      { name: 'CSS3', icon: 'css', level: 90 },
    ],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    skills: [
      { name: 'React', icon: 'react', level: 88 },
      { name: 'Responsive Design', icon: 'layout', level: 92 },
      { name: 'Tailwind CSS', icon: 'tailwind', level: 90 },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Supabase', icon: 'supabase', level: 85 },
      { name: 'PostgreSQL', icon: 'postgres', level: 80 },
    ],
  },
  {
    title: 'Artificial Intelligence',
    icon: 'brain',
    skills: [
      { name: 'OpenAI API', icon: 'openai', level: 88 },
      { name: 'AI Chatbots', icon: 'bot', level: 90 },
      { name: 'Prompt Engineering', icon: 'sparkles', level: 92 },
      { name: 'Retrieval-Augmented Generation (RAG)', icon: 'cpu', level: 82 },
    ],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    skills: [
      { name: 'Git & GitHub', icon: 'github', level: 88 },
      { name: 'Vercel', icon: 'vercel', level: 85 },
      { name: 'VS Code', icon: 'vscode', level: 95 },
      { name: 'n8n', icon: 'workflow', level: 75 },
    ],
  },
];

// ─── Projects ───────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: 'local-ai-chatbot',
    title: 'Local AI Chatbot',
    role: 'Featured Project',
    description:
      'An AI-powered chatbot designed to provide intelligent conversations with a clean and responsive user interface. The application demonstrates AI integration, backend connectivity, and modern frontend development practices.',
    features: [
      'AI Chat Interface',
      'Responsive Design',
      'Clean UI',
      'Real-time Conversations',
      'User-friendly Experience',
    ],
    techStack: ['React', 'JavaScript', 'Supabase', 'OpenAI API', 'HTML', 'CSS'],
    problemStatement:
      'Users need an interactive support chatbot with low-latency responses, clean dialog UI, and seamless conversation history tracking.',
    solution:
      'Built a custom chat wrapper utilizing React state, integrated with OpenAI text-generation endpoints, and backed by a Supabase table structure to persist transcripts.',
    architecture:
      'React UI → Supabase Database Session Manager → OpenAI Completion Gateway',
    challenges: [
      'Optimizing rendering cycles for incoming tokens',
      'Designing robust fallback flows when network latency spikes',
    ],
    learnings: [
      'Configuring Supabase collections for real-time bindings',
      'Engineering contextual system messages to limit chatbot drift',
    ],
    liveDemo: 'https://local-ai-chatbot-git-main-dipanshidulal37s-projects.vercel.app/',
    github: 'https://github.com/DipanshiDulal37',
    screenshots: [],
  },
  {
    id: 'road-to-hybe',
    title: 'ROAD TO HYBE',
    role: 'Solo Project',
    description:
      'A modern and visually engaging website inspired by the journey toward becoming a HYBE idol. Built with a focus on responsive design, interactive UI, and smooth user experience.',
    features: [
      'Responsive Layout',
      'Interactive Components',
      'Modern Interface',
      'Fast Performance',
      'Attractive Design',
    ],
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'HTML', 'CSS'],
    problemStatement:
      'Gamified pathways and thematic websites require deep visual immersion and fluid scroll animations to capture and keep users focused.',
    solution:
      'Developed a multi-step interactive roadmap themed around idol training modules, styled with glowing elements and powered by Framer Motion micro-animations.',
    architecture:
      'React SPA → Tailwind CSS Glassmorphism Styles → Framer Motion Keyframes',
    challenges: [
      'Maintaining 60 FPS scroll performance with heavy glowing backdrop filters',
      'Aligning navigation checkpoints responsively across mobile, tablet, and desktop',
    ],
    learnings: [
      'Applying performance-friendly CSS transforms instead of layout-triggering properties',
      'Creating thematic dark palettes using violet and cyan drop-shadow glow effects',
    ],
    liveDemo: 'https://idol-journey-quest-git-main-dipanshidulal37s-projects.vercel.app/',
    github: 'https://github.com/DipanshiDulal37',
    screenshots: [],
  },
  {
    id: 'socialos',
    title: 'SocialOS',
    role: 'Frontend Developer',
    teamSize: 2,
    myContribution: [
      'Frontend Development',
      'UI Implementation',
      'Feature Development',
      'Testing',
      'Team Collaboration',
    ],
    description:
      'A collaborative web platform built as a team project, showcasing teamwork, frontend development, and modern web technologies.',
    features: [
      'Responsive UI',
      'Modern Layout',
      'Interactive Components',
      'Team Collaboration',
      'Robust UI Testing',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    problemStatement:
      'Collaborative tools need structured interface designs that allow seamless navigation, interactive feedback states, and clear team-based contribution indicators.',
    solution:
      'Co-designed and fully implemented the reactive dashboard components, layout layouts, and user feed panels using React, TypeScript, and responsive flex grids.',
    architecture:
      'React TypeScript Client → Component Library → Layout Grid System → Vercel Deployment',
    challenges: [
      'Coordinating mock feed states with modular child components',
      'Enforcing strict typing on user configuration parameters',
    ],
    learnings: [
      'Setting up multi-developer Git branches and resolving merge conflicts efficiently',
      'Refining UI responsiveness under extreme window dimensions',
    ],
    liveDemo: 'https://social-o-s.vercel.app/',
    github: 'https://github.com/jainpranav17',
    screenshots: [],
  },
];

// ─── Experience ─────────────────────────────────────────────
export const workExperiences: WorkExperience[] = [
  {
    role: 'AI Developer Intern',
    company: 'Scalezix',
    location: 'Remote',
    type: 'Internship',
    duration: '10 June 2026 – 31 July 2026',
    startDate: '2026-06-10',
    endDate: '2026-07-31',
    bullets: [
      'Developed AI-powered chatbot applications integrating OpenAI APIs with database systems.',
      'Built responsive, high-performance websites matching rigorous UI guidelines.',
      'Worked with Supabase backend integration, implementing secure user authentication.',
      'Collaborated on SocialOS, establishing component hierarchies and responsive viewport layouts.',
      'Debugged, optimized, and deployed live applications on Vercel.',
    ],
    technologies: ['React', 'JavaScript', 'Supabase', 'OpenAI API', 'Tailwind CSS', 'Git', 'Vercel']
  },
  {
    role: 'Full Stack & AI Developer',
    company: 'Independent Projects & Open Source',
    location: 'Remote',
    type: 'Personal Projects',
    duration: '2025 – Present',
    startDate: '2025-01-01',
    endDate: 'Present',
    bullets: [
      'Designed and coded the ROAD TO HYBE idol simulation experience website.',
      'Developed and refined personal project repositories demonstrating prompt engineering and LLM integrations.',
      'Configured automated scripts and connected API webhooks to streamline backend database operations.'
    ],
    technologies: ['Python', 'JavaScript', 'React', 'n8n', 'PostgreSQL', 'GitHub']
  }
];

export const experienceTimeline: TimelineItem[] = [
  {
    title: 'AI Developer Intern @ Scalezix',
    description: 'Engineered chatbot modules, configured Supabase backend models, and optimized web layouts.',
    date: 'June 2026 – July 2026',
    icon: '💼',
  },
  {
    title: 'AI & Full Stack Projects',
    description: 'Coded and deployed interactive web tools incorporating generative AI models.',
    date: '2025 – Present',
    icon: '🧠',
  },
  {
    title: 'Bachelor of Technology (B.Tech)',
    description: 'Currently pursuing academic credentials and developing advanced skills in software engineering.',
    date: 'Present',
    icon: '🎓',
  },
];

// ─── Internship ─────────────────────────────────────────────
export const internshipData: InternshipData = {
  company: 'Scalezix',
  role: 'AI Developer Intern',
  duration: '10 June 2026 – 31 July 2026',
  startDate: '2026-06-10',
  endDate: '2026-07-31',
  highlights: [
    'Developed AI-powered chatbot applications.',
    'Built responsive websites.',
    'Worked with Supabase backend integration.',
    'Implemented authentication systems.',
    'Collaborated on real-world development projects.',
    'Debugged and optimized applications.',
    'Learned modern AI and web development workflows.',
  ],
  technologies: [
    'React',
    'JavaScript',
    'Supabase',
    'OpenAI API',
    'HTML',
    'CSS',
    'Tailwind CSS',
    'Git',
    'Vercel',
  ],
};

// ─── Contact ────────────────────────────────────────────────
export const contactInfo = {
  email: 'deepanshidulal37@gmail.com',
  github: 'https://github.com/DipanshiDulal37',
  linkedin: 'https://www.linkedin.com/in/dipanshi-dulal-1b56483a7',
};

// ─── GitHub ─────────────────────────────────────────────────
export const githubUsername = 'DipanshiDulal37';
export const githubUsernames = ['DipanshiDulal37', 'jainpranav17'];

// ─── Loading Screen Messages ────────────────────────────────
export const loadingMessages = [
  'Initializing DipanshiOS...',
  'Loading AI Chatbots...',
  'Booting Frontend Engines...',
  'Synchronizing Knowledge Base...',
  'Welcome.',
];
