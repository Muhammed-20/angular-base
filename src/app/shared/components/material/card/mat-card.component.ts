import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { MaterialModule } from "@shared/modules/material.module";
import { MatRaisedBtnComponent } from "../buttons/mat-raised-btn.component";

@Component({
  selector: "app-mat-card",
  styles: `
    mat-card-actions {
      display: flex;
      gap: 0.5rem;

      &.actions-start {
        justify-content: flex-start;
      }

      &.actions-center {
        justify-content: center;
      }

      &.actions-end {
        justify-content: flex-end;
      }
    }
  `,
  template: `
    <mat-card [appearance]="appearance">
      @if (title || subtitle || avatar) {
        <mat-card-header>
          @if (avatar) {
            <div
              mat-card-avatar
              class="header-avatar"
              [style.background-image]="'url(' + avatar + ')'"
            ></div>
          }

          @if (title) {
            <mat-card-title>{{ title }}</mat-card-title>
          }
          @if (subtitle) {
            <mat-card-subtitle>{{ subtitle }}</mat-card-subtitle>
          }
        </mat-card-header>
      }

      @if (image) {
        <img mat-card-image [src]="image" [alt]="imageAlt" />
      }

      <mat-card-content>
        <ng-content select="[card-content]"></ng-content>
      </mat-card-content>

      @if (actions?.length) {
        <mat-card-actions [ngClass]="alignmentClass">
          @for (action of actions; track $index) {
            <app-mat-raised-btn type="submit" (clicked)="action.callback()">
              {{ action.label }}
            </app-mat-raised-btn>
          }
        </mat-card-actions>
      }
    </mat-card>
  `,
  imports: [MaterialModule, CommonModule, MatRaisedBtnComponent],
})
export class MatCardComponent {
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() avatar?: string;
  @Input() image?: string;
  @Input() imageAlt?: string = "";
  @Input() actions?: { label: string; callback: () => void }[];
  @Input() appearance: "outlined" | "filled" = "outlined";
  @Input() actionsAlignment: "start" | "center" | "end" = "end";

  get alignmentClass(): string {
    return `actions-${this.actionsAlignment}`;
  }
}
