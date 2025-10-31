import {
  ApplicationConfig,
  inject,
  Injector,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from "@angular/core";
import { provideRouter } from "@angular/router";
import * as TablerIcons from "angular-tabler-icons/icons";
import { provideAnimationsAsync } from "@angular/platform-browser/animations/async";
import { routes } from "./app.routes";
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from "@angular/common/http";
import { provideTablerIcons } from "angular-tabler-icons";
import { MatPaginatorIntl } from "@angular/material/paginator";
import { getDutchPaginatorIntl } from "@shared/components/material/pagination/pagination.intl";
import { provideTranslateService, TranslateService } from "@ngx-translate/core";
import { LOCATION_INITIALIZED } from "@angular/common";
import { LANGUAGE_KEY } from "./config";
import { provideTranslateHttpLoader } from "@ngx-translate/http-loader";
import { environment } from "src/environments/environment";
import { languages } from "@shared/components/language/language.mock";

import { MAT_DATE_LOCALE } from "@angular/material/core";

export function getDefaultLanguage(translate: TranslateService): string {
  const browserLang = translate.getBrowserLang();
  const matched = languages.find((lang) => lang.code === browserLang);
  return matched ? matched?.code : environment.defaultLanguage;
}

export function initTranslateService(
  translate: TranslateService,
  injector: Injector,
): () => Promise<void> {
  return (): Promise<any> =>
    new Promise<any>((resolve: any): void => {
      const locationInitialized = injector.get(
        LOCATION_INITIALIZED,
        Promise.resolve(null),
      );
      locationInitialized.then(() => {
        const currentLanguage = localStorage.getItem(LANGUAGE_KEY);
        const browserLanguage = getDefaultLanguage(translate);
        let langToSet = currentLanguage ?? browserLanguage;
        translate.setDefaultLang(langToSet);
        translate.use("en").subscribe({
          next: () => {
            console.info(`Successfully initialized '${langToSet}' language.`);
          },
          error: () => {
            console.error(
              `Problem with '${langToSet}' language initialization.`,
            );
          },
          complete: () => {
            resolve(null);
          },
        });
      });
    });
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideTablerIcons(TablerIcons),
    provideHttpClient(withInterceptorsFromDi()),
    provideAnimationsAsync(),
    provideTranslateService({
      fallbackLang: "en",
      loader: provideTranslateHttpLoader({
        prefix: "../assets/i18n/",
        suffix: ".json",
      }),
    }),
    provideAppInitializer(() => {
      const translate = inject(TranslateService);
      translate.use(translate.getBrowserLang() || "en");
    }),
    {
      provide: MatPaginatorIntl,
      useValue: getDutchPaginatorIntl(),
    },
    {
      provide: MAT_DATE_LOCALE,
      useValue: environment.defaultLanguage,
    },
  ],
};
