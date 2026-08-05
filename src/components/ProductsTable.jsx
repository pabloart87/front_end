import { DataGrid } from "@mui/x-data-grid";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Box, IconButton, Chip } from "@mui/material";

function ProductsTable({ productos, onEdit, onDelete }) {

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
                    color="primary"
                    variant="outlined"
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
        {
            field: "acciones",
            headerName: "Acciones",
            flex: 1,
            sortable: false,
            filterable: false,

            renderCell: (params) => (
                <>
                    <IconButton
                        color="primary"
                        onClick={() => onEdit(params.row)}
                    >
                        <EditIcon />
                    </IconButton>

                    <IconButton
                        color="error"
                        onClick={() => onDelete(params.row)}
                    >
                        <DeleteIcon />
                    </IconButton>
                </>
            )
        }
    ];

    return (
        <Box sx={{ height: 450, width: "100%" }}>
            <DataGrid
                rows={productos}
                columns={columns}
                getRowId={(row) => row.id}
                pageSizeOptions={[5, 10]}
                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 5,
                        },
                    },
                }}
            />
        </Box>
    );
}

export default ProductsTable;