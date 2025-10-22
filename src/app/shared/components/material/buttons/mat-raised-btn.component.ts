import { CommonModule } from "@angular/common";
import { Component, input, output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: "app-mat-raised-btn",
  template: `
    <button
      mat-raised-button
      [color]="color()"
      [disabled]="disabled()"
      [type]="type()"
      [class]="class()"
    >
      <ng-content></ng-content>
    </button>
  `,
  imports: [MatButtonModule, CommonModule],
})
export class MatRaisedBtnComponent {
  public color = input<"primary" | "accent" | "warn">("primary");
  public disabled = input<boolean>(false);
  public class = input<string>();
  public type = input<"button" | "submit" | "reset">("button");
  public clicked = output<MouseEvent>();
}
