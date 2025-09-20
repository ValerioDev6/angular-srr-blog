import { LandingService } from '@/core/services/landing-service';
import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { Meta, Title } from '@angular/platform-browser';
import { Card } from './components/card/card';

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

@Component({
  selector: 'app-home',
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, MatBadgeModule, Card],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private landingService = inject(LandingService);
  offServices = toSignal(this.landingService.getOffServices());
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);
  private document = inject(DOCUMENT);
  protected readonly totalPosts = signal(24);
  protected readonly categories = signal(['Angular', 'TypeScript', 'Web Dev', 'CSS', 'JavaScript']);

  constructor() {
    // ✅ 1. TITLE - Dinámico y optimizado
    const pageTitle = 'Blog Angular 20 SSR | Noticias Frontend y TypeScript 2024';
    this.titleService.setTitle(pageTitle);

    // ✅ 2. META DESCRIPTION - Más descriptiva
    this.metaService.updateTag({
      name: 'description',
      content:
        'Descubre las últimas noticias sobre Angular 20, SSR, TypeScript y desarrollo frontend. Tutoriales, tips y mejores prácticas para desarrolladores web en 2024.',
    });

    // ✅ 3. KEYWORDS - Más específicas
    this.metaService.updateTag({
      name: 'keywords',
      content:
        'Angular 20, SSR, Server-Side Rendering, TypeScript, Frontend, JavaScript, Web Development, Angular Material, SCSS, BEM',
    });

    // ✅ 4. AUTHOR
    this.metaService.updateTag({
      name: 'author',
      content: 'Tu Nombre o Empresa',
    });

    // ✅ 5. ROBOTS
    this.metaService.updateTag({
      name: 'robots',
      content: 'index, follow',
    });

    // ✅ 6. VIEWPORT (si no está en index.html)
    this.metaService.updateTag({
      name: 'viewport',
      content: 'width=device-width, initial-scale=1.0',
    });

    // ✅ 7. CHARSET (si no está en index.html)
    this.metaService.updateTag({
      charset: 'UTF-8',
    });
  }
}
