import { Component, computed, inject, signal } from '@angular/core';

import { TaskItemComponent } from './task-item/task-item.component';
import { TasksService } from '../tasks.service';
import { TaskServiceToken } from '../../../main';
import { TASKS_STATUS_OPTIONS, TaskStatusOptionProvider } from '../task.model';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.css',
  imports: [TaskItemComponent],
  providers: [TaskStatusOptionProvider],
})
export class TasksListComponent {
  private tasksService = inject(TaskServiceToken);
  private selectedFilter = signal<string>('all');

  taskStatusOptions = inject(TASKS_STATUS_OPTIONS);

  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case 'open':
        return this.tasksService.tasksList().filter((t) => t.status === 'OPEN')
      case 'in-progress':
        return this.tasksService.tasksList().filter((t) => t.status == 'IN_PROGRESS')
      case 'done':
        return this.tasksService.tasksList().filter((t) => t.status == 'DONE')
      default:
        return this.tasksService.tasksList()
    }
  });

  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
