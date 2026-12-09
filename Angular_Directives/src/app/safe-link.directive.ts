import { Directive, ElementRef, inject, input } from "@angular/core";

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true,
  host: {
    '(click)': 'onConfirmPageLive($event)',
  },
})

export class SafeLinkDirective {
  constructor() {
    console.log('SLD is working');
  }

  private hostElement = inject<ElementRef<HTMLAnchorElement>>(ElementRef);

  queryParam = input('myapp', {
    alias: 'appSafeLink',
  })

  onConfirmPageLive(e: MouseEvent) {
    const isUserWant = window.confirm('Do you really want to live?');

    if (isUserWant) {
      // We can use event object or...
      // const target = e.target as HTMLAnchorElement;
      // const address = target.href;

      // target.href = `${address}?from=${this.queryParam}`;

      // ...injected host element
      const address = this.hostElement.nativeElement.href;

      this.hostElement.nativeElement.href = address + '?from=' + this.queryParam;

      return;
    };

    e.preventDefault();
  }
}
