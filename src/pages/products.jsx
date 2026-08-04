import { Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { obtenerProductos } from "../services/product.service";
import ProductsTable from "../components/ProductsTable";

function Products() {

    const [productos, setProductos] = useState([]);

        useEffect(() => {

        cargarProductos();

    }, []);

    async function cargarProductos() {

        const datos = await obtenerProductos();

        console.log(datos);

        setProductos(datos);

    }

    return (

        <div>

            <Typography variant="h4" sx={{ mb: 3 }}>

                Productos

            </Typography>

            <ProductsTable productos={productos} />

        </div>

    );
}

export default Products;