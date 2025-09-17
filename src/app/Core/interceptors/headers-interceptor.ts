import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';
import { LoginService } from '../service/login';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const loginService = inject(LoginService);
  const router = inject(Router);

  const token = loginService.getToken();
  if (token) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        return loginService.refreshToken().pipe(
          switchMap((res) => {
            const newToken = res?.data?.token;
            const newRefresh = res?.data?.refreshToken;
            if (newToken) {
              loginService.saveToken(newToken, newRefresh ?? loginService.getRefreshToken() ?? '');
              const retried = req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } });
              return next(retried);
            }
            loginService.logout();
            router.navigate(['/login']);
            return throwError(() => error);
          }),
          catchError((refreshError) => {
            loginService.logout();
            router.navigate(['/login']);
            return throwError(() => refreshError);
          })
        );
      }
      return throwError(() => error);
    })
  );
};

/*
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService, private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let authReq = req;

    const token = this.authService.getAccessToken();
    if (token) {
      authReq = req.clone({
        setHeaders: { Authorization: Bearer ${token} }
      });
    }

    return next.handle(authReq).pipe(
      catchError(error => {
        // Access token expired → try refresh
        if (error.status === 401) {
          return this.authService.refreshToken().pipe(
            switchMap((newToken: string) => {
              // Retry original request with new token
              const newAuthReq = req.clone({
                setHeaders: { Authorization: Bearer ${newToken} }
              });
              return next.handle(newAuthReq);
            }),
            catchError(refreshError => {
              // Refresh token also expired → logout and redirect to login
              this.authService.logout();
              this.router.navigate(['/login']);
              return throwError(() => refreshError);
            })
          );
        }

        return throwError(() => error);
      })
    );
  }
}
*/
