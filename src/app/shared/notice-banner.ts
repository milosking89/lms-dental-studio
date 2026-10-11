import { Component, computed, input } from '@angular/core';
import { NoticeStyle, SiteNotice } from '../core/models';

const STYLES: Record<NoticeStyle, { box: string; icon: string; title: string; text: string }> = {
  holiday: {
    box: 'bg-gradient-to-r from-brand-lime to-lime-500 text-white shadow-lg shadow-lime-500/25',
    icon: 'bg-white/20 text-white',
    title: 'text-white',
    text: 'text-white/90',
  },
  info: {
    box: 'bg-gradient-to-r from-brand-dark to-brand-darker text-white shadow-xl',
    icon: 'bg-brand-lime text-white',
    title: 'text-white',
    text: 'text-gray-300',
  },
  warning: {
    box: 'bg-amber-50 border border-amber-200 shadow-sm',
    icon: 'bg-amber-100 text-amber-600',
    title: 'text-amber-900',
    text: 'text-amber-800',
  },
};

/** Prikaz obaveštenja – koristi se na početnoj strani i kao pregled u admin panelu. */
@Component({
  selector: 'app-notice-banner',
  template: `
    @if (notice(); as n) {
      <div class="relative overflow-hidden rounded-2xl p-5 sm:p-6" [class]="s().box" role="status">
        <i class="pointer-events-none absolute -right-4 -bottom-6 text-8xl opacity-10" [class]="n.icon"></i>
        <div class="relative flex items-start gap-4">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl" [class]="s().icon">
            <i [class]="n.icon"></i>
          </span>
          <div class="min-w-0">
            @if (n.title) {
              <h2 class="text-lg font-extrabold sm:text-xl" [class]="s().title">{{ n.title }}</h2>
            }
            @if (n.message) {
              <p class="mt-1 text-sm leading-relaxed whitespace-pre-line sm:text-base" [class]="s().text">{{ n.message }}</p>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class NoticeBanner {
  readonly notice = input<SiteNotice | null>(null);
  protected readonly s = computed(() => STYLES[this.notice()?.style ?? 'info']);
}
