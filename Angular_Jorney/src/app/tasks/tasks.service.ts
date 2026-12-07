import { Injectable } from "@angular/core";
import { DUMMY_TASKS } from "../dummy-tasks";
import { type NewTaskData, type DummyTask } from "./task/task.model";

@Injectable({
  providedIn: 'root',
})

export class TasksService {
  private tasks: DummyTask[] = DUMMY_TASKS;

  constructor () {
    const tasks = localStorage.getItem('tasks');

    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }

  private saveTasks () {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  getUserTasks(userId: string) {
    return this.tasks.filter((t) => t.userId === userId)
  }

  addTask(taskData: NewTaskData, userId: string) {
    const newTask = {
      id: `t${Math.random() * 100 + new Date(taskData.dueDate).getDate().toLocaleString()}`,
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate,
    }

    this.tasks.unshift(newTask);

    this.saveTasks();
  }

  removeTask(taskId: string) {
    this.tasks = this.tasks.filter((t) => t.id !== taskId);

    this.saveTasks();
  }
}