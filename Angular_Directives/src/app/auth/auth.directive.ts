import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from "@angular/core";
import { Permission } from "./auth.model";
import { AuthService } from "./auth.service";

@Directive({
  standalone: true,
  selector: '[appAuth]',
})

export class AuthDirective {
  userType = input.required<Permission>({ alias: 'appAuth' });

  private authService = inject(AuthService);
  // Told to Angular that this directive will be used on <ng-template></ng-template> element
  // Its very important when to make structured directives
  private templateRef = inject(TemplateRef);
  // ViewContainerRef tell about the place in DOM where TemplateRef will be used
  private viewContainerRef = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      if (this.authService.activePermission() === this.userType()) {
        // This method tell Angular use current TemplateRef content between <ng-content></ng-content>
        // instead <ng-content> what have current directive
        this.viewContainerRef.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainerRef.clear()
      }
    })
  }
}