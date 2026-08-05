import { Snackbar, Alert } from "@mui/material";

function SnackbarMessage({
    open,
    onClose,
    severity,
    message
}) {

    return (

        <Snackbar
            open={open}
            autoHideDuration={3000}
            onClose={onClose}
            anchorOrigin={{
                vertical: "bottom",
                horizontal: "right"
            }}
        >

            <Alert
                severity={severity}
                variant="filled"
                onClose={onClose}
                sx={{ width: "100%" }}
            >

                {message}

            </Alert>

        </Snackbar>

    );

}

export default SnackbarMessage;