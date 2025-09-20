import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
export interface Noticia {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: number;
  tags: string[];
  category: string;
  author: string;
}

@Component({
  selector: 'app-highlight',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatBadgeModule,
  ],
  templateUrl: './highlight.html',
  styleUrl: './highlight.scss',
})
export class Highlight {
  // ✅ Signals - Estado reactivo
  noticias = signal<Noticia[]>([
    {
      id: 1,
      title: 'Angular 20 revoluciona el desarrollo frontend',
      excerpt:
        'Las nuevas características de Angular 20 prometen mejorar significativamente la experiencia de desarrollo con mejor rendimiento.',
      image: 'https://via.placeholder.com/400x250/1976d2/ffffff?text=Angular+20',
      date: '2024-01-15',
      readTime: 5,
      tags: ['Angular', 'Frontend', 'Tecnología'],
      category: 'Desarrollo',
      author: 'Tech Team',
    },
    {
      id: 2,
      title: 'Material Design 3: El futuro de las interfaces',
      excerpt:
        'Google presenta la tercera generación de Material Design con nuevos componentes y mejores prácticas de UX.',
      image: 'https://via.placeholder.com/400x250/4caf50/ffffff?text=Material+3',
      date: '2024-01-14',
      readTime: 3,
      tags: ['Material Design', 'UX', 'Google'],
      category: 'Diseño',
      author: 'Design Team',
    },
    {
      id: 3,
      title: 'SCSS vs CSS: Ventajas del preprocesador',
      excerpt:
        'Descubre por qué SCSS se ha convertido en la herramienta favorita de los desarrolladores para escribir CSS escalable.',
      image: 'https://via.placeholder.com/400x250/ff9800/ffffff?text=SCSS+Tips',
      date: '2024-01-13',
      readTime: 7,
      tags: ['SCSS', 'CSS', 'Preprocesadores'],
      category: 'Estilos',
      author: 'Frontend Team',
    },
    {
      id: 4,
      title: 'Metodología BEM: CSS organizado y escalable',
      excerpt:
        'Aprende a organizar tus estilos CSS con la metodología BEM para proyectos grandes y mantenibles.',
      image: 'https://via.placeholder.com/400x250/9c27b0/ffffff?text=BEM+CSS',
      date: '2024-01-12',
      readTime: 4,
      tags: ['BEM', 'CSS', 'Metodología'],
      category: 'Buenas Prácticas',
      author: 'Architecture Team',
    },
    {
      id: 5,
      title: 'Signals en Angular: Reactividad simplificada',
      excerpt:
        'Los signals llegan para simplificar la gestión del estado reactivo en Angular con mejor rendimiento.',
      image: 'https://via.placeholder.com/400x250/f44336/ffffff?text=Angular+Signals',
      date: '2024-01-11',
      readTime: 6,
      tags: ['Signals', 'Angular', 'Reactividad'],
      category: 'Desarrollo',
      author: 'Angular Team',
    },
  ]);

  loadMore() {
    console.log('Cargando más noticias...');
  }

  saveNoticia(noticiaId: number) {
    console.log(`Noticia ${noticiaId} guardada`);
  }

  shareNoticia(noticiaId: number) {
    console.log(`Compartiendo noticia ${noticiaId}`);
  }
}
