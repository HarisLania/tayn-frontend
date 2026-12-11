import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { APP_CONFIG } from '../tokens/app-config.token';

@Injectable({ providedIn: 'root' })
export class HealthService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(APP_CONFIG);

  /**
   * Fire-and-forget GET /health/ on app start. Also wakes a cold backend
   * so the first real request is faster. Failures are ignored on purpose:
   * every data call already has its own fallback.
   */
  ping(): void {
    this.http.get(`${this.config.apiBaseUrl}/health/`).subscribe({ error: () => {} });
  }
}
