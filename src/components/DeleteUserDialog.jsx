import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography
} from "@mui/material";

function DeleteUserDialog({
    open,
    usuario,
    onClose,
    onConfirm
}) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
        >

            <DialogTitle>
                Eliminar usuario
            </DialogTitle>

            <DialogContent>

                <Typography>
                    ¿Está seguro de que desea eliminar al usuario?
                </Typography>

                {usuario && (
                    <Typography
                        sx={{
                            mt: 2,
                            fontWeight: "bold"
                        }}
                    >
                        {usuario.nombre}
                    </Typography>
                )}

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                >
                    Esta acción eliminará el usuario de
                    Authentication y su perfil de Firestore.
                </Typography>

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >
                    Cancelar
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    onClick={onConfirm}
                >
                    Eliminar
                </Button>

            </DialogActions>

        </Dialog>

    );
}

export default DeleteUserDialog;