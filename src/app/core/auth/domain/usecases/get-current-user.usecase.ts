import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AuthRepository } from "../../data/auth.repository";
import { User } from "../entities/user.entities";

@Injectable({ providedIn: "root" })
export class GetCurrentUserUseCase {
  constructor(private authRepo: AuthRepository) {}

  execute(): Observable<User> {
    return this.authRepo.getCurrentUser();
  }
}
