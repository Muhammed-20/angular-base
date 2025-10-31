import { Component, inject } from "@angular/core";
import { languages } from "./language.mock";
import { LanguageService } from "@shared/services/language.service";
import { SignalService } from "@shared/services/signal.service";
import { MaterialModule } from "@shared/modules/material.module";
import {
  MatMenuComponent,
  MenuItem,
} from "../material/menu/mat-menu.component";

@Component({
  selector: "app-language",
  imports: [MaterialModule, MatMenuComponent],
  template: `
    <app-mat-menu [menuItems]="menuItems">
      <img
        [src]="selectedLanguage.icon"
        class="rounded-circle object-cover icon-20 m-t-2"
        [alt]="selectedLanguage.language"
      />
    </app-mat-menu>
  `,
})
export class LanguageComponent {
  private readonly languageService = inject(LanguageService);
  private readonly signalService = inject(SignalService);
  public selectedLanguage: any = languages[0];
  public languages = languages;
  public menuItems: MenuItem[] = [];

  constructor() {
    const currentLanguageCode = this.languageService.getCurrentLanguage();
    this.selectedLanguage =
      this.languages.find((lang) => lang.code === currentLanguageCode) ||
      this.selectedLanguage;
    this.signalService.language.set(this.selectedLanguage.code);

    this.menuItems = this.languages.map((lang) => ({
      icon: lang.icon,
      label: lang.language,
      iconType: "Image",
      action: () => this.changeLanguage(lang),
    }));
  }

  public changeLanguage(lang: any): void {
    this.selectedLanguage = lang;
    this.languageService.setLanguage(lang.code);
    this.signalService.language.set(lang.code);
  }
}
