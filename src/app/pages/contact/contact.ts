import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { SITE } from '../../shared/site-info';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  host: { class: 'block page-enter' },
})
export class Contact {
  protected readonly site = SITE;
  protected readonly mapUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(SITE.mapEmbed);
  protected readonly directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('Radnička 63, Beograd');
}
