/*
 * Temporary public data provider for the Raxwo.lk team and careers pages.
 *
 * The public API contracts these records mirror are:
 * GET /employees/public-team
 * GET /recruitment/jobs?status=open
 * GET /recruitment/jobs/:id
 * POST /recruitment/apply/:id (not called by the frontend yet)
 *
 * Replacing these functions with API-backed implementations should not
 * require changes to the page components.
 */

export const mockEmployees = [
  {
    id: 'team-001',
    name: 'Raxwo Leadership',
    designation: 'Managing Director',
    department: 'Executive Leadership',
    role: 'director',
    employmentType: 'full-time',
    bio: 'Guiding Raxwo’s product vision, engineering standards, and customer partnerships.',
  },
  {
    id: 'team-002',
    name: 'Nadeesha Perera',
    designation: 'Director of Operations',
    department: 'Executive Leadership',
    role: 'director',
    employmentType: 'full-time',
    bio: 'Connecting people, process, and delivery so every client engagement keeps moving forward.',
  },
  {
    id: 'team-003',
    name: 'Kasun Fernando',
    designation: 'Engineering Lead',
    department: 'Software Engineering',
    role: 'manager',
    employmentType: 'full-time',
    bio: 'Supporting engineers as they build dependable, maintainable business software.',
  },
  {
    id: 'team-004',
    name: 'Tharushi Silva',
    designation: 'Creative Design Lead',
    department: 'Creative & Design',
    role: 'manager',
    employmentType: 'full-time',
    bio: 'Shaping clear, useful experiences across brand, product, and digital touchpoints.',
  },
  {
    id: 'team-005',
    name: 'Dilan Jayasinghe',
    designation: 'Senior Software Engineer',
    department: 'Software Engineering',
    role: 'employee',
    employmentType: 'full-time',
  },
  {
    id: 'team-006',
    name: 'Mihiri Wickramasinghe',
    designation: 'Frontend Engineer',
    department: 'Software Engineering',
    role: 'employee',
    employmentType: 'full-time',
  },
  {
    id: 'team-007',
    name: 'Sahan De Alwis',
    designation: 'UI/UX Designer',
    department: 'Creative & Design',
    role: 'employee',
    employmentType: 'full-time',
  },
  {
    id: 'team-008',
    name: 'Amani Rathnayake',
    designation: 'Digital Marketing Specialist',
    department: 'Digital Marketing',
    role: 'employee',
    employmentType: 'full-time',
  },
];

export const mockJobs = [
  {
    id: 'frontend-engineer',
    title: 'Frontend Engineer',
    department: 'Software Engineering',
    location: 'Gampaha, Sri Lanka · Hybrid',
    type: 'Full-time',
    salaryRange: { currency: 'LKR', min: 120000, max: 220000 },
    deadline: '2027-01-31',
    description: 'Build polished, accessible interfaces for the business products and digital experiences we deliver to growing companies.',
    requirements: [
      '2+ years of experience building production web applications.',
      'Comfortable collaborating with designers, backend engineers, and customers.',
      'Strong attention to responsive behaviour, accessibility, and maintainable code.',
    ],
    skills: ['React', 'JavaScript', 'CSS', 'REST APIs', 'Git'],
    createdAt: '2026-12-01',
  },
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    department: 'Software Engineering',
    location: 'Gampaha, Sri Lanka · Hybrid',
    type: 'Full-time',
    salaryRange: { currency: 'LKR', min: 110000, max: 200000 },
    deadline: '2027-02-15',
    description: 'Help us design and deliver reliable ERP and business software that makes everyday work simpler for our customers.',
    requirements: [
      'Experience with web application development and relational data.',
      'A practical approach to testing, debugging, and technical communication.',
      'Curiosity to learn new tools and understand real business workflows.',
    ],
    skills: ['Node.js', 'React', 'MongoDB', 'SQL', 'APIs'],
    createdAt: '2026-12-05',
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    department: 'Creative & Design',
    location: 'Sri Lanka · Hybrid',
    type: 'Full-time',
    salaryRange: { currency: 'LKR', min: 90000, max: 160000 },
    deadline: null,
    description: 'Turn complex business workflows into clear, friendly product experiences and visual systems.',
    requirements: [
      'A portfolio showing interface design and user-centred problem solving.',
      'Confidence working from discovery through wireframes and polished UI.',
      'Ability to explain design decisions and work closely with engineers.',
    ],
    skills: ['Figma', 'UX Research', 'Prototyping', 'Design Systems'],
    createdAt: '2026-12-08',
  },
];

export function classifyEmployee(employee) {
  const role = String(employee?.role || employee?.userId?.role || '').toLowerCase();
  const designation = String(employee?.designation || '').toLowerCase();
  if (role === 'director' || role === 'admin' || /director|ceo|founder|managing/.test(designation)) return 'director';
  if (role === 'manager' || /manager|lead|head|supervisor/.test(designation)) return 'manager';
  return 'employee';
}

export async function getPublicEmployees() {
  return { employees: mockEmployees };
}

export async function getPublicJobs() {
  return { jobs: mockJobs };
}

export async function getPublicJob(id) {
  return mockJobs.find(job => job.id === id) || null;
}
