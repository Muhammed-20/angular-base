import { Component, Input, input, output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MaterialModule } from "@shared/modules/material.module";
import { SharedFormsModule } from "@shared/modules/forms.module";
import { map, Observable, startWith } from "rxjs";
import { FormControl } from "@angular/forms";
export interface AutocompleteOption {
  id: number;
  name: string;
}
@Component({
  selector: "app-mat-autocomplete",
  imports: [CommonModule, MaterialModule, SharedFormsModule],
  template: `
    <mat-form-field appearance="outline">
      <mat-label>{{ label() }}</mat-label>
      <input
        matInput
        [placeholder]="placeholder()"
        [formControl]="control"
        [matAutocomplete]="auto"
      />
      <mat-autocomplete
        [displayWith]="displayFn"
        #auto="matAutocomplete"
        (optionSelected)="onSelect($event.option.value)"
      >
        @for (option of filteredOptions | async; track option.id) {
          <mat-option [value]="option">{{ option.name }}</mat-option>
        }
      </mat-autocomplete>

      @if (control.invalid) {
        <mat-error>{{ errorMessage }}</mat-error>
      }
    </mat-form-field>
  `,
})
export class MatAutocompleteComponent {
  public placeholder = input<string>("");
  public label = input<string>("");
  @Input() control!: FormControl;
  @Input() errorMessage: string = "";
  @Input() set options(value: AutocompleteOption[]) {
    this._options = value ?? [];
    this._setupFilter();
  }
  get options(): AutocompleteOption[] {
    return this._options;
  }
  public valueSelected = output<AutocompleteOption>();
  public filteredOptions!: Observable<AutocompleteOption[]>;
  private _options: AutocompleteOption[] = [];

  ngOnInit() {
    this._setupFilter();
  }

  private _setupFilter() {
    if (!this.control) return;
    this.filteredOptions = this.control.valueChanges.pipe(
      startWith(""),
      map((value) => {
        const filterValue =
          typeof value === "string" ? value.toLowerCase() : "";
        return this._options.filter((option) =>
          (option?.name || "").toLowerCase().includes(filterValue),
        );
      }),
    );
  }

  public onSelect(value: AutocompleteOption) {
    this.valueSelected.emit(value);
  }

  public displayFn = (option: AutocompleteOption | null): string =>
    option ? option.name : "";
}
