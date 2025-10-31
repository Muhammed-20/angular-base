import { Component, inject } from "@angular/core";

import { RouterModule } from "@angular/router";
import { CoreService } from "@shared/services/core.service";

@Component({
  selector: "app-branding",
  imports: [RouterModule],
  template: `
    <!-- Logo Ekle -->
    <a class="text-decoration-none m-b-24 gap-16" [routerLink]="['/home']">
      <!-- <img
        src="./assets/images/logos/logo.svg"
        class="align-middle m-2"
        alt="logo"
      /> -->
      <span class="align-middle m-2">Logo</span>
    </a>
  `,
})
export class BrandingComponent {
  private settings = inject(CoreService);
  options = this.settings.getOptions();
}
