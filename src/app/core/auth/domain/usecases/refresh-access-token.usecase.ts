import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AuthRepository } from "../../data/auth.repository";

@Injectable({ providedIn: "root" })
export class RefreshAccessTokenUseCase {
  constructor(private authRepo: AuthRepository) {}

  execute(): Observable<{ accessToken: string }> {
    return this.authRepo.refreshAccessToken();
  }
}
