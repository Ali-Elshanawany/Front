import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../service/login';

export const authGuard: CanActivateFn = (route, state) => {
  const _isPlatformId = inject(PLATFORM_ID);
  const _router = inject(Router);
  const _loginService = inject(LoginService);

  if (isPlatformBrowser(_isPlatformId)) {
    if (_loginService.getToken()) {
      return true;
    } else {
      _router.navigate(['/login']);
      return false;
    }
  } else {
    return false;
  }
};
