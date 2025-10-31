import { Component } from "@angular/core";
import { MaterialModule } from "@shared/modules/material.module";
import { MatMenuComponent } from "../material/menu/mat-menu.component";
import { ITableComponent } from "../icons/i-tabler.components";

@Component({
  selector: "app-notification",
  imports: [MaterialModule, MatMenuComponent, ITableComponent],
  template: `
    <ng-template #notificationTemplate>
      <div class="d-flex align-items-center p-x-32 p-y-16">
        <h6 class="f-s-16 f-w-600 m-0">Notifications</h6>
        <span class="m-l-auto">
          <span class="bg-primary text-white p-x-8 p-y-4 f-w-500 rounded f-s-12"
            >5 new</span
          >
        </span>
      </div>

      @for (n of notifications; track n.title) {
        <button mat-menu-item class="p-x-30 p-y-12">
          <div class="d-flex align-items-center">
            <span
              class="flex-shrink-0 text-{{ n.color }} bg-light-{{ n.color }}
          rounded-circle icon-48 d-flex align-items-center justify-content-center"
            >
              <app-i-tabler
                [_iconName]="n.icon"
                [_classList]="
                  'd-flex align-items-center justify-content-center'
                "
              ></app-i-tabler>
            </span>
            <div class="m-l-16 w-100">
              <div
                class="d-flex align-items-center justify-content-between w-100"
              >
                <h5 class="f-s-14 f-w-600 m-0">{{ n.title }}</h5>
                <span class="d-block f-s-12 m-l-auto">{{ n.time }}</span>
              </div>
              <span class="d-block text-truncate f-s-12 w-75">{{
                n.subtitle
              }}</span>
            </div>
          </div>
        </button>
      }

      <div class="p-y-12 p-x-32">
        <button mat-flat-button color="primary" class="w-100">
          See all Notifications
        </button>
      </div>
    </ng-template>

    <app-mat-menu
      [buttonType]="'icon'"
      [color]="'primary'"
      [customMenuTemplate]="notificationTemplate"
    >
      <i class="iconify icon-20 d-flex" data-icon="solar:bell-line-duotone"></i>
    </app-mat-menu>
  `,
})
export class NotificationComponent {
  notifications = [
    {
      title: "New comment",
      subtitle: "You have a new comment on your post.",
      time: "2 min ago",
      color: "primary",
      icon: "message-circle",
    },
    {
      title: "Server Alert",
      subtitle: "High CPU usage detected.",
      time: "10 min ago",
      color: "error",
      icon: "alert-triangle",
    },
    {
      title: "New follower",
      subtitle: "John Doe started following you.",
      time: "30 min ago",
      color: "success",
      icon: "user-plus",
    },
  ];
}
