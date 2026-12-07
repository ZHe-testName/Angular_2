import { Component, signal } from '@angular/core';

import { HeaderComponent } from './header/header.component';
import { AppUser } from './user/user';
import { DUMMY_USERS } from './dummy-users';
import { AppTasks } from './tasks/tasks';
import { type DummyUser } from './user/user.model';
// import { DUMMY_TASKS } from './dummy-tasks';

@Component({
  imports: [HeaderComponent, AppUser, AppTasks],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular_Jorney');

  users = DUMMY_USERS;
  // tasks = DUMMY_TASKS;

  selectedUser: DummyUser | null = null

  onSelectUser(id: string): void {
    this.selectedUser = DUMMY_USERS.find((u) => u.id === id) ?? null
  }
}
