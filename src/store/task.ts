import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Task } from "../types/task";
import { getTaskByCardId, editTaskById } from "../services/task"



type TaskState = {
  listTask: Task[];
  taskByCardId: Task[];
  taskById: Task | null;
  isLoading: boolean;
  isError: string | null;
  isRefresh: boolean;


  getTaskByCardId: (card_id: any) => Promise<void>
  editTaskById: (data: any, id: string) => Promise<boolean>

};
export const useTaskStore = create<TaskState>()(
  devtools((set, get) => ({
    listTask: [],
    taskById: null,
    isLoading: false,
    isError: null,
    isRefresh: false,

    getTaskByCardId: async (card_id: any) => {
      const response = await getTaskByCardId(card_id);
      // console.log('Task in store: ', response);
      set({ taskByCardId: response });
      return response;
    },
    editTaskById: async (data: any, id: string) => {
      const response = await editTaskById(data, id);
      if (response) {
        return true;
      }
    }
  }))
);

