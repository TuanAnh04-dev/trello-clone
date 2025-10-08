import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getListProject } from "../services/project";
import type { Project } from "../types/project";

type ProjectState = {
  listProject: Project[];
  ProjectById: Project | null;
  isLoading: boolean;
  isError: string | null;
  isRefresh: boolean;

  getList: () => Promise<Project[]>;
  addList: (data: any) => Promise<boolean>;
  editList: (data: any) => Promise<boolean>;
  getById: (id: string) => Promise<boolean>;
};

export const useProjectStore = create<ProjectState>()(
  devtools((set, get) => ({
    listProject: [],
    ProjectById: null,
    isLoading: false,
    isError: null,
    isRefresh: false,
    getList: async () => {
      // console.log("Đã vào đây nè....");
      set({ isLoading: true });
      const response = await getListProject();
      set({ listProject: response });
      set({ isLoading: false });
    },
    getById: async (id: string) => {
      const data = get().listProject.find((project) => project.id == id);
      if (data !== null) {
        set({ ProjectById: data });
        return true;
      } else {
        return false;
      }
    },

  }))
);
