import {
    Typography,
    Button,
    Box,
    TextField,
    IconButton,
    Tooltip
} from "@mui/material";
import { useEffect, useState } from "react";
import {obtenerUsuarios, crearUsuario, actualizarUsuario, eliminarUsuario} from "../services/user.service";
import UsersTable from "../components/UsersTable";
import UserDialog from "../components/UserDialog";
import DeleteUserDialog from "../components/DeleteUserDialog";
import SnackbarMessage from "../components/SnackbarMessage";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";

function Users() {

    const [usuarios, setUsuarios] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [open, setOpen] = useState(false);
    const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
    const [openDelete, setOpenDelete] = useState(false);
    const [usuarioEliminar, setUsuarioEliminar] = useState(null);
    const [snackbar, setSnackbar] = useState({
        open: false,
        severity: "success",
        message: ""
    });

    useEffect(() => {

        cargarUsuarios();

    }, []);

    async function cargarUsuarios() {

        const datos = await obtenerUsuarios();

        setUsuarios(datos);

    }

    async function guardarUsuario(usuario) {

        try {

            if (usuarioSeleccionado) {

                await actualizarUsuario(
                    usuarioSeleccionado.uid,
                    usuario
                );

            } else {

                await crearUsuario(usuario);

            }

            await cargarUsuarios();

            setOpen(false);

            setUsuarioSeleccionado(null);

            setSnackbar({
                open: true,
                severity: "success",
                message: usuarioSeleccionado
                    ? "Usuario actualizado correctamente"
                    : "Usuario creado correctamente"
            });

        } catch (error) {

            console.error(error);

            setSnackbar({
                open: true,
                severity: "error",
                message: "Error al guardar el usuario"
            });

        }

    }

    async function eliminarUsuarioPorUid(uid) {

        try {

            await eliminarUsuario(uid);

            await cargarUsuarios();

            setSnackbar({
                open: true,
                severity: "success",
                message: "Usuario eliminado correctamente"
            });

        } catch (error) {

            console.error(error);

            setSnackbar({
                open: true,
                severity: "error",
                message: "Error al eliminar el usuario"
            });

        }

    } 

    const usuariosFiltrados = usuarios.filter((usuario) => {

        return usuario.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase());

    });

    return (

        <div>

            <Box    
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3
                }}
            >

                <Typography
                    variant="h4"
                    fontWeight="bold"
                >
                    Usuarios
                </Typography>

                <Button
                    sx={{
                        borderRadius: 2
                    }}
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => {
                        setUsuarioSeleccionado(null);
                        setOpen(true);
                    }}
                >
                    Nuevo Usuario
                </Button>

            </Box>

            <Box
                sx={{
                    display: "flex",
                    gap: 2,
                    mb: 3,
                    alignItems: "center"
                }}
            >

                <TextField
                    fullWidth
                    label="Buscar usuario"
                    placeholder="Buscar por nombre..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                <Tooltip title="Limpiar filtros">

                    <IconButton
                        sx={{ ml: 1 }}
                        color="primary"
                        onClick={() => {
                            setBusqueda("");
                        }}
                    >

                        <RestartAltIcon />

                    </IconButton>

                </Tooltip>

            </Box>

            <UsersTable
                usuarios={usuariosFiltrados}
                onEdit={(usuario) => {

                    setUsuarioSeleccionado(usuario);

                    setOpen(true);

                }}
                onDelete={(usuario) => {

                    setUsuarioEliminar(usuario);

                    setOpenDelete(true);

                }}
            />

            <UserDialog
                open={open}
                onClose={() => {
                    setOpen(false);
                    cargarUsuarios();
                }}
                onSave={guardarUsuario}
                usuarioEditar={usuarioSeleccionado}
            />

            <DeleteUserDialog
                open={openDelete}
                usuario={usuarioEliminar}
                onClose={() => {

                    setOpenDelete(false);

                    setUsuarioEliminar(null);

                }}
                onConfirm={async () => {

                    await eliminarUsuarioPorUid(usuarioEliminar.uid);

                    setOpenDelete(false);

                    setUsuarioEliminar(null);

                }}
            />

            <SnackbarMessage
                open={snackbar.open}
                severity={snackbar.severity}
                message={snackbar.message}
                onClose={() =>
                    setSnackbar({
                        ...snackbar,
                        open: false
                    })
                }
            />

        </div>

    );
}

export default Users;