import { CommonModule } from "@angular/common";
import { Component, input, output } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import {
  ButtonColorEnum,
  ButtonColorType,
  ButtonSubmitEnum,
  ButtonSubmitType,
} from "./models/button.model";

@Component({
  selector: "app-mat-basic-btn",
  template: `
    <button
      mat-button
      [color]="color()"
      [disabled]="disabled()"
      [type]="type()"
      [class]="class()"
      (click)="onClick($event)"
    >
      <ng-content></ng-content>
    </button>
  `,
  imports: [MatButtonModule, CommonModule],
})
export class MatBasicBtnComponent {
  public class = input<string>();
  public color = input<ButtonColorType>(ButtonColorEnum.primary);
  public disabled = input(false);
  public type = input<ButtonSubmitType>(ButtonSubmitEnum.button);
  public clicked = output<MouseEvent>();
  onClick(event: MouseEvent) {
    this.clicked.emit(event);
  }
}
