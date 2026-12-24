import { Component, inject } from "@angular/core";
import { ToastrService } from "ngx-toastr";
import {
  BehaviorSubject,
  Observable,
  concatMap,
  map,
  takeWhile,
  scan,
  EMPTY,
  catchError,
  retry,
} from "rxjs";
import { Product } from "./dto/product.dto";
import { ProductService } from "./services/product.service";

@Component({
  selector: "app-products",
  templateUrl: "./products.component.html",
  styleUrls: ["./products.component.css"],
})
export class ProductsComponent {
  private readonly productService = inject(ProductService);
  private readonly toastr = inject(ToastrService);
  private readonly limit = 12;
  /* La valeur initiale du BehaviorSubject déclenche la première page */
  private readonly loadMore$ = new BehaviorSubject<void>(undefined);

  readonly products$: Observable<Product[]> = this.loadMore$.pipe(
    concatMap((_, page) =>
      this.productService
        .getProducts({ limit: this.limit, skip: page * this.limit })
        .pipe(retry({ count: 2, delay: 1000 }))
    ),
    /* true : la dernière page est émise avant de terminer le flux */
    takeWhile(
      ({ skip, products, total }) => skip + products.length < total,
      true
    ),
    map((response) => response.products),
    scan((all, page) => [...all, ...page], [] as Product[]),
    catchError(() => {
      this.toastr.error("Impossible de charger les produits");
      return EMPTY;
    })
  );

  loadMore(): void {
    this.loadMore$.next();
  }
}
