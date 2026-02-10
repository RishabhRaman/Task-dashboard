export type TaskStatus = 'pending' | 'completed';

export type Task = {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};


