import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { InvestmentService } from '../investments.service';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-investments-result',
  styleUrl: './investments-result.component.css',
  templateUrl: './investments-result.component.html',
})
export class AppInvestmentsResult {
  private investmentService = inject(InvestmentService);

  results = computed(() => this.investmentService.resultsData());
}
