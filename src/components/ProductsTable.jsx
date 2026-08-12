import { DataGrid } from "@mui/x-data-grid";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Box, IconButton, Chip } from "@mui/material";

function obtenerColorCategoria(categoria) {

    switch (categoria) {

        case "Frutas":
            return "success";

        case "Verduras":
            return "success";

        case "Bebidas":
            return "primary";

        case "Lácteos":
            return "secondary";

        case "Limpieza":
            return "warning";

        default:
            return "default";

    }

}

function ProductsTable({
    productos,
    onEdit,
    onDelete,
    puedeEditar,
    puedeEliminar
}) {

    const columns = [
        {
            field: "nombre",
            headerName: "Nombre",
            flex: 1,
        },
        {
            field: "categoria",
            headerName: "Categoría",
            flex: 1,

            renderCell: (params) => (

                <Chip
                    label={params.value}
                    color={obtenerColorCategoria(params.value)}
                    variant="filled"
                    size="small"
                />

            )
        },
        {
            field: "precio",
            headerName: "Precio",
            flex: 1,

            valueFormatter: (value) => {

                return `$ ${Number(value).toLocaleString("es-AR")}`;

            }

        },

        ...(puedeEditar || puedeEliminar
            ? [
                {
                    field: "acciones",
                    headerName: "Acciones",
                    flex: 1,
                    sortable: false,
                    filterable: false,

                    renderCell: (params) => (
                        <>

                            {puedeEditar && (

                                <IconButton
                                    color="primary"
                                    onClick={() => onEdit(params.row)}
                                >
                                    <EditIcon />
                                </IconButton>

                            )}

                            {puedeEliminar && (

                                <IconButton
                                    color="error"
                                    onClick={() => onDelete(params.row)}
                                >
                                    <DeleteIcon />
                                </IconButton>

                            )}

                        </>
                    )
                }
            ]
            : [])
    ];

    return (
        <Box sx={{ width: "100%" }}>
            <DataGrid
                autoHeight
                rows={productos}
                columns={columns}
                getRowId={(row) => row.id}
                pageSizeOptions={[10, 20, 50]}
                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 10,
                        },
                    },
                }}

                localeText={{
                    MuiTablePagination: {
                        labelRowsPerPage: "Filas por página:",
                        labelDisplayedRows: ({ from, to, count }) =>
                            `${from}-${to} de ${count}`,
                    },
                }}

                sx={{
                    borderRadius: 2,

                    "& .MuiDataGrid-columnHeaders": {
                        backgroundColor: "#f5f5f5",
                        fontWeight: "bold",
                        fontSize: "0.95rem",
                    },

                    "& .MuiDataGrid-cell": {
                        alignItems: "center",
                    },

                    "& .MuiDataGrid-row:hover": {
                        backgroundColor: "#f8f9fa",
                    },
                }}
            />
        </Box>
    );
}

export default ProductsTable;