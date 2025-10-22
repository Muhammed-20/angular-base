import { Component, Input, input, output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MaterialModule } from "@shared/modules/material.module";
import { FormControl } from "@angular/forms";
import { SharedFormsModule } from "@shared/modules/forms.module";

@Component({
  selector: "app-mat-select",
  imports: [CommonModule, MaterialModule, SharedFormsModule],
  template: `
    <mat-form-field appearance="outline">
      <mat-label>{{ label() }}</mat-label>
      <mat-select
        (selectionChange)="change($event.value)"
        [formControl]="control"
        [multiple]="multiple()"
      >
        @for (value of values(); track value.id) {
          <mat-option [value]="value">{{ value.name }}</mat-option>
        }
      </mat-select>

      @if (control.invalid) {
        <mat-error>{{ errorMessage }}</mat-error>
      }
    </mat-form-field>
  `,
})
export class MatSelectComponent {
  public multiple = input<boolean>(false);
  public values = input<any[]>([]);
  public label = input<string>();
  @Input() errorMessage: string = "";
  @Input() control!: FormControl;
  public selection = output<any>();

  public change(value: any) {
    this.selection.emit(value);
  }

  ngOnInit() {}
}
