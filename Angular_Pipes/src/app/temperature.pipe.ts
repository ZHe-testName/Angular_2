import { Pipe, PipeTransform } from "@angular/core";

type TempType = 'cel' | 'fah';

@Pipe({
  standalone: true,
  name: 'temp',
})

export class TemperaturePipe implements PipeTransform {
  transform(
    value: string | number | null,
    inputType: TempType,
    outputType?: TempType
  ) {
    if (!value) return value;

    let val;

    if (typeof value === 'string') {
      val = parseFloat(value);
    } else {
      val = value
    }

    let result: number;

    if (inputType === 'cel' && outputType === 'fah') {
      // Farengeit from Celsius formula
      result = val * (9 / 5) * 32;
    } else if (inputType === 'fah' && outputType === 'cel') {
      result = (val - 32) * (5 / 9);
    } else {
      result = val;
    }

    let symbol: 'C' | 'F';

    if (!outputType) {
      symbol = inputType === 'cel' ? 'C' : 'F';
    } else {
      symbol = outputType === 'cel' ? 'C' : 'F';
    }

    return `${result.toFixed(2)} ${symbol}`;
  }
}