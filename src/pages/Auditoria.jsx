import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Alert,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";

import { useEffect, useState } from "react";

import { obtenerAuditoria } from "../services/audit.service";


function Auditoria() {

    const [registros, setRegistros] = useState([]);

    const [busqueda, setBusqueda] = useState("");

    const [filtroAccion, setFiltroAccion] = useState("");

    const [filtroModulo, setFiltroModulo] = useState("");

    const [registroSeleccionado, setRegistroSeleccionado] = useState(null);

    const [cargando, setCargando] = useState(true);

    const [error, setError] = useState("");


    useEffect(() => {

        async function cargarAuditoria() {

            try {

                setCargando(true);

                setError("");

                const datos = await obtenerAuditoria();

                setRegistros(datos);

            } catch (error) {

                console.error(
                    "❌ Error cargando auditoría:",
                    error
                );

                setError(
                    error.message ||
                    "No se pudo cargar la auditoría"
                );

            } finally {

                setCargando(false);

            }

        }


        cargarAuditoria();

    }, []);


    // =====================================================
    // NOMBRE DE ACCIÓN
    // =====================================================

    function obtenerNombreAccion(accion) {

        switch (accion?.toLowerCase()) {

            case "crear":
                return "Crear";

            case "modificar":
                return "Modificar";

            case "eliminar":
                return "Eliminar";

            case "login":
                return "Inicio de sesión";

            case "logout":
                return "Cierre de sesión";

            default:
                return accion || "Sin acción";

        }

    }


    // =====================================================
    // COLOR DE ACCIÓN
    // =====================================================

    function obtenerColorAccion(accion) {

        switch (accion?.toLowerCase()) {

            case "crear":
                return "success";

            case "modificar":
                return "warning";

            case "eliminar":
                return "error";

            case "login":
                return "info";

            case "logout":
                return "default";

            default:
                return "default";

        }

    }


    // =====================================================
    // NOMBRE DEL MÓDULO
    // =====================================================

    function obtenerNombreModulo(modulo) {

        switch (modulo?.toLowerCase()) {

            case "productos":
                return "Productos";

            case "usuarios":
                return "Usuarios";

            case "auth":
                return "Autenticación";

            default:
                return modulo || "—";

        }

    }


    // =====================================================
    // FORMATEAR FECHA
    // =====================================================

    function formatearFecha(fecha) {

        if (!fecha) {
            return "—";
        }

        return new Date(fecha).toLocaleString(
            "es-AR"
        );

    }


    // =====================================================
    // NOMBRE AMIGABLE DE LOS CAMPOS
    // =====================================================

    function obtenerNombreCampo(campo) {

        const nombres = {

            nombre: "Nombre",

            email: "Email",

            categoria: "Categoría",

            precio: "Precio",

            rol: "Rol",

            activo: "Estado",

            password: "Contraseña",

            uid: "Identificador"

        };

        return nombres[campo] ||
            campo
                ?.replace(/([A-Z])/g, " $1")
                .replace(/^./, (texto) => texto.toUpperCase()) ||
            "Dato";

    }


    // =====================================================
    // FORMATEAR VALORES
    // =====================================================

    function formatearValor(valor, campo = "") {

        if (
            valor === null ||
            valor === undefined ||
            valor === ""
        ) {

            return "—";

        }


        // Precio

        if (
            campo.toLowerCase() === "precio"
        ) {

            const numero = Number(valor);

            if (!Number.isNaN(numero)) {

                return numero.toLocaleString(
                    "es-AR",
                    {
                        style: "currency",
                        currency: "ARS",
                        maximumFractionDigits: 0
                    }
                );

            }

        }


        // Estado activo/inactivo

        if (
            campo.toLowerCase() === "activo"
        ) {

            if (valor === true || valor === "true") {
                return "Activo";
            }

            if (valor === false || valor === "false") {
                return "Inactivo";
            }

        }


        return String(valor);

    }


    // =====================================================
    // ABRIR / CERRAR DETALLE
    // =====================================================

    function abrirDetalle(registro) {

        setRegistroSeleccionado(registro);

    }


    function cerrarDetalle() {

        setRegistroSeleccionado(null);

    }


    // =====================================================
    // RENDERIZAR OBJETO
    // =====================================================

    function renderObjeto(objeto) {

        if (
            !objeto ||
            typeof objeto !== "object"
        ) {

            return (

                <Typography
                    color="text.secondary"
                >
                    {formatearValor(objeto)}
                </Typography>

            );

        }


        const campos = Object.entries(objeto)
            .filter(([campo]) => campo !== "id");


        if (campos.length === 0) {

            return (

                <Typography
                    color="text.secondary"
                >
                    Sin información disponible.
                </Typography>

            );

        }


        return (

            <Box
                sx={{
                    display: "grid",
                    gap: 1.5
                }}
            >

                {campos.map(([campo, valor]) => (

                    <Box
                        key={campo}
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "160px 1fr"
                            },
                            gap: 1,
                            alignItems: "center"
                        }}
                    >

                        <Typography
                            variant="body2"
                            fontWeight="bold"
                        >
                            {obtenerNombreCampo(campo)}
                        </Typography>


                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                                wordBreak: "break-word"
                            }}
                        >
                            {formatearValor(
                                valor,
                                campo
                            )}
                        </Typography>

                    </Box>

                ))}

            </Box>

        );

    }


    // =====================================================
    // OBTENER PARES ANTES / DESPUÉS
    // =====================================================

    function obtenerParesComparacion(detalles) {

        const pares = [];

        if (!detalles) {
            return pares;
        }


        Object.keys(detalles).forEach((campo) => {

            if (
                campo.toLowerCase().endsWith("anterior")
            ) {

                const base = campo.substring(
                    0,
                    campo.length - "Anterior".length
                );


                const campoNuevo =
                    `${base}Nuevo`;


                if (
                    Object.prototype.hasOwnProperty.call(
                        detalles,
                        campoNuevo
                    )
                ) {

                    pares.push({

                        nombre: base,

                        anterior: detalles[campo],

                        nuevo: detalles[campoNuevo]

                    });

                }

            }

        });


        return pares;

    }


    // =====================================================
    // RENDERIZAR COMPARACIÓN
    // =====================================================

    function renderComparacion(anterior, nuevo) {

        if (
            !anterior ||
            !nuevo ||
            typeof anterior !== "object" ||
            typeof nuevo !== "object"
        ) {

            return (

                <Box
                    sx={{
                        display: "grid",
                        gap: 2
                    }}
                >

                    <Box>

                        <Typography
                            variant="subtitle2"
                            fontWeight="bold"
                            sx={{ mb: 1 }}
                        >
                            Valor anterior
                        </Typography>

                        <Typography
                            color="text.secondary"
                        >
                            {formatearValor(anterior)}
                        </Typography>

                    </Box>


                    <Box>

                        <Typography
                            variant="subtitle2"
                            fontWeight="bold"
                            sx={{ mb: 1 }}
                        >
                            Valor nuevo
                        </Typography>

                        <Typography
                            color="text.secondary"
                        >
                            {formatearValor(nuevo)}
                        </Typography>

                    </Box>

                </Box>

            );

        }


        const campos = Array.from(
            new Set([
                ...Object.keys(anterior),
                ...Object.keys(nuevo)
            ])
        )
            .filter((campo) => campo !== "id");


        return (

            <Box
                sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    overflow: "hidden"
                }}
            >

                {/* ENCABEZADO */}

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "180px 1fr 1fr"
                        },
                        backgroundColor: "action.hover",
                        p: 1.5,
                        gap: 1
                    }}
                >

                    <Typography
                        fontWeight="bold"
                    >
                        Campo
                    </Typography>

                    <Typography
                        fontWeight="bold"
                    >
                        Antes
                    </Typography>

                    <Typography
                        fontWeight="bold"
                    >
                        Después
                    </Typography>

                </Box>


                {/* CAMPOS */}

                {campos.map((campo, indice) => {

                    const valorAnterior =
                        anterior[campo];

                    const valorNuevo =
                        nuevo[campo];


                    const anteriorTexto =
                        formatearValor(
                            valorAnterior,
                            campo
                        );

                    const nuevoTexto =
                        formatearValor(
                            valorNuevo,
                            campo
                        );


                    const cambio =
                        anteriorTexto !== nuevoTexto;


                    return (

                        <Box
                            key={campo}
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "180px 1fr 1fr"
                                },
                                p: 1.5,
                                gap: 1,
                                borderTop:
                                    indice === 0
                                        ? "none"
                                        : "1px solid",
                                borderColor: "divider",
                                backgroundColor:
                                    cambio
                                        ? "warning.50"
                                        : "transparent"
                            }}
                        >

                            <Typography
                                fontWeight="bold"
                            >
                                {obtenerNombreCampo(
                                    campo
                                )}
                            </Typography>


                            <Typography
                                color={
                                    cambio
                                        ? "error.main"
                                        : "text.secondary"
                                }
                                sx={{
                                    wordBreak:
                                        "break-word"
                                }}
                            >
                                {anteriorTexto}
                            </Typography>


                            <Typography
                                color={
                                    cambio
                                        ? "success.main"
                                        : "text.secondary"
                                }
                                fontWeight={
                                    cambio
                                        ? "bold"
                                        : "normal"
                                }
                                sx={{
                                    wordBreak:
                                        "break-word"
                                }}
                            >
                                {nuevoTexto}
                            </Typography>

                        </Box>

                    );

                })}

            </Box>

        );

    }


    // =====================================================
    // DETALLES DE LA OPERACIÓN
    // =====================================================

    function renderDetallesOperacion(registro) {

        const detalles =
            registro?.detalles;


        if (
            !detalles ||
            Object.keys(detalles).length === 0
        ) {

            return (

                <Alert severity="info">

                    Esta operación no tiene
                    detalles registrados.

                </Alert>

            );

        }


        const pares =
            obtenerParesComparacion(detalles);


        // =================================================
        // MODIFICACIÓN
        // =================================================

        if (
            registro.accion?.toLowerCase() ===
                "modificar" &&
            pares.length > 0
        ) {

            return (

                <Box>

                    {pares.map((par) => (

                        <Box
                            key={par.nombre}
                            sx={{ mb: 2 }}
                        >

                            <Typography
                                variant="subtitle1"
                                fontWeight="bold"
                                sx={{ mb: 1 }}
                            >
                                {obtenerNombreCampo(
                                    par.nombre
                                )}
                            </Typography>


                            {renderComparacion(
                                par.anterior,
                                par.nuevo
                            )}

                        </Box>

                    ))}

                </Box>

            );

        }


        // =================================================
        // CREAR / ELIMINAR / OTROS
        // =================================================

        const campos = Object.entries(detalles)
            .filter(([campo]) => {

                return !(
                    campo.toLowerCase().endsWith("anterior") ||
                    campo.toLowerCase().endsWith("nuevo")
                );

            });


        return (

            <Box
                sx={{
                    display: "grid",
                    gap: 2
                }}
            >

                {Object.entries(detalles)
                    .filter(([campo]) =>
                        campo.toLowerCase().endsWith("nuevo")
                    )
                    .map(([campo, valor]) => (

                        <Box
                            key={campo}
                            sx={{
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                                p: 2
                            }}
                        >

                            <Typography
                                variant="subtitle1"
                                fontWeight="bold"
                                sx={{ mb: 1.5 }}
                            >
                                {registro.accion?.toLowerCase() ===
                                    "crear"
                                    ? "Datos del nuevo registro"
                                    : "Datos del registro"
                                }
                            </Typography>


                            {renderObjeto(valor)}

                        </Box>

                    ))}


                {Object.entries(detalles)
                    .filter(([campo]) =>
                        campo.toLowerCase().endsWith("anterior")
                    )
                    .map(([campo, valor]) => (

                        <Box
                            key={campo}
                            sx={{
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                                p: 2
                            }}
                        >

                            <Typography
                                variant="subtitle1"
                                fontWeight="bold"
                                sx={{ mb: 1.5 }}
                            >
                                Datos del registro eliminado
                            </Typography>


                            {renderObjeto(valor)}

                        </Box>

                    ))}


                {campos.map(([campo, valor]) => {

                    if (
                        valor &&
                        typeof valor === "object"
                    ) {

                        return (

                            <Box
                                key={campo}
                                sx={{
                                    border: "1px solid",
                                    borderColor: "divider",
                                    borderRadius: 2,
                                    p: 2
                                }}
                            >

                                <Typography
                                    variant="subtitle1"
                                    fontWeight="bold"
                                    sx={{ mb: 1.5 }}
                                >
                                    {obtenerNombreCampo(
                                        campo
                                    )}
                                </Typography>


                                {renderObjeto(valor)}

                            </Box>

                        );

                    }


                    return (

                        <Box
                            key={campo}
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "180px 1fr"
                                },
                                gap: 1,
                                p: 1.5,
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2
                            }}
                        >

                            <Typography
                                fontWeight="bold"
                            >
                                {obtenerNombreCampo(
                                    campo
                                )}
                            </Typography>


                            <Typography
                                color="text.secondary"
                            >
                                {formatearValor(
                                    valor,
                                    campo
                                )}
                            </Typography>

                        </Box>

                    );

                })}

            </Box>

        );

    }


    // =====================================================
    // FILTRADO
    // =====================================================

    const registrosFiltrados =
        registros.filter((registro) => {

            const textoBusqueda =
                busqueda
                    .toLowerCase()
                    .trim();


            const textoRegistro = [

                registro.usuarioNombre,
                registro.usuarioEmail,
                registro.accion,
                registro.modulo,
                registro.recurso

            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();


            const coincideBusqueda =
                !textoBusqueda ||
                textoRegistro.includes(
                    textoBusqueda
                );


            const coincideAccion =
                !filtroAccion ||
                registro.accion?.toLowerCase() ===
                    filtroAccion.toLowerCase();


            const coincideModulo =
                !filtroModulo ||
                registro.modulo?.toLowerCase() ===
                    filtroModulo.toLowerCase();


            return (
                coincideBusqueda &&
                coincideAccion &&
                coincideModulo
            );

        });


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <Container maxWidth="xl">

            <Box sx={{ mb: 4 }}>

                <Typography
                    variant="h4"
                    fontWeight="bold"
                    gutterBottom
                >
                    Auditoría
                </Typography>


                <Typography
                    variant="body1"
                    color="text.secondary"
                >
                    Registro de las acciones realizadas
                    en el sistema.
                </Typography>

            </Box>


            {cargando && (

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        py: 6
                    }}
                >

                    <CircularProgress />

                </Box>

            )}


            {!cargando && error && (

                <Alert severity="error">

                    {error}

                </Alert>

            )}


            {!cargando && !error && (

                <Card
                    elevation={2}
                    sx={{
                        borderRadius: 3
                    }}
                >

                    <CardContent>

                        <Typography
                            variant="h6"
                            fontWeight="bold"
                            sx={{ mb: 2 }}
                        >
                            Registros de actividad
                        </Typography>


                        <TextField
                            fullWidth
                            label="Buscar en la auditoría"
                            placeholder="Usuario, email, acción, módulo o recurso..."
                            value={busqueda}
                            onChange={(e) =>
                                setBusqueda(
                                    e.target.value
                                )
                            }
                            sx={{ mb: 3 }}
                        />


                        <Box
                            sx={{
                                display: "flex",
                                gap: 2,
                                mb: 3,
                                flexWrap: "wrap"
                            }}
                        >

                            <FormControl
                                sx={{
                                    minWidth: 180
                                }}
                            >

                                <InputLabel>
                                    Acción
                                </InputLabel>


                                <Select
                                    value={filtroAccion}
                                    label="Acción"
                                    onChange={(e) =>
                                        setFiltroAccion(
                                            e.target.value
                                        )
                                    }
                                >

                                    <MenuItem value="">
                                        Todas
                                    </MenuItem>

                                    <MenuItem value="crear">
                                        Crear
                                    </MenuItem>

                                    <MenuItem value="modificar">
                                        Modificar
                                    </MenuItem>

                                    <MenuItem value="eliminar">
                                        Eliminar
                                    </MenuItem>

                                </Select>

                            </FormControl>


                            <FormControl
                                sx={{
                                    minWidth: 180
                                }}
                            >

                                <InputLabel>
                                    Módulo
                                </InputLabel>


                                <Select
                                    value={filtroModulo}
                                    label="Módulo"
                                    onChange={(e) =>
                                        setFiltroModulo(
                                            e.target.value
                                        )
                                    }
                                >

                                    <MenuItem value="">
                                        Todos
                                    </MenuItem>

                                    <MenuItem value="productos">
                                        Productos
                                    </MenuItem>

                                    <MenuItem value="usuarios">
                                        Usuarios
                                    </MenuItem>

                                </Select>

                            </FormControl>

                        </Box>


                        {registros.length === 0 ? (

                            <Alert severity="info">

                                No hay registros de
                                auditoría.

                            </Alert>

                        ) : (

                            <TableContainer
                                component={Paper}
                                elevation={0}
                            >

                                <Table>

                                    <TableHead>

                                        <TableRow>

                                            <TableCell>
                                                Fecha
                                            </TableCell>

                                            <TableCell>
                                                Usuario
                                            </TableCell>

                                            <TableCell>
                                                Rol
                                            </TableCell>

                                            <TableCell>
                                                Acción
                                            </TableCell>

                                            <TableCell>
                                                Módulo
                                            </TableCell>

                                            <TableCell>
                                                Recurso
                                            </TableCell>

                                            <TableCell align="center">
                                                Acciones
                                            </TableCell>

                                        </TableRow>

                                    </TableHead>


                                    <TableBody>

                                        {registrosFiltrados.map(
                                            (registro) => (

                                                <TableRow
                                                    key={
                                                        registro.id
                                                    }
                                                    hover
                                                >

                                                    <TableCell>
                                                        {formatearFecha(
                                                            registro.fecha
                                                        )}
                                                    </TableCell>


                                                    <TableCell>

                                                        <Typography
                                                            variant="body2"
                                                            fontWeight="bold"
                                                        >
                                                            {
                                                                registro.usuarioNombre ||
                                                                "—"
                                                            }
                                                        </Typography>


                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            {
                                                                registro.usuarioEmail ||
                                                                "—"
                                                            }
                                                        </Typography>

                                                    </TableCell>


                                                    <TableCell>

                                                        <Chip
                                                            label={
                                                                registro.rol ||
                                                                "—"
                                                            }
                                                            size="small"
                                                        />

                                                    </TableCell>


                                                    <TableCell>

                                                        <Chip
                                                            label={
                                                                obtenerNombreAccion(
                                                                    registro.accion
                                                                )
                                                            }
                                                            color={
                                                                obtenerColorAccion(
                                                                    registro.accion
                                                                )
                                                            }
                                                            size="small"
                                                        />

                                                    </TableCell>


                                                    <TableCell>

                                                        {
                                                            obtenerNombreModulo(
                                                                registro.modulo
                                                            )
                                                        }

                                                    </TableCell>


                                                    <TableCell>

                                                        {
                                                            registro.recurso ||
                                                            "—"
                                                        }

                                                    </TableCell>


                                                    <TableCell align="center">

                                                        <IconButton
                                                            color="primary"
                                                            onClick={() =>
                                                                abrirDetalle(
                                                                    registro
                                                                )
                                                            }
                                                            title="Ver detalles"
                                                        >

                                                            <VisibilityIcon />

                                                        </IconButton>

                                                    </TableCell>

                                                </TableRow>

                                            )
                                        )}

                                    </TableBody>

                                </Table>

                            </TableContainer>

                        )}

                    </CardContent>

                </Card>

            )}


            {/* =====================================================
                MODAL DETALLE
            ===================================================== */}

            <Dialog
                open={Boolean(registroSeleccionado)}
                onClose={cerrarDetalle}
                fullWidth
                maxWidth="md"
            >

                <DialogTitle>

                    Detalle de auditoría

                </DialogTitle>


                <DialogContent dividers>

                    {registroSeleccionado && (

                        <Box>

                            {/* INFORMACIÓN GENERAL */}

                            <Typography
                                variant="h6"
                                fontWeight="bold"
                                sx={{ mb: 2 }}
                            >
                                Información de la operación
                            </Typography>


                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "1fr",
                                        sm: "1fr 1fr"
                                    },
                                    gap: 2,
                                    mb: 3
                                }}
                            >

                                <Box>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Fecha
                                    </Typography>


                                    <Typography>
                                        {formatearFecha(
                                            registroSeleccionado.fecha
                                        )}
                                    </Typography>

                                </Box>


                                <Box>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Usuario
                                    </Typography>


                                    <Typography>
                                        {
                                            registroSeleccionado.usuarioNombre ||
                                            "—"
                                        }
                                    </Typography>

                                </Box>


                                <Box>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Email
                                    </Typography>


                                    <Typography>
                                        {
                                            registroSeleccionado.usuarioEmail ||
                                            "—"
                                        }
                                    </Typography>

                                </Box>


                                <Box>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Rol
                                    </Typography>


                                    <Typography>
                                        {
                                            registroSeleccionado.rol ||
                                            "—"
                                        }
                                    </Typography>

                                </Box>


                                <Box>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Acción
                                    </Typography>


                                    <Box sx={{ mt: 0.5 }}>

                                        <Chip
                                            label={
                                                obtenerNombreAccion(
                                                    registroSeleccionado.accion
                                                )
                                            }
                                            color={
                                                obtenerColorAccion(
                                                    registroSeleccionado.accion
                                                )
                                            }
                                            size="small"
                                        />

                                    </Box>

                                </Box>


                                <Box>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Módulo
                                    </Typography>


                                    <Typography>
                                        {
                                            obtenerNombreModulo(
                                                registroSeleccionado.modulo
                                            )
                                        }
                                    </Typography>

                                </Box>


                                <Box
                                    sx={{
                                        gridColumn: {
                                            sm: "1 / -1"
                                        }
                                    }}
                                >

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Recurso
                                    </Typography>


                                    <Typography>
                                        {
                                            registroSeleccionado.recurso ||
                                            "—"
                                        }
                                    </Typography>

                                </Box>

                            </Box>


                            {/* DETALLES */}

                            <Typography
                                variant="h6"
                                fontWeight="bold"
                                sx={{ mb: 2 }}
                            >
                                Detalles de la operación
                            </Typography>


                            {renderDetallesOperacion(
                                registroSeleccionado
                            )}

                        </Box>

                    )}

                </DialogContent>


                <DialogActions>

                    <Button
                        onClick={cerrarDetalle}
                    >
                        Cerrar
                    </Button>

                </DialogActions>

            </Dialog>

        </Container>

    );

}


export default Auditoria;