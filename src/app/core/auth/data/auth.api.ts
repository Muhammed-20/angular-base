import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { User } from "../domain/entities/user.entities";
import { AuthResponse } from "@auth/presentation/models/auth.model";

@Injectable({ providedIn: "root" })
export class AuthApi {
  private baseUrl = "/api/auth";

  constructor(private http: HttpClient) {}

  public login(credentials: {
    email: string;
    password: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, credentials);
  }

  public register(data: {
    name: string;
    email: string;
    password: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, data);
  }

  public logout(): Observable<any> {
    return this.http.post(`${this.baseUrl}/logout`, {});
  }

  public getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/me`);
  }

  public refreshAccessToken(): Observable<{ accessToken: string }> {
    return this.http.post<{ accessToken: string }>(
      `${this.baseUrl}/refresh`,
      {},
    );
  }
}
