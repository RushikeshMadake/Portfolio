// Single source of truth for Rushikesh Madake's portfolio — synced directly with his resume!

export const PROFILE = {
  brandInitials: 'RM',
  fullName: 'Rushikesh Madake',
  firstName: 'Rushikesh',
  displayName: 'RUSHIKESH MADAKE',
  greeting: "Hi! I'm",
  headline: 'Aspiring Data Analyst',
  email: 'rushikeshmadake2005@gmail.com',
  phone: '+91-8999918430',
  phoneHref: 'tel:+918999918430',
  linkedinUrl: 'https://www.linkedin.com/in/rushikeshmadake',
  linkedinLabel: 'linkedin.com/in/rushikeshmadake',
  // Add your GitHub profile URL here anytime
  githubUrl: '',
  instagramUrl: '',
  location: 'Nashik, Maharashtra, India',
  expertise: 'Data Analytics, Python & Machine Learning',
  tagline:
    'Final-year Electronics & Computer Engineering student turning data into actionable insights with Python, SQL, and Machine Learning.',
  rotatingRoles: [
    'Aspiring Data Analyst',
    'Embedded System & IoT',
    'Python & Machine Learning Intern',
    'Data-Driven Problem Solver',
    'Electronics & Computer Engineering Student',
  ],
  heroCutoutBw: '/images/hero-cutout-bw.png',
  heroCutoutColor: '/images/hero-cutout-color.png',
  aboutPortrait: '/images/rushikesh-office.jpg',
  blazerPortrait: '/images/rushikesh-blazer.jpg',
  preloaderMessages: [
    'Loading analytics...',
    'Preparing projects...',
    'Calibrating interface...',
    'Welcome aboard...',
  ],
};

export const ABOUT = {
  paragraphs: [
    "I'm Rushikesh Madake, a final-year Electronics and Computer Engineering student at SVIT College, Nashik, with a strong interest in Data Analytics, Python Programming, Embedded Systems, and the Internet of Things (IoT).",
    'I have hands-on experience with Python, SQL, PostgreSQL, Pandas, NumPy, Matplotlib, Seaborn, and foundational Machine Learning. I enjoy building predictive models and interactive data-driven applications using FastAPI and Streamlit.',
    'Alongside software development, I am passionate about Embedded Systems and IoT, where I enjoy combining hardware and software to develop smart solutions. My projects include a Smart Home Automation System, Smart Building Water Management System, and Radar System, reflecting my interest in automation, sensor integration, and real-world problem-solving.',
    'I also completed a Python and Machine Learning Internship at R3 System India Pvt. Ltd. (Jan–Feb 2026), where I worked on data preprocessing, model development, and a Loan Approval Prediction System.',
    'I am continuously learning, exploring new technologies, and looking for opportunities to apply my technical and analytical skills to solve real-world challenges.',
  ],
  stats: [
    { value: 6, suffix: '+', label: 'Total Projects', icon: 'code' },
    { value: 12, suffix: '+', label: 'Tools & Libraries', icon: 'layers' },
    { value: 4, suffix: '', label: 'Certifications', icon: 'award' },
    { value: 2, suffix: '', label: 'Internships', icon: 'zap' },
  ],
  hobbies: [
    { label: 'Data Exploration', icon: 'compass' },
    { label: 'Listening to Music', icon: 'music' },
    { label: 'Photography', icon: 'camera' },
    { label: 'Problem Solving', icon: 'gamepad' },
  ],
};

export const COLLABORATIONS = [
  {
    id: 'data-analytics',
    title: 'Data Analytics & Python Roles',
    role: 'Open to Internships & Entry-Level Opportunities',
    description:
      'Eager to contribute analytical thinking, SQL/Python workflows, visualization, and practical ML problem-solving to real business teams.',
    cta: 'Connect on LinkedIn',
    link: PROFILE.linkedinUrl,
    accent: 'from-[#d4af6a]/20 to-slate-500/10',
  },
  {
    id: 'ml-projects',
    title: 'ML & Data-Driven Builds',
    role: 'Available to Collaborate',
    description:
      'Passionate about turning datasets into clean predictive applications using Scikit-learn, FastAPI, Streamlit, and Power BI.',
    cta: 'Send an Email',
    link: `mailto:${PROFILE.email}`,
    accent: 'from-slate-400/20 to-[#d4af6a]/10',
  },
];

// Real projects from Rushikesh Madake's resume
export const PROJECTS = [
  {
    id: 'loan-approval-prediction',
    title: 'Loan Approval Prediction System',
    category: 'Machine Learning',
    description:
      'Machine learning application that predicts loan approval decisions from applicant profiles using Logistic Regression and Streamlit.',
    details:
      'Developed during the Python & Machine Learning internship at R3 System India Pvt. Ltd. Performed thorough data preprocessing and feature scaling using StandardScaler, implemented Logistic Regression for binary classification, and built an interactive prediction app with Streamlit.',
    tags: ['Python', 'Scikit-learn', 'Logistic Regression', 'StandardScaler', 'Streamlit'],
    mockupType: 'loan',
    image: '/images/loan-approval-project.jpg',
    codeUrl: '',
    liveUrl: '',
  },
  {
    id: 'mental-health-predictor',
    title: 'Mental Health Score Predictor',
    category: 'Machine Learning',
    description:
      'Web-based application predicting mental health scores from user inputs using a trained ML model served via FastAPI.',
    details:
      'Built an end-to-end inference web application integrating a trained Machine Learning model inside a clean FastAPI backend for fast, structured predictions.',
    tags: ['Python', 'FastAPI', 'Machine Learning'],
    mockupType: 'mental',
    image: '/images/mental-health-project.jpg',
    codeUrl: '',
    liveUrl: '',
  },
  {
    id: 'library-management-system',
    title: 'Library Management System',
    category: 'Data & Python',
    description:
      'Interactive library record management application featuring book inventory tracking and structured data storage using Python and Streamlit.',
    details:
      'Designed an intuitive Streamlit interface for managing library records, enabling streamlined book management, lookup, and persistent data storage workflows.',
    tags: ['Python', 'Streamlit', 'Data Storage'],
    mockupType: 'library',
    image: '/images/library-management-project.jpg',
    codeUrl: '',
    liveUrl: '',
  },
  {
    id: 'smart-home-ai',
    title: 'Smart Home Automation System Using Artificial Intelligence',
    category: 'Embedded & IoT',
    description:
      'AI-powered smart home automation system designed for intelligent appliance control, energy awareness, and seamless everyday convenience.',
    details:
      'Combines Embedded Systems, IoT connectivity, and Artificial Intelligence concepts to automate home appliances based on user needs and ambient conditions, supporting smart monitoring and responsive control.',
    tags: ['Artificial Intelligence', 'Embedded Systems', 'IoT', 'Automation'],
    mockupType: 'smarthome',
    codeUrl: '',
    liveUrl: '',
  },
  {
    id: 'radar-detection-arduino',
    title: 'Radar Detection Using Arduino',
    category: 'Embedded & IoT',
    description:
      'Arduino-based radar detection system that scans its surroundings using sensor integration to detect objects and visualize distance in real time.',
    details:
      'Hardware-software project built with Arduino and distance sensing to sweep a detection arc, identify nearby objects, and display live range and angle feedback cleanly.',
    tags: ['Arduino', 'Sensors', 'Embedded C', 'IoT'],
    mockupType: 'radar',
    codeUrl: '',
    liveUrl: '',
  },
  {
    id: 'smart-water-stm32',
    title: 'IoT-Based Smart Industrial Water Management System Using STM32',
    category: 'Embedded & IoT',
    description:
      'STM32-powered IoT system for smart industrial water monitoring, automated level control, and efficient resource utilization.',
    details:
      'Integrates the STM32 microcontroller with water-level sensing and IoT monitoring concepts to automate industrial water management workflows, reduce wastage, and provide real-time operational visibility.',
    tags: ['STM32', 'IoT', 'Embedded Systems', 'Sensor Integration'],
    mockupType: 'water',
    codeUrl: '',
    liveUrl: '',
  },
];

// Floating tech cloud synced with Rushikesh's data, AI/ML, and web stack
export const FLOATING_SKILLS = [
  // Row 1 — Core Python, Data Science & AI
  { id: 'python', name: 'Python', color: '#3776AB', x: 11, y: 16, size: 60, dur: 7.4, delay: 0 },
  { id: 'statistics', name: 'Statistics', color: '#e0be70', x: 27, y: 16, size: 58, dur: 7.9, delay: 0.4 },
  { id: 'ml', name: 'Machine Learning', color: '#f59e0b', x: 43, y: 16, size: 58, dur: 7.3, delay: 0.8 },
  { id: 'dl', name: 'Deep Learning', color: '#38bdf8', x: 59, y: 16, size: 58, dur: 8.1, delay: 0.2 },
  { id: 'genai', name: 'GenAI', color: '#34d399', x: 75, y: 16, size: 58, dur: 7.6, delay: 1.0 },
  { id: 'powerbi', name: 'Power BI', color: '#facc15', x: 90, y: 16, size: 58, dur: 8.2, delay: 0.6 },
  // Row 2 — Analytics & SQL
  { id: 'pandas', name: 'Pandas', color: '#e2e8f0', x: 18, y: 40, size: 58, dur: 8.0, delay: 0.5 },
  { id: 'numpy', name: 'NumPy', color: '#38bdf8', x: 34, y: 40, size: 58, dur: 7.2, delay: 0.9 },
  { id: 'sklearn', name: 'Scikit-learn', color: '#fb923c', x: 50, y: 40, size: 58, dur: 7.6, delay: 0.3 },
  { id: 'matplotlib', name: 'Matplotlib', color: '#d4af6a', x: 66, y: 40, size: 58, dur: 7.5, delay: 1.2 },
  { id: 'sql', name: 'SQL', color: '#60a5fa', x: 82, y: 40, size: 58, dur: 7.8, delay: 0.1 },
  // Row 3 — Backend, Data & Engineering Tools
  { id: 'postgres', name: 'PostgreSQL', color: '#60a5fa', x: 11, y: 64, size: 58, dur: 8.1, delay: 0.7 },
  { id: 'fastapi', name: 'FastAPI', color: '#2dd4bf', x: 27, y: 64, size: 58, dur: 8.4, delay: 1.1 },
  { id: 'streamlit', name: 'Streamlit', color: '#fb7185', x: 43, y: 64, size: 58, dur: 7.0, delay: 0.3 },
  { id: 'excel', name: 'MS Excel', color: '#4ade80', x: 59, y: 64, size: 58, dur: 7.9, delay: 0.9 },
  { id: 'git', name: 'Git & GitHub', color: '#F05032', x: 75, y: 64, size: 58, dur: 8.5, delay: 0.4 },
  { id: 'cpp', name: 'C / C++', color: '#38bdf8', x: 90, y: 64, size: 58, dur: 8.3, delay: 0.6 },
  // Row 4 — Web Development
  { id: 'html', name: 'HTML5', color: '#E34F26', x: 18, y: 86, size: 58, dur: 7.7, delay: 0.2 },
  { id: 'css', name: 'CSS3', color: '#38bdf8', x: 34, y: 86, size: 58, dur: 8.2, delay: 0.8 },
  { id: 'js', name: 'JavaScript', color: '#F7DF1E', x: 50, y: 86, size: 58, dur: 7.4, delay: 0.5 },
  { id: 'tailwind', name: 'Tailwind CSS', color: '#06B6D4', x: 66, y: 86, size: 58, dur: 7.8, delay: 1.0 },
  { id: 'react', name: 'React', color: '#61DAFB', x: 82, y: 86, size: 58, dur: 7.1, delay: 0.3 },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Programming & Analysis',
    items: [
      { name: 'Python', level: 90 },
      { name: 'Pandas', level: 84 },
      { name: 'NumPy', level: 82 },
      { name: 'Statistics', level: 80 },
      { name: 'C / C++ (IIT Bombay Certified)', level: 76 },
    ],
  },
  {
    title: 'Data Visualization & BI',
    items: [
      { name: 'Matplotlib', level: 82 },
      { name: 'Seaborn', level: 78 },
      { name: 'Power BI', level: 76 },
      { name: 'MS Excel', level: 82 },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'SQL', level: 84 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'Data Preprocessing', level: 84 },
    ],
  },
  {
    title: 'AI & Machine Learning',
    items: [
      { name: 'Machine Learning', level: 82 },
      { name: 'Deep Learning', level: 76 },
      { name: 'GenAI', level: 76 },
      { name: 'Scikit-learn', level: 80 },
      { name: 'Logistic Regression', level: 82 },
    ],
  },
  {
    title: 'Web Development',
    items: [
      { name: 'HTML5', level: 88 },
      { name: 'CSS3', level: 86 },
      { name: 'JavaScript', level: 82 },
      { name: 'Tailwind CSS', level: 82 },
      { name: 'React', level: 78 },
    ],
  },
  {
    title: 'Frameworks & Tools',
    items: [
      { name: 'Streamlit', level: 84 },
      { name: 'FastAPI', level: 78 },
      { name: 'Jupyter Notebook & VS Code', level: 88 },
      { name: 'Git & GitHub', level: 82 },
    ],
  },
  {
    title: 'Soft Skills',
    items: [
      { name: 'Problem-Solving', level: 90 },
      { name: 'Analytical Thinking', level: 88 },
      { name: 'Communication', level: 84 },
      { name: 'Teamwork', level: 86 },
      { name: 'Time Management', level: 84 },
      { name: 'Adaptability', level: 86 },
      { name: 'Quick Learning', level: 88 },
      { name: 'Critical Thinking', level: 86 },
      { name: 'Attention to Detail', level: 88 },
      { name: 'Self-Motivation', level: 90 },
    ],
  },
];

// Real Resume Content
export const RESUME = {
  summary:
    'Final-year Electronics and Computer Engineering student at SVIT College, Nashik, with strong interests in Data Analytics, Python programming, Embedded Systems, and IoT. Experienced with Python, SQL, PostgreSQL, Pandas, NumPy, Matplotlib, Seaborn, foundational Machine Learning, FastAPI, and Streamlit, alongside hardware-software automation projects using Arduino, ESP8266 and STM32. Completed a Python and Machine Learning Internship at R3 System India Pvt. Ltd. (Jan–Feb 2026) and eager to apply technical and analytical skills to real-world challenges.',
  education: [
    {
      degree: 'Bachelor of Engineering – Electronics and Computer Engineering',
      institution: 'SVIT College, Nashik, Maharashtra',
      period: '2023 – 2027',
      score: 'Final Year',
    },
    {
      degree: 'Higher Secondary (HSC)',
      institution: 'Bapuji Sahadu Kadu Patil, At Post Satral, Ahilyanagar District, Maharashtra',
      period: '2021 – 2023',
      score: '60%',
    },
    {
      degree: 'Secondary School (SSC)',
      institution: 'Nanasaheb Sahadu Kadu Patil School, At Post Satral, Ahilyanagar District, Maharashtra',
      period: '2020 – 2021',
      score: '76.60%',
    },
  ],
  experience: [
    {
      role: 'Data Analysis using Python Intern',
      company: 'Auspify Technology, Nagpur',
      period: 'Dec 2026 – Jan 2027',
      points: [
        'Performed data cleaning and preprocessing using Python and Pandas.',
        'Handled missing values and duplicate records in datasets.',
        'Analyzed Netflix content distribution and content types.',
        'Conducted country-wise content analysis.',
        'Explored release-year trends and patterns using data visualization.',
        'Developed analytical and problem-solving skills through hands-on tasks.',
      ],
    },
    {
      role: 'Python and Machine Learning Intern',
      company: 'R3 System India Pvt. Ltd.',
      period: 'Jan 2026 – Feb 2026',
      points: [
        'Gained practical experience in Python programming and Machine Learning.',
        'Worked on data preprocessing, model development and prediction.',
        'Developed a Loan Approval Prediction System using Logistic Regression.',
        'Used Python libraries for data handling and machine learning implementation.',
      ],
    },
  ],
  projectItems: [
    {
      title: 'Loan Approval Prediction System',
      stack: 'Python, Machine Learning',
      points: [
        'Developed a machine learning model to predict loan approval based on applicant information.',
        'Performed data preprocessing and feature scaling using StandardScaler.',
        'Implemented Logistic Regression for prediction.',
        'Created an interactive application using Streamlit.',
      ],
    },
    {
      title: 'Mental Health Score Predictor',
      stack: 'Python, FastAPI, Machine Learning',
      points: [
        'Developed a web-based application to predict mental health scores using a trained ML model.',
        'Integrated the prediction model using FastAPI.',
      ],
    },
    {
      title: 'Library Management System',
      stack: 'Python, Streamlit',
      points: [
        'Developed a library management application using Python and Streamlit.',
        'Implemented book management and data storage.',
        'Designed an interactive interface for managing library records.',
      ],
    },
    {
      title: 'Smart Home Automation System Using Artificial Intelligence',
      stack: 'Artificial Intelligence, Embedded Systems, IoT',
      points: [
        'Designed an AI-powered smart home automation system for intelligent appliance control.',
        'Combined embedded hardware concepts with IoT connectivity for automated home monitoring.',
        'Focused on energy awareness and responsive real-world convenience.',
      ],
    },
    {
      title: 'Radar Detection Using Arduino',
      stack: 'Arduino, Sensors, Embedded C',
      points: [
        'Built an Arduino-based radar detection system using sensor integration to scan surroundings.',
        'Implemented object detection with real-time distance and angle visualization.',
      ],
    },
    {
      title: 'IoT-Based Smart Industrial Water Management System Using STM32',
      stack: 'STM32, IoT, Embedded Systems',
      points: [
        'Developed an STM32-powered IoT solution for smart industrial water monitoring.',
        'Integrated water-level sensing and automated control concepts to help reduce wastage.',
      ],
    },
  ],
  technicalSkillGroups: [
    { label: 'Programming', value: 'Python' },
    { label: 'Data Analysis', value: 'Pandas, NumPy' },
    { label: 'Data Visualization', value: 'Matplotlib, Seaborn' },
    { label: 'Database', value: 'SQL, PostgreSQL' },
    { label: 'Machine Learning', value: 'Scikit-learn, Logistic Regression, Model Evaluation (Basic)' },
    { label: 'Tools', value: 'Jupyter Notebook, VS Code, Git, GitHub' },
    { label: 'Other', value: 'MS Excel' },
  ],
  softSkills: [
    'Problem-Solving',
    'Analytical Thinking',
    'Communication',
    'Teamwork',
    'Time Management',
    'Adaptability',
    'Quick Learning',
    'Critical Thinking',
    'Attention to Detail',
    'Self-Motivation',
  ],
};

// Real Certifications from Rushikesh's Resume
export const CERTIFICATES = [
  {
    id: 'cert-r3-ml',
    category: 'Technical',
    title: 'Python and Machine Learning Internship',
    issuer: 'R3 Systems India Pvt. Ltd.',
    date: '5 Jan – 20 Feb 2026',
    image: '/images/cert-r3-ml.jpg',
    accent: 'from-[#b89046] to-[#e0be70]',
    credentialNote:
      'Official Internship Certificate awarded to Mr. Rushikesh Bhagwat Madake for Software Intern - Python & ML (issued 23/02/2026).',
  },
  {
    id: 'cert-powerbi',
    category: 'Technical',
    title: '30 Days Power BI Micro Course',
    issuer: 'SkillCourse',
    date: 'December, 2026',
    image: '/images/cert-powerbi.jpg',
    accent: 'from-[#9a7228] to-[#d4af6a]',
    credentialNote:
      'Certificate of Completion awarded to Rushikesh Bhagwat Madake • Certificate ID: SC-KMOHM2Q5AM (ISO 9001:2015 Certified).',
  },
  {
    id: 'cert-c-iitb',
    category: 'Training',
    title: 'Certificate for Completion of C Training',
    issuer: 'Spoken Tutorial Project, IIT Bombay',
    date: 'April 16th, 2025',
    badge: 'Score: 87.50% • 2 Credits',
    image: '/images/cert-c-iitb.jpg',
    pdf: '/certificates/cert-c-iitb.pdf',
    accent: 'from-slate-500 to-slate-700',
    credentialNote:
      'Awarded by Spoken Tutorial Project, IIT Bombay (invigilated at SVIT, Chincholi) • Score: 87.50% • Credits: 2 • ID: 42650218KE.',
  },
  {
    id: 'cert-cpp-iitb',
    category: 'Training',
    title: 'Certificate for Completion of C++ Training',
    issuer: 'Spoken Tutorial Project, IIT Bombay',
    date: 'April 16th, 2025',
    badge: 'Score: 80.00% • 2 Credits',
    image: '/images/cert-cpp-iitb.jpg',
    pdf: '/certificates/cert-cpp-iitb.pdf',
    accent: 'from-[#8f6b28] to-slate-600',
    credentialNote:
      'Awarded by Spoken Tutorial Project, IIT Bombay (invigilated at SVIT, Chincholi) • Score: 80.00% • Credits: 2 • ID: 426502168E.',
  },
];

// Blog / Thoughts section
export const THOUGHTS = [
  {
    id: 'data-preprocessing',
    category: 'Data Analytics',
    date: 'Mar 2026',
    readTime: '3 min read',
    title: 'Why Clean Data & Feature Scaling Decide Model Quality',
    excerpt:
      'Before choosing an algorithm, careful preprocessing with Pandas and StandardScaler often delivers the biggest accuracy jump.',
    content: [
      'When building my Loan Approval Prediction System during my internship at R3 System India Pvt. Ltd., the biggest takeaway was simple: models are only as dependable as the data fed into them.',
      'Handling missing values cleanly, inspecting feature distributions, and applying StandardScaler before training Logistic Regression made predictions noticeably more stable and interpretable.',
      'Strong data analysts spend most of their time asking better questions of the dataset — not just calling .fit().',
    ],
    accent: 'from-[#282216] via-[#14171f] to-[#0a0c10]',
  },
  {
    id: 'ml-to-app',
    category: 'Engineering',
    date: 'Feb 2026',
    readTime: '3 min read',
    title: 'Turning ML Notebooks into Real Interactive Apps',
    excerpt:
      'A trained model stuck in a notebook helps no one. Shipping with Streamlit and FastAPI turns experiments into usable tools.',
    content: [
      'Training a model in Jupyter Notebook is exciting, yet users experience your work through an interface or API — not raw cells.',
      'Using Streamlit let me build interactive frontends quickly for the Loan Approval Prediction System and Library Management System, while FastAPI made serving the Mental Health Score Predictor fast and structured.',
      'Packaging projects so anyone can test them directly makes learning far more rewarding.',
    ],
    accent: 'from-[#1a202b] via-[#12141a] to-[#0a0c10]',
  },
  {
    id: 'sql-python-duo',
    category: 'Analytics',
    date: 'Jan 2026',
    readTime: '3 min read',
    title: 'The Power of Combining SQL with Python Analytics',
    excerpt:
      'Query efficiently in PostgreSQL, explore deeper with Pandas & NumPy, and communicate clearly using Matplotlib & Power BI.',
    content: [
      'Real-world analytics rarely lives inside one tool. SQL and PostgreSQL excel at filtering and aggregating structured records cleanly at the source.',
      'Once the data is shaped, Python libraries like Pandas, NumPy, Matplotlib, and Seaborn make trend analysis and modeling effortless.',
      'Finally, turning numbers into clear charts and Power BI dashboards helps decision-makers act with confidence.',
    ],
    accent: 'from-[#2a2318] via-[#17161a] to-[#0a0c10]',
  },
  {
    id: 'learning-by-building',
    category: 'Growth',
    date: 'Dec 2025',
    readTime: '3 min read',
    title: 'Learning Faster by Shipping Hands-On Projects',
    excerpt:
      'Building real projects teaches debugging, data handling, and practical thinking far faster than passive tutorials.',
    content: [
      'Every project I have built — from Loan Approval Prediction to Mental Health Score Prediction and Library Management — pushed me past syntax into practical problem solving.',
      'When you ship something end to end, every bug becomes a permanent lesson in engineering discipline.',
      'Stay curious, keep experimenting with new datasets, and let consistent building compound your skills.',
    ],
    accent: 'from-[#1f242e] via-[#111319] to-[#0a0c10]',
  },
];
