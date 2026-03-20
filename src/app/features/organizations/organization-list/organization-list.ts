import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { OrganizationApi } from '../../../core/services/organization-api';
import { Organization } from '../../../core/models';

@Component({
  selector: 'app-organization-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './organization-list.html',
  styleUrl: './organization-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrganizationList {
  private organizationService = inject(OrganizationApi);
  private router = inject(Router);

  organizations$: Observable<Organization[]> = this.organizationService.getOrganizations();

  openOrg(id: number): void {
    this.router.navigate(['/organizations', id]);
  }
}
