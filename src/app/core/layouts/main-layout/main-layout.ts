import { Component } from '@angular/core';
import { Header, Footer } from "@/core/components";

@Component({
  selector: 'app-main-layout',
  imports: [Header, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {}
