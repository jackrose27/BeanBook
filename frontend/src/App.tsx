import {
    AppBar,
    Toolbar,
    Typography,
    CssBaseline
} from "@mui/material";

import { ThemeProvider } from "@mui/material/styles";
import CoffeeIcon from "@mui/icons-material/Coffee";
import DiscoverPage from "./pages/DiscoverPage";
import { theme } from "./theme";

export default function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <AppBar position="static" elevation={0}>
                <Toolbar>
                    <CoffeeIcon sx={{ mr: 1.5 }} />

                    <Typography
                        variant="h6"
                        component="div"
                    >
                        BeanBook
                    </Typography>
                </Toolbar>
            </AppBar>

            <DiscoverPage />
        </ThemeProvider>
    );
}