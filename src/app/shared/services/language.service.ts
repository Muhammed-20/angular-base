import { Injectable } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { LANGUAGE_KEY } from "src/app/config";
import { SignalService } from "./signal.service";

@Injectable({
  providedIn: "root",
})
export class LanguageService {
  constructor(
    readonly translate: TranslateService,
    private readonly signalService: SignalService,
  ) {}

  public setLanguage(lang: string): void {
    this.translate.use(lang);
    this.signalService.language.set(lang);
    localStorage.setItem(LANGUAGE_KEY, lang);
  }

  public getCurrentLanguage(): string {
    return (
      localStorage.getItem(LANGUAGE_KEY) ?? this.translate.currentLang ?? "en"
    );
  }
}
