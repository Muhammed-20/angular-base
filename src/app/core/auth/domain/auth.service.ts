import { Injectable } from "@angular/core";
import { LoginUseCase } from "./usecases/login.usecase";
import { RegisterUseCase } from "./usecases/register.usecase";
import { Observable } from "rxjs";
import { User } from "./entities/user.entities";

@Injectable({ providedIn: "root" })
export class AuthService {
  constructor(
    private loginUseCase: LoginUseCase,
    private registerUseCase: RegisterUseCase,
  ) {}

  login(email: string, password: string): Observable<User> {
    return this.loginUseCase.execute(email, password);
  }

  register(name: string, email: string, password: string): Observable<User> {
    return this.registerUseCase.execute(name, email, password);
  }
}
