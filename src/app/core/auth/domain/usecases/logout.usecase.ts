import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AuthRepository } from "../../data/auth.repository";

@Injectable({ providedIn: "root" })
export class LogoutUseCase {
  constructor(private authRepo: AuthRepository) {}

  execute(): Observable<any> {
    return this.authRepo.logout();
  }
}
