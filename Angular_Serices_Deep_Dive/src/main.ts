import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { TasksService } from './app/tasks/tasks.service';
import { InjectionToken } from '@angular/core';

// More complex way to add injection
// But it demonstrate how it works behind the scene
// Because we can provide anything not only Services
export const TaskServiceToken = new InjectionToken<TasksService>(
  // this arg needs for debug
  'task-service-token'
)

bootstrapApplication(AppComponent, 
  {
  // ...here is another way of injections regestration
  // but this way blocked three-shaking
  // providers: [TasksService],

  // more heandled way of service register
  providers: [{
    provide: TaskServiceToken,
    useClass: TasksService,
  }]
}
).catch((err) => console.error(err));
