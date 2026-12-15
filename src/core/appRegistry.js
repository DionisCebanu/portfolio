import {
  UserRound,
  Folder,
  ShieldCheck,
  Landmark,
  Award,
  Globe,
  Cpu,
  FileText,
  Mail,
  Settings
} from 'lucide-react';

export const APP_REGISTRY = [
  {
    id: 'about',
    labelKey: 'icons.about',
    icon: UserRound,
    defaultPosition: { x: 350, y: 200 }
  },
  {
    id: 'projects',
    labelKey: 'icons.projects',
    icon: Folder,
    defaultPosition: { x: 24, y: 124 }
  },
  {
    id: 'cybersecurity',
    labelKey: 'icons.cybersecurity',
    icon: ShieldCheck,
    defaultPosition: { x: 24, y: 224 }
  },
  {
    id: 'banking',
    labelKey: 'icons.banking',
    icon: Landmark,
    defaultPosition: { x: 24, y: 324 }
  },
  {
    id: 'certificates',
    labelKey: 'icons.certificates',
    icon: Award,
    defaultPosition: { x: 24, y: 424 }
  },
  {
    id: 'webcraft',
    labelKey: 'icons.webcraft',
    icon: Globe,
    defaultPosition: { x: 124, y: 24 }
  },
  {
    id: 'ai-solutions',
    labelKey: 'icons.aiSolutions',
    icon: Cpu,
    defaultPosition: { x: 124, y: 124 }
  },
  {
    id: 'resume',
    labelKey: 'icons.resume',
    icon: FileText,
    defaultPosition: { x: 124, y: 224 }
  },
  {
    id: 'contact',
    labelKey: 'icons.contact',
    icon: Mail,
    defaultPosition: { x: 124, y: 324 }
  },
  {
    id: 'settings',
    labelKey: 'icons.settings',
    icon: Settings,
    defaultPosition: { x: 124, y: 424 }
  }
];

export function getAppById(appId) {
  return APP_REGISTRY.find(app => app.id === appId);
}