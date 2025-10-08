import { create } from "zustand";
import type { Action } from "../types/action";
import { devtools } from "zustand/middleware";
import getByCardId from "../services/action";


type ActionState = {
    listAction: Action[];
    actionByCardId: Action[];
    actionById: Action | null;
    isLoading: boolean;
    isError: string | null;
    isRefresh: boolean;


    getActionByCardId: (card_id: any) => Promise<void>
};
export const useActionStore = create<ActionState>()(
    devtools((set, get) => ({
        listTask: [],
        taskById: null,
        isLoading: false,
        isError: null,
        isRefresh: false,
        getActionByCardId: async (card_id: any) => {
            const response = await getByCardId(card_id);
            set({ actionByCardId: response });
        },
    }))
);
