export interface Organization {
  id: number;
  name: string;
  description?: string;
  projects?: Project[];
  memberships?: Membership[];
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  organizationId: number;
  organization?: Organization;
  taskItems?: TaskItem[];
}

export interface TaskItem {
  id: number;
  title: string;
  description?: string;
  projectId: number;
  project?: Project;
  userId?: string;
  user?: User;
}

export interface Comment {
  id: number;
  content: string;
  taskItemId: number;
  userId: string;
  user?: User;
}

export interface Membership {
  id: number;
  userId: string;
  email: string;
  organizationId: number;
  roles: OrganizationRole[];
}

export interface OrganizationRole {
  id: number;
  name: OrgRole;
}

// User interface imported from user.model.ts to avoid duplication
import { User } from './user.model';

export enum OrgRole {
  Admin = 'Admin',
  Member = 'Member'
}

export interface CreateOrganizationRequest {
  name: string;
  description?: string;
}

export interface UpdateOrganizationRequest {
  name: string;
  description?: string;
}

export interface CreateProjectRequest {
  organizationId: number;
  name: string;
  description?: string;
}

export interface CreateTaskRequest {
  projectId: number;
  title: string;
  description?: string;
}
