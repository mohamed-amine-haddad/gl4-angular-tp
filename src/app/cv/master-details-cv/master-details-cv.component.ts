import { Component, inject } from "@angular/core";
import { rxResource } from "@angular/core/rxjs-interop";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { Cv } from "../model/cv";
import { CvService } from "../services/cv.service";
import { ItemComponent } from "../item/item.component";

@Component({
  selector: "app-master-details-cv",
  templateUrl: "./master-details-cv.component.html",
  imports: [ItemComponent, RouterLink, RouterLinkActive, RouterOutlet],
})
export class MasterDetailsCvComponent {
  private cvService = inject(CvService);

  /** La liste des cvs, rechargée après chaque suppression */
  protected readonly cvs = rxResource({
    params: () => this.cvService.deletions(),
    stream: () => this.cvService.getCvsWithFallback(),
    defaultValue: [] as Cv[],
  });
}
