import { CommonModule } from "@angular/common";
import { Component, input, output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: "app-mat-basic-btn",
  template: `
    <button
      mat-button
      [color]="color()"
      [disabled]="disabled()"
      [type]="type()"
    >
      <ng-content></ng-content>
    </button>
  `,
  imports: [MatButtonModule, CommonModule],
})
export class MatBasicBtnComponent {
  public color = input<"primary" | "accent" | "warn">("primary");
  public disabled = input(false);
  public type = input<"button" | "submit" | "reset">("button");
  public clicked = output<MouseEvent>();
}
