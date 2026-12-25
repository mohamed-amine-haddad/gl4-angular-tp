import { Component, computed, inject, signal } from "@angular/core";
import { rxResource } from "@angular/core/rxjs-interop";
import { debounce, form, FormField } from "@angular/forms/signals";
import { ItemComponent } from "../item/item.component";
import { CvService } from "../services/cv.service";

@Component({
  selector: "app-autocomplete",
  templateUrl: "./autocomplete.component.html",
  styleUrls: ["./autocomplete.component.css"],
  imports: [FormField, ItemComponent],
})
export class AutocompleteComponent {
  private readonly cvService = inject(CvService);

  private readonly search = signal("");
  /** Le signal n'est mis à jour qu'après 300 ms sans frappe */
  protected readonly searchField = form(this.search, (path) => {
    debounce(path, 300);
  });
  private readonly term = computed(() => this.search().trim());

  /** Les suggestions : aucun appel tant que le terme est vide */
  protected readonly suggestions = rxResource({
    params: () => this.term() || undefined,
    stream: ({ params: name }) => this.cvService.selectByName(name),
  });
}