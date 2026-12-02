// ✏️ Edit the text on the site here. To add images, see README.md (no code needed).
export const site = {
  name: 'Manmita Rangrej',
  figmaUrl: 'https://www.figma.com/proto/uF9GkB5njdm9yNfF5P5caP/UI-Playground?node-id=53-94&t=6sOFPdmYPPEGh6t1-1',
  linkedInUrl: '', // Add your LinkedIn profile link when available.
  greeting: "HELLO, I'M MANMITA 👋",
  heroTitle: 'Learning, Creating & Exploring Through Design.',
  heroIntro:
    "I'm exploring the intersection of technology and creativity, learning how thoughtful design can turn ideas into meaningful digital experiences.",
  heroJourney:
    "I'm at the beginning of my UI/UX design journey, experimenting with visual elements, discovering new design possibilities and understanding how people interact with digital products.",
  closingTitle: 'Discovering the Art of Digital Experience.',
  closing:
    'Every idea is an opportunity to learn, experiment and create something meaningful.',
}

export const currentlyExploring = [
  { title: 'UI Design', description: 'Exploring visual layouts, colours, typography and components.' },
  { title: 'UX Research', description: 'Learning to understand users, their needs and pain points.' },
  { title: 'Wireframing', description: 'Turning early ideas into structured layouts and user flows.' },
  { title: 'Prototyping', description: 'Exploring interactions and bringing design ideas to life.' },
]

export const uxAreas = [
  { title: 'UX Research', description: 'Understanding users, their needs and challenges.', icon: 'research' },
  { title: 'User Personas', description: 'Representing user goals, needs and frustrations.', icon: 'persona' },
  { title: 'User Flows', description: 'Mapping how users navigate digital products.', icon: 'flow' },
  { title: 'Wireframing', description: 'Structuring layouts before visual design.', icon: 'wireframe' },
  { title: 'Prototyping', description: 'Exploring interactions and user experiences.', icon: 'prototype' },
  { title: 'Usability Testing', description: 'Learning to evaluate designs and identify usability issues.', icon: 'testing' },
]

export const uxProcess = [
  { title: 'Empathize', description: 'Learn about people and their context.' },
  { title: 'Define', description: 'Frame the need to be addressed.' },
  { title: 'Ideate', description: 'Explore possible ways forward.' },
  { title: 'Prototype', description: 'Make an idea tangible and interactive.' },
  { title: 'Test', description: 'Learn what works and what needs thought.' },
]

export const vidyaSetu = {
  title: 'VidyaSetu – AI-Powered Education Loan System',
  description:
    'An AI-powered education loan platform designed to simplify the student loan application process through structured applications, document management and eligibility assessment.',
  role: 'Student Portal UI Design & Frontend Development.',
  contributions: [
    'Student Dashboard',
    'Login and Registration',
    'Application Timeline',
    'Document Management',
    'OCR Review Interface',
    'Frontend Development',
  ],
  screens: [
    { id: '01', title: 'Student Dashboard', file: 'student-dashboard' },
    { id: '02', title: 'Eight-Step Loan Application', file: 'loan-application' },
    { id: '03', title: 'Loan Eligibility Assessment', file: 'loan-eligibility' },
    { id: '04', title: 'Document Management & Verification', file: 'document-management' },
  ],
  status: 'In development — not yet complete',
}

// `slug` must match a folder in src/assets/experiments/. To add a new experiment,
// add an object here and create a folder with the same slug.
export const experiments = [
  {
    id: '01', title: 'Iconography & Loading Interactions',
    media: ['icon-loading-states.webp'],
    learned: 'How small changes in icon shape, colour and rotation can communicate different interface states.',
  },
  {
    id: '02', title: 'Button & Component Variations',
    media: ['button-variations.webp'],
    learned: 'How shape, typography, spacing and contrast influence button appearance and visual hierarchy.',
  },
  {
    id: '03', title: 'Gradient & Colour Exploration',
    media: ['gradient-backgrounds.webp'],
    learned: 'How colour combinations and gradient transitions create different visual moods and appearances.',
  },
  {
    id: '04', title: 'Typography & Motion Exploration',
    media: ['typography-motion.webp'],
    learned: 'How typography, layering and movement can create expressive visual interactions.',
  },
  {
    id: '05', title: 'Gradient Components & Progress Indicators',
    media: ['gradient-cards.webp', 'progress-indicators.webp'],
    learned: 'How colour, shape and gradient transitions can make interface components more visually engaging.',
  },
]

export const learned = [
  'Exploring Figma components',
  'Understanding icon states',
  'Learning animation and micro-interactions',
  'Exploring colour combinations',
  'Understanding user-centred design',
  'Practising wireframing and prototyping',
]

export const tools = ['Figma', 'Canva', 'Photoshop']

export const skills = [
  'UI Design', 'UX Research', 'Wireframing', 'Prototyping',
  'Iconography', 'Component Exploration', 'Micro-Interactions', 'Visual Design',
]
