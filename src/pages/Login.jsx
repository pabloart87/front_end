import { useState } from "react";
import { login } from "../services/auth.service";
import { guardarToken } from "../utils/token";
import {
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Box
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleLogin = async () => {
        const respuesta = await login(email, password);

        guardarToken(respuesta.token);

        navigate("/dashboard");
    }

    return (

    <Container maxWidth="sm">

        <Paper
            elevation={5}
            sx={{
                mt: 8,
                p: 4,
                borderRadius: 3
            }}
        >

            <Typography
                variant="h4"
                align="center"
                gutterBottom
            >
                Gestión de Productos
            </Typography>

            <Typography
                variant="subtitle1"
                align="center"
                sx={{ mb: 3 }}
            >
                Iniciar sesión
            </Typography>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2
                    }}
                >

                <TextField
                    label="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    fullWidth
                />

                <TextField
                    label="Contraseña"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    fullWidth
                />

                <Button
                    variant="contained"
                    size="large"
                    onClick={handleLogin}
                >
                    Ingresar
                </Button>

            </Box>

        </Paper>

    </Container>

);

}

export default Login;