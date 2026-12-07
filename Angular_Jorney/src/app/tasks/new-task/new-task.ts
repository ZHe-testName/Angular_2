import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type NewTaskData } from '../task/task.model';
import { TasksService } from '../tasks.service';

@Component({
  imports: [FormsModule],
  selector: 'app-new-task',
  styleUrl: './new-task.css',
  templateUrl: './new-task.html',
})
export class AppNewTask {
  @Input({ required: true }) userId!: string;
  @Output() cancel = new EventEmitter<void>();
  // @Output() add = new EventEmitter<NewTaskData>();

  // Instead of constructor usage to bind service we cen do like this
  private tasksService = inject(TasksService);

  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';

  onCancel() {
    this.cancel.emit();
  }

  // onFormSubmit() {
  //   this.add.emit({
  //     title: this.enteredTitle,
  //     summary: this.enteredSummary,
  //     dueDate: this.enteredDate,
  //   })
  // }
  onFormSubmit() {
    this.tasksService.addTask({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      dueDate: this.enteredDate,
    }, this.userId);

    this.onCancel();
  }
}
