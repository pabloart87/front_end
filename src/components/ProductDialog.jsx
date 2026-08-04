import { useState } from "react";
import { crearProducto } from "../services/product.service";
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

function ProductDialog({ open, onClose, onProductCreated }) {

    const [producto, setProducto] = useState({
        nombre: "",
        categoria: "",
        precio: ""
    });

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
    async function handleGuardar() {

            try {

                const respuesta = await crearProducto(producto);

                console.log("Producto creado:", respuesta);

                if (typeof onProductCreated === "function") {
                    onProductCreated();
                }

                onClose();

            } catch (error) {

                console.error(error);

                alert("Error al crear el producto");

            }

        } 
        
    console.log("onProductCreated:", onProductCreated);

    return (

        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">

            <DialogTitle>

                Nuevo Producto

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