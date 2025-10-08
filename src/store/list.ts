
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { addList, editList, getList, getListById } from "../services/lists";

import type { List } from "../types/list";

type ListState = {
  listList: List[];
  ListById: List | null;
  isLoading: boolean;
  isError: string | null;
  isRefresh: boolean;

  getList: () => Promise<boolean>;
  addList: (data: any) => Promise<boolean>;
  editList: (data: any, id: string) => Promise<boolean>;
  getById: () => Promise<List>;
  // getListByProjectId: (project_id: string) => Promise<List[]>;
};

export const useListStore = create<ListState>()(
  devtools((set, get) => ({
    listList: [],
    ListById: null,
    isLoading: false,
    isError: null,
    isRefresh: false,
    getList: async () => {
      // console.log("Đã vào đây nè....");
      set({ isLoading: true });
      const response = await getList();
      set({ listList: response });
      set({ isLoading: false });
      if (response) {
        return true;
      }
      return false;
    },
    addList: async (data: any) => {
      const response = await addList(data);
      return response;
    },
    editList: async (data: any, id: string) => {
      const response = await editList(data, id);
      return response;
    },
    getById: async (id: any) => {
      const response = await getListById(id);
      return response;
    },
  }))
);
