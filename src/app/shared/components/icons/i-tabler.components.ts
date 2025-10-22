import { Component, input } from "@angular/core";
import { MaterialModule } from "@shared/modules/material.module";
import { TablerIconComponent } from "angular-tabler-icons";

@Component({
  selector: "app-i-tabler",
  imports: [TablerIconComponent, MaterialModule],
  template: `
    <span
      [classList]="_classList()"
      [style]="_styleList()"
      [matTooltip]="_tooltip()"
    >
      <i-tabler [name]="_iconName()" [class]="'icon-' + _iconSize()"></i-tabler>
    </span>
  `,
})
export class ITableComponent {
  public _tooltip = input<string>("");
  public _iconSize = input<number>(0);
  public _iconName = input<string>("");
  public _classList = input<string>("");
  public _styleList = input<string>("");
}
