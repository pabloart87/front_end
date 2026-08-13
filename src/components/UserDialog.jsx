import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Switch,
    FormControlLabel,
    InputAdornment,
    IconButton
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

import { useEffect, useState } from "react";


function UserDialog({
    open,
    onClose,
    onSave,
    usuarioEditar
}) {

    const [usuario, setUsuario] = useState({
        nombre: "",
        email: "",
        password: "",
        rol: "usuario",
        activo: true
    });


    const [mostrarPassword, setMostrarPassword] =
        useState(false);


    const [errorPassword, setErrorPassword] =
        useState("");


    useEffect(() => {

        if (!open) return;


        setMostrarPassword(false);
        setErrorPassword("");


        if (usuarioEditar) {

            setUsuario({

                nombre: usuarioEditar.nombre || "",

                email: usuarioEditar.email || "",

                // Nunca cargamos la contraseña existente.
                password: "",

                rol: usuarioEditar.rol || "usuario",

                activo: usuarioEditar.activo ?? true

            });

        } else {

            setUsuario({

                nombre: "",

                email: "",

                password: "",

                rol: "usuario",

                activo: true

            });

        }

    }, [usuarioEditar, open]);


    function handleChange(e) {

        const { name, value } = e.target;


        setUsuario(prev => ({

            ...prev,

            [name]: value

        }));


        if (name === "password") {

            setErrorPassword("");

        }

    }


    function guardar() {

        // Si estamos creando un usuario,
        // la contraseña es obligatoria.

        if (!usuarioEditar && !usuario.password) {

            setErrorPassword(
                "La contraseña es obligatoria"
            );

            return;

        }


        // Si estamos editando y se escribió
        // una nueva contraseña, validamos.

        if (
            usuarioEditar &&
            usuario.password &&
            usuario.password.length < 6
        ) {

            setErrorPassword(
                "La contraseña debe tener al menos 6 caracteres"
            );

            return;

        }


        setErrorPassword("");


        onSave(usuario);

    }


    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
        >

            <DialogTitle>

                {usuarioEditar
                    ? "Editar Usuario"
                    : "Nuevo Usuario"
                }

            </DialogTitle>


            <DialogContent>

                <TextField
                    margin="normal"
                    fullWidth
                    label="Nombre"
                    name="nombre"
                    value={usuario.nombre}
                    onChange={handleChange}
                />


                <TextField
                    margin="normal"
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={usuario.email}
                    onChange={handleChange}
                />


                <TextField
                    margin="normal"
                    fullWidth

                    label={
                        usuarioEditar
                            ? "Nueva contraseña"
                            : "Contraseña"
                    }

                    name="password"

                    type={
                        mostrarPassword
                            ? "text"
                            : "password"
                    }

                    value={usuario.password}

                    onChange={handleChange}

                    error={!!errorPassword}

                    helperText={
                        errorPassword ||
                        (
                            usuarioEditar
                                ? "Dejar vacío para conservar la contraseña actual"
                                : "Mínimo 6 caracteres"
                        )
                    }

                    slotProps={{
                        input: {
                            endAdornment: (

                                <InputAdornment position="end">

                                    <IconButton
                                        onClick={() =>
                                            setMostrarPassword(
                                                !mostrarPassword
                                            )
                                        }
                                        edge="end"
                                    >

                                        {mostrarPassword
                                            ? <VisibilityOffIcon />
                                            : <VisibilityIcon />
                                        }

                                    </IconButton>

                                </InputAdornment>

                            )
                        }
                    }}

                />


                <FormControl
                    fullWidth
                    margin="normal"
                >

                    <InputLabel>

                        Rol

                    </InputLabel>


                    <Select
                        name="rol"
                        value={usuario.rol}
                        label="Rol"
                        onChange={handleChange}
                    >

                        <MenuItem value="admin">

                            Administrador

                        </MenuItem>


                        <MenuItem value="supervisor">

                            Supervisor

                        </MenuItem>


                        <MenuItem value="usuario">

                            Usuario

                        </MenuItem>

                    </Select>

                </FormControl>


                <FormControlLabel

                    control={

                        <Switch
                            checked={usuario.activo}

                            onChange={(e) =>
                                setUsuario(prev => ({
                                    ...prev,
                                    activo: e.target.checked
                                }))
                            }
                        />

                    }

                    label="Usuario Activo"

                />

            </DialogContent>


            <DialogActions>

                <Button onClick={onClose}>

                    Cancelar

                </Button>


                <Button
                    variant="contained"
                    onClick={guardar}
                >

                    Guardar

                </Button>

            </DialogActions>

        </Dialog>

    );

}


export default UserDialog;