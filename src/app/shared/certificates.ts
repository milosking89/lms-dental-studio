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
  { title: 'Estetska stomatologija', issuer: '', year: '', image: 'estetska-stomatologija.jpg' },
  { title: 'Fasete i viniri', issuer: '', year: '', image: 'fasete-viniri.jpg' },
  { title: 'Protetska rehabilitacija osmeha', issuer: '', year: '', image: 'protetika.jpg' },
  { title: 'Botulinum toksin', issuer: 'Allergan', year: '', image: 'botox-allergan.jpg' },
  { title: 'Dermalni fileri', issuer: 'Neuvia', year: '', image: 'fileri-neuvia.jpg' },
  { title: 'Skin Tech – biorevitalizacija', issuer: 'Skin Tech', year: '', image: 'skin-tech.jpg' },
];
