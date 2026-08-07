import { createTheme } from "@mui/material/styles";

const theme = createTheme({

    palette: {

        primary: {

            main: "#0B3C5D",

        },

        secondary: {

            main: "#328CC1",

        },

        success: {

            main: "#2E7D32",

        },

        warning: {

            main: "#EF6C00",

        },

        error: {

            main: "#D32F2F",

        },

    },

    shape: {

        borderRadius: 10,

    },

    typography: {

        fontFamily: "Roboto, sans-serif",

        h4: {

            fontWeight: 700,

        },

    },

    components: {

        MuiButton: {

            styleOverrides: {

                root: {

                    borderRadius: 12,
                    textTransform: "none",
                    fontWeight: 600,

                },

            },

        },

        MuiPaper: {

            styleOverrides: {

                root: {

                    borderRadius: 12,

                },

            },

        },

        MuiDialog: {

            styleOverrides: {

                paper: {

                    borderRadius: 14,

                },

            },

        },

    }

});

export default theme;