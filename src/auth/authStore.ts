import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import type { UserBasic } from "../types/user";
import { AuthStatus } from "../types/authStatus";
import { jwtDecode } from "jwt-decode";

type AuthState = {
    accessToken: string;
    userAuth: UserBasic | null;
    status: AuthStatus;
    isLoading: boolean;
    isError: string | null;

    loginHandle: (data: any) => boolean;
    setAuthenticated: (accessToken: string, userAuth: UserBasic) => void;
    setStatus: (status: AuthStatus) => void;
    logout: () => void;
    expiredToken: () => boolean | false;

};
export const useAuthStore = create<AuthState>()(
    persist(
        devtools((set, get) => ({
            accessToken: null,
            isLoading: false,
            isError: null,
            status: AuthStatus.Initial,
            setAuthenticated: async (accessToken: string, userAuth: UserBasic) => {
                set({
                    accessToken: accessToken,
                    userAuth: userAuth,
                    status: AuthStatus.Authenticated
                });
            },
            setStatus: (status: AuthStatus) => { set({ status }) },
            logout: () => {
                set({ status: AuthStatus.Unauthenticated, accessToken: '' });
                localStorage.clear();
            },
            expiredToken: () => {
                const raw = JSON.parse(localStorage.getItem("auth-storage")!);
                if (raw) {
                    const decode = raw.state.accessToken;
                    if (!decode || !decode.exp) return true;
                    const now = Math.floor(Date.now() / 1000);
                    if (decode.exp < now) {
                        console.log("decode.exp - now: ", decode.exp - now);
                        console.log("status1 : ", get().status);
                        set({ status: AuthStatus.Unauthenticated });
                        console.log("status2 : ", get().status);
                        return true;
                    }
                    return false;
                }

            },
        })), {
        name: 'auth-storage',
        storage: createJSONStorage(() => localStorage),
    })
);