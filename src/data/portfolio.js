/**
 * ============================================================
 *  ALL PORTFOLIO CONTENT LIVES HERE.
 *  Edit text, links, skills, projects etc. in this one file —
 *  no need to touch any component.
 * ============================================================
 */

// Files in /public are served from the site root. BASE_URL keeps
// them working on GitHub Pages sub-paths too — don't remove it.
const asset = (file) => `${import.meta.env.BASE_URL}${file}`

export const profile = {
  name: 'Shanmuga Priya S',
  initials: 'SP',
  roles: ['Software Developer', 'Full Stack Developer', 'AI Engineer'],
  intro: 'Final-year IT student building responsive web apps and AI-powered tools.',
  location: 'Theni, Tamil Nadu, India',
  email: 'shanmugapriyas0905@gmail.com',
  photo: asset('profile.jpg'),
  photoCutout: asset('profile-cutout.webp'), // same photo, background removed (hero card)
  resume: asset('Shanmuga_Priya_S_Resume.pdf'), // replace public/Shanmuga_Priya_S_Resume.pdf
  resumeFileName: 'Shanmuga_Priya_S_Resume.pdf',
  // Optional image of the résumé's first page, shown on phones instead of the PDF preview
  resumeThumb: asset('resume-thumb.png'),
  // glass badges on the hero photo
  heroBadge: { education: 'B.Sc. IT · CGPA 8.7', college: 'Nadar Saraswathi College' },
  available: 'Open to Software Developer & AI Engineer roles',
}

export const socials = {
  github: 'https://github.com/stackwithshanmu',
  linkedin: 'https://www.linkedin.com/in/shanmuga-priya-s2609',
}

// Navbar links — `id` must match each section's id
export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    "Hi! I'm a final-year Information Technology student with a strong foundation in Python, JavaScript, MySQL and web development.",
    'I build responsive web apps with Django, React and JavaScript, and AI-powered tools using the Gemini API. I enjoy breaking down hard problems, leading small teams and collaborating to ship things that actually work.',
  ],
  // Animated "From A → B → C" line in the About section
  path: ['NEET prep', 'IT', 'AI'],
  learning: 'Right now I’m going deeper into LangChain, RAG pipelines and LangGraph for building AI agents, and sharpening my DSA every day.',
  // `value` is animated as a count-up; `decimals` controls 8.7 vs 8
  stats: [
    { value: 4, suffix: '+', label: 'Projects built' },
    { value: 8.7, decimals: 1, label: 'CGPA' },
    { value: 74, suffix: '%', label: 'TCS NQT score' },
    { value: 1, label: 'Internship' },
  ],
}

/**
 * Skills. `icon` is a key from the ICONS map in src/components/ui/icons.js.
 * If an icon key doesn't exist, a neutral code icon is shown instead.
 * Optional `level` (0–100) sets how far the hover bar fills, e.g. { name: 'Python', icon: 'python', level: 85 }.
 * Without it the bar simply sweeps across.
 */
export const skillGroups = [
  {
    title: 'Technical Skills',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'React.js', icon: 'react' },
    ],
  },
  {
    title: 'Backend & Databases',
    skills: [
      { name: 'Django', icon: 'django' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Google Colab', icon: 'colab' },
    ],
  },
  {
    title: 'AI / ML & Data',
    wide: true, // spans two columns
    skills: [
      { name: 'Gemini API', icon: 'gemini' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'Scikit-learn', icon: 'sklearn' },
      { name: 'NumPy', icon: 'numpy' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'Matplotlib', icon: 'chart' },
    ],
  },
]

export const softSkills = ['Team Collaboration', 'Adaptability', 'Quick Learning', 'Analytical Thinking']

export const currentlyLearning = [
  { name: 'LangChain', icon: 'langchain' },
  { name: 'RAG', icon: 'rag' },
  { name: 'LangGraph', icon: 'graph' },
  { name: 'DSA', icon: 'dsa' },
]

/**
 * Projects. To add one, copy a block and edit it.
 *  - categories: any of 'AI', 'Web' (used by the filter buttons)
 *  - image: path to a screenshot in /public (e.g. asset('projects/qpg.png')).
 *           Leave '' to show the built-in illustrated mockup instead.
 *  - mockup: which illustration to draw when there's no image: 'paper' | 'invoice' | 'results' | 'generic'
 *  - github / live: replace '#' with real links ('' hides the button)
 *  - ongoing: true shows an "Ongoing project" badge (remove it when finished)
 */
export const projects = [
  {
    title: 'AI-Based Question Paper Generator',
    subtitle: "with Bloom's Taxonomy Tagging",
    categories: ['AI', 'Web'],
    description: 'Generates outcome-based question papers straight from syllabus PDFs using the Gemini API.',
    highlights: [
      'Generates OBE-based question papers from syllabus PDFs using the Gemini API',
      "CO–K level mapping with Bloom's taxonomy (K1–K6), blueprint generation and duplicate detection with Gemini embeddings",
      'Produces three paper sets (A/B/C) with answer keys, exported to DOCX and PDF in the college exam format',
    ],
    tech: ['Python', 'Django', 'Django Ninja', 'Next.js', 'TypeScript', 'Gemini API', 'SQLite', 'Tailwind CSS'],
    image: '',
    mockup: 'paper',
    ongoing: true, // remove this line when the project is finished
    github: '', // add the repo link when it's ready
    live: '',
  },
  {
    title: 'Invoice Processing System',
    subtitle: 'OCR + NLP data extraction',
    categories: ['AI', 'Web'],
    description: 'Full-stack app that automates data extraction from scanned invoice images.',
    highlights: [
      'Automates data extraction from scanned invoice images end to end',
      'OCR + NLP pipeline extracting 24+ structured fields with regex-based cleaning',
      'Exports processed data into styled, ready-to-use Excel reports',
    ],
    tech: ['Python', 'Flask', 'Tesseract OCR', 'spaCy', 'Regex', 'Pandas'],
    image: '',
    mockup: 'invoice',
    github: '', // paste the repo link here
    live: '',
  },
  {
    title: 'Email Spam Detection',
    subtitle: 'LSTM text classifier in TensorFlow',
    categories: ['AI'],
    description: 'Deep learning model that reads an email and predicts whether it is spam or a genuine message.',
    highlights: [
      'Trained on 10,000 labelled emails (8,500 ham, 1,500 spam), cleaned with regex and lowercased',
      'Keras TextVectorization with a 10,000-word vocabulary; every email padded or cut to 100 tokens',
      'Embedding (64-d) → LSTM (64) → Dropout → sigmoid output, trained with Adam and binary cross-entropy',
      'Found and fixed a data leak: a random split put 95% of test emails in the training set (a fake 100%), so the model is now tested only on emails whose sender, subject and message it has never seen',
      'On those unseen emails it catches every spam message but still over-flags some genuine ones (75% accuracy on the default split), which is documented in the repo',
    ],
    tech: ['Python', 'TensorFlow', 'Keras', 'LSTM', 'Pandas', 'Scikit-learn', 'Regex'],
    image: '',
    mockup: 'spam',
    github: 'https://github.com/stackwithshanmu/email-spam-detection',
    live: '',
  },
  {
    title: 'Student Result Management System',
    subtitle: 'Records, marks & publishing',
    categories: ['Web'],
    description: 'Web system for managing student records and subject-wise marks.',
    highlights: [
      'Manages student records and subject-wise marks in one place',
      'Custom authentication, result publishing and secure result retrieval',
      'User-friendly admin interface for academic records',
    ],
    tech: ['Python', 'Django', 'HTML5', 'CSS3', 'JavaScript'],
    image: '',
    mockup: 'results',
    github: 'https://github.com/stackwithshanmu/django-result-management',
    live: '',
  },
]

export const projectFilters = ['All', 'AI', 'Web']

export const experience = [
  {
    role: 'Advanced Python Intern',
    company: 'Heron Technologies',
    location: 'Coimbatore',
    period: '15 May 2026 – 29 May 2026',
    points: [
      'Built Python applications using OOP, file handling, exception handling and database connectivity',
      'Processed and visualized datasets with NumPy, Pandas and Matplotlib',
      'Strengthened debugging and problem-solving through practical assignments',
    ],
    tags: ['Python', 'OOP', 'NumPy', 'Pandas', 'Matplotlib'],
  },
]

export const education = [
  {
    degree: 'Bachelor of Information Technology',
    school: 'Nadar Saraswathi College of Arts and Science, Theni',
    period: '2024 – 2027',
    score: 'CGPA 8.7 / 10',
  },
  {
    degree: 'Higher Secondary (12th)',
    school: 'Theni Melapettai Hindu Nadar Uravinmurai Matric Hr. Sec. School',
    period: '2022 – 2023',
    score: '81%',
  },
]

/**
 * Certifications & achievements. Add more by copying a block.
 *  - type: 'certification' | 'achievement'
 *  - image: certificate picture in public/certificates/ (shown on the card,
 *           opens full size on click); leave '' if you don't have one
 *  - breakdown: optional small score table under the detail
 *  - link: external certificate URL ('' hides the button)
 */
export const certifications = [
  {
    title: 'TCS iON NQT – IT',
    issuer: 'Tata Consultancy Services',
    date: 'Nov 2026',
    detail: '74.08% overall (2222.34 / 3000), scaled score',
    breakdown: [
      { label: 'Foundation', value: '70.99%' },
      { label: 'Advanced', value: '83.61%' },
      { label: 'Coding (Python)', value: '73.81%' },
    ],
    type: 'certification',
    image: asset('certificates/tcs-nqt-scorecard.jpg'),
    imageAlt: 'TCS iON NQT IT score card for Shanmuga Priya S, total 74.08 percent, issued 3 December 2026',
    link: '',
  },
  {
    title: 'National Level Online Codathon',
    issuer: 'Zynova 2K26 · Ayya Nadar Janaki Ammal College, Sivakasi',
    date: '26 Feb 2026',
    detail: 'Took part in the national-level online codathon run by the Department of Computer Applications.',
    type: 'achievement',
    image: asset('certificates/zynova-2k26.jpg'),
    imageAlt: 'Zynova 2K26 certificate of participation in the National Level Online Codathon, awarded to Shanmuga Priya S on 26 February 2026',
    link: '',
  },
]

/**
 * Contact form. Uses Formspree (free):
 *  1. Sign up at https://formspree.io and create a form
 *  2. Copy its ID (the part after /f/ in https://formspree.io/f/xxxxabcd)
 *  3. Paste it below. Until then the form tells visitors to email you directly.
 */
export const contactForm = {
  formspreeId: 'YOUR_FORMSPREE_ID',
}

// Quick summary card next to the résumé preview
export const resumeSummary = {
  topSkills: ['Python', 'Django', 'React.js', 'Gemini API', 'MySQL'],
}
