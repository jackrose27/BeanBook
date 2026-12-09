import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        primary: {
            main: "#5D4037"
        },
        secondary: {
            main: "#A67C52"
        },
        background: {
            default: "#F7F3ED",
            paper: "#FFFFFF"
        },
        success: {
            main: "#687B58"
        },
        text: {
            primary: "#332720",
            secondary: "#75675E"
        }
    },
    typography: {
        fontFamily: "Arial, Helvetica, sans-serif",
        h4: {
            fontWeight: 700
        },
        h6: {
            fontWeight: 600
        }
    },
    shape: {
        borderRadius: 12
    }
});