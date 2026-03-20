import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Organization,
  CreateOrganizationRequest,
  UpdateOrganizationRequest
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class OrganizationApi {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/Organizations`;

  getOrganizations(): Observable<Organization[]> {
    return this.http.get<Organization[]>(`${this.baseUrl}`);
  }

  getOrganization(id: number): Observable<Organization> {
    return this.http.get<Organization>(`${this.baseUrl}/${id}`);
  }

  createOrganization(request: CreateOrganizationRequest): Observable<Organization> {
    return this.http.post<Organization>(`${this.baseUrl}`, request);
  }

  updateOrganization(id: number, request: UpdateOrganizationRequest): Observable<Organization> {
    return this.http.put<Organization>(`${this.baseUrl}/${id}`, request);
  }

  deleteOrganization(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
