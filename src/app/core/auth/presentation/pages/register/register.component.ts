import { Component, inject } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { CommonModule } from "@angular/common";
import { MatInputComponent } from "@shared/components/material/inputs/mat-input.component";
import { SharedFormsModule } from "@shared/modules/forms.module";
import { MatCardComponent } from "@shared/components/material/card/mat-card.component";
import { MatRaisedBtnComponent } from "@shared/components/material/buttons/mat-raised-btn.component";
import { AuthFormComponent } from "@auth/presentation/components/auth-form.component";
import { AuthService } from "@auth/domain/auth.service";

@Component({
  selector: "app-register",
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
      <app-mat-card title="Register" appearance="outlined">
        <app-auth-form card-content [form]="form">
          <app-mat-input
            [control]="nameControl"
            label="Name"
            placeholder="Name"
            [errorMessage]="nameError"
          ></app-mat-input>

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

          <app-mat-input
            [control]="confirmPasswordControl"
            label="Confirm Password"
            placeholder="Confirm Password"
            type="password"
            [errorMessage]="confirmPasswordError"
          ></app-mat-input>
          <app-mat-raised-btn
            [class]="'w-100'"
            (clicked)="onRegister()"
            [disabled]="form.invalid"
            [type]="'submit'"
          >
            Register
          </app-mat-raised-btn>
        </app-auth-form>
      </app-mat-card>
    </div>
  `,
})
export class RegisterComponent {
  private authService = inject(AuthService);

  public form = new FormGroup(
    {
      name: new FormControl("", [Validators.required, Validators.minLength(2)]),
      email: new FormControl("", [Validators.required, Validators.email]),
      password: new FormControl("", [
        Validators.required,
        Validators.minLength(6),
      ]),
      confirmPassword: new FormControl("", [Validators.required]),
    },
    { validators: [RegisterComponent.passwordsMatchValidator] },
  );

  get nameError(): string {
    const control = this.form.get("name");
    if (!control) return "";
    if (!control.touched && !control.dirty) return "";
    if (control.hasError("required")) return "İsim zorunludur";
    if (control.hasError("minlength")) return "İsim en az 2 karakter olmalıdır";
    return "";
  }

  get emailError(): string {
    const control = this.form.get("email");
    if (!control) return "";
    if (!control.touched && !control.dirty) return "";
    if (control.hasError("required")) return "Email zorunludur";
    if (control.hasError("email")) return "Geçerli bir email giriniz";
    return "";
  }

  get passwordError(): string {
    const control = this.form.get("password");
    if (!control) return "";
    if (!control.touched && !control.dirty) return "";
    if (control.hasError("required")) return "Şifre zorunludur";
    if (control.hasError("minlength"))
      return "Şifre en az 6 karakter olmalıdır";
    return "";
  }

  get confirmPasswordError(): string {
    const control = this.form.get("confirmPassword");
    if (!control) return "";
    if (!control.touched && !control.dirty) return "";
    if (control.hasError("required")) return "Şifre tekrarı zorunludur";
    if (this.form.hasError("passwordMismatch")) return "Şifreler eşleşmiyor";
    return "";
  }

  get nameControl(): FormControl {
    return this.form.get("name") as FormControl;
  }

  get emailControl(): FormControl {
    return this.form.get("email") as FormControl;
  }

  get passwordControl(): FormControl {
    return this.form.get("password") as FormControl;
  }

  get confirmPasswordControl(): FormControl {
    return this.form.get("confirmPassword") as FormControl;
  }

  static passwordsMatchValidator(
    group: AbstractControl,
  ): ValidationErrors | null {
    const password = group.get("password")?.value;
    const confirmPassword = group.get("confirmPassword");

    if (password && confirmPassword && password !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    } else {
      if (confirmPassword?.hasError("passwordMismatch")) {
        confirmPassword.setErrors(null);
      }
      return null;
    }
  }

  public onRegister() {
    if (!this.form.valid) return;

    const { name, email, password } = this.form.value;
    this.authService
      .register(name ?? "", email ?? "", password ?? "")
      .subscribe({
        next: (user) => console.log("Kayıt başarılı:", user),
        error: (err) => console.error("Kayıt başarısız:", err),
      });
  }
}
