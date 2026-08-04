import { useNavigate } from "react-router-dom";
import {
    Container,
    Paper,
    Typography,
    Button,
    Box
} from "@mui/material";

function Dashboard() {
    const navigate = useNavigate();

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
                    sx={{ mb: 4 }}
                >
                    Bienvenido al sistema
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
                    >
                        Usuarios
                    </Button>

                    <Button
                        variant="outlined"
                    >
                        Configuración
                    </Button>

                    <Button
                        color="error"
                        variant="contained"
                    >
                        Cerrar sesión
                    </Button>

                </Box>

            </Paper>

        </Container>

    );

}

export default Dashboard;