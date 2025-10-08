import type { Card } from "../types/card";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { addCard, editCard, getCardById, getCard } from "../services/card";

type CardState = {
  listCard: Card[];
  cardById: Card | null;
  isLoading: boolean;
  isError: string | null;
  isRefresh: boolean;

  getList: () => Promise<Card[]>;
  addCard: (data: any) => Promise<boolean>;
  editCard: (data: any, id: string) => Promise<boolean>;
  getById: () => Promise<Card>;
};
export const useCardStore = create<CardState>()(
  devtools((set, get) => ({
    listCard: [],
    cardById: null,
    isLoading: false,
    isError: null,
    isRefresh: false,
    getList: async () => {
      set({ isLoading: true }); // Báo hiệu bắt đầu fetch
      const cards = await getCard(); // Gọi service
      if (cards) {
        set({ listCard: cards, isLoading: false }); // Cập nhật data và tắt isLoading
      } else {
        set({ isLoading: false }); // Tắt isLoading nếu có lỗi
      }
    },
    addCard: async (data: any) => {
      const response = await addCard(data);
      if (response == 201)
        return true;
      return false;
    },
    editCard: async (data: any, id: string) => {
      const response = await editCard(data, id);
      return response;
    },
    getById: async (id: any) => {
      const response = await getCardById(id);
      return response;
    },
  }))
);
