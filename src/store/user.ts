import { create } from "zustand";
import type { User } from "../types/user";
import type { UserBasic } from "../types/user";
import { devtools } from "zustand/middleware";
import { getUserByEmail, getUserByListId } from "../services/user";

type UserState = {
    listUser: User[];
    userByListId: UserBasic[];
    myProfile: UserBasic;
    isLoading: boolean;
    isError: string | null;
    isRefresh: boolean;

    getUserByListId: (board_id: any[]) => Promise<void>
    getMyProfile: (email: string) => void;
};
export const useUserStore = create<UserState>()(
    devtools((set, get) => ({
        listUser: [],
        userByBoardId: null,
        isLoading: false,
        isError: null,
        isRefresh: false,
        getUserByListId: async (board_id: any[]) => {
            const response = await getUserByListId(board_id);
            set({ userByListId: response });
        },
        getMyProfile: async (email: string) => {
            const response = await getUserByEmail(email);
            set({
                myProfile: response
            });
        }
    }))
);
