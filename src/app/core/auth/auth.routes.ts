// Vendors
import { Routes } from "@angular/router";
export const AuthRoutes: Routes = [
  {
    path: "login",
    loadComponent: () =>
      import("./presentation/pages/login/login.component").then(
        (m) => m.LoginComponent,
      ),
  },
  {
    path: "register",
    loadComponent: () =>
      import("./presentation/pages/register/register.component").then(
        (m) => m.RegisterComponent,
      ),
  },
];
