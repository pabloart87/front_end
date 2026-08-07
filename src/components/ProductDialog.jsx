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
    MenuItem,
    FormHelperText
} from "@mui/material";
import { CATEGORIAS } from "../constants/categorias";

function ProductDialog({ open, onClose, onSave, productoEditar }){

    const [producto, setProducto] = useState({
        nombre: "",
        categoria: "",
        precio: ""
    });

    const [errores, setErrores] = useState({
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

        setErrores({

            ...errores,

            [event.target.name]: ""

        }); 

    }

    function validarFormulario() {

        const nuevosErrores = {
            nombre: "",
            categoria: "",
            precio: ""
        };

        let valido = true;

        if (!producto.nombre.trim()) {

            nuevosErrores.nombre = "El nombre es obligatorio";

            valido = false;

        }
        if (!producto.categoria) {

            nuevosErrores.categoria = "La categoría es obligatoria";

            valido = false;

        }

        if (!producto.precio) {

            nuevosErrores.precio = "El precio es obligatorio";

            valido = false;

        } else if (Number(producto.precio) <= 0) {

            nuevosErrores.precio = "El precio debe ser mayor que cero";

            valido = false;

        }

        setErrores(nuevosErrores);

        return valido;

    }    

    function handleGuardar() {

        if (!validarFormulario()) {

            return;

        }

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
                    error={!!errores.nombre}
                    helperText={errores.nombre}
                />

                <FormControl
                    fullWidth
                    margin="normal"
                    error={!!errores.categoria}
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

                    {CATEGORIAS.map((categoria) => (

                        <MenuItem
                            key={categoria}
                            value={categoria}
                        >

                            {categoria}

                        </MenuItem>

                    ))}

                    </Select>

                    <FormHelperText>

                        {errores.categoria}

                    </FormHelperText>

                </FormControl>

                <TextField
                    fullWidth
                    margin="normal"
                    label="Precio"
                    type="number"
                    name="precio"
                    value={producto.precio}
                    onChange={handleChange}
                    error={!!errores.precio}
                    helperText={errores.precio}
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