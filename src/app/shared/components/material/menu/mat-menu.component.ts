import { Component, input, TemplateRef } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MaterialModule } from "@shared/modules/material.module";
import { SharedFormsModule } from "@shared/modules/forms.module";
import { ITableComponent } from "@shared/components/icons/i-tabler.components";
import { MatIconBtnComponent } from "../buttons/mat-icon-btn.component";
import { MatRaisedBtnComponent } from "../buttons/mat-raised-btn.component";
import { MatStrokedBtnComponent } from "../buttons/mat-stroked-btn.component";
import { MatFlatBtnComponent } from "../buttons/mat-flat-btn.component";
import { MatBasicBtnComponent } from "../buttons/mat-basic-btn.component";
import {
  ButtonColorEnum,
  ButtonColorType,
  ButtonTypeEnum,
  ButtonTypeType,
} from "../buttons/models/button.model";
export type IconTypeType = "Material" | "Tabler" | "Image";
export interface MenuItem {
  icon: string;
  label: string;
  disabled?: boolean;
  iconType?: IconTypeType;
  action?: () => void;
}

@Component({
  selector: "app-mat-menu",
  imports: [
    CommonModule,
    MaterialModule,
    SharedFormsModule,
    ITableComponent,
    MatIconBtnComponent,
    MatRaisedBtnComponent,
    MatStrokedBtnComponent,
    MatFlatBtnComponent,
    MatBasicBtnComponent,
  ],
  template: `
    <ng-template #contentTemplate>
      <ng-content></ng-content>
    </ng-template>

    @if (buttonType() === "icon") {
      <app-mat-icon-btn
        [color]="color()"
        [matMenuTriggerFor]="menu"
        [class]="class()"
      >
        <ng-container *ngTemplateOutlet="contentTemplate"></ng-container>
      </app-mat-icon-btn>
    } @else if (buttonType() === "flat") {
      <app-mat-flat-btn
        [color]="color()"
        [matMenuTriggerFor]="menu"
        [class]="class()"
      >
        <ng-container *ngTemplateOutlet="contentTemplate"></ng-container>
      </app-mat-flat-btn>
    } @else if (buttonType() === "raised") {
      <app-mat-raised-btn
        [color]="color()"
        [matMenuTriggerFor]="menu"
        [class]="class()"
      >
        <ng-container *ngTemplateOutlet="contentTemplate"></ng-container>
      </app-mat-raised-btn>
    } @else if (buttonType() === "stroked") {
      <app-mat-stroked-btn
        [color]="color()"
        [matMenuTriggerFor]="menu"
        [class]="class()"
      >
        <ng-container *ngTemplateOutlet="contentTemplate"></ng-container>
      </app-mat-stroked-btn>
    } @else {
      <app-mat-basic-btn
        [color]="color()"
        [matMenuTriggerFor]="menu"
        [class]="class()"
      >
        <ng-container *ngTemplateOutlet="contentTemplate"></ng-container>
      </app-mat-basic-btn>
    }

    <mat-menu #menu="matMenu" class="cardWithShadow">
      @if (customMenuTemplate()) {
        <ng-container *ngTemplateOutlet="customMenuTemplate()"></ng-container>
      } @else {
        @for (item of menuItems(); track $index) {
          <button
            mat-menu-item
            [disabled]="item.disabled"
            (click)="item.action?.()"
          >
            <div class="d-flex align-items-center">
              @if (item.iconType === "Material") {
                <mat-icon class="m-r-8">{{ item.icon }}</mat-icon>
              }
              @if (item.iconType === "Tabler") {
                <app-i-tabler
                  [_iconName]="item.icon"
                  [_classList]="'m-r-8 caption-icon'"
                  [_iconSize]="20"
                ></app-i-tabler>
              }
              @if (item.iconType === "Image") {
                <img
                  [src]="item.icon"
                  class="rounded-circle object-cover m-r-8 icon-20"
                  [alt]="item.label"
                />
              }
              <span class="mat-subtitle-1 f-s-14">{{ item.label }}</span>
            </div>
          </button>
        }
      }
    </mat-menu>
  `,
})
export class MatMenuComponent {
  public menuItems = input<MenuItem[]>([]);
  public buttonType = input<ButtonTypeType>(ButtonTypeEnum.icon);
  public color = input<ButtonColorType>(ButtonColorEnum.primary);
  public class = input<string>();
  public customMenuTemplate = input<TemplateRef<any>>();
}
