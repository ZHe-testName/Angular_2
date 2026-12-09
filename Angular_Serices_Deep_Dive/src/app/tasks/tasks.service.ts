import { inject, Injectable, signal } from "@angular/core";
import { Task, TaskStatus } from "./task.model";
import { LoggingService } from '../jogging.service'

// Providing via decorator is the most common way to make injection
// Bat also is another way to mke injection (...look to the main.ts)

// Also here another way to add injection to providers
// That is an ElementInjector
// Look to tasks.component.ts
// @Injectable({
//   providedIn: 'root',
// })

export class TasksService {
  private tasks = signal<Task[]>([]);

  tasksList = this.tasks.asReadonly();

  logService = inject(LoggingService);

  addTask(taskData: { title: string; description: string }) {
    const newTask: Task = {
      ...taskData,
      id: Math.random().toString(),
      status: 'OPEN',
    }

    this.tasks.update((oldTasks) => {
      return [...oldTasks, newTask];
    })

    this.logService.log('Added task with title ' + taskData.title);
  }

  updateTaskStatus(taskId: string, newStatus: TaskStatus) {
    this.tasks.update((oldTasks) => {
      return oldTasks.map((t) => {
        if (t.id === taskId) {
          return {
            ...t,
            status: newStatus,
          }
        }

        return t;
      })
    })

    this.logService.log('Updated task with status ' + newStatus);
  }
}