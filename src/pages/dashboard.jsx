import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    CardActions,
    Button,
    Chip,
    Grid
} from "@mui/material";

import { useEffect, useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";

import { obtenerEstadisticasDashboard } from "../services/dashboard.service";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


function Dashboard() {

    const navigate = useNavigate();

    const { usuario } = useAuth();

    const [estadisticas, setEstadisticas] = useState(null);

    const [errorEstadisticas, setErrorEstadisticas] = useState(false);

    useEffect(() => {

        async function cargarEstadisticas() {

            try {

                setErrorEstadisticas(false);

                const datos =
                    await obtenerEstadisticasDashboard(
                        usuario?.rol
                    );

                setEstadisticas(datos);

            } catch (error) {

                console.error(
                    "❌ Error cargando estadísticas:",
                    error
                );

                setErrorEstadisticas(true);

            }

        }


        if (usuario?.rol) {

            cargarEstadisticas();

        }

    }, [usuario?.rol]);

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

        <Container maxWidth="xl">

            {/* ENCABEZADO */}

            <Box
                sx={{
                    mb: 4
                }}
            >

                <Typography
                    variant="h4"
                    fontWeight="bold"
                    gutterBottom
                >
                    Dashboard
                </Typography>


                <Typography
                    variant="h6"
                    color="text.secondary"
                >
                    Bienvenido, {usuario?.nombre}
                </Typography>


                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mt: 1
                    }}
                >

                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Rol:
                    </Typography>


                    <Chip
                        label={obtenerNombreRol()}
                        size="small"
                        color={
                            usuario?.rol === "admin"
                                ? "error"
                                : usuario?.rol === "supervisor"
                                    ? "warning"
                                    : "primary"
                        }
                    />

                </Box>

            </Box>
            
            {/* ESTADÍSTICAS */}

            <Typography
                variant="h6"
                fontWeight="bold"
                sx={{
                    mb: 2
                }}
            >
                Resumen del sistema
            </Typography>


            {errorEstadisticas && (

                <Typography
                    color="error"
                    sx={{
                        mb: 2
                    }}
                >
                    No se pudieron cargar las estadísticas.
                </Typography>

            )}


            {!estadisticas && !errorEstadisticas ? (

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        py: 4
                    }}
                >
                    <CircularProgress />
                </Box>

            ) : estadisticas && (

                <Grid
                    container
                    spacing={3}
                    sx={{
                        mb: 4
                    }}
                >

                    {/* PRODUCTOS */}

                    <Grid
                        size={{
                            xs: 12,
                            sm: 6,
                            md: 4
                        }}
                    >

                        <Card
                            elevation={2}
                            sx={{
                                borderRadius: 3
                            }}
                        >

                            <CardContent>

                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 2
                                    }}
                                >

                                    <Inventory2Icon
                                        sx={{
                                            fontSize: 40
                                        }}
                                    />

                                    <Box>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            Productos
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {estadisticas.productos}
                                        </Typography>

                                    </Box>

                                </Box>

                            </CardContent>

                        </Card>

                    </Grid>


                    {/* USUARIOS */}

                    {usuario?.rol === "admin" && (

                        <>

                            <Grid
                                size={{
                                    xs: 12,
                                    sm: 6,
                                    md: 4
                                }}
                            >

                                <Card
                                    elevation={2}
                                    sx={{
                                        borderRadius: 3
                                    }}
                                >

                                    <CardContent>

                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 2
                                            }}
                                        >

                                            <PeopleIcon
                                                sx={{
                                                    fontSize: 40
                                                }}
                                            />

                                            <Box>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    Usuarios
                                                </Typography>

                                                <Typography
                                                    variant="h4"
                                                    fontWeight="bold"
                                                >
                                                    {estadisticas.usuarios}
                                                </Typography>

                                            </Box>

                                        </Box>

                                    </CardContent>

                                </Card>

                            </Grid>


                            {/* USUARIOS ACTIVOS */}

                            <Grid
                                size={{
                                    xs: 12,
                                    sm: 6,
                                    md: 4
                                }}
                            >

                                <Card
                                    elevation={2}
                                    sx={{
                                        borderRadius: 3
                                    }}
                                >

                                    <CardContent>

                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 2
                                            }}
                                        >

                                            <PeopleIcon
                                                sx={{
                                                    fontSize: 40
                                                }}
                                            />

                                            <Box>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    Usuarios activos
                                                </Typography>

                                                <Typography
                                                    variant="h4"
                                                    fontWeight="bold"
                                                >
                                                    {estadisticas.usuariosActivos}
                                                </Typography>

                                            </Box>

                                        </Box>

                                    </CardContent>

                                </Card>

                            </Grid>

                        </>

                    )}

                </Grid>

            )}

            {/* ACCESOS */}

            <Typography
                variant="h6"
                fontWeight="bold"
                sx={{
                    mb: 2
                }}
            >
                Accesos rápidos
            </Typography>


            <Grid
                container
                spacing={3}
            >

                {/* PRODUCTOS */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 4
                    }}
                >

                    <Card
                        elevation={3}
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            borderRadius: 3
                        }}
                    >

                        <CardContent
                            sx={{
                                flexGrow: 1
                            }}
                        >

                            <Inventory2Icon
                                sx={{
                                    fontSize: 45,
                                    mb: 1
                                }}
                            />


                            <Typography
                                variant="h6"
                                fontWeight="bold"
                                gutterBottom
                            >
                                Productos
                            </Typography>


                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Consultá, creá, modificá y eliminá
                                productos según tus permisos.
                            </Typography>

                        </CardContent>


                        <CardActions
                            sx={{
                                px: 2,
                                pb: 2
                            }}
                        >

                            <Button
                                variant="contained"
                                fullWidth
                                onClick={() => navigate("/productos")}
                            >
                                Gestionar productos
                            </Button>

                        </CardActions>

                    </Card>

                </Grid>


                {/* USUARIOS */}

                {usuario?.rol === "admin" && (

                    <Grid
                        size={{
                            xs: 12,
                            sm: 6,
                            md: 4
                        }}
                    >

                        <Card
                            elevation={3}
                            sx={{
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                                borderRadius: 3
                            }}
                        >

                            <CardContent
                                sx={{
                                    flexGrow: 1
                                }}
                            >

                                <PeopleIcon
                                    sx={{
                                        fontSize: 45,
                                        mb: 1
                                    }}
                                />


                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    gutterBottom
                                >
                                    Usuarios
                                </Typography>


                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Administrá los usuarios del sistema,
                                    sus roles y su estado.
                                </Typography>

                            </CardContent>


                            <CardActions
                                sx={{
                                    px: 2,
                                    pb: 2
                                }}
                            >

                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={() => navigate("/usuarios")}
                                >
                                    Gestionar usuarios
                                </Button>

                            </CardActions>

                        </Card>

                    </Grid>

                )}


                {/* CONFIGURACIÓN */}

                <Grid
                    size={{
                        xs: 12,
                        sm: 6,
                        md: 4
                    }}
                >

                    <Card
                        elevation={3}
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            borderRadius: 3
                        }}
                    >

                        <CardContent
                            sx={{
                                flexGrow: 1
                            }}
                        >

                            <SettingsIcon
                                sx={{
                                    fontSize: 45,
                                    mb: 1
                                }}
                            />


                            <Typography
                                variant="h6"
                                fontWeight="bold"
                                gutterBottom
                            >
                                Configuración
                            </Typography>


                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Opciones generales y configuración
                                del sistema.
                            </Typography>

                        </CardContent>


                        <CardActions
                            sx={{
                                px: 2,
                                pb: 2
                            }}
                        >

                            <Button
                                variant="outlined"
                                fullWidth
                                disabled
                            >
                                Próximamente
                            </Button>

                        </CardActions>

                    </Card>

                </Grid>

            </Grid>


            {/* INFORMACIÓN DE SESIÓN */}

            <Card
                elevation={1}
                sx={{
                    mt: 4,
                    borderRadius: 3
                }}
            >

                <CardContent>

                    <Typography
                        variant="subtitle1"
                        fontWeight="bold"
                        gutterBottom
                    >
                        Información de sesión
                    </Typography>


                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Usuario:{" "}
                        <strong>
                            {usuario?.email}
                        </strong>
                    </Typography>


                    <Typography
                        variant="body2"
                        color="text.secondary"
                    >
                        Rol:{" "}
                        <strong>
                            {obtenerNombreRol()}
                        </strong>
                    </Typography>


                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1
                        }}
                    >
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            Estado:
                        </Typography>

                        <Chip
                            label="Sesión activa"
                            color="success"
                            size="small"
                        />
                    </Box>

                </CardContent>

            </Card>

        </Container>

    );

}


export default Dashboard;