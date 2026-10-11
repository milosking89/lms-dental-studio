import { Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { AppointmentService } from '../../core/appointment.service';
import { NoticeEditor } from '../notice-editor/notice-editor';
import { PricelistEditor } from '../pricelist-editor/pricelist-editor';
import { Appointments } from '../appointments/appointments';

type Tab = 'notice' | 'pricelist' | 'appointments';

@Component({
  selector: 'app-dashboard',
  imports: [NoticeEditor, PricelistEditor, Appointments],
  host: { class: 'block page-enter' },
  template: `
    <div class="border-b border-gray-100 bg-white">
      <div class="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <h1 class="text-2xl font-extrabold text-brand-dark">Admin panel</h1>
          <p class="text-sm text-gray-500">Prijavljeni ste kao {{ auth.user()?.email }}</p>
        </div>
        <button class="btn-secondary" (click)="logout()"><i class="fa-solid fa-right-from-bracket"></i> Odjava</button>
      </div>
      <nav class="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
        @for (t of tabs; track t.id) {
          <button
            (click)="tab.set(t.id)"
            class="flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold whitespace-nowrap transition-colors"
            [class]="tab() === t.id ? 'border-brand-lime text-brand-dark' : 'border-transparent text-gray-500 hover:text-brand-dark'"
          >
            <i [class]="t.icon"></i> {{ t.label }}
            @if (t.id === 'appointments' && newCount() > 0) {
              <span class="rounded-full bg-brand-lime px-2 py-0.5 text-[11px] font-bold text-white">{{ newCount() }}</span>
            }
          </button>
        }
      </nav>
    </div>

    <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      @switch (tab()) {
        @case ('notice') { <app-notice-editor /> }
        @case ('pricelist') { <app-pricelist-editor /> }
        @case ('appointments') { <app-appointments /> }
      }
    </div>
  `,
})
export class Dashboard implements OnDestroy {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly appointments = inject(AppointmentService);

  protected readonly tab = signal<Tab>('notice');
  protected readonly tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'notice', label: 'Obaveštenje na početnoj', icon: 'fa-solid fa-bullhorn' },
    { id: 'pricelist', label: 'Cenovnik', icon: 'fa-solid fa-list-ul' },
    { id: 'appointments', label: 'Zahtevi za termin', icon: 'fa-regular fa-calendar-check' },
  ];
  protected readonly newCount = computed(() => this.appointments.requests().filter((r) => r.status === 'novo').length);

  constructor() {
    this.appointments.watch();
  }

  ngOnDestroy() {
    this.appointments.stop();
  }

  async logout() {
    this.appointments.stop();
    await this.auth.logout();
    this.router.navigate(['/']);
  }
}
