export interface Organization {
  id: number;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  projects?: Project[];
  memberships?: Membership[];
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  organizationId: number;
  createdAt: string;
  updatedAt: string;
  tasks?: TaskItem[];
}

export interface TaskItem {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  projectId: number;
  userId?: string;
  assignedUser?: User;
  createdAt: string;
  updatedAt: string;
  comments?: Comment[];
}

export interface Comment {
  id: number;
  content: string;
  taskItemId: number;
  userId: string;
  user?: User;
  createdAt: string;
  updatedAt: string;
}

export interface Membership {
  id: number;
  userId: string;
  organizationId: number;
  user?: User;
  organization?: Organization;
  organizationRoles: OrganizationRole[];
}

export interface OrganizationRole {
  id: number;
  membershipId: number;
  role: OrgRole;
}

// User interface imported from user.model.ts to avoid duplication
import { User } from './user.model';

export enum TaskStatus {
  ToDo = 'ToDo',
  InProgress = 'InProgress',
  Done = 'Done'
}

export enum TaskPriority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High'
}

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

export interface UpdateProjectRequest {
  name: string;
  description?: string;
}

export interface CreateTaskRequest {
  projectId: number;
  title: string;
  description?: string;
  priority?: TaskPriority;
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  userId?: string;
}
