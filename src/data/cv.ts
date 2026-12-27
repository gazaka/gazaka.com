/**
 * Everything on /cv. Edit here, not in the page.
 * Titles, dates and qualifications should match the PDF in public/.
 * Employers stay generic on purpose.
 */

export const now = {
  role: 'Acting Team Leader — IT Service Delivery',
  org: 'Social housing provider, North West England',
  since: 'Sep 2025 – present',
  location: 'Greater Manchester, UK',
};

/** Strength, the evidence for it, and the part of the page (or site) that backs it up. */
export const glance = [
  {
    strength: 'Service delivery',
    evidence:
      'Incidents, requests and escalations across tickets, email and in person. Desk performance and trends monitored for continuous improvement.',
    source: { label: 'IT Support Officer', href: '#support-officer' },
  },
  {
    strength: 'Leadership',
    evidence:
      'Coordinating workloads, priorities and deadlines for the IT service desk, and the escalation point for complex issues.',
    source: { label: 'Acting Team Leader', href: '#team-leader' },
  },
  {
    strength: 'Customer service',
    evidence: 'Thirteen years in a fast-paced, regulated bank before moving into user-facing IT support.',
    source: { label: 'High-street bank', href: '#banking' },
  },
  {
    strength: 'Microsoft 365',
    evidence: 'Administration of user access, Teams, SharePoint and OneDrive.',
    source: { label: 'IT Support Officer', href: '#support-officer' },
  },
  {
    strength: 'ITSM',
    evidence:
      'Halo ITSM, Freshdesk and Remedy. Supported a transition between ITSM platforms and helped introduce more structured ticket handling.',
    source: { label: 'Skills', href: '#skills' },
  },
  {
    strength: 'Technical',
    evidence:
      'A self-hosted homelab: Linux, Docker, networking and automation. NVQ Level 3 Infrastructure Technician.',
    source: { label: 'Projects', href: '/projects' },
  },
  {
    strength: 'Applied AI',
    evidence: 'LLM tooling, agent workflows and automation.',
    source: { label: 'Skills', href: '#skills' },
  },
];

export const roles = [
  {
    id: 'team-leader',
    title: 'Acting Team Leader — IT Service Delivery',
    org: 'Social housing provider',
    dates: 'Sep 2025 – present',
    points: [
      'Day-to-day leadership support for the IT service desk: coordinating workloads, priorities and deadlines, and acting as escalation point for complex issues.',
      'Helped introduce more structured ticket-handling processes, improving consistency and visibility across the team.',
      'Work with internal stakeholders and external suppliers to keep service delivery moving and resolve issues efficiently.',
      'Monitor service desk performance and trends to support continuous improvement.',
    ],
  },
  {
    id: 'support-officer',
    title: 'IT Support Officer — Service Delivery',
    org: 'Social housing provider',
    dates: 'Dec 2019 – present',
    points: [
      'Deliver day-to-day service desk support across tickets, email and in person; manage incidents, requests and escalations with clear communication throughout.',
      'Administer Microsoft 365: user access, Teams, SharePoint and OneDrive.',
      'Supported service improvement work, including the transition between ITSM platforms and ongoing process refinement.',
      'Onboarding, device deployment and asset tracking; clear user-facing communications for changes and rollouts.',
    ],
  },
  {
    id: 'apprentice',
    title: 'IT Infrastructure Technician Apprentice',
    org: 'Social housing provider',
    dates: 'Feb 2018 – Dec 2019',
    points: [
      'Completed the NVQ Level 3 Infrastructure Technician apprenticeship, earning CompTIA A+ and Microsoft Mobile Management along the way.',
      'Hands-on experience supporting systems, users and devices in a live environment.',
    ],
  },
  {
    id: 'banking',
    title: 'Customer Service & Operations Officer',
    org: 'High-street bank',
    dates: 'Feb 2004 – Jun 2017',
    points: [
      'Thirteen years of customer service in a fast-paced, regulated environment.',
      'Compliance with data protection, AML and banking regulations; the origin of the patience.',
    ],
  },
];

export const skills = [
  {
    group: 'Service desk',
    items: [
      'IT service desk operations',
      'Incident & request management',
      'ITSM tools: Halo ITSM, Freshdesk, Remedy',
      'Service improvement & change support',
      'Onboarding & device management',
    ],
  },
  {
    group: 'People and suppliers',
    items: ['Team coordination & leadership', 'Supplier coordination'],
  },
  {
    group: 'Technical',
    items: [
      'Microsoft 365 administration',
      'Data protection & information security',
      'Self-hosting, Docker & Linux (the homelab)',
      'Applied AI: LLM tooling, agent workflows & automation',
    ],
  },
];

export const quals = [
  'NVQ Level 3 — Infrastructure Technician (2019)',
  'CompTIA A+ (via apprenticeship, since lapsed)',
  'Microsoft Mobile Management (via apprenticeship, since lapsed)',
  'Certificate in Retail Banking — Level 3',
  'Certificate in Financial Services — Level 3',
  'Full UK driving licence',
];
