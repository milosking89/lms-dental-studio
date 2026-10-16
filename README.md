# LMS Dental Studio – Angular + Firebase

Sajt ordinacije sa stranicama **Početna, O nama, Cenovnik, Kontakt** i **admin panelom** u kome se uređuju:

- **Obaveštenje na početnoj** – čestitke (8. mart, Božić, Nova godina…), neradni dani „od–do”, sa uključivanjem/isključivanjem, periodom prikaza, stilom, ikonicom i pregledom uživo. Ima brze šablone.
- **Cenovnik** – kategorije (naziv, boja, redosled) i usluge (naziv, cena, kategorija, redosled, sakrij/prikaži).
- **Zahtevi za termin** – poruke poslate preko kontakt forme (novo / obrađeno / obriši).

Tehnologije: Angular 21 (standalone komponente, signals), Tailwind CSS 4, Firebase (Firestore + Authentication + Hosting).

---

## 1. Pokretanje lokalno

Potrebno: Node.js 20.19+ ili 22.12+ (preporuka: najnoviji 22 LTS).

```bash
npm install
npm start          # http://localhost:4200
```

Dok Firebase nije podešen, sajt radi i prikazuje početni cenovnik iz koda (`src/app/core/seed-data.ts`), ali admin panel ne može da se koristi.

## 2. Podešavanje Firebase-a (jednom)

1. Na <https://console.firebase.google.com> napravite projekat (npr. `lms-dental-studio`).
2. **Build → Firestore Database → Create database** (production mode, lokacija `europe-west`/`eur3`).
3. **Build → Authentication → Get started → Email/Password → Enable.**
4. **Authentication → Users → Add user** – unesite email i lozinku za admina. Kopirajte njegov **User UID**.
5. **Firestore → Start collection** `admins` → Document ID = **UID iz koraka 4** → dodajte bilo koje polje, npr. `email` (string). Samo korisnici koji ovde imaju dokument su admini.
6. **Project settings → General → Your apps → Web (`</>`)** – registrujte aplikaciju i kopirajte `firebaseConfig` u `src/environments/environment.ts`.
7. U `.firebaserc` upišite ID projekta umesto `YOUR_PROJECT_ID`.
8. Postavite pravila baze:
   ```bash
   npm install -g firebase-tools
   firebase login
   npm run deploy:rules
   ```
9. Pokrenite sajt, otvorite `/admin` (ili ikonica katanca u futeru), prijavite se i u tabu **Cenovnik** kliknite **„Učitaj početni cenovnik”**.

## 3. Objavljivanje (Firebase Hosting)

```bash
npm run deploy     # ng build + firebase deploy (hosting + pravila)
```

Sopstveni domen: Firebase konzola → Hosting → Add custom domain.

## Struktura

```
src/app/
  core/                 # Firebase, modeli, servisi, guard
    firebase.ts           inicijalizacija Firebase-a
    models.ts             tipovi + pomoćne funkcije
    seed-data.ts          početni cenovnik
    auth.service.ts       prijava, provera admina
    admin.guard.ts        štiti /admin
    notice.service.ts     obaveštenje (site/notice)
    pricelist.service.ts  kategorije + usluge
    appointment.service.ts zahtevi sa kontakt forme
  layout/header, footer
  pages/home, about, pricelist, contact
  admin/login, dashboard, notice-editor, pricelist-editor, appointments
  shared/
    notice-banner.ts      prikaz obaveštenja (sajt + pregled u adminu)
    site-info.ts          adresa, telefon, radno vreme – na jednom mestu
```

## Firestore model

| Putanja | Polja | Ko piše |
|---|---|---|
| `site/notice` | `enabled, title, message, style, icon, showFrom, showUntil` | admin |
| `categories/{id}` | `name, color, order` | admin |
| `prices/{id}` | `name, categoryId, price, order, active` | admin |
| `appointments/{id}` | `name, phone, service, preferredDate, note, status, createdAt` | svi (create), admin (ostalo) |
| `admins/{uid}` | bilo šta | samo iz konzole |

`price` je slobodan tekst, pa može biti „3.500 RSD”, „3.000 - 4.500 RSD” ili „BESPLATNO”.

## Rute

`/` · `/o-nama` · `/cenovnik` · `/kontakt` · `/admin/prijava` · `/admin`

## Napomene

- Firebase web config nije tajna; zaštitu daju `firestore.rules`.
- Kontakt forma je javna. Ako se pojavi spam, uključite **Firebase App Check** (reCAPTCHA v3).
- Statični sadržaj (tekstovi, slike sa Unsplash-a, kartice „Aktuelno”) je u HTML šablonima stranica i može slobodno da se menja ili briše.
