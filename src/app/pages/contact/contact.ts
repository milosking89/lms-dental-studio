import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { AppointmentService } from '../../core/appointment.service';
import { todayIso } from '../../core/models';
import { SITE } from '../../shared/site-info';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  host: { class: 'block page-enter' },
})
export class Contact {
  private readonly appointments = inject(AppointmentService);
  protected readonly site = SITE;
  protected readonly mapUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(SITE.mapEmbed);
  protected readonly minDate = todayIso();

  protected readonly serviceOptions = [
    'Pregled i konsultacije (Besplatno)',
    'Estetska stomatologija / Beljenje',
    'Krunice / Protetika',
    'Popravka zuba / Plomba',
    'Dečija stomatologija',
    'Drugo',
  ];

  protected model = this.emptyModel();
  protected readonly sending = signal(false);
  protected readonly status = signal<'idle' | 'success' | 'error'>('idle');

  async submit(form: NgForm) {
    if (form.invalid || this.sending()) {
      form.control.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    try {
      await this.appointments.submit({
        name: this.model.name.trim(),
        phone: this.model.phone.trim(),
        service: this.model.service,
        preferredDate: this.model.preferredDate,
        note: this.model.note.trim(),
      });
      this.status.set('success');
      this.model = this.emptyModel();
      form.resetForm(this.model);
      setTimeout(() => this.status.set('idle'), 8000);
    } catch (e) {
      console.error(e);
      this.status.set('error');
    } finally {
      this.sending.set(false);
    }
  }

  private emptyModel() {
    return { name: '', phone: '', service: 'Pregled i konsultacije (Besplatno)', preferredDate: '', note: '' };
  }
}
