import { PriceCategory, PriceItem } from './models';

/**
 * Cenovnik ordinacije (prepisan sa zvaničnog cenovnika u ordinaciji).
 * Admin ga upisuje u bazu dugmetom „Učitaj cenovnik iz koda” u tabu Cenovnik.
 * Posle toga se cene menjaju u admin panelu – ovaj fajl služi samo kao početno stanje.
 */
export const SEED_CATEGORIES: PriceCategory[] = [
  { id: 'pregled', name: 'Pregled i preventiva', color: 'blue', order: 1 },
  { id: 'decija', name: 'Dečija stomatologija', color: 'amber', order: 2 },
  { id: 'konzervativa', name: 'Plombe i lečenje kanala', color: 'lime', order: 3 },
  { id: 'estetika', name: 'Beljenje zuba', color: 'rose', order: 4 },
  { id: 'protetika', name: 'Protetika', color: 'purple', order: 5 },
  { id: 'hirurgija', name: 'Oralna hirurgija', color: 'teal', order: 6 },
  { id: 'ortodoncija', name: 'Ortodoncija', color: 'gray', order: 7 },
];

const items: [categoryId: string, name: string, price: string][] = [
  // Pregled i preventiva
  ['pregled', 'Stomatološki pregled', '2.000 RSD'],
  ['pregled', 'Urgentna terapija', '2.500 RSD'],
  ['pregled', 'Uklanjanje mekih i tvrdih naslaga ultrazvukom', '4.000 RSD'],
  ['pregled', 'Obrada gingivalnog i parodontalnog džepa (po zubu)', '1.500 RSD'],

  // Dečija stomatologija
  ['decija', 'Vađenje mlečnog zuba', '2.000 RSD'],
  ['decija', 'Ispun na mlečnim zubima', '2.500 RSD'],
  ['decija', 'Uklanjanje mekih naslaga kod dece', '2.000 RSD'],

  // Plombe i lečenje kanala
  ['konzervativa', 'Kompozitni ispun na prednjim zubima', '3.500 RSD'],
  ['konzervativa', 'Kompozitni ispun na bočnim zubima', '4.000 RSD'],
  ['konzervativa', 'Lečenje dubokog karijesa', '2.000 RSD'],
  ['konzervativa', 'Lečenje kanala korena zuba – prva seansa', '3.500 RSD'],
  ['konzervativa', 'Lečenje kanala – višekoreni zub', '4.500 RSD'],
  ['konzervativa', 'Lečenje gangrene – jedna seansa', '1.500 RSD'],

  // Beljenje zuba
  ['estetika', 'Ordinacijsko beljenje (po seansi)', '6.000 RSD'],
  ['estetika', 'Izbeljivanje zuba sa splintom (po vilici)', '12.000 RSD'],
  ['estetika', 'Intrakoronarno beljenje zuba (po zubu)', '3.500 RSD'],

  // Protetika
  ['protetika', 'Livena nadogradnja (FRC)', '5.000 RSD'],
  ['protetika', 'Metalokeramička krunica', '15.000 RSD'],
  ['protetika', 'Bezmetalna (cirkonijum) krunica', '25.000 RSD'],
  ['protetika', 'Cementiranje stare krunice', '2.000 RSD'],
  ['protetika', 'Reparatura zuba i kukice', '3.500 RSD'],
  ['protetika', 'Totalna proteza (po vilici)', '40.000 RSD'],
  ['protetika', 'Parcijalna pločasta proteza (po vilici)', '35.000 RSD'],
  ['protetika', 'Skeletirana proteza (po vilici, VIZIL)', '50.000 RSD'],
  ['protetika', 'Ugradnja atečmena (par)', '12.500 RSD'],

  // Oralna hirurgija
  ['hirurgija', 'Rutinsko vađenje zuba', '4.000 RSD'],
  ['hirurgija', 'Komplikovano vađenje zuba', '6.500 RSD'],
  ['hirurgija', 'Vađenje parodontopatičnog zuba', '2.500 RSD'],

  // Ortodoncija
  ['ortodoncija', 'Fiksni aparat (po vilici)', '96.000 RSD'],
  ['ortodoncija', 'Fiksni aparat – estetski (po vilici)', '145.000 RSD'],
  ['ortodoncija', 'Mobilni ortodontski aparat (po vilici)', '45.000 RSD'],
];

export const SEED_ITEMS: Omit<PriceItem, 'id'>[] = items.map(([categoryId, name, price], i) => ({
  categoryId,
  name,
  price,
  order: i + 1,
  active: true,
}));
