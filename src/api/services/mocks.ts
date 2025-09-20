import { simulateDelayUtil } from 'api/utils/simulate-delay,util';
import { Request, Response } from 'express';
export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: number;
  tags: string[];
  category: string;
}

export const MOCK_SERVICES: BlogPost[] = [
  {
    id: 1,
    title: 'Angular 20: Nuevas Características y Mejoras',
    excerpt:
      'Descubre las últimas funcionalidades que trae Angular 20 y cómo pueden mejorar tu desarrollo...',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
    date: '15 Sep 2025',
    readTime: 7,
    tags: ['Angular', 'TypeScript', 'Web'],
    category: 'Angular',
  },
  {
    id: 2,
    title: 'SCSS Avanzado: Tips y Trucos Profesionales',
    excerpt: 'Aprende técnicas avanzadas de SCSS para escribir CSS más mantenible y eficiente...',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop',
    date: '12 Sep 2025',
    readTime: 5,
    tags: ['CSS', 'SCSS', 'Frontend'],
    category: 'CSS',
  },
  {
    id: 3,
    title: 'TypeScript: Patrones de Diseño Modernos',
    excerpt:
      'Explora patrones de diseño avanzados en TypeScript que harán tu código más robusto...',
    image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=250&fit=crop',
    date: '10 Sep 2025',
    readTime: 8,
    tags: ['TypeScript', 'Patterns', 'Architecture'],
    category: 'TypeScript',
  },
  {
    id: 4,
    title: 'Optimización de Performance en Aplicaciones Web',
    excerpt:
      'Técnicas y estrategias para mejorar el rendimiento de tus aplicaciones web modernas...',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
    date: '8 Sep 2025',
    readTime: 6,
    tags: ['Performance', 'Web', 'Optimization'],
    category: 'Web Dev',
  },
];

export const getService = async (req: Request, res: Response) => {
  await simulateDelayUtil(1000);
  res.json(MOCK_SERVICES);
};
