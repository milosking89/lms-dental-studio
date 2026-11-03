import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PricelistService } from '../../core/pricelist.service';
import { CATEGORY_COLORS, CategoryColor, PriceCategory, PriceItem } from '../../core/models';

@Component({
  selector: 'app-pricelist-editor',
  imports: [FormsModule],
  templateUrl: './pricelist-editor.html',
})
export class PricelistEditor {
  protected readonly pl = inject(PricelistService);
  protected readonly colors = Object.entries(CATEGORY_COLORS).map(([id, c]) => ({ id: id as CategoryColor, ...c }));

  protected readonly busy = signal(false);
  protected readonly toast = signal<{ ok: boolean; text: string } | null>(null);

  // Nova usluga
  protected newItem = { name: '', price: '', categoryId: '' };
  // Nova kategorija
  protected newCat = { name: '', color: 'gray' as CategoryColor };
  protected readonly showCatForm = signal(false);

  // Inline izmena
  protected readonly editingItemId = signal<string | null>(null);
  protected editItem = { name: '', price: '', categoryId: '' };
  protected readonly editingCatId = signal<string | null>(null);
  protected editCat = { name: '', color: 'gray' as CategoryColor };

  protected readonly isEmpty = computed(() => this.pl.loaded() && !this.pl.usingFallback() && this.pl.items().length === 0 && this.pl.categories().length === 0);

  protected readonly grouped = computed(() => {
    const items = this.pl.items();
    const cats = this.pl.categories();
    const groups = cats.map((c) => ({ category: c as PriceCategory | null, items: items.filter((i) => i.categoryId === c.id).sort((a, b) => a.order - b.order) }));
    const known = new Set(cats.map((c) => c.id));
    const orphans = items.filter((i) => !known.has(i.categoryId));
    if (orphans.length) groups.push({ category: null, items: orphans });
    return groups;
  });

  dotClass(color: CategoryColor) {
    return CATEGORY_COLORS[color]?.dot ?? CATEGORY_COLORS.gray.dot;
  }

  // ---------- Usluge ----------
  async addItem() {
    const { name, price, categoryId } = this.newItem;
    if (!name.trim() || !price.trim() || !categoryId) return;
    await this.run(() => this.pl.addItem({ name: name.trim(), price: price.trim(), categoryId, active: true }), 'Usluga je dodata.');
    this.newItem = { name: '', price: '', categoryId };
  }

  startEditItem(item: PriceItem) {
    this.editingItemId.set(item.id);
    this.editItem = { name: item.name, price: item.price, categoryId: item.categoryId };
  }

  async saveItem(item: PriceItem) {
    const { name, price, categoryId } = this.editItem;
    if (!name.trim() || !price.trim()) return;
    const data: Partial<PriceItem> = { name: name.trim(), price: price.trim(), categoryId };
    if (categoryId !== item.categoryId) {
      // Premeštena u drugu kategoriju → na kraj te kategorije
      data.order = Math.max(0, ...this.pl.items().map((i) => i.order)) + 1;
    }
    await this.run(() => this.pl.updateItem(item.id, data), 'Izmene su sačuvane.');
    this.editingItemId.set(null);
  }

  toggleActive(item: PriceItem) {
    return this.run(() => this.pl.updateItem(item.id, { active: !item.active }), item.active ? 'Usluga je sakrivena sa sajta.' : 'Usluga je ponovo vidljiva.');
  }

  deleteItem(item: PriceItem) {
    if (!confirm(`Obrisati uslugu „${item.name}”?`)) return;
    return this.run(() => this.pl.deleteItem(item.id), 'Usluga je obrisana.');
  }

  moveItem(item: PriceItem, dir: -1 | 1) {
    return this.run(() => this.pl.moveItem(item.id, dir));
  }

  // ---------- Kategorije ----------
  async addCategory() {
    if (!this.newCat.name.trim()) return;
    await this.run(() => this.pl.addCategory(this.newCat.name.trim(), this.newCat.color), 'Kategorija je dodata.');
    this.newCat = { name: '', color: 'gray' };
    this.showCatForm.set(false);
  }

  startEditCat(c: PriceCategory) {
    this.editingCatId.set(c.id);
    this.editCat = { name: c.name, color: c.color };
  }

  async saveCat(c: PriceCategory) {
    if (!this.editCat.name.trim()) return;
    await this.run(() => this.pl.updateCategory(c.id, { name: this.editCat.name.trim(), color: this.editCat.color }), 'Kategorija je sačuvana.');
    this.editingCatId.set(null);
  }

  deleteCat(c: PriceCategory) {
    if (!confirm(`Obrisati kategoriju „${c.name}”?`)) return;
    return this.run(() => this.pl.deleteCategory(c.id), 'Kategorija je obrisana.');
  }

  moveCat(c: PriceCategory, dir: -1 | 1) {
    return this.run(() => this.pl.moveCategory(c.id, dir));
  }

  seed() {
    return this.run(() => this.pl.seedDefaults(), 'Početni cenovnik je učitan.');
  }

  replaceWithSeed() {
    const ok = confirm(
      'Ovo će OBRISATI sve postojeće kategorije i usluge u bazi i upisati cenovnik iz koda (seed-data.ts).\n\nNastaviti?',
    );
    if (!ok) return;
    return this.run(() => this.pl.replaceWithSeed(), 'Cenovnik je zamenjen.');
  }

  private async run(fn: () => Promise<unknown>, success?: string) {
    this.busy.set(true);
    try {
      await fn();
      if (success) this.flash(true, success);
    } catch (e) {
      console.error(e);
      this.flash(false, (e as Error).message?.startsWith('Kategorija') ? (e as Error).message : 'Akcija nije uspela. Proverite prava pristupa.');
    } finally {
      this.busy.set(false);
    }
  }

  private flash(ok: boolean, text: string) {
    this.toast.set({ ok, text });
    setTimeout(() => this.toast.set(null), 3500);
  }
}
