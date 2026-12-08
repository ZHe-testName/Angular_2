import { Injectable, signal } from "@angular/core";

export interface ResultsData {
  year: number
  valueEndOfYear: number
  interest: number
  annualInvestment: number
  totalInterest: number
  totalAmountInvested: number
}

export interface UseInputData {
  initialInvestment: number
  annualInvestment: number
  expectedReturn: number
  duration: number
}

@Injectable ({
  providedIn: 'root',
})

export class InvestmentService {
  resultsData = signal<ResultsData[] | undefined>(undefined)

  calculateInvestmentResults(data: UseInputData) {
    const { initialInvestment, annualInvestment, expectedReturn, duration } = data;

    const annualData = [];
    let investmentValue = initialInvestment;

    for (let i = 0; i < duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (expectedReturn / 100);
      investmentValue += interestEarnedInYear + annualInvestment;
      const totalInterest =
        investmentValue - annualInvestment * year - initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: initialInvestment + annualInvestment * year,
      });
    }

    console.log('SSSSS', annualData);

    this.resultsData.set(annualData)
    // return annualData;
  }
}