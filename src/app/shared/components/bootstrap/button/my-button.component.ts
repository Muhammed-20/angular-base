import { CommonModule } from "@angular/common";
import { Component, output } from "@angular/core";

@Component({
  selector: "app-my-button",
  template: `
    <button>
      <ng-content></ng-content>
    </button>
  `,
  imports: [CommonModule],
})
export class MyButtonComponent {
  public clicked = output<MouseEvent>();
}
