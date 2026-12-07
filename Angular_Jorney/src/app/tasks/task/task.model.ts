import { DUMMY_TASKS } from "../../dummy-tasks";

export type DummyTask = (typeof DUMMY_TASKS)[number];

export type NewTaskData = Omit<DummyTask, 'userId' | 'id'>;