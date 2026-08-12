import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import { logout } from "../services/auth.service";


function Header() {

    const navigate = useNavigate();

    const { usuario } = useAuth();


    async function handleLogout() {

        try {

            await logout();

            navigate("/login");

        } catch (error) {

            console.error(
                "❌ Error cerrando sesión:",
                error
            );

        }

    }


    return (

        <AppBar
            position="static"
        >

            <Toolbar>

                <Typography
                    variant="h6"
                    sx={{
                        flexGrow: 1,
                        cursor: "pointer"
                    }}
                    onClick={() => navigate("/dashboard")}
                >
                    Gestión de Productos
                </Typography>


                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1
                    }}
                >

                    <Button
                        color="inherit"
                        onClick={() => navigate("/dashboard")}
                    >
                        Dashboard
                    </Button>


                    <Button
                        color="inherit"
                        onClick={() => navigate("/productos")}
                    >
                        Productos
                    </Button>


                    {usuario?.rol === "admin" && (

                        <Button
                            color="inherit"
                            onClick={() => navigate("/usuarios")}
                        >
                            Usuarios
                        </Button>

                    )}


                    <Typography
                        sx={{
                            ml: 2,
                            mr: 1
                        }}
                    >
                        👤 {usuario?.nombre}
                    </Typography>


                    <Button
                        color="inherit"
                        variant="outlined"
                        onClick={handleLogout}
                    >
                        Cerrar sesión
                    </Button>

                </Box>

            </Toolbar>

        </AppBar>

    );

}

export default Header;