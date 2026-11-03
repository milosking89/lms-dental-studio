import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../shared/site-info';
import { CERTIFICATES, CERTIFICATES_FOLDER, Certificate } from '../../shared/certificates';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  host: {
    class: 'block page-enter',
    '(document:keydown.escape)': 'closeCertificate()',
    '(document:keydown.arrowright)': 'nextCertificate(1)',
    '(document:keydown.arrowleft)': 'nextCertificate(-1)',
  },
})
export class About {
  protected readonly site = SITE;

  protected readonly education = [
    {
      icon: 'fa-solid fa-tooth',
      title: 'Stručno usavršavanje iz stomatologije',
      items: ['Estetska stomatologija', 'Fasete i viniri', 'Savremeni protetski radovi i estetska rehabilitacija osmeha'],
    },
    {
      icon: 'fa-solid fa-wand-magic-sparkles',
      title: 'Stručno usavršavanje iz estetske medicine',
      items: ['Botulinum toksin – Allergan', 'Dermalni fileri – Neuvia', 'Skin Tech – biorevitalizacija i savremeni tretmani kvaliteta kože'],
    },
  ];

  // ---------- Sertifikati ----------
  protected readonly certificates = CERTIFICATES;
  /** Slike koje (još) ne postoje – za njih se prikazuje privremeni okvir */
  protected readonly missing = signal<Set<string>>(new Set());
  /** Indeks sertifikata otvorenog preko celog ekrana (null = zatvoreno) */
  protected readonly openIndex = signal<number | null>(null);
  protected readonly openCert = computed(() => {
    const i = this.openIndex();
    return i === null ? null : this.certificates[i];
  });

  certSrc(c: Certificate): string {
    return CERTIFICATES_FOLDER + c.image;
  }

  hasImage(c: Certificate): boolean {
    return !!c.image && !this.missing().has(c.image);
  }

  markMissing(c: Certificate) {
    this.missing.update((s) => new Set(s).add(c.image));
  }

  certMeta(c: Certificate): string {
    return [c.issuer, c.year].filter(Boolean).join(' • ');
  }

  openCertificate(i: number) {
    if (this.hasImage(this.certificates[i])) this.openIndex.set(i);
  }

  closeCertificate() {
    this.openIndex.set(null);
  }

  /** Strelice: prelazak na sledeći/prethodni sertifikat koji ima sliku */
  nextCertificate(dir: 1 | -1) {
    const start = this.openIndex();
    if (start === null) return;
    const n = this.certificates.length;
    for (let step = 1; step < n; step++) {
      const i = (start + dir * step + n) % n;
      if (this.hasImage(this.certificates[i])) {
        this.openIndex.set(i);
        return;
      }
    }
  }
}