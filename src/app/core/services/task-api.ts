import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  TaskItem,
  CreateTaskRequest
} from '../models/organization.model';

@Injectable({
  providedIn: 'root',
})
export class TaskApi {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/TaskItems`;

  getTasksByProject(projectId: number): Observable<TaskItem[]> {
    return this.http.get<TaskItem[]>(`${this.baseUrl}/project/${projectId}`);
  }

  getTask(id: number): Observable<TaskItem> {
    return this.http.get<TaskItem>(`${this.baseUrl}/${id}`);
  }

  createTask(request: CreateTaskRequest): Observable<TaskItem> {
    return this.http.post<TaskItem>(`${this.baseUrl}`, request);
  }

  updateTask(id: number, request: CreateTaskRequest): Observable<TaskItem> {
    return this.http.put<TaskItem>(`${this.baseUrl}/${id}`, request);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  assignTask(id: number, userId: string): Observable<TaskItem> {
    return this.http.post<TaskItem>(`${this.baseUrl}/${id}/assign`, { userId });
  }

  unassignTask(id: number): Observable<TaskItem> {
    return this.http.post<TaskItem>(`${this.baseUrl}/${id}/unassign`, {});
  }
}
