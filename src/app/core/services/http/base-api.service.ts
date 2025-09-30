import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BaseApiService {
  protected http = inject(HttpClient);
  protected base = environment.API_BASE_URL;

  protected get<T>(url: string, params?: Record<string, any>) {
    let httpParams = new HttpParams();
    Object.entries(params || {}).forEach(([k, v]) => {
      if (v !== undefined && v !== null) httpParams = httpParams.set(k, String(v));
    });
    return this.http.get<T>(`${this.base}${url}`, { params: httpParams });
  }

  protected post<T>(url: string, body: any) {
    return this.http.post<T>(`${this.base}${url}`, body);
  }

  protected patch<T>(url: string, body: any) {
    return this.http.patch<T>(`${this.base}${url}`, body);
  }
}
