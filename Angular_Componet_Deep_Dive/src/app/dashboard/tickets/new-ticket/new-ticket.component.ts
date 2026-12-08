import { AfterViewInit, Component, ElementRef, output, viewChild, ViewChild } from '@angular/core';
import { AppButtonComponent } from '../../../shared/app-button/app-button.component';
import { ControlComponent } from '../../../shared/control/control.component';
import { FormsModule } from '@angular/forms';
import { Ticket } from '../tickets.model';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [AppButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})

// Here we will use an alternative approach of binding values with template (not [(ngModel)])
export class NewTicketComponent implements AfterViewInit {
  // We can get access to template variables link by this decorator above bu passing template var name
  // or Component class name like AppButtonComponent
  // In plus of that we also have @ViewChildren decorator
  // And we can to use e function instead of that
  // @ViewChild('form') private form?: ElementRef<HTMLFormElement>;
  private form = viewChild<ElementRef<HTMLFormElement>>('form');

  add = output<{title: string; text: string}>();

  onSubmit(titleTxt: string, ticketTxt: string) {
    this.add.emit({
      title: titleTxt,
      text: ticketTxt,
    })

    this.form()?.nativeElement.reset();
  }

  ngAfterViewInit(): void {
    console.log('SSSSSSSS', this.form);
  }
}
