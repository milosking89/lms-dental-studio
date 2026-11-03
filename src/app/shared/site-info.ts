/** Osnovni podaci o ordinaciji – na jednom mestu. */
export const SITE = {
  name: 'LMS Dental Studio',
  doctor: 'Dr Žana Vlahović Kovačević',
  address: 'Radnička 63, Čukarica',
  city: '11000 Beograd, Srbija',
  phoneDisplay: '064 18 205 30',
  phoneHref: 'tel:0641820530',
  hoursShort: 'Pon - Pet: 10:00 - 19:00',
  hoursWeek: 'Ponedeljak - Petak: 10:00 - 19:00',
  hoursWeekend: 'Subota i Nedelja: Po zakazivanju',
  mapEmbed: 'https://maps.google.com/maps?q=Radni%C4%8Dka%2063%20Beograd&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const NAV_LINKS = [
  { path: '/', label: 'Početna', exact: true },
  { path: '/about', label: 'O nama', exact: false },
  { path: '/price-list', label: 'Cenovnik usluga', exact: false },
  { path: '/contact', label: 'Kontakt', exact: false },
];
