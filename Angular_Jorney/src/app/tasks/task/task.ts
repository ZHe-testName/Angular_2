import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { DummyTask } from './task.model';
import { AppCard } from '../../shared/card/card';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

@Component({
  imports: [AppCard, DatePipe],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class AppTask {
  @Input({ required: true }) task!: DummyTask;

  private taskService = inject(TasksService)

  // @Output() completed = new EventEmitter<string>();

  // onComplete() {
  //   this.completed.emit(this.task.id);
  // }

  onComplete() {
    this.taskService.removeTask(this.task.id);
  }
}
