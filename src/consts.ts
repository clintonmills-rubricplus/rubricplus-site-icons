// Site-wide constants: identity, navigation, the six product views.

export const SITE = {
  name: 'rubric+',
  domain: 'https://www.rubricplus.com',
  email: 'info@rubricplus.com',
  linkedin: 'https://www.linkedin.com/company/rubricplus/',
  youtube: 'https://www.youtube.com/@rubric-plus',
  tagline: 'Assessment evidence for Australian schools, kept at the depth teachers mark it.',
  blurb: 'rubric+ captures the marking teachers already do and carries the evidence to everyone who can help the student.',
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
export const VIEWS = [
  { key: 'studio', name: 'Studio', who: 'Teachers', logo: '/brand/module-logos/trimmed/studio.png', blurb: 'Mark a class, review it, verify it.' },
  { key: 'publisher', name: 'Publisher', who: 'Heads of Faculty', logo: '/brand/module-logos/trimmed/publisher.png', blurb: 'Run the assessment lifecycle and publish.' },
  { key: 'intelligence', name: 'Intelligence', who: 'Leaders', logo: '/brand/module-logos/trimmed/intelligence.png', blurb: 'See across cohorts, subjects and years.' },
  { key: 'discovery', name: 'Discovery', who: 'Students', logo: '/brand/module-logos/trimmed/discovery.png', blurb: 'Read your own evidence, criterion by criterion.' },
  { key: 'journey', name: 'Journey', who: 'Senior students', logo: '/brand/module-logos/trimmed/journey.png', blurb: 'Track growth and set ATAR targets.' },
  { key: 'perspective', name: 'Perspective', who: 'Parents', logo: '/brand/module-logos/trimmed/perspective.png', blurb: 'See what the teacher saw.' },
];

export const PERSONAS = [
  { label: 'Teachers', href: '/who-its-for#teachers' },
  { label: 'Heads of Faculty', href: '/who-its-for#heads-of-faculty' },
  { label: 'Leaders', href: '/who-its-for#leaders' },
  { label: 'Students', href: '/who-its-for#students' },
  { label: 'Parents', href: '/who-its-for#parents' },
];
