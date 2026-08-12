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
    FormControlLabel
} from "@mui/material";

import { useEffect, useState } from "react";

function UserDialog({ open, onClose, onSave, usuarioEditar }) {

    const [usuario, setUsuario] = useState({
        nombre: "",
        email: "",
        password: "",
        rol: "usuario",
        activo: true
    });

    useEffect(() => {

        if (usuarioEditar) {

            setUsuario({
                nombre: usuarioEditar.nombre || "",
                email: usuarioEditar.email || "",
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

    }

    function guardar() {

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

                {usuarioEditar ? "Editar Usuario" : "Nuevo Usuario"}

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
                    value={usuario.email}
                    onChange={handleChange}
                />

                {!usuarioEditar && (

                    <TextField
                        margin="normal"
                        fullWidth
                        label="Contraseña"
                        name="password"
                        type="password"
                        value={usuario.password}
                        onChange={handleChange}
                    />

                )}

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
                                setUsuario({
                                    ...usuario,
                                    activo: e.target.checked
                                })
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