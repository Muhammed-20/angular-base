import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from "@angular/core";
import { provideRouter } from "@angular/router";
import * as TablerIcons from "angular-tabler-icons/icons";

import { routes } from "./app.routes";
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from "@angular/common/http";
import { provideTablerIcons } from "angular-tabler-icons";
import { MatPaginatorIntl } from "@angular/material/paginator";
import { getDutchPaginatorIntl } from "@shared/components/material/pagination/pagination.intl";

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideTablerIcons(TablerIcons),
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: MatPaginatorIntl,
      useValue: getDutchPaginatorIntl(),
    },
  ],
};
