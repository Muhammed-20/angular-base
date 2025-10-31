import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AuthRepository } from "../../data/auth.repository";
import { AuthResponse } from "@auth/presentation/models/auth.model";

@Injectable({ providedIn: "root" })
export class RegisterUseCase {
  constructor(private authRepo: AuthRepository) {}

  execute(
    name: string,
    email: string,
    password: string,
  ): Observable<AuthResponse> {
    return this.authRepo.register(name, email, password);
  }
}
