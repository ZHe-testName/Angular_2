import { afterNextRender, afterRender, Component, contentChild, ContentChild, ElementRef, HostBinding, HostListener, inject, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  // Impact visibility or scoping CSS styles
  encapsulation: ViewEncapsulation.None,
  // Via this host object we could add any attributes to every host element instance
  // (host element is the target what assigned to selector property)
  host: {
    class: 'control',
    // Also we can add listeners
    '(click)': 'onClick()',
  },
})
export class ControlComponent {
  // Also we can add host attributes via decorator
  // But host object in config is prifered
  // @HostBinding('class') className = 'control';
  // Decorator listened adding is also maintained
  // @HostListener('click') onClick() {
  //   console.log('Clicked');
  // }

  // To get access to elements in <ng-content> slot
  // We must to use another approach as for elements
  // @ContentChild('input') control?: ElementRef<HTMLInputElement | HTMLTextAreaElement>;

  // And Signal alternative
  private control = contentChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('input');

  label = input.required<string>()

  // Not popular way to get access to host element
  // private el = inject(ElementRef)

  // Angular has new lifecicle hooks lice afterRender & afterNextRender
  // They must be called from constructor
  constructor() {
    // They both triggered on rerender in all internal app and dont relay to component where declarated
    // It useful when yuo want execute code in eny rerender
    afterRender(() => {
      console.log('AR');
    });

    afterNextRender(() => {
      console.log('ANR');
    })
  }

  onClick() {
    console.log('Clicked', this.control());
  }
}
