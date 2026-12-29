import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { Sensor, SensorInput, SensorPage, Summary } from '../models/sensor';

@Injectable({ providedIn: 'root' })
export class SensorApiService {
  private http = inject(HttpClient);
  private url = environment.apiUrl;

  search(filters: Record<string, string>) {
    let params = new HttpParams().set('limit', 100);
    for (const [key, value] of Object.entries(filters)) {
      if (value.trim()) params = params.set(key, value.trim());
    }
    return this.http.get<SensorPage>(`${this.url}/search`, { params });
  }
  summary() { return this.http.get<Summary>(`${this.url}/statistics/summary`); }
  create(body: SensorInput) { return this.http.post<Sensor>(this.url, body); }
  update(id: string, body: SensorInput) { return this.http.patch<Sensor>(`${this.url}/${id}`, body); }
  remove(id: string) { return this.http.delete<void>(`${this.url}/${id}`); }
}
