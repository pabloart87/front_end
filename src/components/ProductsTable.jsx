import { DataGrid } from "@mui/x-data-grid";
import { Box } from "@mui/material";

function ProductsTable({ productos }) {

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
        },
        {
            field: "precio",
            headerName: "Precio",
            flex: 1,
        },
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