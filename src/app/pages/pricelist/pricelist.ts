import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PricelistService } from '../../core/pricelist.service';

@Component({
  selector: 'app-pricelist',
  imports: [RouterLink],
  templateUrl: './pricelist.html',
  host: { class: 'block page-enter' },
})
export class Pricelist {
  protected readonly pricelist = inject(PricelistService);

  protected readonly search = signal('');
  protected readonly category = signal<string>('all');

  /** Kategorije koje imaju bar jednu aktivnu uslugu */
  protected readonly categories = computed(() => {
    const used = new Set(this.pricelist.activeItems().map((i) => i.categoryId));
    return this.pricelist.categories().filter((c) => used.has(c.id));
  });

  protected readonly filtered = computed(() => {
    const q = normalize(this.search());
    const cat = this.category();
    const catOrder = new Map(this.pricelist.categories().map((c) => [c.id, c.order]));
    return this.pricelist
      .activeItems()
      .filter((i) => (cat === 'all' || i.categoryId === cat) && normalize(i.name).includes(q))
      .sort((a, b) => (catOrder.get(a.categoryId) ?? 999) - (catOrder.get(b.categoryId) ?? 999) || a.order - b.order);
  });
}

/** Pretraga bez obzira na velika slova i dijakritike (č, ć, š, ž, đ) */
function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'dj')
    .trim();
}
