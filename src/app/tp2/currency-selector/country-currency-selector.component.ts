import { Component, computed, linkedSignal, signal } from '@angular/core';
import { countries } from '../data/countries';
import { Country } from '../model/country.interface';

@Component({
  selector: 'app-country-currency-selector',
  imports: [],
  templateUrl: './country-currency-selector.component.html',
  styleUrl: './country-currency-selector.component.css',
})
export class CountryCurrencySelectorComponent {
  readonly countries = countries;

  readonly selectedCountryName = signal(countries[0].name);

  readonly selectedCountry = computed(
    () => this.countries.find((country) => country.name === this.selectedCountryName())!
  );

  /* Modifiable par l'utilisateur, recalculée à chaque changement de pays */
  readonly selectedCurrency = linkedSignal<Country, string>({
    source: this.selectedCountry,
    computation: ({ acceptedCurrencies, defaultCurrency }, previous) =>
      previous && acceptedCurrencies.includes(previous.value)
        ? previous.value
        : defaultCurrency,
  });
}
