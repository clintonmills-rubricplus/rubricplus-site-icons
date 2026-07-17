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
// Each tile flips: the back shows the module's screen so the claim can be
// checked on the spot — a real capture where one exists (shot), the living
// scene otherwise (scene, same indices as the platform page's sceneFor map).
export const VIEWS = [
  { key: 'studio', name: 'Studio', who: 'Teachers', logo: '/brand/module-logos/trimmed/studio.png', blurb: 'Mark a class, review it, verify it. The whole class on one heat map, every descriptor of every student.', shot: '/screens/real/studio-marking.png', line: 'Marking a class, by descriptor and by question.' },
  { key: 'publisher', name: 'Publisher', who: 'Heads of Faculty and Coordinators', logo: '/brand/module-logos/trimmed/publisher.png', blurb: 'Every class in the subject, by descriptor and by question, run from creation through to the QCAA sheet.', shot: '/screens/real/publisher-analytics.png', line: 'The cohort review: histogram, with Topic, Students and Classes pivots.' },
  { key: 'intelligence', name: 'Intelligence', who: 'Leaders', logo: '/brand/module-logos/trimmed/intelligence.png', blurb: 'Cohorts, subjects and years side by side, and every figure still traces to a descriptor a teacher marked.', shot: '/screens/real/intelligence-timeline.png', line: "Across cohorts, subjects and years, built from the school's own marking." },
  { key: 'discovery', name: 'Discovery', who: 'Students', logo: '/brand/module-logos/trimmed/discovery.png', blurb: 'Your own result beside the course average, descriptor by descriptor, with the next thing to work on named.', scene: 14, line: 'Her result beside the course average, the next thing to work on named.' },
  { key: 'journey', name: 'Journey', who: 'Senior students', logo: '/brand/module-logos/trimmed/journey.png', blurb: 'Every mark rolls up to a live ATAR estimate, with the gap to your target shown in marks.', shot: '/screens/real/journey-results.png', line: 'Results rolling up toward the target the student set.' },
  { key: 'perspective', name: 'Perspective', who: 'Parents', logo: '/brand/module-logos/trimmed/perspective.png', blurb: "The descriptors the teacher marked and the comment they wrote, word for word, in plain terms.", scene: 19, line: 'See what the teacher saw.' },
];
