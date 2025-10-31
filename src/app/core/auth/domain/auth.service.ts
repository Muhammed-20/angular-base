import { inject, Injectable, signal, computed } from "@angular/core";
import { Observable, tap, lastValueFrom, catchError } from "rxjs";
import { User } from "./entities/user.entities";
import { LoginUseCase } from "./usecases/login.usecase";
import { RegisterUseCase } from "./usecases/register.usecase";
import { LogoutUseCase } from "./usecases/logout.usecase";
import { GetCurrentUserUseCase } from "./usecases/get-current-user.usecase";
import { RefreshAccessTokenUseCase } from "./usecases/refresh-access-token.usecase";
import { AuthResponse } from "@auth/presentation/models/auth.model";
import { EMPTY } from "rxjs";

@Injectable({ providedIn: "root" })
export class AuthService {
  private loginUseCase = inject(LoginUseCase);
  private registerUseCase = inject(RegisterUseCase);
  private logoutUseCase = inject(LogoutUseCase);
  private getCurrentUserUseCase = inject(GetCurrentUserUseCase);
  private refreshAccessTokenUseCase = inject(RefreshAccessTokenUseCase);
  private isLoggedIn = signal(false);
  private currentUser = signal<User | null>(null);
  private accessToken: string | null = null;
  public isAuthenticated = computed(() => this.isLoggedIn());
  public user = computed(() => this.currentUser());

  getAccessToken(): string | null {
    return this.accessToken;
  }

  setAccessToken(token: string): void {
    this.accessToken = token;
  }

  async refreshAuthToken(): Promise<boolean> {
    try {
      const result = await lastValueFrom(
        this.refreshAccessTokenUseCase.execute(),
      );
      this.setAccessToken(result.accessToken);
      this.isLoggedIn.set(true);
      return true;
    } catch (error) {
      this.logoutLocally();
      return false;
    }
  }

  public login(email: string, password: string): Observable<AuthResponse> {
    return this.loginUseCase.execute(email, password).pipe(
      tap((result: AuthResponse) => {
        this.setAccessToken(result.accessToken);
        this.currentUser.set(result.user);
        this.isLoggedIn.set(true);
      }),
    );
  }

  public register(
    name: string,
    email: string,
    password: string,
  ): Observable<AuthResponse> {
    return this.registerUseCase.execute(name, email, password).pipe(
      tap((result: AuthResponse) => {
        this.setAccessToken(result.accessToken);
        this.currentUser.set(result.user);
        this.isLoggedIn.set(true);
      }),
    );
  }

  public logout(): Observable<any> {
    return this.logoutUseCase.execute().pipe(
      tap(() => this.logoutLocally()),
      catchError(() => {
        this.logoutLocally();
        return EMPTY;
      }),
    );
  }

  private logoutLocally(): void {
    this.accessToken = null;
    this.isLoggedIn.set(false);
    this.currentUser.set(null);
  }

  getCurrentUser(): Observable<User> {
    return this.getCurrentUserUseCase.execute().pipe(
      tap((user: User) => {
        this.currentUser.set(user);
        this.isLoggedIn.set(true);
      }),
    );
  }
}
