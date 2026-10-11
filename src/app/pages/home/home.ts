import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NoticeService } from '../../core/notice.service';
import { NoticeBanner } from '../../shared/notice-banner';
import { SITE } from '../../shared/site-info';

@Component({
  selector: 'app-home',
  imports: [RouterLink, NoticeBanner],
  templateUrl: './home.html',
  host: { class: 'block page-enter' },
})
export class Home {
  protected readonly site = SITE;
  protected readonly noticeService = inject(NoticeService);

  protected readonly services = [
    { icon: 'fa-tooth', title: 'Estetska Stomatologija', text: 'Viniri, kompozitne fasete i ordinacijsko beljenje zuba za savršen i prirodan osmeh.' },
    { icon: 'fa-crown', title: 'Stomatološka Protetika', text: 'Cirkonijum (bezmetalne) i metalokeramičke krunice, mostovi i sve vrste proteza.' },
    { icon: 'fa-wand-magic-sparkles', title: 'Preventiva i Popravke', text: 'Uklanjanje kamenca, lečenje kanala korena (endodontija) i vrhunski estetski ispuni.' },
    { icon: 'fa-child', title: 'Dečija Stomatologija', text: 'Pažljiv i prilagođen pristup najmlađima, zalivanje fisura i bezbolne popravke.' },
  ];

  protected readonly announcements = [
    { tag: 'POSEBNA PONUDA', tagIcon: 'fa-regular fa-star', when: 'Aktivno', highlight: true, title: 'Besplatan prvi pregled', text: 'Za sve nove pacijente prvi pregled, analiza stanja zuba i izrada detaljnog plana lečenja su u potpunosti besplatni.' },
    { tag: 'AKCIJA MESECA', tagIcon: 'fa-solid fa-star', when: 'Do kraja meseca', highlight: true, title: 'Popust na beljenje zuba', text: 'Ostvarite 15% popusta na ordinacijsko beljenje zuba uz gratis ultrazvučno uklanjanje kamenca.' },
    { tag: 'INFORMACIJA', tagIcon: 'fa-regular fa-clock', when: 'Stalno', highlight: false, title: 'Zakazivanje i hitni slučajevi', text: 'Zbog vaše udobnosti radimo isključivo po zakazanom rasporedu. Za hitna stanja javite se direktno na 064 18 205 30.' },
  ];
}
