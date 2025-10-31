import { Injectable, inject } from "@angular/core";
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
} from "@angular/router";
import { AuthService } from "@auth/domain/auth.service";

@Injectable({ providedIn: "root" })
export class AuthGuard implements CanActivate {
  private authService = inject(AuthService);
  private router = inject(Router);

  canActivate(
    _route: ActivatedRouteSnapshot,
    _state: RouterStateSnapshot,
  ): boolean {
    const isAuth = this.authService.isAuthenticated();

    if (!isAuth) {
      this.router.navigate(["/login"]);
    }

    return isAuth;
  }
}
