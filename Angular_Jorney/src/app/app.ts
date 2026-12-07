import { Component, signal } from '@angular/core';

import { HeaderComponent } from './header/header.component';
import { AppUser } from './user/user';
import { DUMMY_USERS } from './dummy-users';

@Component({
  imports: [HeaderComponent, AppUser],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular_Jorney');

  users = DUMMY_USERS;

  onSelectUser(id: string): void {
    console.log('User', id);
  }
}
