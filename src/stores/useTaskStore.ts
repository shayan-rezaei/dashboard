import { create } from "zustand";
import { persist } from "zustand/middleware";

type Task = {
  id: number;
  task: string;
  state: string;
};

type TasksStore = {
  tasks: Task[];
  addTask: (task: Task) => void;
  removeTask: (task: Task) => void;
};

const useTaskStore = create<TasksStore>()(
  persist(
    (set) => ({
      tasks: [],
      addTask: (task) =>
        set((state) => ({
          tasks: [...state.tasks, task],
        })),
      removeTask: (task) =>
        set((state) => ({
          tasks: state.tasks.filter((item) => item.id !== task.id),
        })),
    }),
    { name: "task-storage" },
  ),
);

export default useTaskStore;
