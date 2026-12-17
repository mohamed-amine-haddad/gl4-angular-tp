import { Directive, signal } from '@angular/core';

@Directive({
  selector: 'input[type="text"][appRainbow]',
  host: {
    '[style.color]': 'color()',
    '[style.borderColor]': 'color()',
    '(keyup)': 'onKeyup()',
  },
})

export class RainbowDirective {
  readonly color = signal('');

  onKeyup(): void {
    this.color.set(this.randomHexColor());
  }

  private randomHexColor(): string {
    const value = Math.floor(Math.random() * 0x1000000);
    return `#${value.toString(16).padStart(6, '0')}`;
  }
}
