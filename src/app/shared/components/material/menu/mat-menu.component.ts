import { Component, input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MaterialModule } from "@shared/modules/material.module";
import { SharedFormsModule } from "@shared/modules/forms.module";
export interface MenuItem {
  icon: string;
  label: string;
  disabled?: boolean;
  iconType?: "Material" | "Tabler";
  action?: () => void;
}

@Component({
  selector: "app-mat-menu",
  imports: [CommonModule, MaterialModule, SharedFormsModule],
  template: `
    <button mat-icon-button [matMenuTriggerFor]="menu">
      <!-- <mat-icon>{{ menuBtnIcon() }}</mat-icon> -->
      <ng-content></ng-content>
    </button>

    <mat-menu #menu="matMenu">
      @for (item of menuItems(); track $index) {
        <button
          mat-menu-item
          [disabled]="item.disabled"
          (click)="item.action?.()"
        >
          @if (item.iconType == "Material") {
            <mat-icon>{{ item.icon }}</mat-icon>
          }
          <span>{{ item.label }}</span>
        </button>
      }
    </mat-menu>
  `,
})
export class MatMenuComponent {
  public menuItems = input<MenuItem[]>([]);
  public menuBtnIcon = input<string>("more_vert");
}
