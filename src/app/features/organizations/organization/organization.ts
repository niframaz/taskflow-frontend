import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable, switchMap } from 'rxjs';
import { OrganizationApi } from '../../../core/services/organization-api';
import { Organization as OrganizationModel } from '../../../core/models';

@Component({
  selector: 'app-organization',
  imports: [CommonModule],
  templateUrl: './organization.html',
  styleUrl: './organization.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Organization implements OnInit {
  private route = inject(ActivatedRoute);
  private organizationApi = inject(OrganizationApi);

  organization$!: Observable<OrganizationModel>;

  ngOnInit(): void {
    this.organization$ = this.route.paramMap.pipe(
      switchMap((params) => {
        const id = Number(params.get('id'));
        return this.organizationApi.getOrganization(id);
      })
    );
  }
}