/**
 * Centralized Portfolio Content for Thulasi P D
 * Update any field below to modify text, links, projects, skills, or credentials.
 */

export const PROFILE = {
  monogram: 'TP',
  name: 'Thulasi P D',
  avatar: '/profile.jpg',
  role: 'Final-Year B.Tech CS & IT Student',
  location: 'Bengaluru, India',
  availability: 'Open to Software Engineering Roles & Internships',
  email: 'thulasipd3@gmail.com',
  phone: '+91 7795195814',
  headlineLead: 'Building practical',
  headlineAccent: 'software & AI',
  headlineTail: 'from database to interface.',
  summary:
    'Final-year Computer Science & Information Technology undergraduate with hands-on experience in Java, Python, JavaScript, React, SQL, and applied NLP.',
  aboutParagraphs: [
    'I am a final-year B.Tech student in Computer Science and Information Technology at Presidency University, Bengaluru (CGPA 8.58), focused on writing clean, structured code across backend logic, relational databases, and interactive user interfaces.',
    'My work spans object-oriented Java and JDBC applications, Python desktop interfaces built with PyQt6 and OpenCV, frontend web development with React and JavaScript, and NLP pipelines using TF-IDF, cosine similarity, and SBERT.',
  ],
  metrics: [
    { value: '8.58', label: 'B.Tech CGPA (CS & IT, 2023–2027)' },
    { value: '4', label: 'AI, Full-Stack & Desktop Projects' },
    { value: 'Microsoft CMD', label: 'Accepted Research Paper' },
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/ThulasiPD',
      handle: 'github.com/ThulasiPD',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/thulasi-p-d-978b57295',
      handle: 'in/thulasi-p-d-978b57295',
    },
  ],
}

export const PROJECT_CATEGORIES = ['All', 'AI & NLP', 'Full-Stack Web', 'Desktop Apps']

export const PROJECTS = [
  {
    id: 'apexscreen-ai',
    index: '01',
    title: 'ApexScreen AI',
    subtitle: 'AI-Powered Resume Screening System',
    category: 'AI & NLP',
    badge: 'Microsoft CMD Paper',
    tagline:
      'Team-based resume screening system that ranks candidates by semantic and lexical fit against a job description.',
    summary:
      'Developed a team-based resume screening system that transforms resume and job description text into TF-IDF vectors, computes match scores using cosine similarity, and outputs a ranked shortlist for recruiter review.',
    highlights: [
      'Preprocessed candidate resumes and job descriptions before generating TF-IDF feature vectors.',
      'Calculated document similarity scores via cosine similarity to surface top-matching applicants.',
      'Co-authored a research paper on ApexScreen AI that was accepted by Microsoft CMD.',
    ],
    stack: ['Python', 'AI / NLP', 'TF-IDF', 'SBERT'],
    repoUrl: 'https://github.com/ThulasiPD/Ai-ResumeScreeningSystem',
  },
  {
    id: 'bookmyshoot',
    index: '02',
    title: 'BookMyShoot',
    subtitle: 'PhotoShoot Booking System',
    category: 'Full-Stack Web',
    badge: 'Mini-Project Prize',
    tagline:
      'Full-stack Java and JSP web application connecting photography customers with studio slot management.',
    summary:
      'Built a full-stack booking platform using JSP for customer booking pages and a studio administration dashboard, backed by Java, JDBC, and a MySQL relational database.',
    highlights: [
      'Enabled customers to browse open photoshoot slots and submit structured booking requests.',
      'Built a studio staff dashboard to review incoming requests and accept or reject bookings.',
      'Persisted customer records, slot availability, and booking states via Java and JDBC in MySQL.',
      'Won a mini-project prize for the PhotoShoot Booking System.',
    ],
    stack: ['Java', 'JSP', 'JDBC', 'MySQL'],
    repoUrl: 'https://github.com/ThulasiPD/PhotoshootBookingSystem-JFS',
  },
  {
    id: 'greenstreak',
    index: '03',
    title: 'GreenStreak',
    subtitle: 'Gamified Environmental Education Platform',
    category: 'Full-Stack Web',
    badge: 'Smart India Hackathon 2025',
    tagline:
      'Habit-building environmental learning platform featuring teacher-guided activities, streaks, and leaderboards.',
    summary:
      'Collaborated with Team Code Busters for Smart India Hackathon 2025 to build an interactive platform where students complete daily or weekly indoor and outdoor environmental tasks.',
    highlights: [
      'Structured daily and weekly environmental activities guided by an assigned teacher.',
      'Implemented participation streaks and live leaderboard tracking to encourage consistency.',
      'Added achievement badges and e-certificates to reward student participation.',
    ],
    stack: ['HTML', 'JavaScript', 'Python', 'SIH 2025'],
  },
  {
    id: 'staffstamp',
    index: '04',
    title: 'StaffStamp',
    subtitle: 'Smart Attendance System',
    category: 'Desktop Apps',
    badge: 'Desktop Application',
    tagline:
      'Dual-dashboard Python desktop application for selfie-based employee attendance and departmental reporting.',
    summary:
      'Built a desktop attendance management system in Python and PyQt6 with dedicated workflows for employees and administrators, integrating OpenCV, pandas, and Matplotlib.',
    highlights: [
      'Created an employee dashboard to mark attendance via selfie capture, inspect attendance history, and submit leave requests.',
      'Built an administrator dashboard to manage employee records and departments and track attendance.',
      'Generated weekly and monthly analytical attendance reports using pandas and Matplotlib.',
    ],
    stack: ['Python', 'PyQt6', 'OpenCV', 'pandas', 'Matplotlib'],
    repoUrl: 'https://github.com/ThulasiPD/SmartAttendanceSystem',
  },
]

export const CAPABILITIES = [
  {
    group: 'Languages & Frontend',
    description: 'Core programming, object-oriented problem solving, and responsive web interfaces.',
    items: ['Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    group: 'AI, NLP & Libraries',
    description: 'Desktop interfaces, data processing, and applied natural language processing.',
    items: [
      'PyQt6',
      'pandas',
      'NumPy',
      'LangChain',
      'TF-IDF',
      'SBERT',
      'Text Preprocessing',
      'GAN',
      'OpenCV',
      'Matplotlib',
    ],
  },
  {
    group: 'Databases & Tooling',
    description: 'Relational schema design, SQL querying, database connectivity, and developer tools.',
    items: ['SQL', 'SQLite', 'MySQL', 'JDBC', 'GitHub', 'Eclipse IDE', 'Visual Studio', 'Windows'],
  },
]

export const EDUCATION = [
  {
    period: '2023 — 2027',
    degree: 'B.Tech, Computer Science & Information Technology',
    institution: 'Presidency University, Bengaluru',
    score: 'CGPA: 8.58',
  },
  {
    period: 'Pre-University (PUC)',
    degree: 'Pre-University Course',
    institution: 'Shree Dharmasthala Manjunatheshwara PU College, Ujire',
    score: '89%',
  },
  {
    period: 'Secondary School (SSLC)',
    degree: 'SSLC',
    institution: 'SSPO High School, Mangalore',
    score: '93%',
  },
]

export const CERTIFICATIONS_AND_ACHIEVEMENTS = [
  {
    title: 'Q-Prayoga 2026 – Building the Quantum Technology Stack (Cohort 1)',
    issuer: 'Quantum Research Park, IISc Bengaluru',
    detail: 'Three-day workshop · 25–27 November 2026',
  },
  {
    title: 'Lead Student Coordinator — Namma Suraksha 2.0 National Hackathon',
    issuer: 'Leadership & Event Execution',
    detail: 'Led the student organizing team in planning and running the national hackathon.',
  },
  {
    title: 'HackerRank Certification',
    issuer: 'HackerRank',
    detail: 'JavaScript, React, Java',
  },
  {
    title: 'Programming Fundamentals in Java',
    issuer: 'Great Learning',
    detail: 'Core Java & Object-Oriented Programming',
  },
]
