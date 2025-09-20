import { LandingService } from '@/core/services/landing-service';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-blog-detail',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatBadgeModule,
    MatDividerModule,
    MatToolbarModule,
  ],
  templateUrl: './blog-detail.html',
  styleUrl: './blog-detail.scss',
})
export class BlogDetail implements OnInit {
  private readonly _blogService = inject(LandingService);
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);

  loading = signal(false);
  error = signal<string | null>(null);

  private blogId = this.activatedRoute.snapshot.params['slug'];
  blog = toSignal(this._blogService.getPostBySlug(this.blogId));

  ngOnInit(): void {
    console.log('Blog Detail: ', this.activatedRoute.snapshot.params);
  }

  goBack() {
    this.router.navigate(['/']);
  }
  savePost(): void {
    const post = this.blog();
    if (!post) return;

    console.log(`Post ${post.id} guardado`);
    // Lógica para guardar/bookmark
  }

  printPost(): void {
    window.print();
  }
}
