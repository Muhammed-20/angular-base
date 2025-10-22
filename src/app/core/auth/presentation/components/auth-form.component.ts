import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";

import { CommonModule } from "@angular/common";
import { SharedFormsModule } from "@shared/modules/forms.module";
import { MatRaisedBtnComponent } from "@shared/components/material/buttons/mat-raised-btn.component";

@Component({
  selector: "app-auth-form",
  standalone: true,
  imports: [CommonModule, SharedFormsModule, MatRaisedBtnComponent],
  template: `
    <!-- <h2>{{ title }}</h2> -->
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <ng-content></ng-content>
      @if (submitLabel) {
        <app-mat-raised-btn
          class="w-100"
          type="submit"
          color="primary"
          [disabled]="form.invalid"
        >
          {{ submitLabel }}
        </app-mat-raised-btn>
      }
    </form>
  `,
})
export class AuthFormComponent {
  // @Input() title = '';
  @Input() form!: FormGroup;
  @Input() submitLabel = "";
  @Output() submitForm = new EventEmitter<void>();
  public onSubmit(): void {
    if (this.form.valid) {
      this.submitForm.emit();
    }
  }
}
