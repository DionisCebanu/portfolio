import {
  Server,
  Network,
  LockKeyhole,
} from 'lucide-react';

export const CYBERSECURITY_AREAS = [
  {
    id: 'systems',
    icon: Server,
  },
  {
    id: 'networking',
    icon: Network,
  },
  {
    id: 'security',
    icon: LockKeyhole,
  },
];

export const CYBERSECURITY_LABS = [
  {
    id: 'server-infrastructure',
    icon: Server,
    technologies: [
      'Windows Server',
      'Ubuntu',
      'Apache',
      'PostgreSQL',
      'SSH',
    ],
  },
  {
    id: 'network-infrastructure',
    icon: Network,
    technologies: [
      'Cisco Packet Tracer',
      'IPv4',
      'TCP/IP',
      'Static Routing',
      'DHCP',
      'VLAN',
    ],
  },
];