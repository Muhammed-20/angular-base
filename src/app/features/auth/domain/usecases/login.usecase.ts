import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AuthRepository } from "../../data/auth.repository";
import { User } from "../entities/user.entities";

@Injectable({ providedIn: "root" })
export class LoginUseCase {
  constructor(private authRepo: AuthRepository) {}

  execute(email: string, password: string): Observable<User> {
    return this.authRepo.login(email, password);
  }
}
