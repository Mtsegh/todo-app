export type TaskStatus = "Pending" | "Completed";
export type TaskPriority = "Low" | "Medium" | "High";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  description: string;
  tags: string[];
  project: string;
  dueDate: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskInput {
  title: string;
  description: string;
  priority: TaskPriority;
  tags: string[];
  project: string;
  dueDate: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
}

export const EMPTY_TASK_INPUT: TaskInput = {
  title: "",
  description: "",
  priority: "Medium",
  tags: [],
  project: "",
  dueDate: "",
  startDate: "",
  startTime: "",
  endDate: "",
  endTime: "",
};
