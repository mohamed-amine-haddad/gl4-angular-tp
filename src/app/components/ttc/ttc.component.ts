import { Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

const MIN_QTY_DISCOUNT_20 = 10;
const MAX_QTY_DISCOUNT_20 = 15;
const RATE_20 = 0.2;
const RATE_30 = 0.3;

// Un <input type="number"> vidé donne null : on le traite comme 0
const toNumber = (value: number | null): number => value ?? 0;

@Component({
  selector: 'app-ttc',
  templateUrl: './ttc.component.html',
  imports: [FormsModule, CurrencyPipe],
})
export class TtcComponent {
  readonly price = signal<number | null>(0);
  readonly quantity = signal<number | null>(1);
  readonly tva = signal<number | null>(18);

  readonly discountRate = computed(() => {
    const qty = toNumber(this.quantity());
    if (qty > MAX_QTY_DISCOUNT_20) return RATE_30;
    if (qty >= MIN_QTY_DISCOUNT_20) return RATE_20;
    return 0;
  });

  readonly unitTtc = computed(
    () => toNumber(this.price()) * (1 + toNumber(this.tva()) / 100),
  );

  private readonly grossTotal = computed(
    () => this.unitTtc() * toNumber(this.quantity()),
  );

  readonly discount = computed(() => this.grossTotal() * this.discountRate());

  readonly totalTtc = computed(() => this.grossTotal() - this.discount());
}
