import { NgModule } from "@angular/core";
import { RouterModule, Route } from "@angular/router";
import { TodoComponent } from "./todo/todo/todo.component";
import { MiniWordComponent } from "./directives/mini-word/mini-word.component";
import { ColorComponent } from "./components/color/color.component";
import { FrontComponent } from "./templates/front/front.component";
import { AdminComponent } from "./templates/admin/admin.component";
import { LoginComponent } from "./auth/login/login.component";
import { SignupComponent } from "./auth/signup/signup.component";
import { NF404Component } from "./components/nf404/nf404.component";
import { AuthGuard } from "./auth/guards/auth.guard";
import { AddCvComponent } from "./cv/add-cv/add-cv.component";
import { CvComponent } from "./cv/cv/cv.component";
import { DetailsCvComponent } from "./cv/details-cv/details-cv.component";
import { RhComponent } from "./optimizationPattern/rh/rh.component";
import { TtcComponent } from "./components/ttc/ttc.component";
import { CountryCurrencySelectorComponent } from "./tp2/currency-selector/country-currency-selector.component";
import { ProductsFilterComponent } from "./tp2/products-filter/products-filter.component";
import { MasterDetailsCvComponent } from "./cv/master-details-cv/master-details-cv.component";
import { NoCvSelectedComponent } from "./cv/master-details-cv/no-cv-selected.component";

const routes: Route[] = [
  { path: "login", component: LoginComponent },
  { path: "signup", component: SignupComponent },
  { path: "rh", component: RhComponent },
  { path: "currency", component: CountryCurrencySelectorComponent },
  { path: "products-filter", component: ProductsFilterComponent },
  {
    path: "cv",
    component: CvComponent,
  },
  { path: "cv/add", component: AddCvComponent, canActivate: [AuthGuard] },
  {
    path: "cv/list",
    component: MasterDetailsCvComponent,
    children: [
      { path: "", component: NoCvSelectedComponent },
      { path: ":id", component: DetailsCvComponent },
    ],
  },
  { path: "cv/:id", component: DetailsCvComponent },
  {
    path: "",
    component: FrontComponent,
    children: [
      { path: "todo", component: TodoComponent },
      { path: "word", component: MiniWordComponent },
      { path: "ttc", component: TtcComponent },
    ],
  },
  {
    path: "admin",
    component: AdminComponent,
    children: [{ path: "color", component: ColorComponent }],
  },
  { path: "**", component: NF404Component },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { bindToComponentInputs: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
