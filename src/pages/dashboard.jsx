import { useNavigate } from "react-router-dom";
import {
    Container,
    Paper,
    Typography,
    Button,
    Box
} from "@mui/material";

import { useAuth } from "../context/AuthContext";

function Dashboard() {

    const navigate = useNavigate();

    const { usuario, cargando } = useAuth();

    return (

        <Container maxWidth="md">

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
                    gutterBottom
                >
                    Gestión de Productos
                </Typography>


                <Typography
                    variant="h6"
                    sx={{ mb: 2 }}
                >
                    Bienvenido al sistema
                </Typography>


                <Typography
                    variant="body1"
                    sx={{ mb: 4 }}
                >
                    Usuario: <strong>{usuario?.nombre}</strong>
                    {" — "}
                    Rol: <strong>{usuario?.rol}</strong>
                </Typography>


                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2
                    }}
                >

                    <Button
                        variant="contained"
                        onClick={() => navigate("/productos")}
                    >
                        Productos
                    </Button>


                    <Button
                        variant="outlined"
                        onClick={() => navigate("/usuarios")}
                    >
                        Usuarios
                    </Button>


                    <Button
                        variant="outlined"
                    >
                        Configuración
                    </Button>

                </Box>

            </Paper>

        </Container>

    );
}

export default Dashboard;