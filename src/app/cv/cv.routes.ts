import { Route } from "@angular/router";
import { AuthGuard } from "../auth/guards/auth.guard";
import { AddCvComponent } from "./add-cv/add-cv.component";
import { CvComponent } from "./cv/cv.component";
import { DetailsCvComponent } from "./details-cv/details-cv.component";
import { MasterDetailsCvComponent } from "./master-details-cv/master-details-cv.component";
import { NoCvSelectedComponent } from "./master-details-cv/no-cv-selected.component";

export const CV_ROUTES: Route[] = [
  { path: "", component: CvComponent },
  { path: "add", component: AddCvComponent, canActivate: [AuthGuard] },
  {
    path: "list",
    component: MasterDetailsCvComponent,
    children: [
      { path: "", component: NoCvSelectedComponent },
      { path: ":id", component: DetailsCvComponent },
    ],
  },
  { path: ":id", component: DetailsCvComponent },
];
