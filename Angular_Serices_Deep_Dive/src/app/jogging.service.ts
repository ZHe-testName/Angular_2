import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class LoggingService {
  log(message: string) {
    const timeString = new Date().toLocaleDateString();

    console.log(`[${timeString}] [${message}]`);
  }
}
