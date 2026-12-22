import {
  FolderCode,
  Award,
  ShieldCheck,
  Landmark,
} from 'lucide-react';

export const RESUME_FILES = {
  en: null,
  fr: null,
};

export const RESUME_SKILLS = [
  {
    id: 'programming',
    items: [
      'JavaScript',
      'TypeScript',
      'Java',
      'Python',
      'PHP',
      'SQL',
    ],
  },
  {
    id: 'frameworks',
    items: [
      'React',
      'React Native',
      'Angular',
      'Node.js',
      'Spring Boot',
      'Laravel',
    ],
  },
  {
    id: 'infrastructure',
    items: [
      'Linux',
      'Windows Server',
      'Networking',
      'Cisco Packet Tracer',
      'Apache',
      'MySQL',
      'PostgreSQL',
    ],
  },
  {
    id: 'tools',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'Figma',
      'CI/CD',
    ],
  },
];

export const RESUME_APPLICATIONS = [
  {
    id: 'projects',
    icon: FolderCode,
  },
  {
    id: 'certificates',
    icon: Award,
  },
  {
    id: 'cybersecurity',
    icon: ShieldCheck,
  },
  {
    id: 'banking',
    icon: Landmark,
  },
];