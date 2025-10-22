import { Component, input, Input } from "@angular/core";
import { FormControl } from "@angular/forms";
import { SharedFormsModule } from "@shared/modules/forms.module";
import { MaterialModule } from "@shared/modules/material.module";

@Component({
  selector: "app-mat-input",
  template: `
    <mat-form-field
      [appearance]="appearance()"
      class="w-100 m-b-12"
      [class]="class()"
    >
      <mat-label>{{ label() }}</mat-label>
      <input
        matInput
        [type]="type()"
        [formControl]="control"
        [placeholder]="placeholder()"
      />
      @if (control.invalid && (control.dirty || control.touched)) {
        <mat-error>{{ errorMessage() }}</mat-error>
      }
    </mat-form-field>
  `,
  imports: [MaterialModule, SharedFormsModule],
})
export class MatInputComponent {
  public label = input<string>("");
  public placeholder = input<string>("");
  public class = input<string>();
  public type = input<string>("text");
  public errorMessage = input<string>("");
  public appearance = input<"fill" | "outline">("outline");
  @Input() control!: FormControl;
}
