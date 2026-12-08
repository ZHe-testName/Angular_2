import { Component, input, output, signal } from '@angular/core';
import { Ticket } from '../tickets.model';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css'
})
export class TicketComponent {  
  detailsVisible = signal<boolean>(false);
  data = input.required<Ticket>()
  close = output<void>()

  // ticket = input.required({
  //   // change name of prop in template
  //   alias: 'post',
  //   // callback for value transformation
  //   transform: (val) => {},
  // })

  // // For output the same
  // close = output<void>({
  //   alias: 'remove',
  // })

  onToggleDetails() {
    // this.detailsVisible.set(!this.detailsVisible());
    // here is another way to toggle

    this.detailsVisible.update((prevVal) => !prevVal)
  }

  onClose() {
    this.close.emit();
  }
}
