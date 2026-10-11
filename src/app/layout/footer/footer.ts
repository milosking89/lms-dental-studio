import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../shared/site-info';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
}
