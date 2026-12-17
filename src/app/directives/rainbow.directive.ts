import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: 'input[type="text"][appRainbow]',
  standalone: false,
})
export class RainbowDirective {
  @HostBinding('style.color') color = '';
  @HostBinding('style.borderColor') borderColor = '';

  @HostListener('keyup')
  onKeyup(): void {
    const newColor = this.randomHexColor();
    this.color = newColor;
    this.borderColor = newColor;
  }

  private randomHexColor(): string {
    const value = Math.floor(Math.random() * 0x1000000);
    return `#${value.toString(16).padStart(6, '0')}`;
  }
}
