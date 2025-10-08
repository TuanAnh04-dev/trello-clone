import type { Board } from "../types/board";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  addListBoard,
  editListBoard,
  getBoardById,
  getListBoard,
  getMemberOfBoard,
} from "../services/board";
import type { UserBasic } from "../types/user";

type BoardState = {
  listBoard: Board[];
  memberOfBoard: String[] | null,
  boardById: Board | null;
  isLoading: boolean;
  isError: string | null;
  isRefresh: boolean;

  getList: () => Promise<Board[]>;
  addList: (data: any) => Promise<boolean>;
  editList: (data: any) => Promise<boolean>;

  getById: () => Promise<Board>;
  getMemberOfBoard: (data: any) => Promise<boolean>
  // getListByProjectId: (project_id: string) => Promise<Board[]>;
};

export const useBoardStore = create<BoardState>()(
  devtools((set, get) => ({
    listBoard: [],
    boardById: null,
    memberOfBoard: [],
    isLoading: false,
    isError: null,
    isRefresh: false,
    getList: async () => {
      // console.log("Đã vào đây nè....");
      set({ isLoading: true });
      const response = await getListBoard();

      // const listBoard: ListCard[] = response.lists;
      // console.log("response in store: ", response);
      set({ listBoard: response });
      set({ isLoading: false });
    },
    addList: async (data: any) => {
      const response = await addListBoard(data);
      return response;
    },
    editList: async (data: any) => {
      const response = await editListBoard(data);
      return response;
    },
    getById: async (id: any) => {
      const response = await getBoardById(id);
      return response;
    },
    getListByProjectId: async (project_id: string) => {
      const arrBoard: Board[] = [];
      get().listBoard.forEach((e) => {
        if (e.id == project_id) {
          [...arrBoard, e];
        }
      });
      return arrBoard;
    },
    getMemberOfBoard: async (data: string) => {
      const response = await getMemberOfBoard(data);
      const rs: String[] = response.data.map((item: any) => item.user_id)

      set({ memberOfBoard: rs });
      // console.log('memberOfBoard: ', get().memberOfBoard);
      return true;
    }
  }))
);
