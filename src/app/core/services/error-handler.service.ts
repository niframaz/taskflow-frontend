import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { ApiError } from '../models';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlerService {
  private router = inject(Router);

  handleError(error: HttpErrorResponse): ApiError {
    let apiError: ApiError;

    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      apiError = {
        message: 'A network error occurred. Please check your internet connection.',
        statusCode: 0,
      };
      this.logError('Client-side error', error.error.message);
    } else {
      // Backend returned an unsuccessful response code
      apiError = {
        message: error.error?.message || this.getDefaultErrorMessage(error.status),
        statusCode: error.status,
        errors: error.error?.errors,
        timestamp: new Date().toISOString(),
      };

      this.logError(`Backend returned code ${error.status}`, error.error);

      // Handle specific status codes
      switch (error.status) {
        case 401:
          this.handle401Unauthorized();
          break;
        case 403:
          this.handle403Forbidden();
          break;
        case 404:
          apiError.message = 'The requested resource was not found.';
          break;
        case 429:
          apiError.message = 'Too many requests. Please try again later.';
          break;
        case 500:
          apiError.message = 'A server error occurred. Please try again later.';
          break;
        case 503:
          apiError.message = 'Service temporarily unavailable. Please try again later.';
          break;
      }
    }

    return apiError;
  }

  private getDefaultErrorMessage(status: number): string {
    const errorMessages: Record<number, string> = {
      400: 'Bad request. Please check your input.',
      401: 'You are not authorized. Please log in.',
      403: 'You do not have permission to access this resource.',
      404: 'The requested resource was not found.',
      409: 'A conflict occurred. The resource may have been modified.',
      422: 'Validation failed. Please check your input.',
      429: 'Too many requests. Please try again later.',
      500: 'An internal server error occurred.',
      502: 'Bad gateway. Please try again later.',
      503: 'Service unavailable. Please try again later.',
      504: 'Gateway timeout. Please try again later.',
    };

    return errorMessages[status] || `An unexpected error occurred (${status}).`;
  }

  private handle401Unauthorized(): void {
    // Clear local storage and redirect to login
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  private handle403Forbidden(): void {
    // Optionally redirect to an access denied page
    this.logError('Access forbidden', 'Insufficient permissions');
  }

  getUserFriendlyMessage(apiError: ApiError): string {
    if (apiError.errors) {
      // Validation errors from backend
      const errorMessages = Object.values(apiError.errors).flat();
      return errorMessages.join(' ');
    }
    return apiError.message;
  }

  logError(context: string, error: unknown): void {
    // In development, log to console
    if (!environment.production) {
      console.error(`[${context}]`, error);
    }

    // In production, send errors to logging service (e.g., Sentry, LogRocket)
    // if (environment.production) {
    //   this.loggingService.logError(context, error);
    // }
  }
}
