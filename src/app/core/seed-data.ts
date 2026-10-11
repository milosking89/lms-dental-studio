import { PriceCategory, PriceItem } from './models';

/** Početni cenovnik (iz prototipa). Admin ga može učitati jednim klikom u prazan Firestore. */
export const SEED_CATEGORIES: PriceCategory[] = [
  { id: 'preventiva', name: 'Preventiva & Pregled', color: 'blue', order: 1 },
  { id: 'estetika', name: 'Estetika & Terapija', color: 'lime', order: 2 },
  { id: 'protetika', name: 'Protetika', color: 'purple', order: 3 },
];

export const SEED_ITEMS: Omit<PriceItem, 'id'>[] = [
  { name: 'Stomatološki pregled i konsultacije', categoryId: 'preventiva', price: 'BESPLATNO', order: 1, active: true },
  { name: 'Uklanjanje kamenca i poliranje zuba', categoryId: 'preventiva', price: '3.500 RSD', order: 2, active: true },
  { name: 'Zalivanje fisura (po zubu)', categoryId: 'preventiva', price: '1.500 RSD', order: 3, active: true },
  { name: 'Estetski kompozitni ispun (plomba)', categoryId: 'estetika', price: '3.000 - 4.500 RSD', order: 4, active: true },
  { name: 'Ordinacijsko beljenje zuba (obe vilice)', categoryId: 'estetika', price: '15.000 RSD', order: 5, active: true },
  { name: 'Kompozitna faseta (vinir)', categoryId: 'estetika', price: '7.000 RSD', order: 6, active: true },
  { name: 'Lečenje kanala korena zuba (endodontija)', categoryId: 'estetika', price: '4.000 - 6.000 RSD', order: 7, active: true },
  { name: 'Metalokeramička krunica', categoryId: 'protetika', price: '11.000 RSD', order: 8, active: true },
  { name: 'Bezmetalna (Cirkonijum) krunica', categoryId: 'protetika', price: '22.000 RSD', order: 9, active: true },
  { name: 'Totalna ili parcijalna akrilatna proteza', categoryId: 'protetika', price: '30.000 RSD', order: 10, active: true },
];
