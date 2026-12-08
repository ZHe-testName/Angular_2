import { Component, inject, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentService } from '../investments.service';

@Component({
  imports: [FormsModule],
  selector: 'app-user-input',
  styleUrl: './user-input.component.css',
  templateUrl: './user-input.component.html',
})
export class AppUserInput {
  enteredInitialInvestment = model<number>(0);
  enteredAnnualInvestment = model<number>(0);
  enteredExpectedReturn = model<number>(5);
  enteredDuration = model<number>(10);

  private investmentService = inject(InvestmentService);

  onSubmit() {
    this.investmentService.calculateInvestmentResults({
      initialInvestment: this.enteredAnnualInvestment(),
      annualInvestment: this.enteredAnnualInvestment(),
      expectedReturn: this.enteredExpectedReturn(),
      duration: this.enteredDuration(),
    })

    this.enteredInitialInvestment.set(0);
    this.enteredAnnualInvestment.set(0);
    this.enteredExpectedReturn.set(5);
    this.enteredDuration.set(10);
  };
}
