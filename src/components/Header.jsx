import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Avatar,
    Menu,
    MenuItem,
    Divider,
    ListItemIcon
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import AssessmentIcon from "@mui/icons-material/Assessment";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { logout } from "../services/auth.service";


function Header() {

    const navigate = useNavigate();

    const { usuario } = useAuth();

    const [anchorEl, setAnchorEl] = useState(null);

    const menuAbierto = Boolean(anchorEl);


    function abrirMenu(event) {

        setAnchorEl(event.currentTarget);

    }


    function cerrarMenu() {

        setAnchorEl(null);

    }


    async function handleLogout() {

        try {

            await logout();

            cerrarMenu();

            navigate("/");

        } catch (error) {

            console.error(
                "❌ Error cerrando sesión:",
                error
            );

        }

    }


    function obtenerIniciales() {

        if (!usuario?.nombre) {

            return "?";

        }

        const partes = usuario.nombre.trim().split(" ");

        if (partes.length === 1) {

            return partes[0][0].toUpperCase();

        }

        return (
            partes[0][0] +
            partes[partes.length - 1][0]
        ).toUpperCase();

    }


    function obtenerNombreRol() {

        switch (usuario?.rol) {

            case "admin":
                return "Administrador";

            case "supervisor":
                return "Supervisor";

            case "usuario":
                return "Usuario";

            default:
                return "Sin rol";

        }

    }


    return (

        <AppBar
            position="sticky"
            elevation={3}
        >

            <Toolbar>

                {/* LOGO / NOMBRE DEL SISTEMA */}

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        flexGrow: 1,
                        cursor: "pointer"
                    }}
                    onClick={() => navigate("/dashboard")}
                >

                    <Typography
                        variant="h6"
                        fontWeight="bold"
                    >
                        🛒 Gestión de Productos
                    </Typography>

                </Box>


                {/* NAVEGACIÓN */}

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mr: 2
                    }}
                >

                    <Button
                        color="inherit"
                        startIcon={<DashboardIcon />}
                        onClick={() => navigate("/dashboard")}
                    >
                        Dashboard
                    </Button>


                    <Button
                        color="inherit"
                        startIcon={<Inventory2Icon />}
                        onClick={() => navigate("/productos")}
                    >
                        Productos
                    </Button>


                    {usuario?.rol === "admin" && (

                        <Button
                            color="inherit"
                            startIcon={<PeopleIcon />}
                            onClick={() => navigate("/usuarios")}
                        >
                            Usuarios
                        </Button>

                    )}

                    {usuario?.rol === "admin" && (

                        <Button
                            color="inherit"
                            startIcon={<AssessmentIcon />}
                            onClick={() => navigate("/auditoria")}
                        >
                            Auditoría
                        </Button>

                    )}

                </Box>


                {/* USUARIO */}

                <Button
                    color="inherit"
                    onClick={abrirMenu}
                    sx={{
                        textTransform: "none",
                        borderRadius: 2,
                        px: 1
                    }}
                >

                    <Avatar
                        sx={{
                            width: 36,
                            height: 36,
                            mr: 1
                        }}
                    >
                        {obtenerIniciales()}
                    </Avatar>


                    <Box
                        sx={{
                            textAlign: "left",
                            display: {
                                xs: "none",
                                sm: "block"
                            }
                        }}
                    >

                        <Typography
                            variant="body2"
                            fontWeight="bold"
                        >
                            {usuario?.nombre}
                        </Typography>

                        <Typography
                            variant="caption"
                        >
                            {obtenerNombreRol()}
                        </Typography>

                    </Box>

                </Button>


                {/* MENU DEL USUARIO */}

                <Menu
                    anchorEl={anchorEl}
                    open={menuAbierto}
                    onClose={cerrarMenu}
                    anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "right"
                    }}
                    transformOrigin={{
                        vertical: "top",
                        horizontal: "right"
                    }}
                >

                    <Box
                        sx={{
                            px: 2,
                            py: 1
                        }}
                    >

                        <Typography
                            variant="subtitle1"
                            fontWeight="bold"
                        >
                            {usuario?.nombre}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {usuario?.email}
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {obtenerNombreRol()}
                        </Typography>

                    </Box>


                    <Divider />


                    <MenuItem
                        onClick={() => {
                            cerrarMenu();
                            navigate("/dashboard");
                        }}
                    >

                        <ListItemIcon>
                            <PersonIcon fontSize="small" />
                        </ListItemIcon>

                        Mi perfil

                    </MenuItem>


                    <MenuItem
                        onClick={() => {
                            cerrarMenu();
                        }}
                    >

                        <ListItemIcon>
                            <SettingsIcon fontSize="small" />
                        </ListItemIcon>

                        Configuración

                    </MenuItem>


                    <Divider />


                    <MenuItem
                        onClick={handleLogout}
                    >

                        <ListItemIcon>
                            <LogoutIcon
                                fontSize="small"
                                color="error"
                            />
                        </ListItemIcon>

                        Cerrar sesión

                    </MenuItem>

                </Menu>

            </Toolbar>

        </AppBar>

    );

}


export default Header;