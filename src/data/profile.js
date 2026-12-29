// Everything the site says about me that isn't a project or a skill.
// Edit copy here — components only lay it out.

export const profile = {
  name: 'Shanmuga Perumal',
  alias: 'RaG',
  headline: ['Ships', 'models.'],
  roles: 'MLOps · AI Engineering · ML Infrastructure',
  availability: 'Open to roles · Europe, Quebec & beyond',
  lede:
    'I turn AI models into software people can rely on. After three years keeping cloud systems running at Tech Mahindra, I’m finishing a master’s in AI at EPITA in Paris, so I can build both the model and everything it needs to run.',
  location: 'Paris',

  email: 'shanmugaperumal76@gmail.com',
  githubUser: 'shanmu-ss',
  github: 'https://github.com/shanmu-ss',
  linkedin: 'https://www.linkedin.com/in/bs5/',
  resume: 'https://www.canva.com/design/DAFxI7GaMrM/C9Yvk4KLhe2ThyG6EiG-dw/view',
  source: 'https://github.com/shanmu-ss/shanmu-portfolio',
};

// Skill badges that float around the portrait.
export const heroBadges = ['PyTorch', 'Terraform', 'Kubernetes', 'MLflow', 'AWS · GCP'];

export const stats = [
  { value: 3, suffix: '+ yrs', label: 'keeping cloud systems running at Tech Mahindra' },
  { value: 72, suffix: '%', label: 'best saving on cloud costs after a move to Google Cloud' },
  { value: 6, label: 'certifications across Google Cloud, AWS, Terraform and Azure' },
  { value: 85.5, decimals: 1, suffix: '%', label: 'accuracy of an AI model I trained to find buttons on a screen' },
];

export const about = {
  quote:
    'I spent three years keeping cloud systems running for real users. Now I’m learning how AI models are built. I’m most useful in between: turning a model that works on a laptop into a service people can rely on.',
};

export const experience = [
  {
    role: 'Cloud / DevOps Engineer',
    org: 'Tech Mahindra',
    period: '3+ years',
    points: [
      'Managed the full release pipeline for enterprise projects with Tekton, Jenkins, Terraform and GitHub',
      'Modernised infrastructure by moving critical systems to Google Cloud, cutting costs by up to 72%',
      'Automated setups on Docker, Kubernetes and OpenShift, with security built into every release (DevSecOps)',
      'Built a Dataflow pipeline that streamlined how data is written to PostgreSQL',
      'Kept systems healthy by tuning the monitoring tools: Splunk, Dynatrace and Grafana',
      'Solved complex issues in Spring Boot services and proved out Cloud Build for building them',
    ],
  },
];

export const education = [
  {
    degree: 'MSc Artificial Intelligence Systems',
    school: 'EPITA, Paris',
    period: 'In progress',
  },
  {
    degree: 'B.E. Mechatronics Engineering',
    school: 'Kamaraj College of Engineering & Technology',
    period: '2017 to 2021',
  },
];

export const languages = [
  { name: 'Tamil', level: 'Native' },
  { name: 'English', level: 'Professional' },
  { name: 'French', level: 'B1' },
];

export const certifications = [
  {
    name: 'Professional Cloud DevOps Engineer',
    issuer: 'Google Cloud',
    href: 'https://www.credential.net/eedd6fdb-cf73-420f-b9e8-7c41a5905314',
  },
  {
    name: 'Professional Cloud Security Engineer',
    issuer: 'Google Cloud',
    href: 'https://www.credly.com/badges/f0a4dbe4-7c7f-44d2-adba-11bff6e2a908/public_url',
  },
  {
    name: 'Associate Cloud Engineer',
    issuer: 'Google Cloud',
    href: 'https://www.credential.net/959b13ba-238e-413c-90e7-cf489845f5f8?key=5b0d0791ab64fde45d8c216a172b50c85b89c9ead77a45af5a06b3b863b1af46',
  },
  {
    name: 'Certified Developer Associate',
    issuer: 'AWS',
    href: 'https://www.credly.com/badges/fafe8c3a-c27d-46fd-aae2-9bf6d20f862e/public_url',
  },
  {
    name: 'Terraform Associate',
    issuer: 'HashiCorp',
    href: 'https://www.credly.com/badges/87ab01d8-3d36-4d02-8ebb-1d6d65bfb792',
  },
  {
    name: 'Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    href: 'https://www.credly.com/badges/fa601f2b-eff2-4237-8b3b-565fae441bc4',
  },
];

export const contact = {
  title: ['Let’s ship', 'something.'],
  pitch:
    'I’m looking for MLOps, AI-engineering and ML-infrastructure roles in Europe, Quebec and beyond, as an end-of-studies internship or a full-time position. If your team builds AI and needs it to run reliably, I’d like to hear from you.',
  beyond:
    'Beyond the terminal: guitar, played badly and enjoyed enormously. Poetry in Tamil. Firm opinions on filter coffee.',
};
