import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AppointmentService } from '../../core/appointment.service';
import { AppointmentRequest, formatDateSr } from '../../core/models';

@Component({
  selector: 'app-appointments',
  imports: [DatePipe],
  template: `
    <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 class="text-lg font-bold text-brand-dark">Zahtevi za termin</h2>
        <p class="text-xs text-gray-500">Poruke poslate preko kontakt forme.</p>
      </div>
      <div class="flex gap-2">
        @for (f of filters; track f.id) {
          <button (click)="filter.set(f.id)" class="rounded-xl px-4 py-2 text-xs font-semibold transition-colors" [class]="filter() === f.id ? 'bg-brand-dark text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'">
            {{ f.label }}
          </button>
        }
      </div>
    </div>

    @if (!service.loaded()) {
      <p class="py-12 text-center text-gray-400"><i class="fa-solid fa-spinner fa-spin mr-2"></i> Učitavanje...</p>
    } @else {
      <div class="space-y-3">
        @for (r of list(); track r.id) {
          <div class="rounded-2xl border bg-white p-5 shadow-sm" [class]="r.status === 'novo' ? 'border-lime-200' : 'border-gray-100 opacity-75'">
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p class="font-bold text-brand-dark">
                  {{ r.name }}
                  @if (r.status === 'novo') { <span class="ml-2 rounded-full bg-brand-lime px-2 py-0.5 text-[10px] font-bold text-white uppercase">Novo</span> }
                </p>
                <a [href]="'tel:' + r.phone" class="text-sm font-semibold text-brand-lime hover:underline"><i class="fa-solid fa-phone mr-1 text-xs"></i>{{ r.phone }}</a>
              </div>
              <p class="text-xs text-gray-400">{{ r.createdAt | date: 'dd.MM.yyyy. HH:mm' }}</p>
            </div>
            <div class="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
              <span><i class="fa-solid fa-tooth mr-1 text-gray-400"></i> {{ r.service }}</span>
              @if (r.preferredDate) { <span><i class="fa-regular fa-calendar mr-1 text-gray-400"></i> {{ fmt(r.preferredDate) }}</span> }
            </div>
            @if (r.note) { <p class="mt-3 rounded-xl bg-gray-50 p-3 text-sm whitespace-pre-line text-gray-700">{{ r.note }}</p> }
            <div class="mt-4 flex gap-2">
              @if (r.status === 'novo') {
                <button class="btn-primary !px-3 !py-1.5 !text-xs" (click)="mark(r, 'obradjeno')"><i class="fa-solid fa-check"></i> Označi kao obrađeno</button>
              } @else {
                <button class="btn-secondary !px-3 !py-1.5 !text-xs" (click)="mark(r, 'novo')"><i class="fa-solid fa-rotate-left"></i> Vrati u nove</button>
              }
              <button class="btn-secondary !px-3 !py-1.5 !text-xs hover:!text-red-600" (click)="remove(r)"><i class="fa-solid fa-trash"></i> Obriši</button>
            </div>
          </div>
        } @empty {
          <p class="rounded-2xl border border-dashed border-gray-200 py-12 text-center text-sm text-gray-400">Nema zahteva.</p>
        }
      </div>
    }
  `,
})
export class Appointments {
  protected readonly service = inject(AppointmentService);
  protected readonly filter = signal<'novo' | 'obradjeno' | 'all'>('novo');
  protected readonly filters = [
    { id: 'novo' as const, label: 'Novi' },
    { id: 'obradjeno' as const, label: 'Obrađeni' },
    { id: 'all' as const, label: 'Svi' },
  ];
  protected readonly list = computed(() => {
    const f = this.filter();
    return this.service.requests().filter((r) => f === 'all' || r.status === f);
  });
  protected readonly fmt = formatDateSr;

  mark(r: AppointmentRequest, status: AppointmentRequest['status']) {
    return this.service.setStatus(r.id!, status);
  }

  remove(r: AppointmentRequest) {
    if (confirm(`Obrisati zahtev od ${r.name}?`)) return this.service.remove(r.id!);
    return;
  }
}
