import { Component } from '@angular/core';
import { AppHeader } from './header/header.component';
import { AppUserInput } from './user-input/user-input.component';
import { AppInvestmentsResult } from './invesments-result/investments-result.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [AppHeader, AppUserInput, AppInvestmentsResult],
})
export class AppComponent {}
