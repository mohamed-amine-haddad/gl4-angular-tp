import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PRODUCTS } from './product.data';

@Component({
  selector: 'app-products-filter',
  imports: [],
  templateUrl: './products-filter.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './products-filter.component.css',
})
export class ProductsFilterComponent {
  readonly products = PRODUCTS;
  protected readonly categories = [...new Set(this.products.map((p) => p.category))];

  protected readonly search = signal('');
  protected readonly category = signal('');

  protected readonly filteredProducts = computed(() => {
    const term = this.search().trim().toLowerCase();
    const category = this.category();
    return this.products.filter(
      (product) =>
        (!category || product.category === category) &&
        product.name.toLowerCase().includes(term)
    );
  });

  protected reset() {
    this.search.set('');
    this.category.set('');
  }
}