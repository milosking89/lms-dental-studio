import { Routes } from '@angular/router';
import { adminGuard } from './core/admin.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home), title: 'LMS Dental Studio - Estetska i savremena stomatologija' },
  { path: 'about', loadComponent: () => import('./pages/about/about').then((m) => m.About), title: 'O nama | LMS Dental Studio' },
  { path: 'price-list', loadComponent: () => import('./pages/pricelist/pricelist').then((m) => m.Pricelist), title: 'Cenovnik | LMS Dental Studio' },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact), title: 'Kontakt | LMS Dental Studio' },
  { path: 'admin/prijava', loadComponent: () => import('./admin/login/login').then((m) => m.Login), title: 'Prijava | Admin' },
  { path: 'admin', canActivate: [adminGuard], loadComponent: () => import('./admin/dashboard/dashboard').then((m) => m.Dashboard), title: 'Admin | LMS Dental Studio' },
  { path: '**', redirectTo: '' },
];
