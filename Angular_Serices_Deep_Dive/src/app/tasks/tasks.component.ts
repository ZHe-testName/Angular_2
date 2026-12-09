import { Component } from '@angular/core';

import { NewTaskComponent } from './new-task/new-task.component';
import { TasksListComponent } from './tasks-list/tasks-list.component';

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  imports: [NewTaskComponent, TasksListComponent],
  // via providers prop we can provide dependencies to only any component
  // and all it's children
  // One IMPORTANT difference between this and decorator approach is
  // by using this method we create one instance of service
  // And if we somewhere made similar injection the other instance will be created
  // providers: [TasksService],
})
export class TasksComponent {}
