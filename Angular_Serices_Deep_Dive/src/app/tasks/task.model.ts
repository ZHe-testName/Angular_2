import { InjectionToken, Provider } from "@angular/core";

export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';

type TaskStatusOptions = {
  value: 'open' | 'in-progress' | 'done'
  status: TaskStatus
  txt: string
}[]

export const TASKS_STATUS_OPTIONS = new InjectionToken<TaskStatusOptions>('tasks_status_options')

export const TaskStatusOptions: TaskStatusOptions = [
  {
    value: 'open',
    status: 'OPEN',
    txt: 'Open',
  },
  {
    value: 'in-progress',
    status: 'IN_PROGRESS',
    txt: 'In-Progress',
  },
  {
    value: 'done',
    status: 'DONE',
    txt: 'Completed',
  },
]

export const TaskStatusOptionProvider: Provider = {
  provide: TASKS_STATUS_OPTIONS,
  useValue: TaskStatusOptions,
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
