import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../service/login';

export const isAuthGuard: CanActivateFn = (route, state) => {
  const _isPlatformId = inject(PLATFORM_ID);

  if (isPlatformBrowser(_isPlatformId)) {
    const _router = inject(Router);
    const _loginService = inject(LoginService);
    if (_loginService.getToken()) {
      _router.navigate(['/home']);

      return false;
    } else {
      return true;
    }
  } else {
    return false;
  }
};
