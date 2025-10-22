import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "auth",
    loadChildren: (): any =>
      import("./features/auth/auth.routes").then((m) => m.AuthRoutes),
  },
  {
    path: "**",
    redirectTo: "auth/login",
    pathMatch: "full",
  },
];
