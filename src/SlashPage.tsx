import Box from "@mui/material/Box";
import LayoutAppBar from "./layouts/app_bar";

import AppRouter from "./routes/app_route";
import { useAuthStore } from "./auth/authStore";
import { AuthStatus } from "./types/authStatus";
import { Navigate } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useUserStore } from "./store/user";

const SlashPage = () => {

    const { status } = useAuthStore();
    useEffect(() => {
        // const rs = useAuthStore.getState().expiredToken();
        // if (rs) { toast.error('Phiên đăng nhập hết hạn!'); }
    });

    if (status === AuthStatus.Initial || status === AuthStatus.Unauthenticated) {
        return <Navigate to={'/login'} />
    }
    console.log('User auth from user store: ', useUserStore.getState().myProfile);
    console.log('Auth user : ', useAuthStore.getState().userAuth);
    return (
        <div className="flex flex-col h-screen">
            <LayoutAppBar />
            <Box className="w-full h-full">
                <AppRouter />
            </Box>
        </div>
    )
}

export default SlashPage;