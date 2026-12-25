import { Component, inject } from "@angular/core";
import { FormBuilder} from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { Observable, of } from "rxjs";
import { catchError, debounceTime, distinctUntilChanged, switchMap, map } from "rxjs/operators";
import { Cv } from "../model/cv";
import { CvService } from "../services/cv.service";

@Component({
  selector: "app-autocomplete",
  templateUrl: "./autocomplete.component.html",
  styleUrls: ["./autocomplete.component.css"],
})
export class AutocompleteComponent {
  private formBuilder = inject(FormBuilder);
  private cvService = inject(CvService);
  private toastr = inject(ToastrService);

  form = this.formBuilder.nonNullable.group({ search: [""] });

  /** Les suggestions : null sans recherche, [] si aucun cv ne correspond */
  cvs$: Observable<Cv[] | null> = this.form.controls.search.valueChanges.pipe(
    map((value) => value.trim()),
    debounceTime(300),
    distinctUntilChanged(),
    switchMap((name) => (name ? this.searchByName(name) : of(null)))
  );

  private searchByName(name: string): Observable<Cv[] | null> {
    return this.cvService.selectByName(name).pipe(
      catchError(() => {
        this.toastr.error("La recherche a échoué, veuillez réessayer");
        return of(null);
      })
    );
  }
}
