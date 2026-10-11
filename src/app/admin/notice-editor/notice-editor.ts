import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NoticeService } from '../../core/notice.service';
import { EMPTY_NOTICE, NoticeStyle, SiteNotice, formatDateSr, isNoticeVisible, todayIso } from '../../core/models';
import { NoticeBanner } from '../../shared/notice-banner';
import { SITE } from '../../shared/site-info';

interface Preset {
  label: string;
  icon: string;
  style: NoticeStyle;
  title: string;
  message: (from: string, until: string) => string;
}

@Component({
  selector: 'app-notice-editor',
  imports: [FormsModule, NoticeBanner],
  templateUrl: './notice-editor.html',
})
export class NoticeEditor {
  private readonly service = inject(NoticeService);

  /** Lokalna kopija koja se menja u formi */
  protected readonly draft = signal<SiteNotice>({ ...EMPTY_NOTICE });
  protected readonly saving = signal(false);
  protected readonly message = signal<{ ok: boolean; text: string } | null>(null);
  private initialized = false;

  protected readonly visibleNow = computed(() => isNoticeVisible(this.draft()));
  protected readonly dirty = computed(() => JSON.stringify(this.draft()) !== JSON.stringify(this.service.notice() ?? EMPTY_NOTICE));
  protected readonly scheduleInfo = computed(() => {
    const d = this.draft();
    if (!d.enabled) return 'Obaveštenje je isključeno i ne prikazuje se.';
    const today = todayIso();
    if (d.showFrom && today < d.showFrom) return `Prikazivaće se od ${formatDateSr(d.showFrom)}${d.showUntil ? ` do ${formatDateSr(d.showUntil)}` : ''}.`;
    if (d.showUntil && today > d.showUntil) return `Period prikaza je istekao ${formatDateSr(d.showUntil)}.`;
    return d.showUntil ? `Prikazuje se sada, do ${formatDateSr(d.showUntil)}.` : 'Prikazuje se sada, bez datuma isteka.';
  });

  protected readonly styles: { id: NoticeStyle; label: string }[] = [
    { id: 'holiday', label: 'Praznična (zelena)' },
    { id: 'info', label: 'Informacija (tamna)' },
    { id: 'warning', label: 'Upozorenje (narandžasta)' },
  ];

  protected readonly icons = [
    'fa-solid fa-bullhorn', 'fa-solid fa-gift', 'fa-solid fa-heart', 'fa-solid fa-star', 'fa-solid fa-snowflake',
    'fa-solid fa-tree', 'fa-solid fa-champagne-glasses', 'fa-solid fa-egg', 'fa-solid fa-seedling', 'fa-solid fa-sun',
    'fa-solid fa-umbrella-beach', 'fa-solid fa-calendar-xmark', 'fa-solid fa-clock', 'fa-solid fa-circle-info',
    'fa-solid fa-triangle-exclamation', 'fa-solid fa-tooth',
  ];

  protected readonly presets: Preset[] = [
    { label: '8. mart', icon: 'fa-solid fa-heart', style: 'holiday', title: 'Srećan 8. mart!', message: () => 'Svim našim pacijentkinjama želimo srećan Dan žena – i osmeh koji traje!' },
    { label: 'Nova godina', icon: 'fa-solid fa-champagne-glasses', style: 'holiday', title: 'Srećna Nova godina!', message: () => 'Želimo vam zdravu, srećnu i nasmejanu novu godinu. Hvala vam na poverenju!' },
    { label: 'Božić', icon: 'fa-solid fa-star', style: 'holiday', title: 'Srećan Božić!', message: () => 'Želimo vam mir, radost i zdravlje u krugu najmilijih. Hristos se rodi!' },
    { label: 'Uskrs', icon: 'fa-solid fa-egg', style: 'holiday', title: 'Srećan Uskrs!', message: () => 'Želimo vam radostan praznik u krugu porodice. Hristos vaskrse!' },
    { label: 'Praznici', icon: 'fa-solid fa-gift', style: 'holiday', title: 'Srećni praznici!', message: () => 'Ceo tim LMS Dental Studija vam želi srećne i mirne praznike.' },
    {
      label: 'Ne radimo od–do', icon: 'fa-solid fa-calendar-xmark', style: 'warning', title: 'Obaveštenje o neradnim danima',
      message: (from, until) => `Ordinacija neće raditi ${from && until ? `od ${from} do ${until}` : 'od __ do __'}. Za hitne slučajeve pozovite ${SITE.phoneDisplay}.`,
    },
    {
      label: 'Godišnji odmor', icon: 'fa-solid fa-umbrella-beach', style: 'warning', title: 'Kolektivni godišnji odmor',
      message: (from, until) => `Ordinacija je zatvorena ${from && until ? `od ${from} do ${until}` : 'od __ do __'} zbog godišnjeg odmora. Vidimo se ponovo nakon odmora!`,
    },
  ];

  constructor() {
    // Kada stigne vrednost iz baze, popuni formu (samo prvi put, da ne pregazi izmene)
    effect(() => {
      const n = this.service.notice();
      if (this.service.loaded() && !this.initialized) {
        this.initialized = true;
        this.draft.set({ ...EMPTY_NOTICE, ...(n ?? {}) });
      }
    });
  }

  update<K extends keyof SiteNotice>(key: K, value: SiteNotice[K]) {
    this.draft.update((d) => ({ ...d, [key]: value }));
    this.message.set(null);
  }

  applyPreset(p: Preset) {
    const d = this.draft();
    this.draft.set({
      ...d,
      enabled: true,
      title: p.title,
      message: p.message(formatDateSr(d.showFrom), formatDateSr(d.showUntil)),
      icon: p.icon,
      style: p.style,
    });
    this.message.set(null);
  }

  reset() {
    this.draft.set({ ...EMPTY_NOTICE, ...(this.service.notice() ?? {}) });
    this.message.set(null);
  }

  async save() {
    this.saving.set(true);
    try {
      await this.service.save(this.draft());
      this.message.set({ ok: true, text: 'Obaveštenje je sačuvano.' });
    } catch (e) {
      console.error(e);
      this.message.set({ ok: false, text: 'Čuvanje nije uspelo. Proverite konekciju i prava pristupa.' });
    } finally {
      this.saving.set(false);
    }
  }
}
