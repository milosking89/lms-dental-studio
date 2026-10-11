import { Component } from '@angular/core';
import { SITE } from '../../shared/site-info';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  host: { class: 'block page-enter' },
})
export class About {
  protected readonly site = SITE;

  protected readonly values = [
    { icon: 'fa-heart-pulse', title: 'Posvećenost Pacijentu', text: 'Slušamo vaše želje i potrebe, prilagođavajući svaki korak terapije vašem komforu.' },
    { icon: 'fa-microscope', title: 'Savremena Oprema', text: 'Koristimo dokazane, vrhunske stomatološke materijale renomiranih svetskih brendova.' },
    { icon: 'fa-handshake', title: 'Transparentnost', text: 'Jasno definisane cene i plan lečenja pre početka bilo kakvih radova na zubima.' },
  ];
}
