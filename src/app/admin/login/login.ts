import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { firebaseNotConfigured } from '../../core/firebase';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  host: { class: 'block page-enter' },
  template: `
    <div class="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div class="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 shadow-xl">
        <div class="mb-8 text-center">
          <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-50 text-2xl text-brand-lime">
            <i class="fa-solid fa-user-lock"></i>
          </div>
          <h1 class="text-2xl font-extrabold text-brand-dark">Admin prijava</h1>
          <p class="mt-1 text-sm text-gray-500">Upravljanje cenovnikom i obaveštenjima</p>
        </div>

        @if (notConfigured) {
          <div class="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
            <i class="fa-solid fa-triangle-exclamation mr-1"></i>
            Firebase još nije podešen. Upišite konfiguraciju u <code>src/environments/environment.ts</code>.
          </div>
        }

        <form (ngSubmit)="submit()" class="space-y-5">
          <div>
            <label class="form-label" for="email">Email</label>
            <input id="email" name="email" type="email" autocomplete="username" required [(ngModel)]="email" class="form-input" />
          </div>
          <div>
            <label class="form-label" for="password">Lozinka</label>
            <input id="password" name="password" type="password" autocomplete="current-password" required [(ngModel)]="password" class="form-input" />
          </div>
          @if (error()) {
            <p class="rounded-xl bg-red-50 p-3 text-sm text-red-700"><i class="fa-solid fa-circle-exclamation mr-1"></i> {{ error() }}</p>
          }
          <button type="submit" class="btn-primary w-full py-3.5" [disabled]="loading() || !email || !password">
            @if (loading()) { <i class="fa-solid fa-spinner fa-spin"></i> } Prijavi se
          </button>
        </form>
      </div>
    </div>
  `,
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly notConfigured = firebaseNotConfigured;

  protected email = '';
  protected password = '';
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  constructor() {
    // Ako je već prijavljen kao admin, odmah na panel
    this.auth.ready.then(() => {
      if (this.auth.isAdmin()) this.router.navigate(['/admin']);
    });
  }

  async submit() {
    this.loading.set(true);
    this.error.set('');
    try {
      await this.auth.login(this.email.trim(), this.password);
      await this.router.navigate(['/admin']);
    } catch (e: unknown) {
      const code = (e as { code?: string; message?: string }).code ?? (e as Error).message;
      this.error.set(
        code === 'not-admin'
          ? 'Ovaj nalog nema administratorska prava.'
          : code === 'auth/too-many-requests'
            ? 'Previše pokušaja. Pokušajte ponovo za nekoliko minuta.'
            : 'Pogrešan email ili lozinka.',
      );
    } finally {
      this.loading.set(false);
    }
  }
}
