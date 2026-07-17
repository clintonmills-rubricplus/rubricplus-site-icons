// Site-wide constants: identity, navigation, the six product views.

export const SITE = {
  name: 'rubric+',
  domain: 'https://www.rubricplus.com',
  email: 'info@rubricplus.com',
  linkedin: 'https://www.linkedin.com/company/rubricplus/',
  youtube: 'https://www.youtube.com/@rubric-plus',
  tagline: 'Assessment evidence for Australian schools, kept at the depth teachers mark it.',
  blurb: 'rubric+ stores the marking teachers already do and carries the evidence to everyone who can help the student.',
};

export const NAV = [
  { label: 'How it works', href: '/how-it-works' },
  { label: 'The platform', href: '/platform' },
  { label: "Who it's for", href: '/who-its-for' },
  { label: 'Security', href: '/security' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
];

// The six views onto one body of evidence, mapped to their module logos.
// Each blurb names the depth that role actually reads, in plain terms.
export const VIEWS = [
  { key: 'studio', name: 'Studio', who: 'Teachers', logo: '/brand/module-logos/trimmed/studio.png', blurb: 'Mark a class, review it, verify it. The whole class on one heat map, every descriptor of every student.' },
  { key: 'publisher', name: 'Publisher', who: 'Heads of Faculty and Coordinators', logo: '/brand/module-logos/trimmed/publisher.png', blurb: 'Every class in the subject, by descriptor and by question, run from creation through to the QCAA sheet.' },
  { key: 'intelligence', name: 'Intelligence', who: 'Leaders', logo: '/brand/module-logos/trimmed/intelligence.png', blurb: 'Cohorts, subjects and years side by side, and every figure still traces to a descriptor a teacher marked.' },
  { key: 'discovery', name: 'Discovery', who: 'Students', logo: '/brand/module-logos/trimmed/discovery.png', blurb: 'Your own result beside the course average, descriptor by descriptor, with the next thing to work on named.' },
  { key: 'journey', name: 'Journey', who: 'Senior students', logo: '/brand/module-logos/trimmed/journey.png', blurb: 'Every mark rolls up to a live ATAR estimate, with the gap to your target shown in marks.' },
  { key: 'perspective', name: 'Perspective', who: 'Parents', logo: '/brand/module-logos/trimmed/perspective.png', blurb: "The descriptors the teacher marked and the comment they wrote, word for word, in plain terms." },
];
