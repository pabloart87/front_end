import { DataGrid } from "@mui/x-data-grid";
import { Box, IconButton, Chip } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function obtenerColorRol(rol) {
    switch (rol) {
        case "admin":
            return "error";

        case "supervisor":
            return "warning";

        case "usuario":
            return "primary";

        default:
            return "default";
    }
}

function UsersTable({ usuarios, onEdit, onDelete }) {

    const columns = [
        {
            field: "nombre",
            headerName: "Nombre",
            flex: 1.3,
        },
        {
            field: "email",
            headerName: "Email",
            flex: 2,
        },
        {
            field: "rol",
            headerName: "Rol",
            flex: 1,
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    color={obtenerColorRol(params.value)}
                    size="small"
                />
            ),
        },
        {
            field: "activo",
            headerName: "Estado",
            flex: 1,
            renderCell: (params) => (
                <Chip
                    label={params.value ? "Activo" : "Inactivo"}
                    color={params.value ? "success" : "default"}
                    size="small"
                />
            ),
        },
        {
            field: "acciones",
            headerName: "Acciones",
            sortable: false,
            filterable: false,
            flex: 1,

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
            ),
        },
    ];

    return (
        <Box sx={{ width: "100%" }}>
            <DataGrid
                autoHeight
                rows={usuarios}
                columns={columns}
                getRowId={(row) => row.uid}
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

                    "& .MuiDataGrid-row:hover": {
                        backgroundColor: "#f8f9fa",
                    },
                }}
            />
        </Box>
    );
}

export default UsersTable;