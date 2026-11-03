import { Injectable, computed, signal } from '@angular/core';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { db, firebaseNotConfigured } from './firebase';
import { CATEGORY_COLORS, PriceCategory, PriceItem } from './models';
import { SEED_CATEGORIES, SEED_ITEMS } from './seed-data';

/**
 * Cenovnik u Firestore-u:
 *   categories/{id}  { name, color, order }
 *   prices/{id}      { name, categoryId, price, order, active }
 */
@Injectable({ providedIn: 'root' })
export class PricelistService {
  private readonly categoriesCol = collection(db, 'categories');
  private readonly pricesCol = collection(db, 'prices');

  readonly categories = signal<PriceCategory[]>([]);
  readonly items = signal<PriceItem[]>([]);
  readonly loaded = signal(false);
  /** Ako Firestore nije dostupan, javna strana prikazuje početni cenovnik. */
  readonly usingFallback = signal(false);

  readonly activeItems = computed(() => this.items().filter((i) => i.active));
  private readonly categoryMap = computed(() => new Map(this.categories().map((c) => [c.id, c])));

  constructor() {
    if (firebaseNotConfigured) {
      this.useFallback(new Error('Firebase nije konfigurisan (environment.ts).'));
      return;
    }
    onSnapshot(
      query(this.categoriesCol, orderBy('order')),
      (snap) => this.categories.set(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as PriceCategory)),
      (err) => this.useFallback(err),
    );
    onSnapshot(
      query(this.pricesCol, orderBy('order')),
      { includeMetadataChanges: true },
      (snap) => {
        // Ne prikazuj "prazno" dok ne stigne odgovor sa servera
        if (snap.empty && snap.metadata.fromCache) return;
        this.items.set(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as PriceItem));
        this.loaded.set(true);
      },
      (err) => this.useFallback(err),
    );
  }

  category(id: string): PriceCategory | undefined {
    return this.categoryMap().get(id);
  }

  badgeClass(categoryId: string): string {
    const c = this.category(categoryId);
    return CATEGORY_COLORS[c?.color ?? 'gray'].badge;
  }

  // ---------- Kategorije ----------
  addCategory(name: string, color: PriceCategory['color']) {
    const order = Math.max(0, ...this.categories().map((c) => c.order)) + 1;
    return addDoc(this.categoriesCol, { name, color, order });
  }

  updateCategory(id: string, data: Partial<Omit<PriceCategory, 'id'>>) {
    return updateDoc(doc(this.categoriesCol, id), data);
  }

  async deleteCategory(id: string) {
    if (this.items().some((i) => i.categoryId === id)) {
      throw new Error('Kategorija sadrži usluge. Prvo ih obrišite ili premestite.');
    }
    await deleteDoc(doc(this.categoriesCol, id));
  }

  moveCategory(id: string, direction: -1 | 1) {
    return this.swapOrder('categories', this.categories(), id, direction);
  }

  // ---------- Usluge ----------
  addItem(data: Omit<PriceItem, 'id' | 'order'>) {
    const order = Math.max(0, ...this.items().map((i) => i.order)) + 1;
    return addDoc(this.pricesCol, { ...data, order });
  }

  updateItem(id: string, data: Partial<Omit<PriceItem, 'id'>>) {
    return updateDoc(doc(this.pricesCol, id), data);
  }

  deleteItem(id: string) {
    return deleteDoc(doc(this.pricesCol, id));
  }

  /** Pomera uslugu gore/dole unutar iste kategorije */
  moveItem(id: string, direction: -1 | 1) {
    const item = this.items().find((i) => i.id === id);
    if (!item) return Promise.resolve();
    const sameCategory = this.items().filter((i) => i.categoryId === item.categoryId);
    return this.swapOrder('prices', sameCategory, id, direction);
  }

  /** Briše ceo postojeći cenovnik (kategorije + usluge) i upisuje cenovnik iz seed-data.ts */
  async replaceWithSeed() {
    const batch = writeBatch(db);
    for (const c of this.categories()) batch.delete(doc(this.categoriesCol, c.id));
    for (const i of this.items()) batch.delete(doc(this.pricesCol, i.id));
    for (const c of SEED_CATEGORIES) {
      const { id, ...data } = c;
      batch.set(doc(this.categoriesCol, id), data);
    }
    for (const item of SEED_ITEMS) {
      batch.set(doc(this.pricesCol), item);
    }
    await batch.commit();
  }

  /** Upisuje početni cenovnik (samo kad je baza prazna). */
  async seedDefaults() {
    const batch = writeBatch(db);
    for (const c of SEED_CATEGORIES) {
      const { id, ...data } = c;
      batch.set(doc(this.categoriesCol, id), data);
    }
    for (const item of SEED_ITEMS) {
      batch.set(doc(this.pricesCol), item);
    }
    await batch.commit();
  }

  private async swapOrder(
    col: 'categories' | 'prices',
    list: { id: string; order: number }[],
    id: string,
    direction: -1 | 1,
  ) {
    const sorted = [...list].sort((a, b) => a.order - b.order);
    const idx = sorted.findIndex((x) => x.id === id);
    const other = sorted[idx + direction];
    if (idx < 0 || !other) return;
    const current = sorted[idx];
    const batch = writeBatch(db);
    // Ako su redosledi isti (npr. ručno uneti), razdvoji ih
    const a = current.order === other.order ? other.order + direction : other.order;
    batch.update(doc(db, col, current.id), { order: a });
    batch.update(doc(db, col, other.id), { order: current.order });
    await batch.commit();
  }

  private useFallback(err: Error) {
    console.warn('[PricelistService] Firestore nije dostupan, prikazujem početni cenovnik.', err.message);
    this.usingFallback.set(true);
    this.categories.set(SEED_CATEGORIES);
    this.items.set(SEED_ITEMS.map((i, idx) => ({ ...i, id: `seed-${idx}` })));
    this.loaded.set(true);
  }
}
