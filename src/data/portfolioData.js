// Single source of truth for Rushikesh Madake's portfolio.
// Update any placeholder values (college, projects, links, phone, certificates, etc.) right here!

export const PROFILE = {
  brandInitials: 'RM',
  fullName: 'Rushikesh Madake',
  firstName: 'Rushikesh',
  displayName: 'RUSHIKESH MADAKE',
  greeting: "Hi! I'm",
  email: 'rushikeshmadake2005@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/rushikesh-madake-249bb8344',
  linkedinLabel: 'linkedin.com/in/rushikesh-madake-249bb8344',
  // Editable social & info fields — replace with your actual handles when ready
  githubUrl: '',
  instagramUrl: '',
  whatsappUrl: '',
  phone: '',
  location: 'Maharashtra, India',
  expertise: 'Web Dev, Software & AI',
  tagline:
    'Building clean, modern digital experiences and solving real-world problems with thoughtful engineering.',
  rotatingRoles: [
    'Software Developer | Tech Explorer',
    'Full-Stack Web Builder | Problem Solver',
    'AI & Automation Enthusiast | Creator',
    'Frontend Engineer | Lifelong Learner',
  ],
  rolePills: [
    'Full-Stack Developer',
    'Software Engineer',
    'Problem Solver',
    'UI/UX Enthusiast',
    'Python Developer',
    'Tech Explorer',
  ],
  heroCutoutBw: '/images/hero-cutout-bw.png',
  heroCutoutColor: '/images/hero-cutout-color.png',
  aboutPortrait: '/images/rushikesh-office.jpg',
  blazerPortrait: '/images/rushikesh-blazer.jpg',
  preloaderMessages: [
    'Designing possibilities...',
    'Calibrating pixels...',
    'Going global...',
    'Launching experience...',
  ],
};

export const ABOUT = {
  paragraphs: [
    "I'm Rushikesh Madake — a driven developer and technology enthusiast passionate about turning ideas into fast, intuitive, and impactful software experiences.",
    'I enjoy working across modern web development, problem solving, and emerging technologies. My focus is on writing clean code, designing sharp interfaces, and continuously leveling up through hands-on building.',
    'Beyond the screen, I love exploring creative visual design, collaborating on ambitious ideas, and connecting with curious builders who want to ship meaningful work.',
  ],
  // Customize these metrics with your real numbers anytime
  stats: [
    { value: 8, suffix: '+', label: 'Projects Built', icon: 'code' },
    { value: 12, suffix: '+', label: 'Core Technologies', icon: 'layers' },
    { value: 5, suffix: '+', label: 'Certifications', icon: 'award' },
    { value: 200, suffix: '+', label: 'Problems Solved', icon: 'zap' },
  ],
  hobbies: [
    { label: 'Listening to Music', icon: 'music' },
    { label: 'Photography', icon: 'camera' },
    { label: 'Gaming', icon: 'gamepad' },
    { label: 'Travel & Explore', icon: 'compass' },
  ],
};

// Collaborations & Open-to-Work cards (styled like the reel's showcase strip; add real teammate profiles anytime)
export const COLLABORATIONS = [
  {
    id: 'web-systems',
    title: 'Web & Product Engineering',
    role: 'Open for Projects & Internships',
    description:
      'Partnering to build responsive full-stack web apps, sleek portfolios, and high-converting digital products.',
    cta: 'Connect on LinkedIn',
    link: PROFILE.linkedinUrl,
    accent: 'from-violet-500/20 to-indigo-500/10',
  },
  {
    id: 'ai-automation',
    title: 'AI Tools & Creative Tech',
    role: 'Always Exploring Ideas',
    description:
      'Collaborating on smart workflows, hackathon prototypes, and innovative software that solves everyday problems.',
    cta: 'Send an Email',
    link: `mailto:${PROFILE.email}`,
    accent: 'from-cyan-500/20 to-violet-500/10',
  },
];

// Featured projects (sample showcase cards ready to swap with your real repositories & live links)
export const PROJECTS = [
  {
    id: 'smart-portfolio-studio',
    title: 'Interactive Developer Portfolio',
    category: 'Web',
    description:
      'A cinematic dark-mode personal portfolio featuring animated hero typography, floating skill arena, interactive gallery, and theme toggle.',
    details:
      'Built with React, Tailwind CSS, and Framer Motion. Includes a preloader splash sequence, monochrome studio cutout portrait, scroll-reactive skill progress bars, category-filtered projects, certificate viewer, and print-ready resume.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    theme: 'violet',
    mockupType: 'portfolio',
    codeUrl: '',
    liveUrl: '#home',
  },
  {
    id: 'ai-study-assistant',
    title: 'AI Notes & Study Companion',
    category: 'AI / ML',
    description:
      'An intelligent workspace concept that summarizes lecture notes, extracts key takeaways, and generates quick revision flashcards.',
    details:
      'Designed to streamline exam prep with structured markdown summaries, topic tagging, and clean distraction-free reading UX. Ready to connect with any LLM API backend.',
    tags: ['Python', 'FastAPI', 'React', 'NLP'],
    theme: 'cyan',
    mockupType: 'analytics',
    codeUrl: '',
    liveUrl: '',
  },
  {
    id: 'task-flow-manager',
    title: 'TaskFlow Productivity Hub',
    category: 'Web',
    description:
      'A sleek Kanban and daily focus dashboard with priority filtering, progress streaks, and instant keyboard navigation.',
    details:
      'Crafted for speed and clarity with dark glassmorphism cards, drag-friendly column status states, and persistent local state sync.',
    tags: ['JavaScript', 'React', 'Node.js', 'CSS3'],
    theme: 'indigo',
    mockupType: 'dashboard',
    codeUrl: '',
    liveUrl: '',
  },
  {
    id: 'expense-pulse-tracker',
    title: 'ExpensePulse Finance Tracker',
    category: 'Python',
    description:
      'Personal budgeting web app that categorizes spending, visualizes monthly trends, and highlights savings targets automatically.',
    details:
      'Features clean chart summaries, CSV import/export concept, monthly budget thresholds, and quick transaction logging on desktop or mobile.',
    tags: ['Python', 'SQL', 'Chart.js', 'REST API'],
    theme: 'emerald',
    mockupType: 'finance',
    codeUrl: '',
    liveUrl: '',
  },
  {
    id: 'weather-lens-app',
    title: 'WeatherLens Forecast UI',
    category: 'UI / UX',
    description:
      'Glassmorphic weather experience presenting hourly outlooks, air quality indices, and atmospheric theme shifts by condition.',
    details:
      'Prioritizes glanceable hierarchy, crisp icon semantics, smooth card transitions, and responsive layouts across all screen sizes.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'API'],
    theme: 'blue',
    mockupType: 'weather',
    codeUrl: '',
    liveUrl: '',
  },
  {
    id: 'resume-forge-builder',
    title: 'ResumeForge Generator',
    category: 'Web',
    description:
      'Clean live-preview resume builder enabling quick edits, section reordering, and one-click print-to-PDF export formatting.',
    details:
      'Focuses on ATS-friendly typography, balanced whitespace, and instant live preview rendering alongside structured editing forms.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    theme: 'fuchsia',
    mockupType: 'resume',
    codeUrl: '',
    liveUrl: '',
  },
];

// Floating tech bubble nodes in the Skill Arena (icons rendered inline in SkillsSection)
export const FLOATING_SKILLS = [
  { id: 'python', name: 'Python', color: '#3776AB', x: 24, y: 20, size: 68, dur: 7.4, delay: 0 },
  { id: 'java', name: 'Java', color: '#ED8B00', x: 8, y: 46, size: 62, dur: 8.1, delay: 0.6 },
  { id: 'react', name: 'React', color: '#61DAFB', x: 38, y: 44, size: 70, dur: 6.8, delay: 1.1 },
  { id: 'js', name: 'JavaScript', color: '#F7DF1E', x: 52, y: 22, size: 64, dur: 7.9, delay: 0.3 },
  { id: 'html', name: 'HTML5', color: '#E34F26', x: 84, y: 22, size: 62, dur: 8.3, delay: 0.9 },
  { id: 'css', name: 'CSS3', color: '#1572B6', x: 91, y: 58, size: 60, dur: 7.2, delay: 1.5 },
  { id: 'git', name: 'Git', color: '#F05032', x: 18, y: 74, size: 60, dur: 8.6, delay: 0.4 },
  { id: 'node', name: 'Node.js', color: '#339933', x: 58, y: 72, size: 62, dur: 7.0, delay: 1.2 },
  { id: 'cpp', name: 'C++', color: '#00599C', x: 42, y: 78, size: 58, dur: 8.0, delay: 0.7 },
  { id: 'mongodb', name: 'MongoDB', color: '#47A248', x: 70, y: 48, size: 62, dur: 7.6, delay: 0.2 },
  { id: 'mysql', name: 'MySQL', color: '#4479A1', x: 78, y: 76, size: 58, dur: 8.4, delay: 1.4 },
  { id: 'tailwind', name: 'Tailwind', color: '#06B6D4', x: 66, y: 18, size: 60, dur: 7.1, delay: 0.8 },
  { id: 'figma', name: 'Figma', color: '#A259FF', x: 28, y: 52, size: 56, dur: 8.8, delay: 1.0 },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    items: [
      { name: 'Python', level: 88 },
      { name: 'JavaScript', level: 86 },
      { name: 'Java', level: 80 },
      { name: 'C++', level: 78 },
      { name: 'C', level: 76 },
    ],
  },
  {
    title: 'Web Technologies',
    items: [
      { name: 'HTML5', level: 92 },
      { name: 'CSS3', level: 90 },
      { name: 'Tailwind CSS', level: 86 },
      { name: 'React.js', level: 84 },
      { name: 'REST APIs', level: 78 },
    ],
  },
  {
    title: 'Databases & Tools',
    items: [
      { name: 'MySQL', level: 80 },
      { name: 'MongoDB', level: 76 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'VS Code', level: 92 },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    items: [
      { name: 'React / Vite', level: 84 },
      { name: 'Node.js', level: 75 },
      { name: 'Framer Motion', level: 78 },
      { name: 'Express.js', level: 72 },
    ],
  },
  {
    title: 'Core Concepts',
    items: [
      { name: 'Data Structures & Algorithms', level: 82 },
      { name: 'Object-Oriented Programming', level: 85 },
      { name: 'Responsive UI Design', level: 88 },
      { name: 'Database Management (DBMS)', level: 80 },
    ],
  },
  {
    title: 'Soft Skills',
    items: [
      { name: 'Problem Solving', level: 90 },
      { name: 'Teamwork & Collaboration', level: 88 },
      { name: 'Adaptability', level: 86 },
      { name: 'Communication', level: 84 },
    ],
  },
];

// Gallery collections (Personal Life includes Rushikesh's uploaded real portraits!)
export const GALLERY_TABS = [
  { id: 'personal', label: 'Personal Life' },
  { id: 'work', label: 'Projects & Work' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'photography', label: 'Photography Lab' },
];

export const GALLERY_ITEMS = [
  {
    id: 'g-office',
    tab: 'personal',
    title: 'Executive Portrait',
    subtitle: 'Studio & Office Session',
    image: '/images/rushikesh-office.jpg',
    aspect: 'tall',
  },
  {
    id: 'g-blazer',
    tab: 'personal',
    title: 'Classic Navy Blazer',
    subtitle: 'Formal Headshot',
    image: '/images/rushikesh-blazer.jpg',
    aspect: 'square',
  },
  {
    id: 'g-bw',
    tab: 'personal',
    title: 'Monochrome Hero Frame',
    subtitle: 'Editorial Portrait Grade',
    image: '/images/hero-cutout-bw.png',
    bgDark: true,
    aspect: 'square',
  },
  {
    id: 'g-work-1',
    tab: 'work',
    title: 'Portfolio Design System',
    subtitle: 'Dark Obsidian & Violet UI Architecture',
    gradient: 'from-violet-600/30 via-indigo-900/40 to-cyan-500/20',
    tag: 'UI Showcase',
  },
  {
    id: 'g-work-2',
    tab: 'work',
    title: 'Interactive Skill Arena',
    subtitle: 'Floating Tech Nodes & Progress Bars',
    gradient: 'from-cyan-600/30 via-slate-900/60 to-violet-600/30',
    tag: 'Frontend Build',
  },
  {
    id: 'g-ach-1',
    tab: 'achievements',
    title: 'Add Your Hackathon Wins',
    subtitle: 'Swap in event photos & medals inside portfolioData.js',
    gradient: 'from-amber-500/20 via-purple-900/30 to-slate-900/80',
    tag: 'Milestone',
  },
  {
    id: 'g-ach-2',
    tab: 'achievements',
    title: 'Certifications & Awards',
    subtitle: 'Showcase your verified accomplishments here',
    gradient: 'from-indigo-500/25 via-fuchsia-900/25 to-slate-900/80',
    tag: 'Recognition',
  },
  {
    id: 'g-photo-1',
    tab: 'photography',
    title: 'Golden Hour Frames',
    subtitle: 'Drop your favorite travel & nature shots here',
    gradient: 'from-orange-500/20 via-rose-900/30 to-slate-900/80',
    tag: 'Gallery Slot',
  },
  {
    id: 'g-photo-2',
    tab: 'photography',
    title: 'Minimalist Compositions',
    subtitle: 'Ready for high-resolution photography additions',
    gradient: 'from-sky-500/20 via-indigo-900/30 to-slate-900/80',
    tag: 'Gallery Slot',
  },
];

// Resume section content (edit with your real college/degree/CGPA/experience anytime)
export const RESUME = {
  summary:
    'Passionate software developer and technology enthusiast focused on building responsive web applications, writing clean maintainable code, and continuously exploring modern software engineering and AI tools.',
  education: [
    {
      degree: "Bachelor's Degree in Engineering / Computer Science (Update Here)",
      institution: 'Your College / University Name • City, Maharashtra',
      period: '2023 – 2027',
      score: 'CGPA: Add Score',
    },
    {
      degree: 'Higher Secondary Certificate (12th)',
      institution: 'Your Junior College Name • Maharashtra Board',
      period: '2021 – 2023',
      score: 'Percentage: Add Score',
    },
    {
      degree: 'Secondary School Certificate (10th)',
      institution: 'Your School Name • Maharashtra Board',
      period: '2020 – 2021',
      score: 'Percentage: Add Score',
    },
  ],
  highlights: [
    'Interactive Developer Portfolio — React, Tailwind CSS, Framer Motion, Vite',
    'AI Notes & Study Companion — Concept architecture with Python, FastAPI & React',
    'TaskFlow Productivity Hub — Responsive Kanban workflow dashboard',
    'ExpensePulse Finance Tracker — Personal budgeting & analytics concept',
  ],
  skillChips: [
    'Python',
    'JavaScript',
    'Java',
    'C++',
    'React',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Node.js',
    'MySQL',
    'MongoDB',
    'Git',
    'Problem Solving',
  ],
};

// Certificates (filtered between Technical & Other — replace with your actual issued certificates)
export const CERTIFICATES = [
  {
    id: 'cert-web',
    category: 'Technical',
    title: 'Full-Stack Web Development',
    issuer: 'Certification Provider (Editable)',
    date: '2025',
    accent: 'from-violet-500 to-indigo-600',
    credentialNote: 'Replace with your verified certificate image or link in portfolioData.js',
  },
  {
    id: 'cert-python',
    category: 'Technical',
    title: 'Python Programming & Problem Solving',
    issuer: 'Certification Provider (Editable)',
    date: '2025',
    accent: 'from-cyan-500 to-blue-600',
    credentialNote: 'Replace with your verified certificate image or link in portfolioData.js',
  },
  {
    id: 'cert-dsa',
    category: 'Technical',
    title: 'Data Structures & Algorithms',
    issuer: 'Certification Provider (Editable)',
    date: '2025',
    accent: 'from-fuchsia-500 to-purple-600',
    credentialNote: 'Replace with your verified certificate image or link in portfolioData.js',
  },
  {
    id: 'cert-hackathon',
    category: 'Other',
    title: 'Hackathon / Tech Event Participation',
    issuer: 'Event Organizer (Editable)',
    date: '2025',
    accent: 'from-indigo-500 to-cyan-600',
    credentialNote: 'Add your hackathon or workshop certificates here.',
  },
  {
    id: 'cert-comm',
    category: 'Other',
    title: 'Leadership & Team Collaboration',
    issuer: 'Club / Institute (Editable)',
    date: '2024',
    accent: 'from-purple-500 to-pink-600',
    credentialNote: 'Add your volunteering, club, or soft-skill certificates here.',
  },
  {
    id: 'cert-design',
    category: 'Other',
    title: 'UI / UX Creative Workshop',
    issuer: 'Workshop Host (Editable)',
    date: '2024',
    accent: 'from-sky-500 to-indigo-600',
    credentialNote: 'Add your design or extracurricular certificates here.',
  },
];

// Blog / Thoughts section
export const THOUGHTS = [
  {
    id: 'clean-code',
    category: 'Engineering',
    date: 'Mar 2026',
    readTime: '3 min read',
    title: 'Why Clean Interfaces Win Before Users Read a Single Line',
    excerpt:
      'Visual hierarchy, subtle motion, and fast feedback turn ordinary software into products people genuinely enjoy using.',
    content: [
      'Great engineering is not just about making systems work behind the scenes — it is about making complex capabilities feel effortless to the person on the other side of the screen.',
      'Spacing, contrast, consistent typography, and purposeful micro-interactions quietly build trust within the first two seconds. Whether building a portfolio, dashboard, or SaaS tool, clarity always beats clutter.',
      'My favorite workflow is prototyping the core user flow first, trimming every unnecessary step, and then layering polish like responsive states and subtle motion only where it reinforces meaning.',
    ],
    accent: 'from-violet-600/30 via-indigo-900/50 to-slate-950',
  },
  {
    id: 'learning-by-building',
    category: 'Growth',
    date: 'Feb 2026',
    readTime: '4 min read',
    title: 'Building Real Projects Beats Passive Tutorials Every Time',
    excerpt:
      'Tutorials teach syntax, but shipping end-to-end projects teaches architecture, debugging instincts, and real product thinking.',
    content: [
      'Watching tutorials feels productive, yet real confidence only kicks in when you start with a blank editor and solve problems you have never seen before.',
      'Every project forces you to make practical trade-offs: structuring data cleanly, handling edge cases, optimizing performance, and making sure the final UI works seamlessly on both mobile and desktop.',
      'Start small, finish what you start, iterate on feedback, and keep shipping — consistency compounds faster than perfectionism.',
    ],
    accent: 'from-cyan-600/25 via-blue-950/60 to-slate-950',
  },
  {
    id: 'simple-code',
    category: 'Philosophy',
    date: 'Jan 2026',
    readTime: '3 min read',
    title: 'The Beauty of Simple, Maintainable Code',
    excerpt:
      'Clever one-liners impress for a second. Clear, readable code stays valuable months later when you actually need to change it.',
    content: [
      'We read code far more often than we write it. Naming variables clearly, isolating data from UI components, and keeping functions focused are simple habits that save hours of debugging.',
      'Even this portfolio separates all personal content into a single structured data file so updates take seconds without hunting through component markup.',
      'Write code for the next developer who opens the file — often, that developer is you six months from now.',
    ],
    accent: 'from-fuchsia-600/25 via-purple-950/60 to-slate-950',
  },
  {
    id: 'motion-design',
    category: 'Design',
    date: 'Dec 2025',
    readTime: '3 min read',
    title: 'Mastering Subtle Motion & Dark-Mode Craft',
    excerpt:
      'How soft radial glows, restrained gradients, and scroll-triggered transitions create atmosphere without hurting readability.',
    content: [
      'Dark mode is more than inverting white to black. Pure flat black with harsh borders feels sterile, while layered obsidian surfaces with translucent borders and soft accent glows create depth.',
      'The secret is restraint: let one primary gradient carry brand identity across headlines, progress bars, and call-to-action buttons, while keeping body text crisp and high-contrast.',
      'Motion should guide attention — a gentle reveal on scroll, a smooth hover lift, a crisp modal fade — never slow the user down.',
    ],
    accent: 'from-indigo-600/30 via-sky-950/50 to-slate-950',
  },
];
