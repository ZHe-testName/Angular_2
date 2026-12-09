import { DatePipe, DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { TemperaturePipe } from './temperature.pipe';
import { SortPipe } from './sort.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [DatePipe, DecimalPipe, TemperaturePipe, SortPipe],
})
export class AppComponent {
  currentDate = new Date();
  currentTemperaturs = {
    berlin: 4.2749812,
    newYork: 18.1214,
    paris: 72.1209001,
    chicago: 65.0775238,
  };

  historicTemperatures = [
    25, 37, 19, -4, 28, 21, 19, 28, 33, 31, 9, 11, 5, -12, -5,
  ];

  onReset(index: number) {
    // Automaticly pipes results are cached and this approach won't work
    // We need create a new array tp trigger recalculation

    // But we have abbility to force Angular react to eny changes inside in complex data from pipe inside
    this.historicTemperatures[index] = 18;
    // const newArr = [...this.historicTemperatures];
    // newArr[index] = 18;
    // this.historicTemperatures = newArr;
  }
}
