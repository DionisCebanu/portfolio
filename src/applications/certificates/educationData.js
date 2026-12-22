import {
  GraduationCap,
  Trophy,
  Landmark,
} from 'lucide-react';

export const EDUCATION_RECORDS = [
  {
    id: 'mcgill',
    category: 'education',
    icon: GraduationCap,
    status: 'inProgress',
  },
  {
    id: 'maisonneuve',
    category: 'education',
    icon: GraduationCap,
    status: 'completed',
  },
  {
    id: 'barbara-seal',
    category: 'achievements',
    icon: Trophy,
    status: 'awarded',
  },
  {
    id: 'ifc',
    category: 'financialEducation',
    icon: Landmark,
    status: 'courseworkCompleted',
  },
];

export const EDUCATION_CATEGORIES = [
  'education',
  'achievements',
  'financialEducation',
];