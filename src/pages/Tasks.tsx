import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FaTrashAlt } from "react-icons/fa";

import SideBar from "../components/SideBar";
import useTaskStore from "../stores/useTaskStore";

type Task = {
  id: number;
  task: string;
  state: string;
};

const Tasks = () => {
  const [inCompleteTask, setInCompleteTask] = useState({
    id: Date.now(),
    task: "",
    state: "",
  });

  const [inProgressTask, setInProgressTask] = useState({
    id: Date.now(),
    task: "",
    state: "",
  });

  const [completeTask, setCompleteTask] = useState({
    id: Date.now(),
    task: "",
    state: "",
  });

  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const removeTask = useTaskStore((state) => state.removeTask);

  const handleInCompleteTask = (inCompleteTask: Task) => {
    if (inCompleteTask.task === "") {
      toast.error("تسک رو وارد کنید!");
    } else {
      addTask(inCompleteTask);
      toast.success("تسک جدید افزوده شد!");
      setInCompleteTask({
        id: Date.now(),
        task: "",
        state: "",
      });
    }
  };

  const handleInProgressTask = (inProgressTask: Task) => {
    if (inProgressTask.task === "") {
      toast.error("تسک رو وارد کنید!");
    } else {
      addTask(inProgressTask);
      toast.success("تسک جدید افزوده شد!");
      setInProgressTask({
        id: Date.now(),
        task: "",
        state: "",
      });
    }
  };

  const handleCompleteTask = (completeTask: Task) => {
    if (completeTask.task === "") {
      toast.error("تسک رو وارد کنید!");
    } else {
      addTask(completeTask);
      toast.success("تسک جدید افزوده شد!");
      setCompleteTask({
        id: Date.now(),
        task: "",
        state: "",
      });
    }
  };

  const handleRemoveTask = (task: Task) => {
    removeTask(task);
    toast.success("تسک مورد نظر حذف شد!");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-200">
      <Toaster position="top-center" reverseOrder={false} />
      <SideBar />
      <div className="mx-auto mt-5 grid grid-cols-1 gap-y-24 overflow-y-auto lg:grid-cols-2 lg:gap-5 xl:grid-cols-3">
        <div className="h-12">
          <h1 className="rounded-t-lg bg-rose-300 px-24 py-3 font-semibold text-rose-700">
            وظایف انجام نشده
          </h1>
          <div className="h-72 bg-rose-100 shadow-2xl">
            {tasks.map(
              (task) =>
                task.state === "incomplete" && (
                  <div key={task.id}>
                    <h1 className="mb-1 flex w-full items-center justify-between rounded-md bg-rose-200 px-2 py-1">
                      {task.task}
                      <div className="flex gap-2">
                        <FaTrashAlt
                          onClick={() => handleRemoveTask(task)}
                          className="cursor-pointer text-xl text-gray-600"
                        />
                      </div>
                    </h1>
                  </div>
                ),
            )}
          </div>
          <div className="flex">
            <input
              value={inCompleteTask.task}
              onChange={(e) =>
                setInCompleteTask({
                  ...inCompleteTask,
                  task: e.target.value,
                  state: "incomplete",
                })
              }
              type="text"
              className="h-8 w-full rounded-r-md border border-gray-400 bg-white px-2 outline-0"
            />
            <button
              onClick={() => handleInCompleteTask(inCompleteTask)}
              className="cursor-pointer rounded-l-md bg-sky-400 px-2 font-light text-white"
            >
              افزودن
            </button>
          </div>
        </div>
        <div className="h-12">
          <h1 className="rounded-t-lg bg-orange-300 px-24 py-3 font-semibold text-orange-700">
            وظایف در حال انجام
          </h1>
          <div className="h-72 bg-orange-100 shadow-2xl">
            {tasks.map(
              (task) =>
                task.state === "in progress" && (
                  <div key={task.id}>
                    <h1 className="mb-1 flex w-full items-center justify-between rounded-md bg-orange-200 px-2 py-1">
                      <div className="flex gap-2">{task.task}</div>
                      <FaTrashAlt
                        onClick={() => handleRemoveTask(task)}
                        className="cursor-pointer text-gray-600"
                      />
                    </h1>
                  </div>
                ),
            )}
          </div>
          <div className="flex">
            <input
              value={inProgressTask.task}
              onChange={(e) =>
                setInProgressTask({
                  ...inProgressTask,
                  task: e.target.value,
                  state: "in progress",
                })
              }
              type="text"
              className="h-8 w-full rounded-r-md border border-gray-400 bg-white px-2 outline-0"
            />
            <button
              onClick={() => handleInProgressTask(inProgressTask)}
              className="cursor-pointer rounded-l-md bg-sky-400 px-2 font-light text-white"
            >
              افزودن
            </button>
          </div>
        </div>
        <div className="h-12">
          <h1 className="rounded-t-lg bg-green-300 px-24 py-3 font-semibold text-green-700">
            وظایف انجام شده
          </h1>
          <div className="h-72 bg-green-100 shadow-2xl">
            {tasks.map(
              (task) =>
                task.state === "completed" && (
                  <div key={task.id}>
                    <h1 className="mb-1 flex w-full items-center justify-between rounded-md bg-green-200 px-2 py-1">
                      <div className="flex gap-2">{task.task}</div>
                      <FaTrashAlt
                        onClick={() => handleRemoveTask(task)}
                        className="cursor-pointer text-gray-600"
                      />
                    </h1>
                  </div>
                ),
            )}
          </div>
          <div className="flex">
            <input
              value={completeTask.task}
              onChange={(e) =>
                setCompleteTask({
                  ...completeTask,
                  task: e.target.value,
                  state: "completed",
                })
              }
              type="text"
              className="h-8 w-full rounded-r-md border border-gray-400 bg-white px-2 outline-0"
            />
            <button
              onClick={() => handleCompleteTask(completeTask)}
              className="cursor-pointer rounded-l-md bg-sky-400 px-2 font-light text-white"
            >
              افزودن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
