import { useState, useEffect } from "react";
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
    MenuItem
} from "@mui/material";

function ProductDialog({ open, onClose, onSave, productoEditar }){

    const [producto, setProducto] = useState({
        nombre: "",
        categoria: "",
        precio: ""
    });

    useEffect(() => {

        if (!open) return;

        if (productoEditar) {

            setProducto(productoEditar);

        } else {

            setProducto({
                nombre: "",
                categoria: "",
                precio: ""
            });

        }

    }, [productoEditar, open]); 

    function handleChange(event) {

        setProducto({

            ...producto,

            [event.target.name]: event.target.value

        });
        console.log({
            ...producto,
            [event.target.name]: event.target.value
        }); 

    }
    function handleGuardar() {

        onSave(producto);

    }

    return (

        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">

            <DialogTitle>

                {productoEditar ? "Editar Producto" : "Nuevo Producto"}

            </DialogTitle>

            <DialogContent>

                <TextField
                    fullWidth
                    margin="normal"
                    label="Nombre"
                    name="nombre"
                    value={producto.nombre}
                    onChange={handleChange}
                />

                <FormControl
                    fullWidth
                    margin="normal"
                >

                    <InputLabel>

                        Categoría

                    </InputLabel>

                    <Select
                        label="Categoría"
                        name="categoria"
                        value={producto.categoria}
                        onChange={handleChange}
                    >

                        <MenuItem value="frutas">

                            Frutas

                        </MenuItem>

                        <MenuItem value="verduras">

                            Verduras

                        </MenuItem>

                        <MenuItem value="bebidas">

                            Bebidas

                        </MenuItem>

                        <MenuItem value="lacteos">

                            Lácteos

                        </MenuItem>

                        <MenuItem value="limpieza">

                            Limpieza

                        </MenuItem>

                        <MenuItem value="otros">

                            Otros

                        </MenuItem>

                    </Select>

                </FormControl>

                <TextField
                    fullWidth
                    margin="normal"
                    label="Precio"
                    type="number"
                    name="precio"
                    value={producto.precio}
                    onChange={handleChange}
                />

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>

                    Cancelar

                </Button>

                <Button
                    variant="contained"
                    onClick={handleGuardar}
                >

                    Guardar

                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default ProductDialog;