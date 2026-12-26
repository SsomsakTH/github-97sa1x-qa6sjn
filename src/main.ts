import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'add-one-button',
  standalone: true,
  template: `
    <main class="page-shell">
      <section class="counter-card" aria-labelledby="counter-title">
        <p class="eyebrow">ANGULAR STANDALONE DEMO</p>
        <h1 id="counter-title">One click at a time</h1>
        <p class="description">
          A small, accessible counter built with an Angular standalone component.
        </p>

        <output class="counter-value" aria-live="polite" aria-atomic="true">
          {{ count }}
        </output>

        <button class="counter-button" type="button" (click)="increment()">
          Add one
        </button>
        <p class="hint">Select the button to increase the counter.</p>
      </section>
    </main>
  `
})
export class AddOneButtonComponent {
  count = 0;

  increment(): void {
    this.count += 1;
  }
}

bootstrapApplication(AddOneButtonComponent).catch((error: unknown) => {
  console.error('Application bootstrap failed.', error);
});
