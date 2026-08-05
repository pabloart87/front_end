import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button
} from "@mui/material";

function DeleteProductDialog({
    open,
    onClose,
    onConfirm,
    producto
}) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
        >

            <DialogTitle>

                Eliminar Producto

            </DialogTitle>

            <DialogContent>

                <DialogContentText>

                    ¿Está seguro que desea eliminar el producto:

                    <strong> {producto?.nombre}</strong>?

                    <br />
                    <br />

                    Esta acción no podrá deshacerse.

                </DialogContentText>

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>

                    Cancelar

                </Button>

                <Button
                    color="error"
                    variant="contained"
                    onClick={onConfirm}
                >

                    Eliminar

                </Button>

            </DialogActions>

        </Dialog>

    );

}

export default DeleteProductDialog;