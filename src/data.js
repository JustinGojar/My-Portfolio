// ─────────────────────────────────────────────────────────────
//  EDIT YOUR CONTENT HERE. Every section of the site reads from this file.
//  Images live in /public.
// ─────────────────────────────────────────────────────────────

export const profile = {
  brand: 'gojar.portfolio',
  siteUrl: 'gojar-portfolio.pages.dev',
  name: 'Justin L. Gojar',
  firstName: 'Justin',
  photo: '/avatar.webp',
  cv: 'https://drive.google.com/file/d/1VnmM_Mc_d1JEL7APnQ5w-uaAXZ6k22Lb/view?usp=drive_link',
  email: 'gojarjustinofficial@gmail.com',
  location: 'Bulan, Sorsogon, Philippines',
  headline: ['Frontend', 'Developer'],
  cardRole: 'Frontend Developer', // small text on the ID card
  roles: [
    'Frontend Developer',
    'React Developer',
    'Web Interface Builder',
    'Problem Solver',
  ],
  heroText:
    "Hi! I'm Justin, a frontend developer who builds web interfaces with React, JavaScript, and CSS. I turn ideas into responsive pages, reusable components, and thoughtful interactions that make websites easy to use.",
  about: [
    'I am a frontend developer and IT student at Sorsogon State University - Bulan Campus in Bulan, Sorsogon. I enjoy bringing ideas to life in the browser, with a focus on clear layouts, responsive design, and the small details that make an interface feel natural.',
    'My projects include Bulan Senior Care, a React-based system for managing senior citizen records and benefits, and Equalize Gender, an awareness platform with interactive charts and a quiz. Through these projects, I continue to grow my skills in component-based development, styling, and connecting interfaces to data.',
  ],
  quote: 'I build interfaces with care, one component and one interaction at a time.',
}

export const projects = [
  {
    slug: 'bulan-seniorcare',
    title: 'Bulan Senior Care',
    category: 'Full-Stack',
    image: '/projects/bulan-senior-care.webp',
    // slides for the project page carousel (the card on the Portfolio tab uses `image`)
    gallery: [
      { src: '/projects/bulan-senior-care.webp', alt: 'Bulan SeniorCare banner', caption: 'Bulan SeniorCare' },
      { src: '/projects/bulan-senior-care/landing-page.webp', alt: 'Bulan SeniorCare landing page', caption: 'Landing page' },
      { src: '/projects/bulan-senior-care/login-page.webp', alt: 'Bulan SeniorCare sign-in page', caption: 'Sign-in page' },
      { src: '/projects/bulan-senior-care/dashboard.webp', alt: 'Bulan SeniorCare system dashboard', caption: 'System dashboard' },
      { src: '/projects/bulan-senior-care/senior-records.webp', alt: 'Bulan SeniorCare senior records', caption: 'Senior records' },
      { src: '/projects/bulan-senior-care/eligibility-review.webp', alt: 'Bulan SeniorCare eligibility review', caption: 'Eligibility review' },
      { src: '/projects/bulan-senior-care/age-threshold.webp', alt: 'Bulan SeniorCare age threshold', caption: 'Age threshold' },
      { src: '/projects/bulan-senior-care/benefit-tracking.webp', alt: 'Bulan SeniorCare benefit tracking', caption: 'Benefit tracking' },
      { src: '/projects/bulan-senior-care/analytics.webp', alt: 'Bulan SeniorCare analytics', caption: 'Analytics' },
      { src: '/projects/bulan-senior-care/user-management.webp', alt: 'Bulan SeniorCare user management', caption: 'User management' },
      { src: '/projects/bulan-senior-care/my-profile.webp', alt: 'Bulan SeniorCare my profile', caption: 'My profile' },
    ],
    short:
      'A React web app with a staff dashboard, senior citizen records, and benefits tracking for local government.',
    description:
      'Bulan Senior Care is a senior-citizen management system built for the Office of Senior Citizen Affairs (OSCA) of the Local Government Unit of Bulan, Sorsogon. It digitizes senior citizen records and benefits tracking, and gives local government staff a dashboard to manage everything in one place.',
    tech: ['React', 'Node.js', 'MySQL', 'Vercel', 'Railway'],
    features: [
      'Senior citizen records management',
      'Benefits tracking',
      'Dashboard for local government staff',
      'Role-based access for staff accounts',
    ],
    live: 'https://bulan-senior-care.vercel.app/',
    repo: 'https://github.com/JustinGojar/Bulan_Senior_Care',
  },
  {
    slug: 'equalize',
    title: 'Equalize Gender',
    category: 'Front-End',
    image: '/projects/equalize-gender.webp',
    gallery: [
      { src: '/projects/equalize-gender.webp', alt: 'Equalize Gender banner', caption: 'Equalize Gender' },
      { src: '/projects/equalize-gender/home.webp', alt: 'Equalize home page', caption: 'Home' },
      { src: '/projects/equalize-gender/the-issue.webp', alt: 'The Issue page', caption: 'The Issue' },
      { src: '/projects/equalize-gender/statistics.webp', alt: 'Statistics page', caption: 'Statistics' },
      { src: '/projects/equalize-gender/laws-and-rights.webp', alt: 'Laws & Rights page', caption: 'Laws & Rights' },
      { src: '/projects/equalize-gender/inclusion.webp', alt: 'Inclusion page', caption: 'Inclusion' },
      { src: '/projects/equalize-gender/take-action.webp', alt: 'Take Action page', caption: 'Take Action' },
      { src: '/projects/equalize-gender/sources.webp', alt: 'Sources page', caption: 'Sources' },
    ],
    short:
      'A React and TypeScript awareness platform featuring interactive charts, a myth-or-fact quiz, and educational resources.',
    description:
      'A gender awareness and inclusion platform on gender-based violence and harassment, built around official Philippine data and laws (RA 9262, RA 9710, RA 11313, RA 11596), with interactive statistics, a myth-or-fact quiz, and take-action resources.',
    tech: ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS', 'Chart.js', 'Vercel'],
    features: [
      'Interactive statistics built on official Philippine data',
      'Myth-or-fact quiz',
      'Plain-language guides to RA 9262, RA 9710, RA 11313 and RA 11596',
      'Take-action resources',
    ],
    live: 'https://equalize-gender.vercel.app/',
    repo: 'https://github.com/JustinGojar/Equalize-Gender',
  },
]

export const certificates = [
  { title: 'Introduction to HTML', issuer: 'Sololearn · Issued Jan 23, 2025', image: '/certificates/sololearn-html.webp' },
  { title: 'Introduction to CSS', issuer: 'Sololearn · Issued Jan 29, 2025', image: '/certificates/sololearn-css.webp' },
  { title: 'Introduction to JavaScript', issuer: 'Sololearn · Issued Feb 1, 2025', image: '/certificates/sololearn-javascript.webp' },
]

// Grouped by category; icon keys map to logos in components/TechIcon.jsx
export const techStack = [
  {
    category: 'Frontend Development',
    items: [
      { name: 'HTML', icon: 'html', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
      { name: 'CSS', icon: 'css', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
      { name: 'JavaScript', icon: 'js', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
      { name: 'TypeScript', icon: 'ts', url: 'https://www.typescriptlang.org' },
      { name: 'Tailwind CSS', icon: 'tailwind', url: 'https://tailwindcss.com' },
      { name: 'React', icon: 'react', url: 'https://react.dev' },
      { name: 'Vite', icon: 'vite', url: 'https://vite.dev' },
    ],
  },
  {
    category: 'Backend Frameworks & Data',
    items: [
      { name: 'Python', icon: 'python', url: 'https://www.python.org' },
      { name: 'MySQL', icon: 'mysql', url: 'https://www.mysql.com' },
      { name: 'PHP', icon: 'php', url: 'https://www.php.net' },
      { name: 'Laravel', icon: 'laravel', url: 'https://laravel.com' },
      { name: 'Node.js', icon: 'node', url: 'https://nodejs.org' },
      { name: 'Express', icon: 'express', url: 'https://expressjs.com' },
    ],
  },
  {
    category: 'API & Browser Tools',
    items: [
      { name: 'Postman', icon: 'postman', url: 'https://www.postman.com' },
      { name: 'Playwright', icon: 'playwright', url: 'https://playwright.dev' },
    ],
  },
  {
    category: 'Hosting & Deployment',
    items: [
      { name: 'Vercel', icon: 'vercel', url: 'https://vercel.com' },
      { name: 'Railway', icon: 'railway', url: 'https://railway.com' },
      { name: 'Netlify', icon: 'netlify', url: 'https://www.netlify.com' },
      { name: 'Cloudflare', icon: 'cloudflare', url: 'https://www.cloudflare.com' },
      { name: 'Supabase', icon: 'supabase', url: 'https://supabase.com' },
    ],
  },
  {
    category: 'Design & Development Tools',
    items: [
      { name: 'Git', icon: 'git', url: 'https://git-scm.com' },
      { name: 'GitHub', icon: 'github', url: 'https://github.com' },
      { name: 'Figma', icon: 'figma', url: 'https://www.figma.com' },
      { name: 'Claude Code', icon: 'claude', url: 'https://claude.com/product/claude-code' },
      { name: 'Codex', icon: 'codex', url: 'https://openai.com/codex' },
      { name: 'Docker', icon: 'docker', url: 'https://www.docker.com' },
      { name: 'XAMPP', icon: 'xampp', url: 'https://www.apachefriends.org' },
      { name: 'VS Code', icon: 'vscode', url: 'https://code.visualstudio.com' },
      { name: 'Cursor', icon: 'cursor', url: 'https://cursor.com' },
    ],
  },
]

export const experience = [
  {
    period: '2024 — 2026',
    title: 'Capstone Project',
    place: 'Sorsogon State University - Bulan Campus',
    description: 'Led a team building Bulan Senior Care, developing its React frontend for records, benefits tracking, and staff dashboards alongside backend integration and deployment.',
  },
  {
    period: '2023 — Present',
    title: 'BS Information Technology',
    place: 'Sorsogon State University - Bulan Campus',
    description: 'Focused on learning IT fundamentals, software engineering, databases, app/web development and human-computer interaction.',
  },
]

export const socials = [
  { name: 'GitHub', handle: '@justingojar', url: 'https://github.com/justingojar', icon: 'github' },
  { name: 'LinkedIn', handle: 'Justin Gojar', url: 'https://www.linkedin.com/in/justingojar', icon: 'linkedin' },
  { name: 'Facebook', handle: '@gojar.justin', url: 'https://www.facebook.com/gojar.justin', icon: 'facebook' },
  { name: 'Telegram', handle: '@parzival609', url: 'https://t.me/parzival609', icon: 'telegram' },
  { name: 'Email', handle: 'gojarjustinofficial@gmail.com', url: 'mailto:gojarjustinofficial@gmail.com', icon: 'email', wide: true },
]
