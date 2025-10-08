import { toast } from "react-toastify";
import { useAuthStore } from "./authStore";
import loginFunc from "./authService";
import type { UserBasic } from "../types/user";
import { useUserStore } from "../store/user";

export const loginHook = async (data: any, email: string) => {
    const response = await loginFunc(data);
    await useUserStore.getState().getMyProfile(email);
    const userAuth = useUserStore.getState().myProfile;

    const user: UserBasic = {
        id: '',
        email: '',
        name: '',
        avatar_url: '',
        is_admin: false,
        language: '',
        phone: '',
        subscribe_to_cards: false,
    }
    useAuthStore.getState().setAuthenticated(response.item, userAuth ?? user);
    if (response) {
        console.log(localStorage.getItem("auth-storage")!);
        toast.success('Đăng nhập thành công');
        return true;
    }
    return false;
}