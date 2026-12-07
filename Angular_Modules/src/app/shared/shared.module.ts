import { NgModule } from "@angular/core";
import { CardComponent } from "./card/card.component";

// We can use that module to combine a different components for sharing in one place

@NgModule({
  declarations: [CardComponent],
  exports: [CardComponent],
})

export class SharedModule {

}