import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AuthRepository } from "../../data/auth.repository";
import { AuthResponse } from "@auth/presentation/models/auth.model";

@Injectable({ providedIn: "root" })
export class LoginUseCase {
  constructor(private authRepo: AuthRepository) {}

  execute(email: string, password: string): Observable<AuthResponse> {
    return this.authRepo.login(email, password);
  }
}
