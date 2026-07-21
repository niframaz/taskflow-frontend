import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Membership, OrgRole } from '../models/organization.model';

export interface AddMembershipRequest {
  organizationId: number;
  userId: string;
  role: OrgRole;
}

@Injectable({
  providedIn: 'root',
})
export class MembershipApi {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/Memberships`;

  getMyMemberships(): Observable<Membership[]> {
    return this.http.get<Membership[]>(`${this.baseUrl}`);
  }

  getMyMembershipForOrganization(organizationId: number): Observable<Membership> {
    return this.http.get<Membership>(`${this.baseUrl}/${organizationId}`);
  }

  getAllMembershipsForOrganization(organizationId: number): Observable<Membership[]> {
    return this.http.get<Membership[]>(`${this.baseUrl}/${organizationId}/all`);
  }

  addMembership(request: AddMembershipRequest): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}`, request);
  }
}
