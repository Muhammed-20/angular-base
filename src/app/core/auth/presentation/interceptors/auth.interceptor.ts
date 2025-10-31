import { inject, Injectable, signal } from "@angular/core";
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from "@angular/common/http";
import { toObservable } from "@angular/core/rxjs-interop";
import { Observable, throwError, EMPTY } from "rxjs";
import { catchError, filter, take, switchMap } from "rxjs/operators";
import { Router } from "@angular/router";
import { AuthService } from "@auth/domain/auth.service";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private authService = inject(AuthService);
  private router = inject(Router);
  private isRefreshing = signal(false);
  private isRefreshing$ = toObservable(this.isRefreshing);

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    const token = this.authService.getAccessToken();

    if (token && !request.url.includes("/auth/refresh")) {
      request = this.addToken(request, token);
    }

    return next.handle(request).pipe(
      catchError((error) => {
        if (error instanceof HttpErrorResponse && error.status === 401) {
          return this.handle401Error(request, next);
        } else {
          return throwError(() => error);
        }
      }),
    );
  }

  private addToken(request: HttpRequest<any>, token: string) {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  private handle401Error(
    request: HttpRequest<any>,
    next: HttpHandler,
  ): Observable<HttpEvent<any>> {
    if (!this.isRefreshing()) {
      this.isRefreshing.set(true);

      const refreshTokenObservable = new Observable<boolean>((observer) => {
        this.authService
          .refreshAuthToken()
          .then((success) => {
            observer.next(success);
            observer.complete();
          })
          .catch((err) => {
            observer.error(err);
          });
      });

      return refreshTokenObservable.pipe(
        switchMap((success) => {
          this.isRefreshing.set(false);
          if (success) {
            const newToken = this.authService.getAccessToken()!;
            return next.handle(this.addToken(request, newToken));
          } else {
            this.router.navigate(["/auth/login"]);
            return throwError(
              () => new Error("Refresh failed, redirecting to login."),
            );
          }
        }),
        catchError((err) => {
          this.isRefreshing.set(false);
          this.router.navigate(["/auth/login"]);
          return throwError(() => err);
        }),
      );
    } else {
      return this.isRefreshing$.pipe(
        filter((isRef) => isRef === false),
        take(1),
        switchMap(() => {
          const newToken = this.authService.getAccessToken()!;
          if (!newToken) {
            this.router.navigate(["/auth/login"]);
            return EMPTY;
          }
          return next.handle(this.addToken(request, newToken));
        }),
      );
    }
  }
}
