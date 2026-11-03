/**
 * SERTIFIKATI – stranica „O nama”
 *
 * Slike stavi u:  public/images/sertifikati/
 * a ovde upiši samo ime fajla (npr. 'botox-allergan.jpg').
 *
 * Novi sertifikat = nova stavka u listi. Redosled u listi = redosled na sajtu.
 * Dok slika ne postoji, na sajtu se prikazuje privremeni okvir sa nazivom.
 */
export interface Certificate {
  /** Naziv sertifikata / edukacije */
  title: string;
  /** Ko je izdao (opciono) */
  issuer?: string;
  /** Godina (opciono) */
  year?: string;
  /** Ime fajla u public/images/sertifikati/ */
  image: string;
}

export const CERTIFICATES_FOLDER = 'images/sertifikati/';

export const CERTIFICATES: Certificate[] = [
  { title: 'Sertifikat 1', issuer: '', year: '', image: 'estetska-stomatologija.jpg' },
  { title: 'Sertifikat 2', issuer: '', year: '', image: 'fasete-viniri.jpg' },
  { title: 'Sertifikat 3', issuer: '', year: '', image: 'protetika.jpg' },
  { title: 'Sertifikat 4', issuer: '', year: '', image: 'botox-allergan.jpg' },
  { title: 'Sertifikat 5', issuer: '', year: '', image: 'fileri-neuvia.jpg' },
  { title: 'Sertifikat 6', issuer: '', year: '', image: 'skin-tech.jpg' },
];
