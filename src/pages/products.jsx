import { Typography, Button, Box } from "@mui/material";
import { useEffect, useState } from "react";
import {obtenerProductos, crearProducto, actualizarProducto, eliminarProducto} from "../services/product.service";
import ProductsTable from "../components/ProductsTable";
import ProductDialog from "../components/ProductDialog";
import DeleteProductDialog from "../components/DeleteProductDialog";

function Products() {

    const [productos, setProductos] = useState([]);
    const [open, setOpen] = useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    const [openDelete, setOpenDelete] = useState(false);
    const [productoEliminar, setProductoEliminar] = useState(null);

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

    async function eliminarProductoPorId(id) {

        try {

            await eliminarProducto(id);

            await cargarProductos();

        } catch (error) {

            console.error(error);

            alert("Error al eliminar el producto");

        }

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
                onEdit={(producto) => {

                    setProductoSeleccionado(producto);

                    setOpen(true);

                }}
                onDelete={(producto) => {

                    setProductoEliminar(producto);

                    setOpenDelete(true);

                }}
            />

            <ProductDialog
                open={open}
                onClose={() => {
                    setOpen(false);
                    cargarProductos();
                }}
                onSave={guardarProducto}
                productoEditar={productoSeleccionado}
            />

            <DeleteProductDialog
                open={openDelete}
                producto={productoEliminar}
                onClose={() => {

                    setOpenDelete(false);

                    setProductoEliminar(null);

                }}
                onConfirm={async () => {

                    await eliminarProductoPorId(productoEliminar.id);

                    setOpenDelete(false);

                    setProductoEliminar(null);

                }}
            />

        </div>

    );
}

export default Products;