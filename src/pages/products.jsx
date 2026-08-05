import { Typography, Button, Box } from "@mui/material";
import { useEffect, useState } from "react";
import {obtenerProductos, crearProducto, actualizarProducto} from "../services/product.service";
import ProductsTable from "../components/ProductsTable";
import ProductDialog from "../components/ProductDialog";

function Products() {

    const [productos, setProductos] = useState([]);
    const [open, setOpen] = useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);

    useEffect(() => {

        cargarProductos();

    }, []);

    async function cargarProductos() {

        const datos = await obtenerProductos();

        console.log(datos);

        setProductos(datos);

    }

    async function guardarProducto(producto) {

        try {

            if (productoSeleccionado) {

                await actualizarProducto(productoSeleccionado.id, producto);

            } else {

                await crearProducto(producto);

            }

            await cargarProductos();

            setOpen(false);

            setProductoSeleccionado(null);

        } catch (error) {

            console.error(error);

            alert("Error al guardar el producto");

        }

    }

    function editarProducto(producto) {

        console.log(producto);

        setProductoSeleccionado(producto);

        setOpen(true);

    }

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

                <Typography variant="h4">

                    Productos

                </Typography>

                <Button
                    variant="contained"
                    onClick={() => {
                        setProductoSeleccionado(null);
                        setOpen(true);
                    }}
                >
                    Nuevo Producto
                </Button>

            </Box>

            <ProductsTable
                productos={productos}
                onEdit={editarProducto}
            />

            <ProductDialog
                open={open}
                onClose={() => setOpen(false)}
                onSave={guardarProducto}
                productoEditar={productoSeleccionado}
            />

        </div>

    );
}

export default Products;