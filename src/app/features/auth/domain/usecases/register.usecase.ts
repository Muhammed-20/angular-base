import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AuthRepository } from "../../data/auth.repository";
import { User } from "../entities/user.entities";

@Injectable({ providedIn: "root" })
export class RegisterUseCase {
  constructor(private authRepo: AuthRepository) {}

  execute(name: string, email: string, password: string): Observable<User> {
    return this.authRepo.register(name, email, password);
  }
}
