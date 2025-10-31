// Vendors
import { Routes } from "@angular/router";
export const HomeRoutes: Routes = [
  {
    path: "home",
    loadComponent: () =>
      import("./home/home.component").then((m) => m.HomeComponent),
    data: {
      title: "Home",
    },
  },
];
