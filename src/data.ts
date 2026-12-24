// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file, not the sections.
// Everything below comes from your résumé; nothing is invented.
// ─────────────────────────────────────────────────────────────
import {
  ClipboardCheck,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Route,
  type LucideIcon,
} from 'lucide-react';

export const profile = {
  name: 'Piyush Singh Negi',
  firstName: 'piyush',
  tagline: 'a cs undergraduate building full-stack and graph-based applications',
  about:
    "I'm a Computer Science and Engineering student passionate about building modern, responsive, and user-friendly web applications. I enjoy turning ideas into practical digital solutions through clean code, thoughtful design, and efficient problem-solving!",
  lookingFor: 'Open to Software Development Engineer and Data/ML internships and roles.',
  email: 'negipiyush957@gmail.com',
  // Add a photo to public/ (a cut-out PNG with a transparent background looks
  // best), then set this to e.g. '/photo.png'. Empty shows a gradient glow.
  photo: '/photo.webp',
};

// Paste your profile URLs here. Links left empty are hidden on the page.
export const socials: { label: string; href: string }[] = [
  { label: 'GitHub', href: '' },
  { label: 'LinkedIn', href: '' },
  { label: 'LeetCode', href: '' },
  { label: 'CodeChef', href: '' },
];

export type Skill = { name: string; icon: LucideIcon };

const lang = (name: string): Skill => ({ name, icon: Code2 });
const fw = (name: string): Skill => ({ name, icon: Layers });
const db = (name: string): Skill => ({ name, icon: Database });
const tool = (name: string): Skill => ({ name, icon: GitBranch });
const core = (name: string): Skill => ({ name, icon: Cpu });

// Row 1 scrolls right, row 2 scrolls left.
export const skillRows: [Skill[], Skill[]] = [
  [
    lang('Java'), lang('Python'), lang('C++'), lang('JavaScript'), lang('SQL'),
    lang('HTML'), lang('CSS'), fw('Spring Boot'), fw('FastAPI'), fw('React.js'),
    fw('Redux Toolkit'), fw('Node.js'), fw('Express.js'), fw('Tailwind CSS'), fw('Bootstrap'),
  ],
  [
    db('PostgreSQL (PostGIS)'), db('MySQL'), db('MongoDB'), db('Redis'), db('Neo4j'),
    tool('Git'), tool('GitHub'), tool('VS Code'), core('Data Structures & Algorithms'),
    core('OOP'), core('DBMS'), core('Operating Systems'), core('Computer Networks'),
  ],
];

export const experience = [
  {
    title: 'Web Development Intern',
    org: 'ThinkEdge',
    when: 'Jun – Jul 2026',
    description:
      'Built a student course-enrolment page with React.js and Node.js, used by the internal team for testing. Developed 4 REST APIs for login and course data with Express.js and MongoDB, and made pages mobile-responsive with Tailwind CSS.',
  },
  {
    title: 'B.Tech, Computer Science & Engineering',
    org: 'Graphic Era Hill University, Bhimtal',
    when: '2024 – 2028',
    description:
      'CGPA 8.2 / 10. Core coursework in data structures and algorithms, object-oriented programming, DBMS, operating systems and computer networks.',
  },
  {
    title: 'Problem solving & certifications',
    org: 'LeetCode · NPTEL · AWS',
    when: '2025 – 2026',
    description:
      'Solved 250+ data structures and algorithms problems on LeetCode. Certified in Data Structures and Algorithms (NPTEL, 2026) and AWS Cloud Practitioner Essentials (Amazon Web Services, 2025).',
  },
  {
    title: 'Hackathons',
    org: 'Graphic Era Hill University',
    when: '',
    description:
      'Participated in the Smart India Hackathon (SIH) internal round at GEHU Bhimtal and the Sarthi 2026 hackathon at GEHU Dehradun.',
  },
];

export type Project = {
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  icon: LucideIcon;
  /** GitHub repo or live demo. Empty hides the button. */
  link: string;
  /** Optional screenshots in public/, e.g. ['/projects/route-1.png', ...]. Up to 3. */
  images: string[];
};

export const projects: Project[] = [
  {
    name: 'Hybrid Shortest Path System',
    category: 'Full-stack · Geospatial',
    summary:
      'A real-time geographic routing platform that combines graph algorithms with predictive models to find optimal routes.',
    highlights: [
      'Interactive React dashboard with Mapbox GL JS that draws routes on a live map',
      'Geospatial queries optimised with PostgreSQL (PostGIS)',
      'Graph traversal handled in Neo4j',
    ],
    stack: ['Python', 'FastAPI', 'React.js', 'Mapbox GL JS', 'Neo4j', 'PostgreSQL (PostGIS)'],
    icon: Route,
    link: '',
    images: [],
  },
  {
    name: 'Online Examination Portal',
    category: 'Full-stack · Real-time',
    summary: 'A secure online examination platform built for many concurrent users.',
    highlights: [
      'Spring Boot backend with a React + Redux Toolkit frontend',
      'Real-time client–server communication over WebSockets',
      'Redis caching to improve application performance',
    ],
    stack: ['Java', 'Spring Boot', 'React.js', 'Redux Toolkit', 'Redis', 'PostgreSQL', 'WebSockets'],
    icon: ClipboardCheck,
    link: '',
    images: [],
  },
];
