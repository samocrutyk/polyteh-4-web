import { DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Observable, forkJoin } from 'rxjs';
import { Sensor, SensorInput, Summary } from '../models/sensor';
import { SensorApiService } from '../services/sensor-api.service';

const empty = (): SensorInput => ({ name: '', location: '', district: '', status: 'active',
  batteryLevel: 100, noiseLevel: 40, isOnline: true });

@Component({
  selector: 'app-sensors',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './sensors.component.html',
  styleUrl: './sensors.component.css'
})
export class SensorsComponent {
  private api = inject(SensorApiService);
  sensors = signal<Sensor[]>([]);
  total = signal(0);
  stats = signal<Summary | null>(null);
  error = signal('');
  busy = signal(false);
  editId = signal<string | null>(null);
  form = empty();
  filters = { search: '', status: '', sort: 'createdAt' };

  constructor() { this.load(); }

  load() {
    this.error.set('');
    forkJoin([this.api.search(this.filters), this.api.summary()]).subscribe({
      next: ([page, stats]) => {
        this.sensors.set(page.data);
        this.total.set(page.pagination.total);
        this.stats.set(stats);
      },
      error: () => this.error.set('Не вдалося завантажити дані. Перевірте, чи працює сервер.')
    });
  }

  save(ngForm: NgForm) {
    if (ngForm.invalid || this.busy()) return;
    const id = this.editId();
    this.run(id ? this.api.update(id, this.form) : this.api.create(this.form), () => this.reset());
  }

  edit(sensor: Sensor) {
    const { name, location, district = '', status, batteryLevel, noiseLevel, isOnline } = sensor;
    this.form = { name, location, district, status, batteryLevel, noiseLevel, isOnline };
    this.editId.set(sensor._id);
  }

  remove(sensor: Sensor) {
    if (!confirm(`Видалити ${sensor.name}?`)) return;
    this.run(this.api.remove(sensor._id), () => {
      if (this.editId() === sensor._id) this.reset();
    });
  }

  reset() {
    this.form = empty();
    this.editId.set(null);
  }

  private run(request: Observable<unknown>, done: () => void) {
    this.busy.set(true);
    this.error.set('');
    request.subscribe({
      next: () => { this.busy.set(false); done(); this.load(); },
      error: (e) => { this.busy.set(false); this.error.set(e.error?.error ?? 'Помилка запиту'); }
    });
  }
}
