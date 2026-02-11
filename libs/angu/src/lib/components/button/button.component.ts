import { Component, computed, input } from "@angular/core";
import type { ButtonVariant, ButtonSize, ButtonColor } from "./types";
import {cn} from "../../utils/cn";

@Component({
  selector: 'angu-btn',
  standalone: true,
  templateUrl: './button.component.html',
  styles: []
})

export class AnguButtonComponent {
  variant = input<ButtonVariant>('solid');
  size = input<ButtonSize>('sm');
  color = input<ButtonColor>('primary');
  disabled = input<boolean>(false);

  class = input<string>('');

  protected computedClass = computed(() => {
    return cn(
      // База
      'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',

      // Размеры
      this.size() === 'sm' && 'h-8 px-3 text-xs',
      this.size() === 'md' && 'h-9 px-4 py-2 text-sm',
      this.size() === 'lg' && 'h-10 px-8 text-base',

      // Варианты (пример для Solid)
      this.variant() === 'solid' && this.color() === 'primary' && 'bg-blue-600 text-white hover:bg-blue-700',
      this.variant() === 'solid' && this.color() === 'black' && 'bg-gray-900 text-white hover:bg-gray-800',

      // Outline
      this.variant() === 'outline' && 'border border-gray-200 bg-transparent hover:bg-gray-100',

      // Пользовательские классы (переопределяют всё выше при конфликте)
      this.class()
    )
  })
}
