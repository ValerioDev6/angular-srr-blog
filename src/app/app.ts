import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainLayout } from './core/layouts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MainLayout],
  template: `
    <app-main-layout>
      <router-outlet></router-outlet>
    </app-main-layout>
  `,
})
export class App {
  protected readonly title = signal('02-blog-20');
}
