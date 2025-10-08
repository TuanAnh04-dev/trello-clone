import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { toast } from "react-toastify";
import { loginHook } from "./authHook";


export default function LoginPage() {
    const raw = localStorage.getItem('auth-storage');
    let user = '';
    if (raw) {
        const parsed = JSON.parse(raw);
        user = parsed.state.userData.email;
    }
    const [email, setEmail] = useState(user || '');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    console.log('username: ', user);
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Xử lý login ở đây
        // console.log('Here');
        const isLogin = await loginHook({
            "emailOrUsername": email,
            "password": password
        }, email
        );
        if (isLogin) {
            navigate('/projects');
        } else {
            toast.error('Đăng nhập thất bại1');
        }
    };

    return (
        <Container maxWidth="xs">
            <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
                <Typography variant="h5" align="center" gutterBottom>
                    Login
                </Typography>
                <Box component="form" onSubmit={handleLogin} noValidate>
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        label="Password"
                        type="text"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3 }}
                    >
                        Login
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
}
