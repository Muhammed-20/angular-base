import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AuthApi } from "./auth.api";
import { Observable } from "rxjs";
import { User } from "../domain/entities/user.entities";

@Injectable({ providedIn: "root" })
export class AuthRepository {
  constructor(private api: AuthApi) {}

  login(email: string, password: string): Observable<User> {
    return this.api
      .login({ email, password })
      .pipe(map((res: any) => new User(res.id, res.email, res.name)));
  }

  register(name: string, email: string, password: string): Observable<User> {
    return this.api
      .register({ name, email, password })
      .pipe(map((res: any) => new User(res.id, res.email, res.name)));
  }

  getCurrentUser(): Observable<User> {
    return this.api
      .getCurrentUser()
      .pipe(map((res: any) => new User(res.id, res.email, res.name)));
  }
}
