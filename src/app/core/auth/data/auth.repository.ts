import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AuthApi } from "./auth.api";
import { Observable } from "rxjs";
import { User } from "../domain/entities/user.entities";
import { AuthResponse } from "@auth/presentation/models/auth.model";

@Injectable({ providedIn: "root" })
export class AuthRepository {
  constructor(private api: AuthApi) {}

  public login(email: string, password: string): Observable<AuthResponse> {
    return this.api.login({ email, password }).pipe(
      map(
        (res: any) =>
          ({
            user: new User(res.user.id, res.user.email, res.user.name),
            accessToken: res.accessToken,
          }) as AuthResponse,
      ),
    );
  }

  public register(
    name: string,
    email: string,
    password: string,
  ): Observable<AuthResponse> {
    return this.api.register({ name, email, password }).pipe(
      map(
        (res: any) =>
          ({
            user: new User(res.user.id, res.user.email, res.user.name),
            accessToken: res.accessToken,
          }) as AuthResponse,
      ),
    );
  }

  public logout(): Observable<any> {
    return this.api.logout();
  }

  public refreshAccessToken(): Observable<{ accessToken: string }> {
    return this.api.refreshAccessToken();
  }

  public getCurrentUser(): Observable<User> {
    return this.api
      .getCurrentUser()
      .pipe(map((res: any) => new User(res.id, res.email, res.name)));
  }
}
