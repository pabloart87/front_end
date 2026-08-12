import {
    Typography,
    Button,
    Box,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    IconButton,
    Tooltip
} from "@mui/material";
import { useEffect, useState } from "react";
import {obtenerProductos, crearProducto, actualizarProducto, eliminarProducto} from "../services/product.service";
import ProductsTable from "../components/ProductsTable";
import ProductDialog from "../components/ProductDialog";
import DeleteProductDialog from "../components/DeleteProductDialog";
import SnackbarMessage from "../components/SnackbarMessage";
import { CATEGORIAS } from "../constants/categorias";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import { useAuth } from "../context/AuthContext";
import {
    puedeCrearProducto,
    puedeEditarProducto,
    puedeEliminarProducto
} from "../utils/permisos";

function Products() {

    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
    const [open, setOpen] = useState(false);
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    const [openDelete, setOpenDelete] = useState(false);
    const [productoEliminar, setProductoEliminar] = useState(null);
    const [snackbar, setSnackbar] = useState({
        open: false,
        severity: "success",
        message: ""
    });
    const { usuario } = useAuth();
    const puedeCrear = puedeCrearProducto(usuario?.rol);
    const puedeEditar = puedeEditarProducto(usuario?.rol);
    const puedeEliminar = puedeEliminarProducto(usuario?.rol);
    
    useEffect(() => {

        cargarProductos();

    }, []);

    async function cargarProductos() {

        const datos = await obtenerProductos();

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

            setSnackbar({
                open: true,
                severity: "success",
                message: productoSeleccionado
                    ? "Producto actualizado correctamente"
                    : "Producto creado correctamente"
            });

        }catch (error) {

                console.error(error);

                setSnackbar({
                    open: true,
                    severity: "error",
                    message: error.message || "Error al guardar el producto"
                });

        }

    }

    function editarProducto(producto) {

        setProductoSeleccionado(producto);

        setOpen(true);

    }

    async function eliminarProductoPorId(id) {

        try {

            await eliminarProducto(id);

            await cargarProductos();

            setSnackbar({
                open: true,
                severity: "success",
                message: "Producto eliminado correctamente"
            });

        } catch (error) {

            console.error(error);

            setSnackbar({
                open: true,
                severity: "error",
                message: error.message || "Error al eliminar el producto"
            });

        }

    }

    const productosFiltrados = productos.filter((producto) => {

        const coincideNombre = producto.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase());

        const coincideCategoria =
            categoriaFiltro === "Todas" ||
            producto.categoria === categoriaFiltro;

        return coincideNombre && coincideCategoria;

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
                    Productos
                </Typography>

                {puedeCrear && (

                    <Button
                        sx={{
                            borderRadius: 2
                        }}
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => {
                            setProductoSeleccionado(null);
                            setOpen(true);
                        }}
                    >
                        Nuevo Producto
                    </Button>

                )}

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
                    label="Buscar producto"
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

                <FormControl sx={{ minWidth: 220 }}>

                    <InputLabel>

                        Categoría

                    </InputLabel>

                    <Select
                        value={categoriaFiltro}
                        label="Categoría"
                        onChange={(e) => setCategoriaFiltro(e.target.value)}
                    >

                        <MenuItem value="Todas">

                            Todas

                        </MenuItem>

                        {CATEGORIAS.map((categoria) => (

                            <MenuItem
                                key={categoria}
                                value={categoria}
                            >

                                {categoria}

                            </MenuItem>

                        ))}

                    </Select>

                </FormControl>

                <Tooltip title="Limpiar filtros">

                    <IconButton
                        sx={{ ml: 1 }}
                        color="primary"
                        onClick={() => {
                            setBusqueda("");
                            setCategoriaFiltro("Todas");
                        }}
                    >

                        <RestartAltIcon />

                    </IconButton>

                </Tooltip>

            </Box>

            <ProductsTable
                productos={productosFiltrados}

                puedeEditar={puedeEditar}

                puedeEliminar={puedeEliminar}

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

export default Products;