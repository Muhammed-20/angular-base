import {
  Component,
  Output,
  EventEmitter,
  ViewEncapsulation,
  signal,
  inject,
} from "@angular/core";
import { AppSettings } from "src/app/config";

import { TablerIconsModule } from "angular-tabler-icons";

import { FormsModule } from "@angular/forms";
import { NgScrollbarModule } from "ngx-scrollbar";
import { MaterialModule } from "@shared/modules/material.module";
import { CoreService } from "@shared/services/core.service";

@Component({
  selector: "app-customizer",
  imports: [TablerIconsModule, MaterialModule, FormsModule, NgScrollbarModule],
  templateUrl: "./customizer.component.html",
  encapsulation: ViewEncapsulation.None,
})
export class CustomizerComponent {
  settings = inject(CoreService);
  options = this.settings.getOptions();

  @Output() optionsChange = new EventEmitter<AppSettings>();
  hideSingleSelectionIndicator = signal(true);

  setDark() {
    this.settings.setOptions({ theme: "dark" });
    this.emitOptions();
  }

  setColor(color: string) {
    this.settings.setOptions({ activeTheme: color });
    this.emitOptions();
  }

  setDir(dir: "ltr" | "rtl") {
    this.settings.setOptions({ dir: dir });
    this.emitOptions();
  }

  setSidebar(sidenavOpened: boolean) {
    this.settings.setOptions({ sidenavOpened: sidenavOpened });
    this.emitOptions();
  }

  private emitOptions() {
    this.optionsChange.emit(this.options);
  }
}
