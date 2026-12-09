import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasks.service';
import { TaskServiceToken } from '../../../main'

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent {
  private formEl = viewChild<ElementRef<HTMLFormElement>>('form');

  // One of the correct injections of Services
  // constructor(private tasksService: TasksService) {}
 
  private tasksService = inject(TaskServiceToken);

  onAddTask(title: string, description: string) {
    this.tasksService.addTask({
      title: title,
      description: description,
    })

    this.formEl()?.nativeElement.reset();
  }
}
