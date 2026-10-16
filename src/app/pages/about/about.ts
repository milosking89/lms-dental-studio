import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../shared/site-info';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  host: { class: 'block page-enter' },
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
}
