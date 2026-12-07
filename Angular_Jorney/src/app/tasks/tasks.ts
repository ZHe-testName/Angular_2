import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AppTask } from './task/task';
import { type DummyUser } from '../user/user.model';
import { type NewTaskData, type DummyTask } from './task/task.model';
import { DUMMY_TASKS } from '../dummy-tasks';
import { AppNewTask } from './new-task/new-task';
import { TasksService } from './tasks.service';

@Component({
  imports: [AppTask, AppNewTask],
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class AppTasks {
  @Input({ required: true }) user!: DummyUser;
  // @Input({ required: true }) tasks!: DummyTask[]
  // tasks: DummyTask[] = DUMMY_TASKS;

  constructor(private taskService: TasksService) {}

  isTaskCreating: boolean = false;

  // get currentTasks() {
  //   return this.tasks.filter((t) => t.userId === this.user.id)
  // }
  get currentTasks() {
    return this.taskService.getUserTasks(this.user.id)
  }

  // onTaskComplete(taskId: string) {
  //   this.tasks = this.tasks.filter((t) => t.id !== taskId);
  // }

  // onTaskComplete(taskId: string) {
  //   this.taskService.removeTask(taskId);
  // }

  onStartNewTaskCreating() {
    this.isTaskCreating = true;
  }

  onTaskCreatingCancel() {
    this.isTaskCreating = false;
  }

  // onTaskAdd(taskData: NewTaskData) {
  //   const newTask = {
  //     id: `t${Math.random() * 100 + Math.random() * 200}`,
  //     userId: this.user.id,
  //     title: taskData.title,
  //     summary: taskData.summary,
  //     dueDate: taskData.dueDate,
  //   }

  //   this.tasks.push(newTask);

  //   this.isTaskCreating = false;
  // }
}
