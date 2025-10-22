import { Component, inject } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";

import { CommonModule } from "@angular/common";
import { MatInputComponent } from "@shared/components/material/inputs/mat-input.component";
import { SharedFormsModule } from "@shared/modules/forms.module";
import { AuthService } from "@auth/domain/auth.service";
import { AuthFormComponent } from "@auth/presentation/components/auth-form.component";
import { MatCardComponent } from "@shared/components/material/card/mat-card.component";
import { MatRaisedBtnComponent } from "@shared/components/material/buttons/mat-raised-btn.component";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [
    CommonModule,
    SharedFormsModule,
    MatInputComponent,
    AuthFormComponent,
    MatCardComponent,
    MatRaisedBtnComponent,
  ],
  template: `
    <div class="d-flex justify-content-center h-100 align-items-center">
      <app-mat-card title="Login" appearance="outlined">
        <app-auth-form card-content [form]="form">
          <app-mat-input
            [control]="emailControl"
            label="Email"
            placeholder="Email"
            [errorMessage]="emailError"
          ></app-mat-input>

          <app-mat-input
            [control]="passwordControl"
            label="Password"
            placeholder="Password"
            type="password"
            [errorMessage]="passwordError"
          ></app-mat-input>
          <app-mat-raised-btn
            [class]="'w-100'"
            (clicked)="onLogin()"
            [disabled]="form.invalid"
            [type]="'submit'"
          >
            Login
          </app-mat-raised-btn>
        </app-auth-form>
      </app-mat-card>
    </div>
  `,
})
export class LoginComponent {
  private authService = inject(AuthService);
  public form = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
    password: new FormControl("", [Validators.required]),
  });

  get emailControl(): FormControl {
    return this.form.get("email") as FormControl;
  }

  get emailError(): string {
    const control = this.form.get("email");
    if (!control) return "";
    if (!control.touched && !control.dirty) return "";
    if (control.hasError("required")) return "Email zorunludur";
    if (control.hasError("email")) return "Geçerli bir email giriniz";
    return "";
  }

  get passwordControl(): FormControl {
    return this.form.get("password") as FormControl;
  }

  get passwordError(): string {
    const control = this.form.get("password");
    if (!control) return "";
    if (!control.touched && !control.dirty) return "";
    if (control.hasError("required")) return "Şifre zorunludur";
    return "";
  }

  onLogin() {
    if (!this.form.valid) return;
    const { email, password } = this.form.value;
    this.authService.login(email ?? "", password ?? "").subscribe({
      next: (user) => console.log("Login successful:", user),
      error: (err) => console.error("Login failed:", err),
    });
  }
}
