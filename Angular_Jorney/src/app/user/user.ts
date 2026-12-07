import { Component, computed, EventEmitter, input, Input, output, Output, signal } from '@angular/core';

import { DUMMY_USERS } from '../dummy-users';
import { type DummyUser } from './user.model';
import { AppCard } from '../shared/card/card';

const getRandomIndex = (length: number): number => Math.floor(Math.random() * length)

@Component({
  imports: [AppCard],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class AppUser {
  // It's good for internal management, bat to use props we need Input decorator
  // selectedUser = signal(DUMMY_USERS[getRandomIndex(DUMMY_USERS.length)])

  // imagePath = computed(() => `assets/users/${this.selectedUser().avatar}`)

  // // For Zone.js hendling state
  // // get imagePath() {
  // //   return `assets/users/${this.selectedUser.avatar}`;
  // // }

  // onUserSelect() {
  //   this.selectedUser.set(DUMMY_USERS[getRandomIndex(DUMMY_USERS.length)])
  // }

  // we have a several ways to using props state management, like Inputs below...
  // @Input({ required: true }) id!: string;
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;
  @Input({ required: true }) user!: DummyUser;
  @Input({ required: true }) selected!: boolean;

  // ...or like signal inputs below
  // .required is the sane thing as in previous example above
  // avatar = input.required<string>()
  // name = input.required<string>()

  // To emitters use @Output< but here is another way
  @Output() select = new EventEmitter<string>()

  // modern one below, it works exactly th same and hes no made any signals like input approach
  // select = output<string>()

  // For Inputs
  get imagePath() {
    return `assets/users/${this.user.avatar}`;
  }

  // for inputs
  // imagePath = computed(() => `assets/users/${this.avatar()}`)

  onUserSelect() {
    // emitting event
    this.select.emit(this.user.id);
  }
}
