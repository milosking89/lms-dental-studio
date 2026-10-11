import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  host: { class: 'flex min-h-screen flex-col' },
  template: `
    <app-header />
    <main class="flex-grow">
      <router-outlet />
    </main>
    <app-footer />
  `,
})
export class App {}
