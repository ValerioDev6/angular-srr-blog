import { BlogPost } from '@/features/index';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LandingService {
  private readonly _http = inject(HttpClient);
  private baseURL = '/api';

  getOffServices(): Observable<BlogPost[]> {
    return this._http.get<BlogPost[]>(`${this.baseURL}/services`);
  }

  getPostBySlug(slug: string): Observable<BlogPost> {
    return this._http.get<BlogPost>(`${this.baseURL}/blog/${slug}`);
  }

  getPostsIDs(): Observable<string[]> {
    return this._http.get<string[]>(`${this.baseURL}/blog/ids`);
  }
}
