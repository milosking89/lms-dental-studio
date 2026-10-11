// ---------- Obaveštenje na početnoj strani ----------
export type NoticeStyle = 'holiday' | 'info' | 'warning';

export interface SiteNotice {
  enabled: boolean;
  title: string;
  message: string;
  style: NoticeStyle;
  icon: string; // FontAwesome klasa, npr. 'fa-solid fa-gift'
  /** 'YYYY-MM-DD' ili null – od kada se prikazuje */
  showFrom: string | null;
  /** 'YYYY-MM-DD' ili null – do kada se prikazuje (uključujući taj dan) */
  showUntil: string | null;
}

export const EMPTY_NOTICE: SiteNotice = {
  enabled: false,
  title: '',
  message: '',
  style: 'holiday',
  icon: 'fa-solid fa-bullhorn',
  showFrom: null,
  showUntil: null,
};

// ---------- Cenovnik ----------
export type CategoryColor = 'blue' | 'lime' | 'purple' | 'amber' | 'rose' | 'teal' | 'gray';

export interface PriceCategory {
  id: string;
  name: string;
  color: CategoryColor;
  order: number;
}

export interface PriceItem {
  id: string;
  name: string;
  categoryId: string;
  /** Slobodan tekst: "3.500 RSD", "3.000 - 4.500 RSD", "BESPLATNO"... */
  price: string;
  order: number;
  active: boolean;
}

/** Pune Tailwind klase (moraju biti doslovno napisane da bi ih Tailwind pronašao) */
export const CATEGORY_COLORS: Record<CategoryColor, { label: string; badge: string; dot: string }> = {
  blue: { label: 'Plava', badge: 'bg-blue-50 text-blue-700', dot: 'bg-blue-500' },
  lime: { label: 'Zelena', badge: 'bg-lime-50 text-brand-lime-hover', dot: 'bg-brand-lime' },
  purple: { label: 'Ljubičasta', badge: 'bg-purple-50 text-purple-700', dot: 'bg-purple-500' },
  amber: { label: 'Narandžasta', badge: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500' },
  rose: { label: 'Roze', badge: 'bg-rose-50 text-rose-700', dot: 'bg-rose-500' },
  teal: { label: 'Tirkizna', badge: 'bg-teal-50 text-teal-700', dot: 'bg-teal-500' },
  gray: { label: 'Siva', badge: 'bg-gray-100 text-gray-700', dot: 'bg-gray-400' },
};

// ---------- Zahtevi za termin (kontakt forma) ----------
export type AppointmentStatus = 'novo' | 'obradjeno';

export interface AppointmentRequest {
  id?: string;
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  note: string;
  status: AppointmentStatus;
  createdAt?: Date | null;
}

// ---------- Pomoćne funkcije za datume ----------
export function todayIso(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/** '2026-12-31' -> '31.12.2026.' */
export function formatDateSr(iso: string | null | undefined): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}.`;
}

export function isNoticeVisible(n: SiteNotice | null, today = todayIso()): boolean {
  if (!n || !n.enabled || !(n.title || n.message)) return false;
  if (n.showFrom && today < n.showFrom) return false;
  if (n.showUntil && today > n.showUntil) return false;
  return true;
}
