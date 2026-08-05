import { Typography, Button, Box } from "@mui/material";
import { useEffect, useState } from "react";
import {obtenerProductos, crearProducto} from "../services/product.service";
import ProductsTable from "../components/ProductsTable";
import ProductDialog from "../components/ProductDialog";

function Products() {

    const [productos, setProductos] = useState([]);
    const [open, setOpen] = useState(false);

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

            await crearProducto(producto);

            await cargarProductos();

            setOpen(false);

        } catch (error) {

            console.error(error);

            alert("Error al crear el producto");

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
                    onClick={() => setOpen(true)}
                >

                    Nuevo Producto

                </Button>

            </Box>

            <ProductsTable productos={productos} />

            <ProductDialog
                open={open}
                onClose={() => setOpen(false)}
                onSave={guardarProducto}
            />

        </div>

    );
}

export default Products;