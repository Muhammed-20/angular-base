import { Routes } from "@angular/router";
import { FullComponent } from "./core/layouts/full/full.component";

export const routes: Routes = [
  {
    path: "auth",
    loadChildren: (): any =>
      import("./core/auth/auth.routes").then((m) => m.AuthRoutes),
  },
  {
    path: "",
    component: FullComponent,
    children: [
      {
        path: "",
        redirectTo: "/home",
        pathMatch: "full",
      },
      {
        path: "",
        loadChildren: () =>
          import("../app/features/home/home.routes").then((m) => m.HomeRoutes),
      },
    ],
  },
  {
    path: "**",
    redirectTo: "auth/login",
    pathMatch: "full",
  },
];
