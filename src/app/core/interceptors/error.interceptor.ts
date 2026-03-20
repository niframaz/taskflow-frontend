import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ErrorHandlerService } from '../services/error-handler.service';
import { LoadingService } from '../services/loading.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorHandler = inject(ErrorHandlerService);
  const loadingService = inject(LoadingService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Hide loading indicator on error
      loadingService.hide();

      // Handle the error
      const apiError = errorHandler.handleError(error);

      // Log the error for debugging
      errorHandler.logError(`HTTP ${req.method} ${req.url}`, apiError);

      // Return user-friendly error
      return throwError(() => apiError);
    })
  );
};
