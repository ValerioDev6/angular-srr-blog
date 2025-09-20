import { Highlight, Home } from '@/features/index';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'actualidad',
    component: Highlight,
  },
  {
    path: 'blog/:slug',
    loadComponent: () => import('@/features/blog-detail/blog-detail').then((m) => m.BlogDetail),
  },
];
